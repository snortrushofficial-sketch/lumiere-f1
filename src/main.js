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

const btnMenuCam = document.getElementById('btn-menu-cam');
const btnMenuGfx = document.getElementById('btn-menu-gfx');
const pauseCamLabel = document.getElementById('pause-cam-label');
const pauseGfxLabel = document.getElementById('pause-gfx-label');
const pauseAudioLabel = document.getElementById('pause-audio-label');
const steerSensSlider = document.getElementById('steer-sens-slider');
const steerSensValue = document.getElementById('steer-sens-value');

// State
const urlParams = new URLSearchParams(window.location.search);
let mode = 'menu'; // 'menu' | 'countdown' | 'racing' | 'paused' | 'finished'
let isLowGfx = urlParams.get('gfx') === 'low';
let cameraMode = CAMERA_MODES.includes(urlParams.get('cam')) ? urlParams.get('cam') : 'cockpit';
let steerSensitivity = (() => {
  try {
    const saved = parseFloat(localStorage.getItem('lumiere_steer_sens'));
    if (Number.isFinite(saved) && saved >= 0.6 && saved <= 1.8) return saved;
  } catch {}
  return 1.0;
})();
if (steerSensSlider) steerSensSlider.value = String(steerSensitivity);
if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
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

// Lights (bright natural daylight!)
const hemiLight = new THREE.HemisphereLight(0xc8e4ff, 0x9aa97f, 1.08);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff8ea, 2.05);
sunLight.position.set(120, 190, 130);
sunLight.shadow.mapSize.set(512, 512);
sunLight.shadow.camera.near = 25;
sunLight.shadow.camera.far = 360;
const sBound = 65;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
sunLight.shadow.bias = -0.001;
scene.add(sunLight);
scene.add(sunLight.target);

function applyGraphicsSettings() {
  const dpr = isLowGfx ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !isLowGfx;
  sunLight.castShadow = !isLowGfx;
  scene.fog = isLowGfx ? null : new THREE.FogExp2(0xd1e5f7, 0.00072);
  scene.environment = isLowGfx ? null : envRT.texture;
  scene.environmentIntensity = isLowGfx ? 0.0 : 0.65;
  hemiLight.intensity = isLowGfx ? 1.45 : 1.08;
  sunLight.intensity = isLowGfx ? 2.15 : 2.05;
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
let autoPilotTest = false; // only activated if automated test explicitly turns it on via debug hook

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

// --- Input handling (Android WebView bulletproof Multi-Touch + Pointer + Keyboard) ---
const keys = new Set();
const touch = { left: false, right: false, gas: false, brake: false };
const TOUCH_BUTTONS = [
  { id: 'btn-steer-left', field: 'left' },
  { id: 'btn-steer-right', field: 'right' },
  { id: 'btn-gas', field: 'gas' },
  { id: 'btn-brake', field: 'brake' },
];
const btnActiveIds = new Map(); // id -> Set of active finger/pointer keys ('t:<id>' or 'p:<id>')
const btnEls = new Map();

function setBtnVisual(id, pressed) {
  const el = btnEls.get(id) || document.getElementById(id);
  if (el) el.classList.toggle('pressed', pressed);
}

function syncButtonStates() {
  for (const { id, field } of TOUCH_BUTTONS) {
    const active = (btnActiveIds.get(id)?.size || 0) > 0;
    touch[field] = active;
    setBtnVisual(id, active);
  }
}

function clearAllTouches() {
  for (const set of btnActiveIds.values()) set.clear();
  syncButtonStates();
}

// Hit-test a touch point against our 4 enlarged buttons (with generous 10px thumb forgiveness halo!)
function hitTestTouchButton(clientX, clientY) {
  const pad = 10;
  for (const { id } of TOUCH_BUTTONS) {
    const el = btnEls.get(id);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (
      r.width > 0 &&
      clientX >= r.left - pad &&
      clientX <= r.right + pad &&
      clientY >= r.top - pad &&
      clientY <= r.bottom + pad
    ) {
      return id;
    }
  }
  return null;
}

for (const { id } of TOUCH_BUTTONS) {
  const el = document.getElementById(id);
  if (!el) continue;
  btnEls.set(id, el);
  btnActiveIds.set(id, new Set());

  // Pointer Events (desktop mouse + WebView pointer dispatch; NO pointerleave release!)
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') return; // handled deterministically by TouchEvent below
    e.preventDefault();
    audio.unlock();
    btnActiveIds.get(id).add(`p:${e.pointerId}`);
    try { el.setPointerCapture(e.pointerId); } catch {}
    syncButtonStates();
  });
  const releasePointer = (e) => {
    if (e.pointerType === 'touch') return;
    e.preventDefault();
    btnActiveIds.get(id).delete(`p:${e.pointerId}`);
    syncButtonStates();
  };
  el.addEventListener('pointerup', releasePointer);
  el.addEventListener('pointercancel', releasePointer);

  // Direct TouchEvent listener on each button (prevents Android WebView drop on rapid taps!)
  el.addEventListener(
    'touchstart',
    (e) => {
      e.preventDefault();
      audio.unlock();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        btnActiveIds.get(id).add(`t:${t.identifier}`);
      }
      syncButtonStates();
    },
    { passive: false }
  );
  el.addEventListener(
    'touchmove',
    (e) => {
      e.preventDefault();
      // Allow smooth sliding between LEFT <-> RIGHT or BRAKE <-> GAS with one thumb
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const key = `t:${t.identifier}`;
        const hit = hitTestTouchButton(t.clientX, t.clientY);
        if (hit) {
          for (const { id: otherId } of TOUCH_BUTTONS) {
            if (otherId === hit) btnActiveIds.get(otherId).add(key);
            else btnActiveIds.get(otherId).delete(key);
          }
        }
      }
      syncButtonStates();
    },
    { passive: false }
  );
  const releaseTouch = (e) => {
    e.preventDefault();
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      const key = `t:${t.identifier}`;
      for (const set of btnActiveIds.values()) set.delete(key);
    }
    syncButtonStates();
  };
  el.addEventListener('touchend', releaseTouch, { passive: false });
  el.addEventListener('touchcancel', releaseTouch, { passive: false });
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}

// Window-level safety net for orphaned touch identifiers (WebView gesture interruptions)
window.addEventListener(
  'touchend',
  (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const key = `t:${e.changedTouches[i].identifier}`;
      for (const set of btnActiveIds.values()) set.delete(key);
    }
    syncButtonStates();
  },
  { passive: true }
);
window.addEventListener(
  'touchcancel',
  (e) => {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const key = `t:${e.changedTouches[i].identifier}`;
      for (const set of btnActiveIds.values()) set.delete(key);
    }
    syncButtonStates();
  },
  { passive: true }
);

// Also keep synthetic PointerEvent('touch') support working cleanly for automated checks
for (const { id } of TOUCH_BUTTONS) {
  const el = btnEls.get(id);
  if (!el) continue;
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || e.isTrusted) return;
    e.preventDefault();
    btnActiveIds.get(id).add(`ps:${e.pointerId}`);
    syncButtonStates();
  });
  el.addEventListener('pointerup', (e) => {
    if (e.pointerType !== 'touch' || e.isTrusted) return;
    btnActiveIds.get(id).delete(`ps:${e.pointerId}`);
    syncButtonStates();
  });
  el.addEventListener('pointercancel', (e) => {
    if (e.pointerType !== 'touch' || e.isTrusted) return;
    btnActiveIds.get(id).delete(`ps:${e.pointerId}`);
    syncButtonStates();
  });
}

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
    steerSensitivity = parseFloat(steerSensSlider.value) || 1.0;
    if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
    try { localStorage.setItem('lumiere_steer_sens', String(steerSensitivity)); } catch {}
  });
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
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
    const eyeLocal = new THREE.Vector3(shakeX, 1.07 + shakeY, 0.02);
    const lookLocal = new THREE.Vector3(shakeX * 0.5, 0.60 + shakeY * 0.35, 13.5);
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
  }

  updateCamera(rawDt);
  renderer.render(scene, camera);
}

// Clean read-only + test-control hook for Phase 1 self-verification
window.__LUMIERE__ = {
  getMode: () => mode,
  getTouchState: () => ({ ...touch }),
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
