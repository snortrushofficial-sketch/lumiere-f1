import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { CAR_SPEC, DRIVERS, RACE_LAPS, speedToGear } from './config.js';
import { buildTrack } from './track.js';
import { createF1CarRig } from './carModel.js';
import { createCarState, resetCarToGrid, stepCarPhysics, resolveCarCollisions, getCarVectors } from './physics.js';
import { computeAIInput } from './ai.js';
import { EngineAudio } from './audio.js';

const CAMERA_MODES = ['cockpit', 'chase', 'tcam'];
const CAMERA_LABELS = { cockpit: 'Cockpit', chase: 'Chase', tcam: 'T-Cam' };

// DOM refs
const canvas = document.getElementById('game-canvas');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingFill = document.getElementById('loading-bar-fill');
const loadingStatus = document.getElementById('loading-status');
const menuOverlay = document.getElementById('menu-overlay');
const hud = document.getElementById('hud');
const startLightsEl = document.getElementById('start-lights');
const startLightsLabel = document.getElementById('start-lights-label');
const lightBulbs = [1, 2, 3, 4, 5].map((n) => document.getElementById(`light-${n}`));
const pauseOverlay = document.getElementById('pause-overlay');
const finishOverlay = document.getElementById('finish-overlay');
const creditsOverlay = document.getElementById('credits-overlay');

const hudPos = document.getElementById('hud-pos');
const hudLap = document.getElementById('hud-lap');
const hudTime = document.getElementById('hud-time');
const hudFps = document.getElementById('hud-fps');
const hudSpeed = document.getElementById('hud-speed');
const hudGear = document.getElementById('hud-gear');
const hudWrongWay = document.getElementById('hud-wrongway');
const barGas = document.getElementById('bar-gas');
const barBrake = document.getElementById('bar-brake');
const barSteer = document.getElementById('bar-steer');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

const btnMenuCam = document.getElementById('btn-menu-cam');
const btnMenuGfx = document.getElementById('btn-menu-gfx');
const pauseCamLabel = document.getElementById('pause-cam-label');
const pauseGfxLabel = document.getElementById('pause-gfx-label');
const pauseAudioLabel = document.getElementById('pause-audio-label');
const steerSensSlider = document.getElementById('steer-sens-slider');
const steerSensValue = document.getElementById('steer-sens-value');
const btnSizeSlider = document.getElementById('btn-size-slider');
const btnSizeValue = document.getElementById('btn-size-value');

// State
const urlParams = new URLSearchParams(window.location.search);
let mode = 'menu'; // 'menu' | 'countdown' | 'racing' | 'paused' | 'finished'
let isLowGfx = urlParams.get('gfx') === 'low';
let cameraMode = CAMERA_MODES.includes(urlParams.get('cam')) ? urlParams.get('cam') : 'cockpit';
let steerSensitivity = (() => {
  try {
    const saved = parseFloat(localStorage.getItem('lumiere_steer_sens'));
    if (Number.isFinite(saved) && saved >= 0.6 && saved <= 2.0) return saved;
  } catch {}
  return 1.0;
})();
if (steerSensSlider) steerSensSlider.value = String(steerSensitivity);
if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;

let buttonScale = (() => {
  try {
    const saved = parseFloat(localStorage.getItem('lumiere_btn_size'));
    if (Number.isFinite(saved) && saved >= 0.75 && saved <= 1.35) return saved;
  } catch {}
  return 1.0;
})();
let controlRectsDirty = true;
function applyButtonScale(scale) {
  buttonScale = Math.max(0.75, Math.min(1.35, Number(scale) || 1.0));
  document.documentElement.style.setProperty('--btn-scale', String(buttonScale));
  if (btnSizeSlider) btnSizeSlider.value = String(buttonScale);
  if (btnSizeValue) btnSizeValue.textContent = `${Math.round(buttonScale * 100)}%`;
  controlRectsDirty = true;
}
applyButtonScale(buttonScale);
let raceTime = 0;
let countdownTimer = 0;
let menuOrbitAngle = 0.55;
let physicsAccum = 0;
let lastFrameTime = performance.now();
let fpsAccum = 0;
let fpsFrames = 0;
let displayFps = 60;
let audio = new EngineAudio();

// Renderer / Scene / Camera
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !isLowGfx,
  powerPreference: 'high-performance',
});
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.type = THREE.PCFShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xaed3f3);
let pmrem = new THREE.PMREMGenerator(renderer);
let envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
scene.environment = envRT.texture;
scene.environmentIntensity = 0.65;

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.08, 1100);

// Lights (crisp sunlit European daylight!)
const hemiLight = new THREE.HemisphereLight(0xc8e4ff, 0x76925c, 1.12);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff6e3, 2.25);
sunLight.position.set(120, 185, 135);
sunLight.shadow.mapSize.set(512, 512);
sunLight.shadow.camera.near = 25;
sunLight.shadow.camera.far = 340;
const sBound = 55;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
sunLight.shadow.bias = -0.0006;
scene.add(sunLight);
scene.add(sunLight.target);

function applyGraphicsSettings() {
  const dpr = isLowGfx ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isLowGfx;
  sunLight.castShadow = !isLowGfx;
  // Subtle sunlit atmospheric haze giving real distant-hill depth!
  scene.fog = new THREE.FogExp2(0xd0e4f6, isLowGfx ? 0.00085 : 0.00122);
  scene.environment = isLowGfx ? null : envRT.texture;
  scene.environmentIntensity = isLowGfx ? 0.0 : 0.62;
  hemiLight.intensity = isLowGfx ? 1.48 : 1.12;
  sunLight.intensity = isLowGfx ? 2.25 : 2.25;
  btnMenuGfx.textContent = `GFX: ${isLowGfx ? 'Low' : 'Standard'}`;
  pauseGfxLabel.textContent = isLowGfx ? 'Low' : 'Standard';
}

function updateCameraLabels() {
  btnMenuCam.textContent = `Cam: ${CAMERA_LABELS[cameraMode]}`;
  pauseCamLabel.textContent = CAMERA_LABELS[cameraMode];
}

// World & Cars
let track = null;
const cars = []; // [{ cfg, state, rig }]
let playerEntry = null;
let autoPilotTest = false;

// --- Live Transparent Minimap (pre-computed outline, crisp 60 FPS dot updates!) ---
let minimapCache = null;
function initMinimap(trk) {
  if (!trk || !minimapCanvas) return;
  const samples = trk.samples;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of samples) {
    if (s.pos.x < minX) minX = s.pos.x;
    if (s.pos.x > maxX) maxX = s.pos.x;
    if (s.pos.z < minZ) minZ = s.pos.z;
    if (s.pos.z > maxZ) maxZ = s.pos.z;
  }
  const w = minimapCanvas.width;
  const h = minimapCanvas.height;
  const pad = 18;
  const spanX = Math.max(1, maxX - minX);
  const spanZ = Math.max(1, maxZ - minZ);
  const scale = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanZ);
  const offX = (w - spanX * scale) * 0.5;
  const offY = (h - spanZ * scale) * 0.5;

  const toMapX = (wx) => offX + (maxX - wx) * scale; // mirror +X left so map matches player orientation!
  const toMapY = (wz) => offY + (maxZ - wz) * scale; // +Z up

  const pts = [];
  for (let i = 0; i < samples.length; i += 4) {
    pts.push([toMapX(samples[i].pos.x), toMapY(samples[i].pos.z)]);
  }
  minimapCache = { pts, toMapX, toMapY, w, h, startPt: [toMapX(samples[0].pos.x), toMapY(samples[0].pos.z)] };
}

function drawMinimap() {
  if (!minimapCtx || !minimapCache || mode === 'menu') return;
  const { pts, toMapX, toMapY, w, h, startPt } = minimapCache;
  minimapCtx.clearRect(0, 0, w, h);

  // Subtle dark outer track shadow for instant legibility over bright sky or grass
  minimapCtx.lineCap = 'round';
  minimapCtx.lineJoin = 'round';
  minimapCtx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) minimapCtx.moveTo(pts[i][0], pts[i][1]);
    else minimapCtx.lineTo(pts[i][0], pts[i][1]);
  }
  minimapCtx.closePath();
  minimapCtx.strokeStyle = 'rgba(15, 23, 42, 0.55)';
  minimapCtx.lineWidth = 11;
  minimapCtx.stroke();

  minimapCtx.strokeStyle = 'rgba(248, 250, 252, 0.85)';
  minimapCtx.lineWidth = 5;
  minimapCtx.stroke();

  // Start/finish line marker
  minimapCtx.beginPath();
  minimapCtx.arc(startPt[0], startPt[1], 4.5, 0, Math.PI * 2);
  minimapCtx.fillStyle = '#facc15';
  minimapCtx.fill();

  // AI car dots (smaller, distinct livery colours)
  for (const c of cars) {
    if (c.cfg.isPlayer) continue;
    const mx = toMapX(c.state.x);
    const my = toMapY(c.state.z);
    minimapCtx.beginPath();
    minimapCtx.arc(mx, my, 5.2, 0, Math.PI * 2);
    minimapCtx.fillStyle = `#${c.cfg.paint.toString(16).padStart(6, '0')}`;
    minimapCtx.fill();
    minimapCtx.lineWidth = 1.6;
    minimapCtx.strokeStyle = 'rgba(255,255,255,0.92)';
    minimapCtx.stroke();
  }

  // Player dot (bright LUMIERE red + white outer halo + heading arrow!)
  if (playerEntry) {
    const px = toMapX(playerEntry.state.x);
    const py = toMapY(playerEntry.state.z);
    const { fx, fz } = getCarVectors(playerEntry.state.yaw);
    const dx = -fx; // matches mirrored X axis
    const dy = -fz; // +Z up

    minimapCtx.beginPath();
    minimapCtx.arc(px, py, 9.5, 0, Math.PI * 2);
    minimapCtx.fillStyle = 'rgba(230, 43, 45, 0.28)';
    minimapCtx.fill();

    minimapCtx.beginPath();
    minimapCtx.moveTo(px + dx * 12, py + dy * 12);
    minimapCtx.lineTo(px - dy * 6.5 - dx * 5, py + dx * 6.5 - dy * 5);
    minimapCtx.lineTo(px + dy * 6.5 - dx * 5, py - dx * 6.5 - dy * 5);
    minimapCtx.closePath();
    minimapCtx.fillStyle = '#e62b2d';
    minimapCtx.fill();
    minimapCtx.lineWidth = 2;
    minimapCtx.strokeStyle = '#ffffff';
    minimapCtx.stroke();
  }
}

async function buildWorld() {
  loadingFill.style.width = '22%';
  loadingStatus.textContent = 'Building Circuit du Soleil…';
  applyGraphicsSettings();
  updateCameraLabels();

  // Remove old world & cars safely (NEVER dispose cached GLB template geometries!)
  const oldTrack = scene.getObjectByName('track_world');
  if (oldTrack) {
    oldTrack.traverse((child) => {
      if (child.geometry) child.geometry.dispose();
    });
    scene.remove(oldTrack);
  }
  for (const c of cars) {
    scene.remove(c.rig.root);
  }
  cars.length = 0;

  track = buildTrack(scene, isLowGfx);
  initMinimap(track);
  loadingFill.style.width = '45%';
  loadingStatus.textContent = 'Loading licensed F1 car models…';

  // Load cars sequentially to avoid double-decoding spikes on mid-range Android RAM
  for (let i = 0; i < DRIVERS.length; i++) {
    const cfg = DRIVERS[i];
    const url = isLowGfx || !cfg.isPlayer ? '/models/rb22_low.glb' : '/models/rb22.glb';
    loadingStatus.textContent = `Preparing ${cfg.name} (#${cfg.number})…`;
    const rig = await createF1CarRig(cfg, url, isLowGfx);
    const slot = track.gridSlots[cfg.gridSlot];
    const state = createCarState(cfg, slot);
    resetCarToGrid(state, slot, track);
    rig.syncVisuals(state, cameraMode, cfg.isPlayer);
    scene.add(rig.root);
    const entry = { cfg, state, rig };
    cars.push(entry);
    if (cfg.isPlayer) playerEntry = entry;
    loadingFill.style.width = `${45 + ((i + 1) / DRIVERS.length) * 48}%`;
  }

  loadingFill.style.width = '100%';
  loadingStatus.textContent = 'Ready!';
  setTimeout(() => {
    loadingOverlay.classList.add('hidden');
    if (mode === 'menu') menuOverlay.classList.remove('hidden');
  }, 180);
}

// --- Input handling (Authoritative e.touches Multi-Touch + Zero-Gap Zones + Pointer + Keyboard) ---
const keys = new Set();
const touch = { left: false, right: false, gas: false, brake: false };
const screenTouchState = { left: false, right: false, gas: false, brake: false };
const TOUCH_BUTTONS = [
  { id: 'btn-steer-left', field: 'left' },
  { id: 'btn-steer-right', field: 'right' },
  { id: 'btn-gas', field: 'gas' },
  { id: 'btn-brake', field: 'brake' },
];
const btnActiveIds = new Map(); // id -> Set of non-native keys ('p:<id>' mouse, 'ps:<id>' synthetic)
const btnEls = new Map();
const nonControlTouchIds = new Set(); // touches that began on CAM / Pause / modals
const touchStats = { events: 0, maxSimultaneous: 0, dropped: 0 };

function setBtnVisual(id, pressed) {
  const el = btnEls.get(id) || document.getElementById(id);
  if (el) el.classList.toggle('pressed', pressed);
}

function syncButtonStates() {
  for (const { id, field } of TOUCH_BUTTONS) {
    const active = screenTouchState[field] || (btnActiveIds.get(id)?.size || 0) > 0;
    touch[field] = active;
    setBtnVisual(id, active);
  }
}

function clearAllTouches() {
  screenTouchState.left = false;
  screenTouchState.right = false;
  screenTouchState.gas = false;
  screenTouchState.brake = false;
  nonControlTouchIds.clear();
  for (const set of btnActiveIds.values()) set.clear();
  syncButtonStates();
}

let cachedRects = null;
function refreshControlRects() {
  const lEl = btnEls.get('btn-steer-left');
  const rEl = btnEls.get('btn-steer-right');
  const bEl = btnEls.get('btn-brake');
  const gEl = btnEls.get('btn-gas');
  if (!lEl || !rEl || !bEl || !gEl) return;
  const lRect = lEl.getBoundingClientRect();
  const rRect = rEl.getBoundingClientRect();
  const bRect = bEl.getBoundingClientRect();
  const gRect = gEl.getBoundingClientRect();
  if (lRect.width === 0 || gRect.width === 0) return;
  cachedRects = {
    leftTop: Math.min(lRect.top, rRect.top) - 38,
    leftMaxX: rRect.right + 32,
    leftMidX: (lRect.right + rRect.left) * 0.5,
    rightTop: Math.min(bRect.top, gRect.top) - 38,
    rightMinX: bRect.left - 32,
    rightMidX: (bRect.right + gRect.left) * 0.5,
    vw: window.innerWidth,
    vh: window.innerHeight,
  };
  controlRectsDirty = false;
}

// Classify a finger coordinate against generous corner zones with ZERO dead-zone gap!
function classifyTouchPoint(x, y) {
  if (controlRectsDirty || !cachedRects) refreshControlRects();
  if (!cachedRects) return null;
  if (x >= 0 && x <= cachedRects.leftMaxX && y >= cachedRects.leftTop && y <= cachedRects.vh) {
    return x <= cachedRects.leftMidX ? 'left' : 'right';
  }
  if (x >= cachedRects.rightMinX && x <= cachedRects.vw && y >= cachedRects.rightTop && y <= cachedRects.vh) {
    return x <= cachedRects.rightMidX ? 'brake' : 'gas';
  }
  return null;
}

function isNonControlTarget(target) {
  if (!target || !target.closest) return false;
  return Boolean(target.closest('.hud-btn, .modal-card, #menu-overlay, #credits-overlay, input, a'));
}

// Rebuild live touch state from the authoritative e.touches list on every touch event.
// Mathematically prevents stuck OR dropped fingers during 2/3-finger combos and thumb slides!
function applyTouchSnapshot(e) {
  if (mode !== 'racing' && mode !== 'countdown') return;
  touchStats.events += 1;

  // Track fingers that started on top HUD buttons / modals so they never steer/gas
  if (e.type === 'touchstart') {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (isNonControlTarget(t.target)) {
        nonControlTouchIds.add(t.identifier);
      } else {
        nonControlTouchIds.delete(t.identifier);
      }
    }
  }

  let controlTouches = 0;
  let matchedTouches = 0;
  const next = { left: false, right: false, gas: false, brake: false };
  for (let i = 0; i < e.touches.length; i++) {
    const t = e.touches[i];
    if (nonControlTouchIds.has(t.identifier)) continue;
    // Also skip if a finger started inside our buttons (prevent default to stop scroll/zoom)
    const field = classifyTouchPoint(t.clientX, t.clientY);
    if (field) {
      next[field] = true;
      matchedTouches += 1;
      controlTouches += 1;
    } else if (t.target && t.target.closest && t.target.closest('.touch-btn')) {
      controlTouches += 1;
      // Fallback: finger originated on button element directly (never drop!)
      const btn = t.target.closest('.touch-btn');
      if (btn.id === 'btn-steer-left') { next.left = true; matchedTouches += 1; }
      else if (btn.id === 'btn-steer-right') { next.right = true; matchedTouches += 1; }
      else if (btn.id === 'btn-brake') { next.brake = true; matchedTouches += 1; }
      else if (btn.id === 'btn-gas') { next.gas = true; matchedTouches += 1; }
    }
  }

  if (matchedTouches > touchStats.maxSimultaneous) touchStats.maxSimultaneous = matchedTouches;
  if (matchedTouches < controlTouches) touchStats.dropped += (controlTouches - matchedTouches);

  if (e.type === 'touchend' || e.type === 'touchcancel') {
    for (let i = 0; i < e.changedTouches.length; i++) {
      nonControlTouchIds.delete(e.changedTouches[i].identifier);
    }
  }

  // Only suppress browser default gestures when touching game controls / canvas during race
  if ((controlTouches > 0 || !isNonControlTarget(e.target)) && e.cancelable) {
    e.preventDefault();
  }

  screenTouchState.left = next.left;
  screenTouchState.right = next.right;
  screenTouchState.gas = next.gas;
  screenTouchState.brake = next.brake;
  if (next.left || next.right || next.gas || next.brake) audio.unlock();
  syncButtonStates();
}

for (const { id } of TOUCH_BUTTONS) {
  const el = document.getElementById(id);
  if (!el) continue;
  btnEls.set(id, el);
  btnActiveIds.set(id, new Set());

  // Desktop mouse + synthetic PointerEvent('touch') support (never releases on pointerleave!)
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' && e.isTrusted) return; // handled by authoritative TouchEvent snapshot
    e.preventDefault();
    audio.unlock();
    const prefix = e.pointerType === 'touch' ? 'ps' : 'p';
    btnActiveIds.get(id).add(`${prefix}:${e.pointerId}`);
    if (e.pointerType !== 'touch') {
      try { el.setPointerCapture(e.pointerId); } catch {}
    }
    syncButtonStates();
  });
  const releasePointer = (e) => {
    if (e.pointerType === 'touch' && e.isTrusted) return;
    const prefix = e.pointerType === 'touch' ? 'ps' : 'p';
    btnActiveIds.get(id).delete(`${prefix}:${e.pointerId}`);
    syncButtonStates();
  };
  el.addEventListener('pointerup', releasePointer);
  el.addEventListener('pointercancel', releasePointer);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Capture-phase window listeners guarantee Android WebView never swallows a second/third finger
for (const evt of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
  document.addEventListener(evt, applyTouchSnapshot, { capture: true, passive: false });
}
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
    e.preventDefault();
  }
  if (!e.repeat) {
    if (e.code === 'KeyC') cycleCamera();
    else if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    else if (e.code === 'KeyR' && (mode === 'racing' || mode === 'paused')) resetPlayerToTrack();
    else if (e.code === 'Enter' && mode === 'menu') startRace();
  }
  audio.unlock();
  keys.add(e.code);
});

window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
});

window.addEventListener('blur', () => {
  keys.clear();
  clearAllTouches();
});

function readPlayerInput() {
  const left = keys.has('KeyA') || keys.has('ArrowLeft') || touch.left;
  const right = keys.has('KeyD') || keys.has('ArrowRight') || touch.right;
  const gas = keys.has('KeyW') || keys.has('ArrowUp') || touch.gas;
  const brake = keys.has('KeyS') || keys.has('ArrowDown') || keys.has('Space') || touch.brake;

  // Visual highlight sync for keyboard taps too
  setBtnVisual('btn-steer-left', left);
  setBtnVisual('btn-steer-right', right);
  setBtnVisual('btn-gas', gas);
  setBtnVisual('btn-brake', brake);

  // Unified convention: steer = -1 => LEFT, steer = +1 => RIGHT
  let steer = 0;
  if (left) steer -= 1;
  if (right) steer += 1;
  return {
    steer,
    throttle: gas ? 1 : 0,
    brake: brake ? 1 : 0,
  };
}

function resetPlayerToTrack() {
  if (!playerEntry || !track) return;
  const s = playerEntry.state;
  const sample = track.samples[s.trackIdx];
  s.x = sample.pos.x;
  s.z = sample.pos.z;
  s.y = sample.pos.y;
  s.yaw = Math.atan2(sample.tangent.x, sample.tangent.z);
  s.vx = 0;
  s.vz = 0;
  s.speed = 0;
  s.steer = 0;
}

// --- Race flow ---
function startRace() {
  audio.unlock();
  raceTime = 0;
  countdownTimer = 0;
  autoPilotTest = false;
  for (const c of cars) {
    resetCarToGrid(c.state, track.gridSlots[c.cfg.gridSlot], track);
    c.state.aiState = null;
    c.rig.syncVisuals(c.state, cameraMode, c.cfg.isPlayer);
  }
  menuOverlay.classList.add('hidden');
  pauseOverlay.classList.add('hidden');
  finishOverlay.classList.add('hidden');
  hud.classList.remove('hidden');
  startLightsEl.classList.remove('hidden');
  lightBulbs.forEach((b) => { b.className = 'light-bulb'; });
  startLightsLabel.textContent = 'LIGHTS';
  mode = 'countdown';
}

function cycleCamera() {
  const idx = CAMERA_MODES.indexOf(cameraMode);
  cameraMode = CAMERA_MODES[(idx + 1) % CAMERA_MODES.length];
  updateCameraLabels();
  if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, cameraMode, true);
}

async function toggleGraphics() {
  isLowGfx = !isLowGfx;
  loadingOverlay.classList.remove('hidden');
  await buildWorld();
  if (mode === 'paused') {
    pauseOverlay.classList.remove('hidden');
    hud.classList.remove('hidden');
  } else if (mode === 'racing' || mode === 'countdown') {
    hud.classList.remove('hidden');
  }
}

function togglePause() {
  if (mode === 'racing') {
    mode = 'paused';
    pauseOverlay.classList.remove('hidden');
    audio.update(0, 0, false);
  } else if (mode === 'paused') {
    mode = 'racing';
    pauseOverlay.classList.add('hidden');
  }
}

function returnToMenu() {
  mode = 'menu';
  autoPilotTest = false;
  pauseOverlay.classList.add('hidden');
  finishOverlay.classList.add('hidden');
  hud.classList.add('hidden');
  startLightsEl.classList.add('hidden');
  menuOverlay.classList.remove('hidden');
  audio.update(0, 0, false);
  for (const c of cars) {
    resetCarToGrid(c.state, track.gridSlots[c.cfg.gridSlot], track);
    c.rig.syncVisuals(c.state, 'chase', false);
  }
}

function formatTime(sec) {
  if (sec === null || !Number.isFinite(sec)) return '--:--.-';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  const d = Math.floor((sec * 10) % 10);
  return `${m}:${String(s).padStart(2, '0')}.${d}`;
}

function showFinish() {
  mode = 'finished';
  startLightsEl.classList.add('hidden');
  audio.update(0, 0, false);
  const sorted = getRaceStandings();
  const pRank = sorted.findIndex((e) => e.cfg.isPlayer) + 1;
  document.getElementById('finish-pos').textContent = `P${pRank}`;
  const resEl = document.getElementById('finish-results');
  resEl.innerHTML = sorted
    .map((e, i) => {
      const avg = e.state.avgSpeedSamples > 0 ? e.state.avgSpeedAccum / e.state.avgSpeedSamples : 0;
      const top = e.state.topSpeedKmh;
      const timeStr = e.state.finished ? formatTime(e.state.finishTime) : `Lap ${e.state.lap}`;
      return `<div class="result-row ${e.cfg.isPlayer ? 'is-player' : ''}">
        <strong>P${i + 1}</strong>
        <span>${e.cfg.name}</span>
        <span>${Math.round(top)} / ${Math.round(avg)} km/h</span>
        <span>${timeStr}</span>
      </div>`;
    })
    .join('');
  finishOverlay.classList.remove('hidden');
}

function getRaceStandings() {
  return [...cars].sort((a, b) => {
    if (a.state.finished && b.state.finished) return a.state.finishTime - b.state.finishTime;
    if (a.state.finished) return -1;
    if (b.state.finished) return 1;
    return b.state.progress - a.state.progress;
  });
}

// Button listeners
document.getElementById('btn-play').addEventListener('click', startRace);
btnMenuCam.addEventListener('click', cycleCamera);
btnMenuGfx.addEventListener('click', toggleGraphics);
document.getElementById('btn-menu-credits').addEventListener('click', () => {
  creditsOverlay.classList.remove('hidden');
});
document.getElementById('btn-credits-close').addEventListener('click', () => {
  creditsOverlay.classList.add('hidden');
});
document.getElementById('btn-cam').addEventListener('click', cycleCamera);
document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-resume').addEventListener('click', togglePause);
document.getElementById('btn-pause-cam').addEventListener('click', cycleCamera);
document.getElementById('btn-pause-gfx').addEventListener('click', toggleGraphics);
document.getElementById('btn-pause-audio').addEventListener('click', () => {
  audio.unlock();
  audio.setEnabled(!audio.enabled);
  pauseAudioLabel.textContent = audio.enabled ? 'On' : 'Off';
});
document.getElementById('btn-restart').addEventListener('click', startRace);
document.getElementById('btn-pause-menu').addEventListener('click', returnToMenu);
document.getElementById('btn-finish-restart').addEventListener('click', startRace);
document.getElementById('btn-finish-menu').addEventListener('click', returnToMenu);

if (steerSensSlider) {
  steerSensSlider.addEventListener('input', () => {
    steerSensitivity = Math.max(0.6, Math.min(2.0, parseFloat(steerSensSlider.value) || 1.1));
    if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
    try { localStorage.setItem('lumiere_steer_sens', String(steerSensitivity)); } catch {}
  });
}

if (btnSizeSlider) {
  btnSizeSlider.addEventListener('input', () => {
    const val = parseFloat(btnSizeSlider.value) || 1.0;
    applyButtonScale(val);
    try { localStorage.setItem('lumiere_btn_size', String(buttonScale)); } catch {}
  });
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  controlRectsDirty = true;
  applyGraphicsSettings();
});

// --- Camera positioning ---
const chaseCamPos = new THREE.Vector3();
const chaseLookAt = new THREE.Vector3();
const desiredCamPos = new THREE.Vector3();
const desiredLookAt = new THREE.Vector3();
let camInit = false;

function updateCamera(dt) {
  if (!playerEntry) return;
  const p = playerEntry.state;

  // Keep directional shadow frustum centered near player for crisp local shadows
  if (!isLowGfx) {
    sunLight.position.set(p.x + 85, p.y + 130, p.z + 95);
    sunLight.target.position.set(p.x, p.y, p.z);
  }

  if (mode === 'menu') {
    menuOrbitAngle += dt * 0.24;
    const dist = 7.4;
    camera.fov = 44;
    camera.updateProjectionMatrix();
    camera.position.set(
      p.x + Math.sin(menuOrbitAngle) * dist,
      p.y + 2.05 + Math.sin(menuOrbitAngle * 0.7) * 0.25,
      p.z + Math.cos(menuOrbitAngle) * dist
    );
    camera.lookAt(p.x, p.y + 0.55, p.z + 0.6);
    camInit = false;
    return;
  }

  const { fx, fz } = getCarVectors(p.yaw);

  // Subtle high-speed micro-shake + kerb suspension camera bounce (tactile, zero nausea)
  const speedRatio = Math.min(1, Math.max(0, (Math.abs(p.speed) * 3.6 - 140) / 175));
  const vibAmp = speedRatio * speedRatio * 0.0045;
  const kerbAmp = p.surface === 'kerb' ? 0.011 : p.surface === 'gravel' || p.surface === 'grass' ? 0.015 : 0;
  const tSec = performance.now() * 0.001;
  const shakeX = Math.sin(tSec * 58) * vibAmp + (kerbAmp > 0 ? Math.sin(tSec * 39) * kerbAmp * 0.45 : 0);
  const shakeY =
    (p.suspBounce || 0) * 0.52 +
    Math.cos(tSec * 71) * vibAmp +
    (kerbAmp > 0 ? Math.cos(tSec * 46) * kerbAmp : 0);

  if (cameraMode === 'cockpit') {
    // Reference-inspired cockpit view: slightly up & back so the glossy black nose,
    // red racing stripe, front tyres, suspension wishbones, low steering wheel + hands,
    // dark carbon Halo + slim red-seamed centre pillar, and open road all frame cleanly!
    camera.fov = 74 + Math.min(9, Math.max(0, p.speed * 0.095));
    camera.updateProjectionMatrix();
    const eyeLocal = new THREE.Vector3(shakeX, 1.09 + shakeY, 0.0);
    const lookLocal = new THREE.Vector3(shakeX * 0.5, 0.62 + shakeY * 0.35, 14.0);
    // Subtle look-into-turn head turn + gentle cornering horizon roll
    lookLocal.x -= p.steer * 0.65;
    playerEntry.rig.root.updateMatrixWorld(true);
    eyeLocal.applyMatrix4(playerEntry.rig.root.matrixWorld);
    lookLocal.applyMatrix4(playerEntry.rig.root.matrixWorld);
    camera.position.copy(eyeLocal);
    camera.lookAt(lookLocal);
    camera.rotateZ((p.visualRoll + (p.suspRoll || 0)) * 0.32);
    camInit = false;
    return;
  }

  if (cameraMode === 'tcam') {
    // Classic F1 onboard T-cam above the airbox
    camera.fov = 66 + Math.min(9, Math.max(0, p.speed * 0.09));
    camera.updateProjectionMatrix();
    const eyeLocal = new THREE.Vector3(shakeX * 0.6, 1.32 + shakeY * 0.5, -0.35);
    const lookLocal = new THREE.Vector3(-p.steer * 0.4, 0.70, 16.0);
    playerEntry.rig.root.updateMatrixWorld(true);
    eyeLocal.applyMatrix4(playerEntry.rig.root.matrixWorld);
    lookLocal.applyMatrix4(playerEntry.rig.root.matrixWorld);
    camera.position.copy(eyeLocal);
    camera.lookAt(lookLocal);
    camInit = false;
    return;
  }

  // Chase view (smooth spring follow behind car + subtle kerb/speed bounce)
  const targetFov = 58 + Math.min(12, Math.max(0, p.speed * 0.12));
  camera.fov += (targetFov - camera.fov) * Math.min(1, 5 * dt);
  camera.updateProjectionMatrix();

  desiredCamPos.set(p.x - fx * 6.9 + shakeX * 2, p.y + 2.45 + shakeY * 1.4, p.z - fz * 6.9);
  desiredLookAt.set(p.x + fx * 10.5, p.y + 0.85, p.z + fz * 10.5);
  if (!camInit) {
    chaseCamPos.copy(desiredCamPos);
    chaseLookAt.copy(desiredLookAt);
    camInit = true;
  } else {
    const smooth = 1 - Math.exp(-10.5 * dt);
    chaseCamPos.lerp(desiredCamPos, smooth);
    chaseLookAt.lerp(desiredLookAt, smooth);
  }
  camera.position.copy(chaseCamPos);
  camera.lookAt(chaseLookAt);
}

// --- HUD Update ---
let lastHudUpdate = 0;
function updateHUD(now) {
  if (!playerEntry || mode === 'menu') return;
  const p = playerEntry.state;
  const sorted = getRaceStandings();
  const rank = sorted.findIndex((e) => e.cfg.isPlayer) + 1;

  // Instant pedal bar & speed update
  hudSpeed.textContent = String(Math.round(Math.max(0, Math.abs(p.speed) * 3.6)));
  hudGear.textContent = speedToGear(p.speed);
  barGas.style.height = `${Math.round(p.throttle * 100)}%`;
  barBrake.style.height = `${Math.round(p.brake * 100)}%`;
  if (barSteer) {
    const pct = Math.min(50, Math.abs(p.steer) * 50);
    barSteer.style.width = `${pct.toFixed(1)}%`;
    barSteer.style.left = p.steer < 0 ? `${(50 - pct).toFixed(1)}%` : '50%';
  }
  hudWrongWay.classList.toggle('hidden', !p.wrongWay);

  if (now - lastHudUpdate > 90) {
    lastHudUpdate = now;
    hudPos.innerHTML = `P${rank}<span class="hud-dim">/4</span>`;
    hudLap.innerHTML = `${Math.min(RACE_LAPS, p.lap)}<span class="hud-dim">/${RACE_LAPS}</span>`;
    hudTime.textContent = formatTime(raceTime);
    hudFps.textContent = String(displayFps);
  }
}

// --- Main Loop (fixed 60 Hz physics step!) ---
const FIXED_DT = 1 / 60;

function tick(now) {
  requestAnimationFrame(tick);
  const rawDt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
  lastFrameTime = now;

  // Live FPS measurement
  fpsAccum += rawDt;
  fpsFrames += 1;
  if (fpsAccum >= 0.4) {
    displayFps = Math.round(fpsFrames / fpsAccum);
    fpsAccum = 0;
    fpsFrames = 0;
  }

  if (mode === 'countdown') {
    countdownTimer += rawDt;
    const lightsOn = Math.min(5, Math.floor(countdownTimer / 0.42) + 1);
    if (countdownTimer < 2.3) {
      lightBulbs.forEach((b, i) => b.classList.toggle('red', i < lightsOn));
      startLightsLabel.textContent = lightsOn >= 5 ? 'HOLD…' : 'READY';
    } else {
      lightBulbs.forEach((b) => { b.className = 'light-bulb go'; });
      startLightsLabel.textContent = 'GO!';
      mode = 'racing';
      setTimeout(() => {
        if (mode === 'racing') startLightsEl.classList.add('hidden');
      }, 650);
    }
  }

  if (mode === 'racing' || mode === 'countdown') {
    const raceActive = mode === 'racing';
    physicsAccum += rawDt;
    while (physicsAccum >= FIXED_DT) {
      physicsAccum -= FIXED_DT;
      if (raceActive) raceTime += FIXED_DT;

      const allStates = cars.map((c) => c.state);
      for (const c of cars) {
        let input;
        if (c.cfg.isPlayer) {
          input = autoPilotTest
            ? computeAIInput(
                c.state,
                {
                  lineOffset: 0,
                  cornerConfidence: 0.95,
                  brakeEarlyFactor: 0.93,
                  throttleRate: 1.0,
                  lookaheadBase: 14,
                  lookaheadGain: 0.36,
                  mistakeChance: 0,
                  mistakeStrength: 0,
                  maxSpeedCap: CAR_SPEC.maxSpeed,
                },
                allStates,
                track,
                FIXED_DT
              )
            : readPlayerInput();
        } else {
          input = computeAIInput(c.state, c.cfg.ai, allStates, track, FIXED_DT);
        }
        stepCarPhysics(
          c.state,
          input,
          FIXED_DT,
          track,
          raceTime,
          raceActive,
          c.cfg.isPlayer ? steerSensitivity : 1.0
        );
      }

      if (raceActive) resolveCarCollisions(allStates);
    }

    for (const c of cars) {
      c.rig.syncVisuals(c.state, cameraMode, c.cfg.isPlayer);
    }

    if (playerEntry) {
      audio.update(playerEntry.state.speed, playerEntry.state.throttle, raceActive);
      if (playerEntry.state.finished && mode === 'racing') {
        showFinish();
      }
    }
    updateHUD(now);
    drawMinimap();
  }

  updateCamera(rawDt);
  renderer.render(scene, camera);
}

// Clean read-only + test-control hook for Phase 1 self-verification
window.__LUMIERE__ = {
  getMode: () => mode,
  getTouchState: () => ({ ...touch }),
  getTouchStats: () => ({ ...touchStats }),
  getButtonScale: () => buttonScale,
  setButtonScale: (s) => applyButtonScale(s),
  getSteerDebug: () => {
    if (!playerEntry) return null;
    const s = playerEntry.state;
    return {
      steer: +s.steer.toFixed(3),
      steerTarget: +s.steerTarget.toFixed(3),
      steerLockDeg: +(s.currentSteerLock * 180 / Math.PI).toFixed(2),
      frontWheelYawDeg: +(playerEntry.rig.wheelSteerPivots[0].rotation.y * 180 / Math.PI).toFixed(2),
      steeringWheelRotDeg: +(playerEntry.rig.steeringWheelPivot.rotation.z * 180 / Math.PI).toFixed(2),
      yawRateDegS: +((s.yawRate || 0) * 180 / Math.PI).toFixed(2),
      speedKmh: +(s.speed * 3.6).toFixed(1),
      lateral: +s.lateralOffset.toFixed(2),
      lap: s.lap,
      progress: +s.progress.toFixed(4),
      surface: s.surface,
    };
  },
  getNavGuide: () => {
    if (!playerEntry || !track) return null;
    const p = playerEntry.state;
    const samples = track.samples;
    const n = samples.length;
    const look = Math.min(28, Math.max(8, Math.round(6 + Math.abs(p.speed) * 0.28)));
    const target = samples[(p.trackIdx + look) % n];
    const far = samples[(p.trackIdx + Math.round(look * 1.9)) % n];
    const dx = target.pos.x - p.x;
    const dz = target.pos.z - p.z;
    const { fx, fz, lx, lz } = getCarVectors(p.yaw);
    const localLeft = dx * lx + dz * lz;
    const localFwd = dx * fx + dz * fz;
    const angleErr = Math.atan2(localLeft, Math.max(1, localFwd));
    const maxCurv = Math.max(Math.abs(samples[(p.trackIdx + 6) % n].curvature), Math.abs(far.curvature));
    const targetSpeed = Math.min(82, Math.sqrt(30 / Math.max(0.0025, maxCurv)));
    return {
      angleErr: +angleErr.toFixed(4),
      speed: +p.speed.toFixed(2),
      targetSpeed: +targetSpeed.toFixed(2),
      lap: p.lap,
      lateral: +p.lateralOffset.toFixed(2),
      surface: p.surface,
      progress: +p.progress.toFixed(4),
      maxSteerLockDeg: +(p.currentSteerLock * 180 / Math.PI).toFixed(2),
      yawRateDegS: +((p.yawRate || 0) * 180 / Math.PI).toFixed(2),
      steer: +p.steer.toFixed(3),
    };
  },
  getFps: () => displayFps,
  getRenderStats: () => ({
    calls: renderer.info.render.calls,
    triangles: renderer.info.render.triangles,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    isLowGfx,
    pixelRatio: renderer.getPixelRatio(),
  }),
  getCameraMode: () => cameraMode,
  setCameraMode: (m) => {
    if (CAMERA_MODES.includes(m)) {
      cameraMode = m;
      updateCameraLabels();
      if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, cameraMode, true);
    }
  },
  setLowGfx: async (low) => {
    if (low !== isLowGfx) await toggleGraphics();
  },
  setAutoPilotTest: (on) => {
    autoPilotTest = !!on;
  },
  startInstantRace: () => {
    startRace();
    countdownTimer = 2.4;
    lightBulbs.forEach((b) => { b.className = 'light-bulb go'; });
    startLightsEl.classList.add('hidden');
    mode = 'racing';
  },
  setSteerSensitivity: (val) => {
    steerSensitivity = Math.max(0.6, Math.min(1.8, Number(val) || 1.0));
    if (steerSensSlider) steerSensSlider.value = String(steerSensitivity);
    if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
  },
  getCarSpec: () => ({ ...CAR_SPEC, steerSensitivity }),
  getTelemetry: () =>
    cars.map((c) => ({
      id: c.cfg.id,
      name: c.cfg.name,
      tier: c.cfg.tier || 'Player',
      x: +c.state.x.toFixed(2),
      y: +c.state.y.toFixed(2),
      z: +c.state.z.toFixed(2),
      yaw: +c.state.yaw.toFixed(4),
      yawRateDegS: +((c.state.yawRate || 0) * (180 / Math.PI)).toFixed(1),
      steer: +c.state.steer.toFixed(3),
      frontWheelYaw: +c.rig.wheelSteerPivots[0].rotation.y.toFixed(4),
      steeringWheelRotZ: +c.rig.steeringWheelPivot.rotation.z.toFixed(4),
      speedKmh: +(c.state.speed * 3.6).toFixed(1),
      topSpeedKmh: +c.state.topSpeedKmh.toFixed(1),
      avgSpeedKmh: +(c.state.avgSpeedSamples > 0 ? c.state.avgSpeedAccum / c.state.avgSpeedSamples : 0).toFixed(1),
      lap: c.state.lap,
      progress: +c.state.progress.toFixed(3),
      surface: c.state.surface,
      suspBounce: +(c.state.suspBounce || 0).toFixed(4),
      suspRoll: +(c.state.suspRoll || 0).toFixed(4),
      lastLapTime: c.state.lastLapTime ? +c.state.lastLapTime.toFixed(2) : null,
      mistakes: c.state.mistakeCount,
      maxSpeedCapKmh: c.cfg.ai ? +(c.cfg.ai.maxSpeedCap * 3.6).toFixed(1) : CAR_SPEC.maxSpeedKmh,
    })),
  getTrackInfo: () => ({
    totalLengthM: Math.round(track.totalLength),
    minTreeDistM: (() => {
      const trunks = scene.getObjectByName('distant_trees_trunks');
      if (!trunks) return null;
      let min = Infinity;
      const m = new THREE.Matrix4();
      const p = new THREE.Vector3();
      for (let i = 0; i < trunks.count; i++) {
        trunks.getMatrixAt(i, m);
        p.setFromMatrixPosition(m);
        const d = track.distanceToCenterline(p.x, p.z);
        if (d < min) min = d;
      }
      return +min.toFixed(1);
    })(),
    raceTime: +raceTime.toFixed(2),
  }),
};

buildWorld().then(() => {
  lastFrameTime = performance.now();
  requestAnimationFrame(tick);
});
