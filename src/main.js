import * as THREE from 'three';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { CAR_SPEC, DRIVERS, PLAYER_LIVERIES, LAP_OPTIONS, RACE_LAPS, TRACKS, WEATHERS, speedToGear } from './config.js';
import { buildTrack } from './track.js';
import { createF1CarRig, createInstancedAIFleet } from './carModel.js';
import { createCarState, resetCarToGrid, stepCarPhysics, resolveCarCollisions, updateGhostOpacity, updateSlipstream, tryActivateDrs, getCarVectors } from './physics.js';
import { computeAIInput } from './ai.js';
import { EngineAudio } from './audio.js';
import { preloadCC0Models } from './cc0Models.js';
import { createGarageShowroom } from './garageShowroom.js';
import {
  CAR_NUMBERS, F1_POINTS, MEDAL_DEFS,
  loadProfile, saveProfile, recordRaceResult, getLevelInfo,
  getSeasonSummary, resetCareer, clearAllStats,
} from './profile.js';

const CAMERA_MODES = ['cockpit', 'chase', 'tcam'];
const CAMERA_LABELS = { cockpit: 'Cockpit', chase: 'Chase', tcam: 'T-Cam' };
const TRACK_REGION = {
  bahrain: 'middle_east', qatar: 'middle_east', abudhabi: 'middle_east', jeddah: 'middle_east',
  melbourne: 'asia', suzuka: 'asia', shanghai: 'asia', singapore: 'asia',
  miami: 'americas', montreal: 'americas', austin: 'americas', mexico: 'americas', saopaulo: 'americas', lasvegas: 'americas',
  monaco: 'europe', portimao: 'europe', silverstone: 'europe', spielberg: 'europe', spa: 'europe',
  budapest: 'europe', monza: 'europe', madrid: 'europe', baku: 'europe', istanbul: 'europe',
};
let profile = loadProfile();
let activeTrackRegion = 'all';
let garageOrbitAngle = 0.72;
let garageDragging = false;
let garageLastX = 0;
let lastRaceReward = null;
let confirmAction = null;

// DOM refs
const canvas = document.getElementById('game-canvas');
const loadingOverlay = document.getElementById('loading-overlay');
const loadingFill = document.getElementById('loading-bar-fill');
const loadingStatus = document.getElementById('loading-status');
const menuOverlay = document.getElementById('menu-overlay');
const menuTrackLabel = document.getElementById('menu-track-label');
const menuEventOutline = document.getElementById('menu-event-outline');
const menuEventFlag = document.getElementById('menu-event-flag');
const menuEventMeta = document.getElementById('menu-event-meta');
const menuDriverNum = document.getElementById('menu-driver-num');
const menuDriverName = document.getElementById('menu-driver-name');
const menuDriverLvl = document.getElementById('menu-driver-lvl');
const menuDriverXp = document.getElementById('menu-driver-xp');
const menuDriverPts = document.getElementById('menu-driver-pts');
const menuDriverWins = document.getElementById('menu-driver-wins');

const garageOverlay = document.getElementById('garage-overlay');
const garageLiveryNameEl = document.getElementById('garage-livery-name');
const garageLiveryRowEl = document.getElementById('garage-livery-row');
const garageNumberRowEl = document.getElementById('garage-number-row');
const careerOverlay = document.getElementById('career-overlay');
const statsOverlay = document.getElementById('stats-overlay');
const rewardModal = document.getElementById('reward-modal');
const podiumOverlay = document.getElementById('podium-overlay');
const confirmModal = document.getElementById('confirm-modal');

const trackSelectOverlay = document.getElementById('track-select-overlay');
const trackCardsEl = document.getElementById('track-cards');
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
const hudDrsBadge = document.getElementById('hud-drs-badge');
const hudTowBadge = document.getElementById('hud-tow-badge');
const hudTyreDot = document.getElementById('hud-tyre-dot');
const hudGDot = document.getElementById('hud-g-dot');
const hudRpmSpans = Array.from(document.querySelectorAll('#hud-rpm-strip span'));
const speedLinesEl = document.getElementById('speed-lines');
const btnDrs = document.getElementById('btn-drs');
const hudWrongWay = document.getElementById('hud-wrongway');
const barGas = document.getElementById('bar-gas');
const barBrake = document.getElementById('bar-brake');
const barSteer = document.getElementById('bar-steer');
const minimapCanvas = document.getElementById('minimap-canvas');
const minimapCtx = minimapCanvas ? minimapCanvas.getContext('2d') : null;

const hudFpsPill = document.getElementById('hud-fps-pill');
const setupOverlay = document.getElementById('setup-overlay');
const setupTrackName = document.getElementById('setup-track-name');
const setupTrackFlag = document.getElementById('setup-track-flag');
const setupTrackOutline = document.getElementById('setup-track-outline');
const setupTrackMeta = document.getElementById('setup-track-meta');
const btnSetupCam = document.getElementById('btn-setup-cam');
const settingsOverlay = document.getElementById('settings-overlay');
const settingGfxLabel = document.getElementById('setting-gfx-label');
const settingCamLabel = document.getElementById('setting-cam-label');
const settingAudioLabel = document.getElementById('setting-audio-label');
const settingFpsLabel = document.getElementById('setting-fps-label');
const settingSpeedLinesLabel = document.getElementById('setting-speedlines-label');
const settingAudioEngine = document.getElementById('setting-audio-engine');
const settingCarNum = document.getElementById('setting-car-num');
const driverNameInput = document.getElementById('driver-name-input');
const pausePosLabel = document.getElementById('pause-pos-label');
const pauseLapLabel = document.getElementById('pause-lap-label');
const pauseBestLap = document.getElementById('pause-best-lap');
const pauseGfxLabel = document.getElementById('pause-gfx-label');
const pauseAudioLabel = document.getElementById('pause-audio-label');
const finishBestLap = document.getElementById('finish-best-lap');
const finishTrackLabel = document.getElementById('finish-track-label');
const steerSensSlider = document.getElementById('steer-sens-slider');
const steerSensValue = document.getElementById('steer-sens-value');
const btnSizeSlider = document.getElementById('btn-size-slider');
const btnSizeValue = document.getElementById('btn-size-value');
const volumeSlider = document.getElementById('volume-slider');
const volumeValue = document.getElementById('volume-value');

// Persistent State
const urlParams = new URLSearchParams(window.location.search);
let mode = 'menu'; // 'menu' | 'garage' | 'countdown' | 'racing' | 'paused' | 'finished'
let isLowGfx = urlParams.get('gfx') === 'low';
let cameraMode = CAMERA_MODES.includes(urlParams.get('cam')) ? urlParams.get('cam') : 'cockpit';
let selectedTrackId = (() => {
  const qp = urlParams.get('track');
  if (qp && TRACKS.some((t) => t.id === qp)) return qp;
  try {
    const sv = localStorage.getItem('lumiere_track');
    if (sv && TRACKS.some((t) => t.id === sv)) return sv;
  } catch {}
  return 'spa';
})();
let selectedWeatherId = (() => {
  const qp = urlParams.get('weather');
  if (qp && WEATHERS.some((w) => w.id === qp)) return qp;
  try {
    const sv = localStorage.getItem('lumiere_weather');
    if (sv && WEATHERS.some((w) => w.id === sv)) return sv;
  } catch {}
  const tInit = TRACKS.find((t) => t.id === selectedTrackId) || TRACKS[0];
  return tInit?.defaultWeather || 'sunny';
})();
let raceLaps = (() => {
  const qp = parseInt(urlParams.get('laps'), 10);
  if (LAP_OPTIONS.includes(qp)) return qp;
  try {
    const sv = parseInt(localStorage.getItem('lumiere_laps'), 10);
    if (LAP_OPTIONS.includes(sv)) return sv;
  } catch {}
  return RACE_LAPS;
})();
let selectedLiveryId = (() => {
  const qp = urlParams.get('livery');
  if (qp && PLAYER_LIVERIES.some((l) => l.id === qp)) return qp;
  try {
    const sv = localStorage.getItem('lumiere_livery');
    if (sv && PLAYER_LIVERIES.some((l) => l.id === sv)) return sv;
  } catch {}
  return PLAYER_LIVERIES[0].id;
})();

function getTrackDef() { return TRACKS.find((t) => t.id === selectedTrackId) || TRACKS[0]; }
function getWeatherDef() { return WEATHERS.find((w) => w.id === selectedWeatherId) || WEATHERS[0]; }
function getPlayerLivery() { return PLAYER_LIVERIES.find((l) => l.id === selectedLiveryId) || PLAYER_LIVERIES[0]; }
function getResolvedPlayerCfg() {
  const base = DRIVERS.find((d) => d.isPlayer);
  const liv = getPlayerLivery();
  return {
    ...base,
    name: `${profile.name || 'DRIVER'} (#${profile.number || '4'})`,
    number: profile.number || '4',
    paint: liv.paint, accent: liv.accent, wing: liv.wing, secondary: liv.secondary, suit: liv.suit, glove: liv.glove,
  };
}
function updateProfileUI() {
  const lvl = getLevelInfo(profile.xp);
  const season = getSeasonSummary(profile);
  if (menuDriverNum) menuDriverNum.textContent = profile.number || '4';
  if (menuDriverName) menuDriverName.textContent = profile.name || 'DRIVER';
  if (menuDriverLvl) menuDriverLvl.textContent = `LVL ${lvl.level}`;
  if (menuDriverXp) menuDriverXp.style.width = `${lvl.pct}%`;
  if (menuDriverPts) menuDriverPts.textContent = `${season.totalPoints} PTS`;
  if (menuDriverWins) menuDriverWins.textContent = `${profile.wins || 0} ${profile.wins === 1 ? 'WIN' : 'WINS'}`;
  if (settingCarNum) settingCarNum.textContent = `#${profile.number || '4'}`;
  if (driverNameInput && document.activeElement !== driverNameInput) driverNameInput.value = profile.name || 'DRIVER';
}
function renderLiveryChips() {
  const toHex = (n) => `#${n.toString(16).padStart(6, '0')}`;
  if (garageLiveryNameEl) garageLiveryNameEl.textContent = getPlayerLivery().name;
  if (garageLiveryRowEl) {
    garageLiveryRowEl.innerHTML = PLAYER_LIVERIES.map((l) =>
      `<button type="button" class="garage-livery-card${l.id === selectedLiveryId ? ' active' : ''}" data-livery="${l.id}" title="${l.name}" aria-label="${l.name}">` +
      `<div class="liv-swatch" style="background:${toHex(l.paint)}"><span class="sw-stripe" style="background:${toHex(l.accent)}"></span><span class="sw-pin" style="background:${toHex(l.secondary)}"></span></div>` +
      `<span class="liv-name">${l.name}</span></button>`
    ).join('');
    garageLiveryRowEl.querySelectorAll('.garage-livery-card').forEach((btn) => {
      btn.addEventListener('click', async () => {
        selectedLiveryId = btn.dataset.livery;
        try { localStorage.setItem('lumiere_livery', selectedLiveryId); } catch {}
        renderLiveryChips();
        await buildWorld();
      });
    });
  }
  if (garageNumberRowEl) {
    garageNumberRowEl.innerHTML = CAR_NUMBERS.map((num) =>
      `<button type="button" class="num-chip${String(profile.number) === num ? ' active' : ''}" data-num="${num}">#${num}</button>`
    ).join('');
    garageNumberRowEl.querySelectorAll('.num-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        profile.number = btn.dataset.num;
        saveProfile(profile);
        updateProfileUI();
        renderLiveryChips();
      });
    });
  }
}
updateProfileUI();
renderLiveryChips();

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
let audioVolume = (() => {
  try {
    const sv = parseFloat(localStorage.getItem('lumiere_volume'));
    if (Number.isFinite(sv) && sv >= 0 && sv <= 1) return sv;
  } catch {}
  return 0.8;
})();
audio.setVolume(audioVolume);
if (volumeSlider) volumeSlider.value = String(audioVolume);
if (volumeValue) volumeValue.textContent = `${Math.round(audioVolume * 100)}%`;
let lastCameraFov = -1;

// Renderer / Scene / Camera (HDRI + soft 512 shadows + ACES + Bloom + FXAA + Grading + Vignette!)
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false, // FXAA handles crisp anti-aliasing cheaper on Adreno 619!
  powerPreference: 'high-performance',
});
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.enabled = !isLowGfx;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.08, 2200);

const hemiLight = new THREE.HemisphereLight(0xd0e4fa, 0x917a5f, 0.72);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.85);
sunLight.castShadow = !isLowGfx;
sunLight.shadow.mapSize.set(512, 512);
sunLight.shadow.camera.near = 20;
sunLight.shadow.camera.far = 320;
const sBound = 36;
sunLight.shadow.camera.left = -sBound;
sunLight.shadow.camera.right = sBound;
sunLight.shadow.camera.top = sBound;
sunLight.shadow.camera.bottom = -sBound;
sunLight.shadow.bias = -0.0007;
sunLight.shadow.radius = 2.6;
scene.add(sunLight);
scene.add(sunLight.target);

const garageShowroom = createGarageShowroom(scene);
let savedGarageFog = null;
let baseWeatherHemiInt = hemiLight.intensity;
function syncGarageShowroom() {
  const inGarage = mode === 'garage';
  const tw = scene.getObjectByName('track_world');
  if (tw) tw.visible = !inGarage;
  if (inGarage) {
    if (scene.fog) { savedGarageFog = scene.fog; scene.fog = null; }
    if (aiFleet && aiFleet.group) aiFleet.group.visible = false;
    if (playerEntry) {
      const p = playerEntry.state;
      garageShowroom.showAt(p.x, p.y, p.z, p.yaw);
    }
  } else {
    garageShowroom.hide();
    if (!scene.fog && savedGarageFog) { scene.fog = savedGarageFog; savedGarageFog = null; }
    if (aiFleet && aiFleet.group) aiFleet.group.visible = true;
  }
}

// Cached real Poly Haven HDRIs -> used as BOTH crisp cloud sky background AND PBR car reflection environment!
const rgbeLoader = new RGBELoader();
const pmrem = new THREE.PMREMGenerator(renderer);
pmrem.compileEquirectangularShader();
const hdriCache = new Map();
async function loadWeatherHDRI(wDef) {
  if (hdriCache.has(wDef.id)) return hdriCache.get(wDef.id);
  const hdrTex = await rgbeLoader.loadAsync(wDef.hdriUrl);
  hdrTex.mapping = THREE.EquirectangularReflectionMapping;
  const envRT = pmrem.fromEquirectangular(hdrTex);
  const entry = { bg: hdrTex, env: envRT.texture };
  hdriCache.set(wDef.id, entry);
  return entry;
}

// Single merged Output + ACES Filmic Tone Mapping + Colour Grade + Vignette shader
// Cuts mobile post-processing from 5 passes (render+bloom+output+FXAA+grade) down to 3 passes!
const OutputGradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uExposure: { value: 1.06 },
    uVignette: { value: 0.22 },
    uWarmth: { value: 0.025 },
    uSaturation: { value: 1.07 },
    uContrast: { value: 1.05 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float uExposure;
    uniform float uVignette;
    uniform float uWarmth;
    uniform float uSaturation;
    uniform float uContrast;
    varying vec2 vUv;
    // ACES Filmic tone mapping approximation (Narkowicz)
    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }
    vec3 linearToSRGB(vec3 c) {
      return pow(max(c, vec3(0.0)), vec3(1.0 / 2.2));
    }
    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      vec3 c = acesFilm(max(col.rgb, vec3(0.0)) * uExposure);
      c = linearToSRGB(c);
      c.r += uWarmth * (c.r * 0.6);
      c.b -= uWarmth * 0.35 * (c.r * 0.5);
      float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = mix(vec3(luma), c, uSaturation);
      c = (c - 0.5) * uContrast + 0.5;
      vec2 p = vUv - 0.5;
      float vig = 1.0 - dot(p, p) * uVignette * 2.1;
      c *= clamp(vig, 0.74, 1.0);
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), col.a);
    }
  `,
};

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
// Record true scene draw calls/triangles right after RenderPass before bloom/output resets renderer.info
let lastSceneCalls = 0, lastSceneTris = 0;
const origRenderPassRender = renderPass.render.bind(renderPass);
renderPass.render = (r, wb, rb, dt, ma) => {
  origRenderPassRender(r, wb, rb, dt, ma);
  lastSceneCalls = r.info.render.calls;
  lastSceneTris = r.info.render.triangles;
};
const gradePass = new ShaderPass(OutputGradeShader);
composer.addPass(renderPass);
composer.addPass(gradePass);

function syncComposerSize(w, h, dpr) {
  composer.setPixelRatio(dpr);
  composer.setSize(w, h);
}

let showFps = (() => {
  try {
    const sv = localStorage.getItem('lumiere_show_fps');
    if (sv === '0') return false;
  } catch {}
  return true;
})();
let showSpeedLines = (() => {
  try {
    const sv = localStorage.getItem('lumiere_speed_lines');
    if (sv === '0') return false;
  } catch {}
  return true;
})();
function applyFpsVisibility() {
  if (hudFpsPill) hudFpsPill.classList.toggle('hidden', !showFps);
  if (settingFpsLabel) settingFpsLabel.textContent = showFps ? 'On' : 'Off';
  if (settingSpeedLinesLabel) settingSpeedLinesLabel.textContent = showSpeedLines ? 'On' : 'Off';
  if (!showSpeedLines && speedLinesEl) speedLinesEl.style.opacity = '0';
}
applyFpsVisibility();

let lastBeepLight = 0;

function updateSetupLabels() {
  const tDef = getTrackDef();
  const wDef = getWeatherDef();
  const pb = profile.bestLaps[tDef.id];
  if (menuTrackLabel) menuTrackLabel.textContent = `${tDef.shortName} · ${wDef.label} · ${raceLaps}L`;
  if (menuEventOutline) menuEventOutline.innerHTML = buildTrackOutlineSVG(tDef);
  if (menuEventFlag) menuEventFlag.innerHTML = buildFlagSVG(tDef.flag);
  if (menuEventMeta) menuEventMeta.textContent = `${pb ? `Best ${formatTime(pb)}` : 'No PB yet'} · Tap to configure`;
  if (setupTrackName) setupTrackName.textContent = `${tDef.shortName} — ${tDef.city}`;
  if (setupTrackFlag) setupTrackFlag.innerHTML = buildFlagSVG(tDef.flag);
  if (setupTrackOutline) setupTrackOutline.innerHTML = buildTrackOutlineSVG(tDef);
  if (setupTrackMeta) setupTrackMeta.textContent = `${tDef.lengthLabel} · ${tDef.cornersLabel}T · ${tDef.elevLabel}`;
  document.querySelectorAll('.weather-card').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.weather === selectedWeatherId);
  });
  document.querySelectorAll('.lap-chip').forEach((btn) => {
    btn.classList.toggle('active', parseInt(btn.dataset.laps, 10) === raceLaps);
  });
  updateProfileUI();
}

function applyGraphicsAndWeather() {
  const w = getWeatherDef();
  const dpr = isLowGfx ? 1.0 : Math.min(window.devicePixelRatio || 1, 1.25);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMappingExposure = w.exposure;
  renderer.shadowMap.enabled = !isLowGfx;
  sunLight.castShadow = !isLowGfx;
  syncComposerSize(window.innerWidth, window.innerHeight, dpr);

  const cachedHdri = hdriCache.get(w.id);
  // Real photographic cloud sky dome mesh in track.js renders vivid clouds & sun disc,
  // while the real Poly Haven HDRI drives crisp PBR car clearcoat & wet asphalt reflections!
  scene.background = new THREE.Color(w.bgHex);
  if (!isLowGfx && cachedHdri) {
    scene.environment = cachedHdri.env;
    scene.environmentIntensity = w.envInt;
  } else {
    scene.environment = cachedHdri ? cachedHdri.env : null;
    scene.environmentIntensity = isLowGfx ? 0.45 : w.envInt;
  }
  scene.fog = new THREE.FogExp2(w.fogHex, isLowGfx ? w.fogDensity * 0.85 : w.fogDensity);
  gradePass.uniforms.uExposure.value = w.exposure;
  gradePass.uniforms.uWarmth.value = w.id === 'sunset' ? 0.085 : w.id === 'rain' ? -0.02 : w.id === 'cloudy' ? 0.0 : 0.025;
  gradePass.uniforms.uSaturation.value = w.id === 'rain' ? 0.94 : w.id === 'sunset' ? 1.14 : 1.07;

  hemiLight.color.setHex(w.hemiSky);
  hemiLight.groundColor.setHex(w.hemiGround);
  hemiLight.intensity = w.hemiInt;
  baseWeatherHemiInt = w.hemiInt;
  sunLight.color.setHex(w.sunColor);
  sunLight.intensity = w.sunInt;

  const qLabel = isLowGfx ? 'Low' : 'Standard';
  if (pauseGfxLabel) pauseGfxLabel.textContent = qLabel;
  if (settingGfxLabel) settingGfxLabel.textContent = qLabel;
  if (settingAudioLabel) settingAudioLabel.textContent = audio.enabled ? 'On' : 'Off';
  if (pauseAudioLabel) pauseAudioLabel.textContent = audio.enabled ? 'On' : 'Off';
  applyFpsVisibility();
  updateSetupLabels();
}

function updateCameraLabels() {
  const lbl = CAMERA_LABELS[cameraMode];
  if (btnSetupCam) btnSetupCam.textContent = lbl;
  if (settingCamLabel) settingCamLabel.textContent = lbl;
}

// --- Lightweight Rain Streaks (1 draw call) & Car Spray Plumes (1 draw call) ---
let rainPoints = null;
let rainPosArr = null;
const RAIN_COUNT = 520;
let sprayPoints = null;
let sprayPosArr = null;
const SPRAY_PER_CAR = 14;
const SPRAY_COUNT = DRIVERS.length * SPRAY_PER_CAR;

function createSprayTexture() {
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(240, 247, 255, 0.85)');
  g.addColorStop(0.35, 'rgba(225, 238, 250, 0.42)');
  g.addColorStop(0.7, 'rgba(210, 226, 242, 0.12)');
  g.addColorStop(1.0, 'rgba(210, 226, 242, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function createRainTexture() {
  const c = document.createElement('canvas');
  c.width = 16; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0.0, 'rgba(225, 238, 250, 0.0)');
  g.addColorStop(0.3, 'rgba(235, 245, 255, 0.82)');
  g.addColorStop(0.8, 'rgba(225, 238, 250, 0.55)');
  g.addColorStop(1.0, 'rgba(225, 238, 250, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(6, 0, 4, 64);
  return new THREE.CanvasTexture(c);
}

function buildWeatherParticles() {
  if (!rainPoints) {
    rainPosArr = new Float32Array(RAIN_COUNT * 3);
    for (let i = 0; i < RAIN_COUNT; i++) {
      rainPosArr[i * 3] = (Math.random() - 0.5) * 90;
      rainPosArr[i * 3 + 1] = Math.random() * 26;
      rainPosArr[i * 3 + 2] = (Math.random() - 0.5) * 90;
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.BufferAttribute(rainPosArr, 3));
    rainPoints = new THREE.Points(
      rGeo,
      new THREE.PointsMaterial({
        map: createRainTexture(),
        color: 0xe6eff8,
        size: 0.58,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
      })
    );
    rainPoints.frustumCulled = false;
    scene.add(rainPoints);
  }
  if (!sprayPoints) {
    sprayPosArr = new Float32Array(SPRAY_COUNT * 3);
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sprayPosArr, 3));
    sprayPoints = new THREE.Points(
      sGeo,
      new THREE.PointsMaterial({
        map: createSprayTexture(),
        color: 0xeaf2fa,
        size: 1.85,
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      })
    );
    sprayPoints.frustumCulled = false;
    scene.add(sprayPoints);
  }
  const hasRain = getWeatherDef().hasRain;
  rainPoints.visible = hasRain;
  sprayPoints.visible = hasRain;

  if (!sparkPoints) {
    sparkPosArr = new Float32Array(SPARK_COUNT * 3);
    sparkVelArr = new Float32Array(SPARK_COUNT * 3);
    sparkLifeArr = new Float32Array(SPARK_COUNT);
    for (let i = 0; i < SPARK_COUNT; i++) sparkPosArr[i * 3 + 1] = -999;
    const spGeo = new THREE.BufferGeometry();
    spGeo.setAttribute('position', new THREE.BufferAttribute(sparkPosArr, 3));
    sparkPoints = new THREE.Points(
      spGeo,
      new THREE.PointsMaterial({
        map: createSparkTexture(),
        color: 0xffe596,
        size: 0.16,
        transparent: true,
        opacity: 0.98,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    sparkPoints.frustumCulled = false;
    scene.add(sparkPoints);
  }
  if (!smokePoints) {
    smokePosArr = new Float32Array(SMOKE_COUNT * 3);
    smokeVelArr = new Float32Array(SMOKE_COUNT * 3);
    smokeLifeArr = new Float32Array(SMOKE_COUNT);
    for (let i = 0; i < SMOKE_COUNT; i++) smokePosArr[i * 3 + 1] = -999;
    const smGeo = new THREE.BufferGeometry();
    smGeo.setAttribute('position', new THREE.BufferAttribute(smokePosArr, 3));
    smokePoints = new THREE.Points(
      smGeo,
      new THREE.PointsMaterial({
        map: createSprayTexture(),
        color: 0xe5e7eb,
        size: 1.65,
        transparent: true,
        opacity: 0.38,
        depthWrite: false,
      })
    );
    smokePoints.frustumCulled = false;
    scene.add(smokePoints);
  }
}

let sparkPoints = null, sparkPosArr = null, sparkVelArr = null, sparkLifeArr = null, sparkCursor = 0;
const SPARK_COUNT = 260;
let smokePoints = null, smokePosArr = null, smokeVelArr = null, smokeLifeArr = null, smokeCursor = 0;
const SMOKE_COUNT = 120;

function createSparkTexture() {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 32;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(16, 16, 1, 16, 16, 13);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  g.addColorStop(0.28, 'rgba(255, 224, 120, 1.0)');
  g.addColorStop(0.65, 'rgba(255, 130, 24, 0.55)');
  g.addColorStop(1.0, 'rgba(255, 90, 0, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
}

function vibratePulse(ms) {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate(ms); } catch {}
  }
}

function spawnSpark(x, y, z, vx, vy, vz, life) {
  const i = sparkCursor;
  sparkCursor = (sparkCursor + 1) % SPARK_COUNT;
  sparkPosArr[i * 3] = x; sparkPosArr[i * 3 + 1] = y; sparkPosArr[i * 3 + 2] = z;
  sparkVelArr[i * 3] = vx; sparkVelArr[i * 3 + 1] = vy; sparkVelArr[i * 3 + 2] = vz;
  sparkLifeArr[i] = life;
}

function spawnSmoke(x, y, z, vx, vy, vz, life) {
  const i = smokeCursor;
  smokeCursor = (smokeCursor + 1) % SMOKE_COUNT;
  smokePosArr[i * 3] = x; smokePosArr[i * 3 + 1] = y; smokePosArr[i * 3 + 2] = z;
  smokeVelArr[i * 3] = vx; smokeVelArr[i * 3 + 1] = vy; smokeVelArr[i * 3 + 2] = vz;
  smokeLifeArr[i] = life;
}

function updateDynamicFX(dt) {
  if (!sparkPoints || !smokePoints || mode !== 'racing') return;
  let offDustActive = false;
  for (let ci = 0; ci < cars.length; ci++) {
    const s = cars[ci].state;
    const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw);
    const lx = fz, lz = -fx;
    // Titanium underbody skid-block / barrier scrape sparks (crisp tight pinpoint shower!)
    const sp = s.sparkIntensity || 0;
    if (sp > 0.10 && s.speed > 12) {
      const burst = ci === cars.length - 1 || s.isPlayer ? Math.ceil(sp * 11) : (Math.random() < sp ? 2 : 0);
      for (let b = 0; b < burst; b++) {
        const side = (Math.random() - 0.5) * 0.55;
        spawnSpark(
          s.x - fx * 1.5 + lx * side,
          s.y + 0.05,
          s.z - fz * 1.5 + lz * side,
          -fx * (14 + Math.random() * 18) + lx * (Math.random() - 0.5) * 3.8,
          0.35 + Math.random() * 1.85,
          -fz * (14 + Math.random() * 18) + lz * (Math.random() - 0.5) * 3.8,
          0.11 + Math.random() * 0.13
        );
      }
    }
    // Tyre lockup / hard-slip rubber smoke & off-track dust!
    const sm = s.tyreSmoke || 0;
    if (sm > 0.22 && (s.isPlayer || Math.random() < 0.22)) {
      if (s.surface === 'gravel' || s.surface === 'grass') offDustActive = true;
      const rearBack = s.brake > 0.7 ? -0.4 : -1.55;
      const side = (Math.random() < 0.5 ? -0.88 : 0.88);
      spawnSmoke(
        s.x + fx * rearBack + lx * side,
        s.y + 0.18,
        s.z + fz * rearBack + lz * side,
        -fx * 2.5 + lx * (Math.random() - 0.5) * 2.2,
        1.1 + Math.random() * 1.6,
        -fz * 2.5 + lz * (Math.random() - 0.5) * 2.2,
        0.42 + Math.random() * 0.35
      );
    }
  }
  smokePoints.material.color.setHex(offDustActive ? 0xc2b290 : 0xe5e7eb);

  // Step active sparks & smoke (zero allocations!)
  for (let i = 0; i < SPARK_COUNT; i++) {
    if (sparkLifeArr[i] > 0) {
      sparkLifeArr[i] -= dt;
      if (sparkLifeArr[i] <= 0) { sparkPosArr[i * 3 + 1] = -999; continue; }
      sparkVelArr[i * 3 + 1] -= 14.5 * dt;
      sparkPosArr[i * 3] += sparkVelArr[i * 3] * dt;
      sparkPosArr[i * 3 + 1] += sparkVelArr[i * 3 + 1] * dt;
      sparkPosArr[i * 3 + 2] += sparkVelArr[i * 3 + 2] * dt;
    }
  }
  sparkPoints.geometry.attributes.position.needsUpdate = true;

  for (let i = 0; i < SMOKE_COUNT; i++) {
    if (smokeLifeArr[i] > 0) {
      smokeLifeArr[i] -= dt;
      if (smokeLifeArr[i] <= 0) { smokePosArr[i * 3 + 1] = -999; continue; }
      smokePosArr[i * 3] += smokeVelArr[i * 3] * dt;
      smokePosArr[i * 3 + 1] += smokeVelArr[i * 3 + 1] * dt;
      smokePosArr[i * 3 + 2] += smokeVelArr[i * 3 + 2] * dt;
    }
  }
  smokePoints.geometry.attributes.position.needsUpdate = true;
}

function updateWeatherParticles(dt) {
  updateDynamicFX(dt);
  if (!getWeatherDef().hasRain || !rainPoints || !sprayPoints || !playerEntry) return;
  const p = playerEntry.state;
  // Rain falls swiftly around player
  for (let i = 0; i < RAIN_COUNT; i++) {
    let x = rainPosArr[i * 3];
    let y = rainPosArr[i * 3 + 1] - 34 * dt;
    let z = rainPosArr[i * 3 + 2];
    if (y < p.y - 1) {
      x = p.x + (Math.random() - 0.5) * 86;
      y = p.y + 18 + Math.random() * 14;
      z = p.z + (Math.random() - 0.5) * 86;
    }
    rainPosArr[i * 3] = x;
    rainPosArr[i * 3 + 1] = y;
    rainPosArr[i * 3 + 2] = z;
  }
  rainPoints.geometry.attributes.position.needsUpdate = true;

  // Spray plumes trailing behind ALL moving cars!
  let idx = 0;
  for (let ci = 0; ci < cars.length; ci++) {
    const s = cars[ci].state;
    const spd = s.speed > 0 ? s.speed : 0;
    const fx = Math.sin(s.yaw), fz = Math.cos(s.yaw);
    const lx = fz, lz = -fx;
    for (let k = 0; k < SPRAY_PER_CAR; k++) {
      if (spd < 5) {
        sprayPosArr[idx * 3 + 1] = -999;
      } else {
        const spread = (k / SPRAY_PER_CAR) * (2.6 + spd * 0.14);
        const side = ((k % 2 === 0 ? 1 : -1) * (0.45 + Math.random() * 0.85));
        sprayPosArr[idx * 3] = s.x - fx * (2.3 + spread) + lx * side;
        sprayPosArr[idx * 3 + 1] = s.y + 0.18 + Math.random() * (0.5 + spread * 0.14);
        sprayPosArr[idx * 3 + 2] = s.z - fz * (2.3 + spread) + lz * side;
      }
      idx++;
    }
  }
  sprayPoints.geometry.attributes.position.needsUpdate = true;
}

function buildFlagSVG(flag) {
  const cols = flag?.colors || ['#e62b2d', '#ffffff', '#0f172a'];
  if (flag?.type === 'v') {
    const w = 24 / cols.length;
    return `<svg class="flag-badge" viewBox="0 0 24 16">${cols.map((c, i) => `<rect x="${i * w}" y="0" width="${w + 0.5}" height="16" fill="${c}"/>`).join('')}</svg>`;
  }
  if (flag?.type === 'circle') {
    return `<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${cols[0]}"/><circle cx="12" cy="8" r="4.2" fill="${cols[1]}"/></svg>`;
  }
  if (flag?.type === 'diamond') {
    return `<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${cols[0]}"/><polygon points="12,2 22,8 12,14 2,8" fill="${cols[1]}"/><circle cx="12" cy="8" r="3.2" fill="${cols[2]}"/></svg>`;
  }
  if (flag?.type === 'uae') {
    return `<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="5.4" y="0" fill="${cols[1]}"/><rect width="24" height="5.4" y="5.3" fill="${cols[2]}"/><rect width="24" height="5.4" y="10.6" fill="${cols[3]}"/><rect width="6.5" height="16" fill="${cols[0]}"/></svg>`;
  }
  if (flag?.type === 'union' || flag?.type === 'canton') {
    return `<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${cols[0]}"/><path d="M0,0 L24,16 M24,0 L0,16" stroke="${cols[2]}" stroke-width="2.8"/><path d="M12,0 V16 M0,8 H24" stroke="${cols[2]}" stroke-width="4.5"/><path d="M12,0 V16 M0,8 H24" stroke="${cols[1]}" stroke-width="2.4"/></svg>`;
  }
  if (flag?.type === 'stripes') {
    return `<svg class="flag-badge" viewBox="0 0 24 16">${[0,1,2,3,4,5,6].map((i) => `<rect y="${i * 2.3}" width="24" height="2.35" fill="${i % 2 === 0 ? cols[0] : cols[1]}"/>`).join('')}<rect width="10" height="9" fill="${cols[2]}"/></svg>`;
  }
  if (flag?.type === 'solid') {
    return `<svg class="flag-badge" viewBox="0 0 24 16"><rect width="24" height="16" fill="${cols[0]}"/><rect x="6" y="6.5" width="12" height="3" rx="1" fill="${cols[1]}"/></svg>`;
  }
  const h = 16 / cols.length;
  return `<svg class="flag-badge" viewBox="0 0 24 16">${cols.map((c, i) => `<rect x="0" y="${i * h}" width="24" height="${h + 0.5}" fill="${c}"/>`).join('')}</svg>`;
}

// --- Track Select Screen (All 24 poster-style circuit outline cards!) ---
function buildTrackOutlineSVG(trackDef) {
  const pts = trackDef.controlPoints;
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)), true, 'catmullrom', 0.45);
  const sampled = curve.getPoints(100);
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of sampled) {
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
  }
  const W = 200, H = 96, pad = 12;
  const scale = Math.min((W - pad * 2) / Math.max(1, maxX - minX), (H - pad * 2) / Math.max(1, maxZ - minZ));
  const offX = (W - (maxX - minX) * scale) * 0.5;
  const offY = (H - (maxZ - minZ) * scale) * 0.5;
  const d = sampled.map((p, i) => `${i === 0 ? 'M' : 'L'}${(offX + (maxX - p.x) * scale).toFixed(1)},${(offY + (maxZ - p.z) * scale).toFixed(1)}`).join(' ') + ' Z';
  const sx = (offX + (maxX - sampled[0].x) * scale).toFixed(1);
  const sy = (offY + (maxZ - sampled[0].z) * scale).toFixed(1);
  return `<svg class="track-outline-svg" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="7.5" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#f8fafc" stroke-width="3.0" stroke-linejoin="round"/><circle cx="${sx}" cy="${sy}" r="4.2" fill="#e62b2d" stroke="#ffffff" stroke-width="1.3"/></svg>`;
}

function renderTrackCards() {
  if (!trackCardsEl) return;
  const list = activeTrackRegion === 'all'
    ? TRACKS
    : TRACKS.filter((t) => TRACK_REGION[t.id] === activeTrackRegion);
  trackCardsEl.innerHTML = list.map((t) => {
    const pb = profile.bestLaps[t.id];
    return `
    <button class="track-card track-card-24 ${t.id === selectedTrackId ? 'selected' : ''}" data-track="${t.id}" type="button">
      ${buildTrackOutlineSVG(t)}
      <div class="track-card-head">
        ${buildFlagSVG(t.flag)}
        <div>
          <div class="track-card-title">${t.shortName}</div>
          <div class="track-card-sub">${t.city}</div>
        </div>
      </div>
      <div class="track-card-meta"><span>${t.lengthLabel}</span><span>${t.cornersLabel}T</span><span class="${pb ? 'pb-tag' : ''}">${pb ? formatTime(pb) : t.elevLabel}</span></div>
    </button>`;
  }).join('');
  trackCardsEl.querySelectorAll('.track-card').forEach((card) => {
    card.addEventListener('click', async () => {
      selectedTrackId = card.dataset.track;
      const tDef = getTrackDef();
      selectedWeatherId = tDef.defaultWeather || 'sunny';
      try {
        localStorage.setItem('lumiere_track', selectedTrackId);
        localStorage.setItem('lumiere_weather', selectedWeatherId);
      } catch {}
      renderTrackCards();
      trackSelectOverlay.classList.add('hidden');
      loadingOverlay.classList.remove('hidden');
      await buildWorld();
      updateSetupLabels();
      if (mode === 'menu') setupOverlay.classList.remove('hidden');
    });
  });
}

// World & Cars
let track = null;
const cars = [];
let playerEntry = null;
let autoPilotTest = false;

// --- Live Transparent Minimap (static track layer cached to offscreen canvas for zero frame stutter!) ---
let minimapCache = null;
const minimapBgCanvas = document.createElement('canvas');
function initMinimap(trk) {
  if (!trk || !minimapCanvas) return;
  const samples = trk.samples;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const s of samples) {
    if (s.pos.x < minX) minX = s.pos.x; if (s.pos.x > maxX) maxX = s.pos.x;
    if (s.pos.z < minZ) minZ = s.pos.z; if (s.pos.z > maxZ) maxZ = s.pos.z;
  }
  const w = minimapCanvas.width, h = minimapCanvas.height, pad = 20;
  const scale = Math.min((w - pad * 2) / Math.max(1, maxX - minX), (h - pad * 2) / Math.max(1, maxZ - minZ));
  const offX = (w - (maxX - minX) * scale) * 0.5;
  const offY = (h - (maxZ - minZ) * scale) * 0.5;
  // Screen-aligned top-down map: looking down from +Y with +Z pointing UP and +X pointing LEFT
  const toMapX = (wx) => offX + (maxX - wx) * scale;
  const toMapY = (wz) => offY + (maxZ - wz) * scale;
  minimapBgCanvas.width = w;
  minimapBgCanvas.height = h;
  const bg = minimapBgCanvas.getContext('2d');
  bg.clearRect(0, 0, w, h);
  bg.lineCap = 'round';
  bg.lineJoin = 'round';
  bg.beginPath();
  for (let i = 0; i < samples.length; i += 3) {
    const mx = toMapX(samples[i].pos.x), my = toMapY(samples[i].pos.z);
    if (i === 0) bg.moveTo(mx, my);
    else bg.lineTo(mx, my);
  }
  bg.closePath();
  bg.strokeStyle = 'rgba(15, 23, 42, 0.72)';
  bg.lineWidth = 11.5;
  bg.stroke();
  bg.strokeStyle = 'rgba(248, 250, 252, 0.92)';
  bg.lineWidth = 5.0;
  bg.stroke();
  // Bright emerald DRS straight-zone highlights
  bg.strokeStyle = '#22c55e';
  bg.lineWidth = 5.2;
  bg.beginPath();
  let inSeg = false;
  for (let i = 0; i < samples.length; i += 3) {
    if (samples[i].isDrsZone) {
      const mx = toMapX(samples[i].pos.x), my = toMapY(samples[i].pos.z);
      if (!inSeg) { bg.moveTo(mx, my); inSeg = true; }
      else bg.lineTo(mx, my);
    } else if (inSeg) {
      inSeg = false;
    }
  }
  bg.stroke();
  // Crisp gold start bar perpendicular to road
  const s0 = samples[0];
  const sx = toMapX(s0.pos.x), sy = toMapY(s0.pos.z);
  const dx = -s0.left.x, dy = -s0.left.z;
  bg.beginPath();
  bg.moveTo(sx - dx * 8, sy - dy * 8);
  bg.lineTo(sx + dx * 8, sy + dy * 8);
  bg.strokeStyle = '#facc15';
  bg.lineWidth = 4.0;
  bg.stroke();
  minimapCache = { toMapX, toMapY, w, h };
}

function drawMinimap() {
  if (!minimapCtx || !minimapCache || mode === 'menu') return;
  const { toMapX, toMapY, w, h } = minimapCache;
  minimapCtx.clearRect(0, 0, w, h);
  minimapCtx.drawImage(minimapBgCanvas, 0, 0);

  // 11 smaller AI dots
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    if (c.cfg.isPlayer) continue;
    const mx = toMapX(c.state.x), my = toMapY(c.state.z);
    minimapCtx.beginPath();
    minimapCtx.arc(mx, my, 4.8, 0, Math.PI * 2);
    minimapCtx.fillStyle = `#${c.cfg.paint.toString(16).padStart(6, '0')}`;
    minimapCtx.fill();
    minimapCtx.lineWidth = 1.5;
    minimapCtx.strokeStyle = '#ffffff';
    minimapCtx.stroke();
  }

  // Bright player red-and-white directional heading arrow
  if (playerEntry) {
    const px = toMapX(playerEntry.state.x), py = toMapY(playerEntry.state.z);
    const sinY = Math.sin(playerEntry.state.yaw), cosY = Math.cos(playerEntry.state.yaw);
    const dx = -sinY, dy = -cosY;
    minimapCtx.beginPath();
    minimapCtx.arc(px, py, 10.5, 0, Math.PI * 2);
    minimapCtx.fillStyle = 'rgba(230, 43, 45, 0.34)';
    minimapCtx.fill();
    minimapCtx.beginPath();
    minimapCtx.moveTo(px + dx * 13, py + dy * 13);
    minimapCtx.lineTo(px - dy * 7 - dx * 5.5, py + dx * 7 - dy * 5.5);
    minimapCtx.lineTo(px + dy * 7 - dx * 5.5, py - dx * 7 - dy * 5.5);
    minimapCtx.closePath();
    minimapCtx.fillStyle = '#e62b2d';
    minimapCtx.fill();
    minimapCtx.lineWidth = 2.0;
    minimapCtx.strokeStyle = '#ffffff';
    minimapCtx.stroke();
  }
}

let aiFleet = null;
let allStates = [];
let aiStates = [];

function disposeGroup(obj) {
  if (!obj) return;
  obj.traverse((ch) => {
    if (ch.geometry && !ch.userData?.keepGeom) ch.geometry.dispose();
    if (ch.material) {
      const mats = Array.isArray(ch.material) ? ch.material : [ch.material];
      for (const m of mats) {
        if (m.map && m.map.isCanvasTexture) m.map.dispose();
      }
    }
  });
}

async function buildWorld() {
  const tDef = getTrackDef();
  const wDef = getWeatherDef();
  loadingFill.style.width = '18%';
  loadingStatus.textContent = `Loading ${tDef.name} (${wDef.label})…`;

  try {
    await Promise.all([loadWeatherHDRI(wDef), preloadCC0Models()]);
  } catch (err) {
    console.warn('Asset preload fallback:', err);
  }
  applyGraphicsAndWeather();
  updateCameraLabels();

  const oldTrack = scene.getObjectByName('track_world');
  if (oldTrack) {
    disposeGroup(oldTrack);
    scene.remove(oldTrack);
  }
  if (playerEntry) {
    scene.remove(playerEntry.rig.root);
  }
  if (aiFleet) { scene.remove(aiFleet.group); aiFleet = null; }
  cars.length = 0;
  allStates = [];
  aiStates = [];

  track = buildTrack(scene, isLowGfx, tDef, wDef);
  initMinimap(track);
  buildWeatherParticles();
  loadingFill.style.width = '48%';
  loadingStatus.textContent = `Loading F1 grid (${DRIVERS.length} cars)…`;

  const sp = wDef.sunPos;
  sunLight.position.set(sp[0], sp[1], sp[2]);

  const playerCfg = getResolvedPlayerCfg();
  const aiConfigs = DRIVERS.filter((d) => !d.isPlayer);
  const playerUrl = isLowGfx ? '/models/rb22_low.glb' : '/models/rb22.glb';

  const playerRig = await createF1CarRig(playerCfg, playerUrl, isLowGfx, mode === 'garage' ? false : wDef.isWet);
  const pSlot = track.gridSlots[playerCfg.gridSlot];
  const pState = createCarState(playerCfg, pSlot);
  resetCarToGrid(pState, pSlot, track);
  const isSunsetInit = wDef.id === 'sunset';
  playerRig.syncVisuals(pState, cameraMode, true, isSunsetInit);
  scene.add(playerRig.root);
  playerEntry = { cfg: playerCfg, state: pState, rig: playerRig };
  cars.push(playerEntry);
  allStates.push(pState);
  loadingFill.style.width = '78%';

  aiFleet = await createInstancedAIFleet(aiConfigs, isLowGfx, wDef.isWet);
  for (let i = 0; i < aiConfigs.length; i++) {
    const cfg = aiConfigs[i];
    const slot = track.gridSlots[cfg.gridSlot];
    const st = createCarState(cfg, slot);
    resetCarToGrid(st, slot, track);
    cars.push({ cfg, state: st, rig: null });
    allStates.push(st);
    aiStates.push(st);
  }
  aiFleet.syncFleet(aiStates, isSunsetInit);
  scene.add(aiFleet.group);
  syncGarageShowroom();

  // Precompile shaders & upload textures before countdown so frame 1 never stalls on mobile!
  try {
    renderer.compile(scene, camera);
  } catch (err) {
    console.warn('Shader precompile skipped:', err);
  }

  loadingFill.style.width = '100%';
  loadingStatus.textContent = 'Ready!';
  setTimeout(() => {
    loadingOverlay.classList.add('hidden');
    if (mode === 'menu') menuOverlay.classList.remove('hidden');
  }, 120);
}

// --- Authoritative e.touches Multi-Touch Engine (cached zero-gap zones, zero blur lag!) ---
const keys = new Set();
const touch = { left: false, right: false, gas: false, brake: false };
const screenTouchState = { left: false, right: false, gas: false, brake: false };
const TOUCH_BUTTONS = [
  { id: 'btn-steer-left', field: 'left' },
  { id: 'btn-steer-right', field: 'right' },
  { id: 'btn-gas', field: 'gas' },
  { id: 'btn-brake', field: 'brake' },
];
const btnActiveIds = new Map();
const btnEls = new Map();
const nonControlTouchIds = new Set();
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
  screenTouchState.left = false; screenTouchState.right = false; screenTouchState.gas = false; screenTouchState.brake = false;
  nonControlTouchIds.clear();
  for (const set of btnActiveIds.values()) set.clear();
  syncButtonStates();
}

let cachedRects = null;
function refreshControlRects() {
  const lEl = btnEls.get('btn-steer-left'), rEl = btnEls.get('btn-steer-right');
  const bEl = btnEls.get('btn-brake'), gEl = btnEls.get('btn-gas');
  if (!lEl || !rEl || !bEl || !gEl) return;
  const lr = lEl.getBoundingClientRect(), rr = rEl.getBoundingClientRect();
  const br = bEl.getBoundingClientRect(), gr = gEl.getBoundingClientRect();
  if (lr.width === 0 || gr.width === 0) return;
  cachedRects = {
    leftTop: Math.min(lr.top, rr.top) - 38,
    leftMaxX: rr.right + 32,
    leftMidX: (lr.right + rr.left) * 0.5,
    rightTop: Math.min(br.top, gr.top) - 38,
    rightMinX: br.left - 32,
    rightMidX: (br.right + gr.left) * 0.5,
    vw: window.innerWidth, vh: window.innerHeight,
  };
  controlRectsDirty = false;
}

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
  return Boolean(target?.closest?.('.hud-btn, .quick-btn, .modal-card, .screen-panel, #menu-overlay, #garage-overlay, #career-overlay, #stats-overlay, #track-select-overlay, #credits-overlay, input, a'));
}

// Track vertical swipe up/down on open screen area to cycle camera!
const swipeState = new Map(); // touchId -> { startX, startY, triggered }

function applyTouchSnapshot(e) {
  if (mode !== 'racing' && mode !== 'countdown') return;
  touchStats.events += 1;
  if (e.type === 'touchstart') {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      if (isNonControlTarget(t.target)) {
        nonControlTouchIds.add(t.identifier);
      } else {
        nonControlTouchIds.delete(t.identifier);
        if (!classifyTouchPoint(t.clientX, t.clientY)) {
          swipeState.set(t.identifier, { startX: t.clientX, startY: t.clientY, triggered: false });
        }
      }
    }
  } else if (e.type === 'touchmove') {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const t = e.changedTouches[i];
      const sw = swipeState.get(t.identifier);
      if (sw && !sw.triggered) {
        const dy = t.clientY - sw.startY;
        const dx = Math.abs(t.clientX - sw.startX);
        if (Math.abs(dy) >= 48 && Math.abs(dy) > dx * 1.35) {
          sw.triggered = true;
          cycleCamera();
        }
      }
    }
  }
  let controlTouches = 0, matchedTouches = 0;
  const next = { left: false, right: false, gas: false, brake: false };
  for (let i = 0; i < e.touches.length; i++) {
    const t = e.touches[i];
    if (nonControlTouchIds.has(t.identifier)) continue;
    const field = classifyTouchPoint(t.clientX, t.clientY);
    if (field) { next[field] = true; matchedTouches++; controlTouches++; }
    else if (t.target?.closest?.('.touch-btn')) {
      controlTouches++;
      const bid = t.target.closest('.touch-btn').id;
      if (bid === 'btn-steer-left') { next.left = true; matchedTouches++; }
      else if (bid === 'btn-steer-right') { next.right = true; matchedTouches++; }
      else if (bid === 'btn-brake') { next.brake = true; matchedTouches++; }
      else if (bid === 'btn-gas') { next.gas = true; matchedTouches++; }
    }
  }
  if (matchedTouches > touchStats.maxSimultaneous) touchStats.maxSimultaneous = matchedTouches;
  if (matchedTouches < controlTouches) touchStats.dropped += (controlTouches - matchedTouches);
  if (e.type === 'touchend' || e.type === 'touchcancel') {
    for (let i = 0; i < e.changedTouches.length; i++) {
      const id = e.changedTouches[i].identifier;
      nonControlTouchIds.delete(id);
      swipeState.delete(id);
    }
  }
  if ((controlTouches > 0 || !isNonControlTarget(e.target)) && e.cancelable) e.preventDefault();
  screenTouchState.left = next.left; screenTouchState.right = next.right;
  screenTouchState.gas = next.gas; screenTouchState.brake = next.brake;
  if (next.left || next.right || next.gas || next.brake) audio.unlock();
  syncButtonStates();
}

for (const { id } of TOUCH_BUTTONS) {
  const el = document.getElementById(id);
  if (!el) continue;
  btnEls.set(id, el);
  btnActiveIds.set(id, new Set());
  el.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' && e.isTrusted) return;
    e.preventDefault(); audio.unlock();
    const p = e.pointerType === 'touch' ? 'ps' : 'p';
    btnActiveIds.get(id).add(`${p}:${e.pointerId}`);
    if (e.pointerType !== 'touch') try { el.setPointerCapture(e.pointerId); } catch {}
    syncButtonStates();
  });
  const rel = (e) => {
    if (e.pointerType === 'touch' && e.isTrusted) return;
    const p = e.pointerType === 'touch' ? 'ps' : 'p';
    btnActiveIds.get(id).delete(`${p}:${e.pointerId}`);
    syncButtonStates();
  };
  el.addEventListener('pointerup', rel);
  el.addEventListener('pointercancel', rel);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}
for (const evt of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
  document.addEventListener(evt, applyTouchSnapshot, { capture: true, passive: false });
}
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });

let drsRequested = false;
function requestPlayerDrs() {
  audio.unlock();
  if (mode === 'racing' && playerEntry) {
    if (tryActivateDrs(playerEntry.state)) {
      audio.playDrsBeep(true);
    } else {
      drsRequested = true;
    }
  }
}

window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  if (!e.repeat) {
    if (e.code === 'KeyC') cycleCamera();
    else if (e.code === 'KeyE' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') requestPlayerDrs();
    else if (e.code === 'KeyP' || e.code === 'Escape') togglePause();
    else if (e.code === 'KeyR' && (mode === 'racing' || mode === 'paused')) resetPlayerToTrack();
    else if (e.code === 'Enter' && mode === 'menu') startRace();
  }
  audio.unlock();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => { keys.clear(); clearAllTouches(); });

function readPlayerInput() {
  const left = keys.has('KeyA') || keys.has('ArrowLeft') || touch.left;
  const right = keys.has('KeyD') || keys.has('ArrowRight') || touch.right;
  const gas = keys.has('KeyW') || keys.has('ArrowUp') || touch.gas;
  const brake = keys.has('KeyS') || keys.has('ArrowDown') || keys.has('Space') || touch.brake;
  const drs = drsRequested;
  drsRequested = false;
  setBtnVisual('btn-steer-left', left);
  setBtnVisual('btn-steer-right', right);
  setBtnVisual('btn-gas', gas);
  setBtnVisual('btn-brake', brake);
  return { steer: (right ? 1 : 0) - (left ? 1 : 0), throttle: gas ? 1 : 0, brake: brake ? 1 : 0, drs };
}

function resetPlayerToTrack() {
  if (!playerEntry || !track) return;
  const s = playerEntry.state, smp = track.samples[s.trackIdx];
  s.x = smp.pos.x; s.z = smp.pos.z; s.y = smp.pos.y;
  s.yaw = Math.atan2(smp.flatTan.x, smp.flatTan.z);
  s.vx = 0; s.vz = 0; s.speed = 0; s.steer = 0;
}

// --- Race Flow ---
function hideAllOverlays() {
  [
    menuOverlay, garageOverlay, careerOverlay, statsOverlay,
    trackSelectOverlay, setupOverlay, settingsOverlay,
    pauseOverlay, rewardModal, podiumOverlay, finishOverlay,
    confirmModal, creditsOverlay,
  ].forEach((el) => { if (el) el.classList.add('hidden'); });
  if (mode !== 'garage') syncGarageShowroom();
}

function openGarage() {
  hideAllOverlays();
  mode = 'garage';
  garageOrbitAngle = 0.72;
  renderLiveryChips();
  if (garageOverlay) garageOverlay.classList.remove('hidden');
  if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, 'chase', false, false);
  syncGarageShowroom();
}

function renderCareer() {
  const season = getSeasonSummary(profile);
  const el = (id) => document.getElementById(id);
  if (el('career-kpi-pts')) el('career-kpi-pts').textContent = String(season.totalPoints);
  if (el('career-kpi-rounds')) el('career-kpi-rounds').textContent = `${season.completedRounds}/${TRACKS.length}`;
  if (el('career-kpi-wins')) el('career-kpi-wins').textContent = String(profile.wins || 0);
  if (el('career-kpi-podiums')) el('career-kpi-podiums').textContent = String(profile.podiums || 0);
  if (el('career-kpi-trophies')) el('career-kpi-trophies').textContent = String(season.trophies);
  const grid = el('career-grid');
  if (!grid) return;
  grid.innerHTML = TRACKS.map((t, idx) => {
    const rec = profile.career[t.id];
    const done = rec && rec.races > 0;
    const posCls = done ? (rec.bestPos === 1 ? 'p1' : rec.bestPos === 2 ? 'p2' : rec.bestPos === 3 ? 'p3' : '') : '';
    return `
      <button type="button" class="career-card" data-track="${t.id}">
        <div class="career-card-top">
          <span class="round-pill">R${String(idx + 1).padStart(2, '0')}</span>
          <span class="pos-pill ${posCls}">${done ? `P${rec.bestPos}` : 'OPEN'}</span>
        </div>
        <div class="career-outline">${buildTrackOutlineSVG(t)}</div>
        <div class="track-card-head">
          ${buildFlagSVG(t.flag)}
          <div>
            <div class="track-card-title">${t.shortName}</div>
            <div class="track-card-sub">${t.city}</div>
          </div>
        </div>
        <div class="career-foot">
          <span>${done && rec.bestLap ? formatTime(rec.bestLap) : t.defaultWeather.toUpperCase()}</span>
          <span class="pts">${done ? `${rec.points} PTS` : 'RACE →'}</span>
        </div>
      </button>`;
  }).join('');
  grid.querySelectorAll('.career-card').forEach((btn) => {
    btn.addEventListener('click', async () => {
      selectedTrackId = btn.dataset.track;
      selectedWeatherId = getTrackDef().defaultWeather || 'sunny';
      try {
        localStorage.setItem('lumiere_track', selectedTrackId);
        localStorage.setItem('lumiere_weather', selectedWeatherId);
      } catch {}
      careerOverlay.classList.add('hidden');
      loadingOverlay.classList.remove('hidden');
      await buildWorld();
      updateSetupLabels();
      setupOverlay.classList.remove('hidden');
    });
  });
}

function openCareer() {
  hideAllOverlays();
  renderCareer();
  if (careerOverlay) careerOverlay.classList.remove('hidden');
}

function renderStats() {
  const el = (id) => document.getElementById(id);
  const lvl = getLevelInfo(profile.xp);
  if (el('stats-kpi-races')) el('stats-kpi-races').textContent = String(profile.races || 0);
  if (el('stats-kpi-wins')) el('stats-kpi-wins').textContent = `${profile.wins || 0} / ${profile.podiums || 0}`;
  if (el('stats-kpi-speed')) el('stats-kpi-speed').textContent = `${profile.topSpeedKmh || 0} KM/H`;
  if (el('stats-kpi-laps')) el('stats-kpi-laps').textContent = String(profile.totalLaps || 0);
  if (el('stats-lvl-badge')) el('stats-lvl-badge').textContent = `LVL ${lvl.level}`;
  if (el('stats-xp-bar')) el('stats-xp-bar').style.width = `${lvl.pct}%`;
  if (el('stats-xp-label')) el('stats-xp-label').textContent = `${lvl.xpInLevel} / ${lvl.xpNeed} XP`;

  if (el('stats-medals')) {
    el('stats-medals').innerHTML = MEDAL_DEFS.map((m) =>
      `<div class="medal-chip${profile.medals.includes(m.id) ? ' unlocked' : ''}"><strong>${m.label}</strong><span>${m.desc}</span></div>`
    ).join('');
  }
  if (el('stats-history')) {
    el('stats-history').innerHTML = profile.history.length
      ? profile.history.map((h) => `
          <div class="history-card">
            <span class="h-pos ${h.pos === 1 ? 'p1' : ''}">P${h.pos}</span>
            <div><strong>${h.trackName}</strong><small>${String(h.weatherId || 'sunny').toUpperCase()} · ${h.laps}L · ${h.topKmh} km/h</small></div>
            <span>${h.bestLap ? formatTime(h.bestLap) : '—'}</span>
            <span class="history-pts">+${h.pts} PTS</span>
          </div>`).join('')
      : '<div class="empty-state">Complete a race to log your history.</div>';
  }
  if (el('stats-bests')) {
    const entries = Object.entries(profile.bestLaps || {}).sort((a, b) => a[1] - b[1]);
    el('stats-bests').innerHTML = entries.length
      ? entries.map(([tid, sec]) => {
          const td = TRACKS.find((t) => t.id === tid);
          return `<div class="best-row"><span>${td ? td.shortName : tid}</span><span>${formatTime(sec)}</span></div>`;
        }).join('')
      : '<div class="empty-state">No personal best laps recorded yet.</div>';
  }
}

function openStats() {
  hideAllOverlays();
  renderStats();
  if (statsOverlay) statsOverlay.classList.remove('hidden');
}

function openSettingsTab(tab = 'controls') {
  if (settingsOverlay) settingsOverlay.classList.remove('hidden');
  document.querySelectorAll('.settings-tab').forEach((b) => b.classList.toggle('active', b.dataset.stab === tab));
  document.querySelectorAll('.settings-pane').forEach((p) => p.classList.toggle('hidden', p.dataset.spane !== tab));
  if (settingAudioEngine) {
    settingAudioEngine.textContent = audio.samplesLoaded > 0
      ? `${audio.samplesLoaded} stereo WAV samples loaded`
      : 'Web Audio procedural synth active';
  }
  updateProfileUI();
}

function openConfirmModal(title, body, onConfirm) {
  const tEl = document.getElementById('confirm-title');
  const bEl = document.getElementById('confirm-body');
  if (tEl) tEl.textContent = title;
  if (bEl) bEl.textContent = body;
  confirmAction = onConfirm;
  if (confirmModal) confirmModal.classList.remove('hidden');
}

function startRace() {
  audio.unlock();
  raceTime = 0; countdownTimer = 0; lastBeepLight = 0; autoPilotTest = false;
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    resetCarToGrid(c.state, track.gridSlots[c.cfg.gridSlot], track);
    c.state.aiState = null;
  }
  const isSunset = selectedWeatherId === 'sunset';
  if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, cameraMode, true, isSunset);
  if (aiFleet) aiFleet.syncFleet(aiStates, isSunset);
  hideAllOverlays();
  hud.classList.remove('hidden');
  startLightsEl.classList.remove('hidden');
  lightBulbs.forEach((b) => { b.className = 'light-bulb'; });
  startLightsLabel.textContent = 'LIGHTS';
  controlRectsDirty = true;
  mode = 'countdown';
}

function cycleCamera() {
  cameraMode = CAMERA_MODES[(CAMERA_MODES.indexOf(cameraMode) + 1) % CAMERA_MODES.length];
  updateCameraLabels();
  if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, cameraMode, true, selectedWeatherId === 'sunset');
}

async function toggleGraphics() {
  isLowGfx = !isLowGfx;
  const wasSettingsOpen = !settingsOverlay.classList.contains('hidden');
  loadingOverlay.classList.remove('hidden');
  await buildWorld();
  if (mode === 'paused') { pauseOverlay.classList.remove('hidden'); hud.classList.remove('hidden'); }
  else if (mode === 'racing' || mode === 'countdown') hud.classList.remove('hidden');
  if (wasSettingsOpen) settingsOverlay.classList.remove('hidden');
}

function toggleAudio() {
  audio.unlock();
  audio.setEnabled(!audio.enabled);
  const lbl = audio.enabled ? 'On' : 'Off';
  if (pauseAudioLabel) pauseAudioLabel.textContent = lbl;
  if (settingAudioLabel) settingAudioLabel.textContent = lbl;
}

function toggleFpsCounter() {
  showFps = !showFps;
  try { localStorage.setItem('lumiere_show_fps', showFps ? '1' : '0'); } catch {}
  applyFpsVisibility();
}

function toggleSpeedLines() {
  showSpeedLines = !showSpeedLines;
  try { localStorage.setItem('lumiere_speed_lines', showSpeedLines ? '1' : '0'); } catch {}
  applyFpsVisibility();
}

function togglePause() {
  if (mode === 'racing') {
    mode = 'paused';
    const rank = getRaceStandings().findIndex((e) => e.cfg.isPlayer) + 1;
    if (pausePosLabel) pausePosLabel.textContent = `P${rank}/${DRIVERS.length}`;
    if (pauseLapLabel && playerEntry) pauseLapLabel.textContent = `${Math.min(raceLaps, playerEntry.state.lap)}/${raceLaps}`;
    if (pauseBestLap && playerEntry) {
      pauseBestLap.textContent = playerEntry.state.bestLapTime ? formatTime(playerEntry.state.bestLapTime) : '—';
    }
    pauseOverlay.classList.remove('hidden');
    audio.update(0, 0, false);
  } else if (mode === 'paused') {
    mode = 'racing';
    settingsOverlay.classList.add('hidden');
    confirmModal.classList.add('hidden');
    pauseOverlay.classList.add('hidden');
  }
}

function returnToMenu() {
  mode = 'menu'; autoPilotTest = false;
  hideAllOverlays();
  hud.classList.add('hidden'); startLightsEl.classList.add('hidden');
  updateSetupLabels();
  menuOverlay.classList.remove('hidden'); audio.update(0, 0, false);
  for (let i = 0; i < cars.length; i++) {
    resetCarToGrid(cars[i].state, track.gridSlots[cars[i].cfg.gridSlot], track);
  }
  const isSunset = selectedWeatherId === 'sunset';
  if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, 'chase', false, isSunset);
  if (aiFleet) aiFleet.syncFleet(aiStates, isSunset);
}

function formatTime(sec) {
  if (sec === null || !Number.isFinite(sec)) return '--:--.-';
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60), d = Math.floor((sec * 10) % 10);
  return `${m}:${String(s).padStart(2, '0')}.${d}`;
}

const standingsBuf = [];
function getRaceStandings() {
  standingsBuf.length = cars.length;
  for (let i = 0; i < cars.length; i++) standingsBuf[i] = cars[i];
  standingsBuf.sort((a, b) => {
    if (a.state.finished && b.state.finished) return a.state.finishTime - b.state.finishTime;
    if (a.state.finished) return -1;
    if (b.state.finished) return 1;
    return b.state.progress - a.state.progress;
  });
  return standingsBuf;
}

function getCardStripeHex(cfg) {
  const p = cfg.paint ?? 0xe62b2d;
  const r = (p >> 16) & 255, g = (p >> 8) & 255, b = p & 255;
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const useCol = luma < 45 && cfg.accent != null ? cfg.accent : p;
  return `#${useCol.toString(16).padStart(6, '0')}`;
}

function populateFinishTable(sorted) {
  const playerPos = sorted.findIndex((e) => e.cfg.isPlayer) + 1;
  document.getElementById('finish-pos').textContent = `P${playerPos}`;
  if (finishTrackLabel) finishTrackLabel.textContent = `${getTrackDef().name.toUpperCase()} · ${getWeatherDef().label.toUpperCase()}`;
  if (finishBestLap && playerEntry) {
    finishBestLap.textContent = playerEntry.state.bestLapTime
      ? `Best Lap: ${formatTime(playerEntry.state.bestLapTime)}`
      : 'Best Lap: —';
  }
  document.getElementById('finish-results').innerHTML = sorted.map((e, i) => {
    const avg = e.state.avgSpeedSamples > 0 ? e.state.avgSpeedAccum / e.state.avgSpeedSamples : 0;
    const tStr = e.state.finished ? formatTime(e.state.finishTime) : `Lap ${e.state.lap}`;
    const bStr = e.state.bestLapTime ? formatTime(e.state.bestLapTime) : '—';
    const col = getCardStripeHex(e.cfg);
    const pts = F1_POINTS[i] || 0;
    return `<div class="result-row ${e.cfg.isPlayer ? 'is-player' : ''}">` +
      `<strong>P${i + 1}</strong>` +
      `<span class="res-driver"><span class="res-swatch" style="background:${col}"></span>${e.cfg.name}</span>` +
      `<span>${Math.round(e.state.topSpeedKmh)}/${Math.round(avg)}</span>` +
      `<span>${bStr}</span><span>${tStr}</span><span class="res-pts">${pts ? `+${pts}` : '—'}</span></div>`;
  }).join('');
}

function showPodium() {
  const sorted = getRaceStandings();
  const top3 = [sorted[1], sorted[0], sorted[2]].filter(Boolean); // visual order: P2 left, P1 center, P3 right
  const ranks = [2, 1, 3];
  const tLabel = document.getElementById('podium-track-label');
  if (tLabel) tLabel.textContent = `${getTrackDef().shortName} Grand Prix`;
  const stepsEl = document.getElementById('podium-steps');
  if (stepsEl) {
    stepsEl.innerHTML = top3.map((e, idx) => {
      const rank = ranks[idx];
      const col = getCardStripeHex(e.cfg);
      const timeStr = e.state.finished ? formatTime(e.state.finishTime) : `Best ${e.state.bestLapTime ? formatTime(e.state.bestLapTime) : '—'}`;
      return `
        <div class="podium-step step-${rank}${e.cfg.isPlayer ? ' is-player' : ''}">
          <div class="podium-bar" style="background:${col}"></div>
          <div class="podium-body">
            <div class="podium-rank">P${rank}</div>
            <div class="podium-driver">${e.cfg.name}</div>
            <div class="podium-time">${timeStr}</div>
            <div class="podium-pts">+${F1_POINTS[rank - 1] || 0} PTS</div>
          </div>
        </div>`;
    }).join('');
  }
  hideAllOverlays();
  if (podiumOverlay) podiumOverlay.classList.remove('hidden');
}

function showRewardModal(reward) {
  const el = (id) => document.getElementById(id);
  if (el('reward-pos-badge')) el('reward-pos-badge').textContent = `P${reward.pos}`;
  if (el('reward-title')) el('reward-title').textContent = reward.pos === 1 ? 'Grand Prix Winner!' : reward.pos <= 3 ? 'Podium Finish!' : 'Race Complete';
  if (el('reward-subtitle')) el('reward-subtitle').textContent = `${getTrackDef().shortName} · ${getWeatherDef().label} · ${raceLaps} Laps`;
  if (el('reward-pts')) el('reward-pts').textContent = `+${reward.pts}`;
  if (el('reward-xp')) el('reward-xp').textContent = `+${reward.xpGain}`;
  if (el('reward-lvl-label')) el('reward-lvl-label').textContent = `LVL ${reward.levelInfo.level}`;
  if (el('reward-xp-bar')) el('reward-xp-bar').style.width = `${reward.levelInfo.pct}%`;
  if (el('reward-badges')) {
    const badges = [];
    if (reward.leveledUp) badges.push(`<span class="reward-pill gold">LEVEL UP &rarr; LVL ${reward.levelInfo.level}</span>`);
    if (reward.newBestLap) badges.push('<span class="reward-pill">NEW PERSONAL BEST</span>');
    reward.newMedals.forEach((m) => badges.push(`<span class="reward-pill gold">MEDAL: ${m.label}</span>`));
    el('reward-badges').innerHTML = badges.join('') || '<span class="reward-pill">RACE RECORDED</span>';
  }
  hideAllOverlays();
  if (rewardModal) rewardModal.classList.remove('hidden');
}

function showFinish(skipReward = false) {
  mode = 'finished'; startLightsEl.classList.add('hidden'); hud.classList.add('hidden'); audio.update(0, 0, false);
  const sorted = getRaceStandings();
  const playerPos = sorted.findIndex((e) => e.cfg.isPlayer) + 1;
  populateFinishTable(sorted);
  if (!skipReward) {
    lastRaceReward = recordRaceResult(profile, {
      trackId: selectedTrackId,
      trackName: getTrackDef().shortName,
      weatherId: selectedWeatherId,
      pos: playerPos,
      laps: raceLaps,
      bestLap: playerEntry?.state?.bestLapTime || null,
      topKmh: playerEntry?.state?.topSpeedKmh || 0,
      raceTime,
    });
    updateProfileUI();
    showRewardModal(lastRaceReward);
  } else {
    hideAllOverlays();
    finishOverlay.classList.remove('hidden');
  }
}

// Garage interactive drag-to-orbit on open showcase canvas
if (garageOverlay) {
  garageOverlay.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .garage-bottom-dock, .garage-top')) return;
    garageDragging = true;
    garageLastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!garageDragging || mode !== 'garage') return;
    const dx = e.clientX - garageLastX;
    garageLastX = e.clientX;
    garageOrbitAngle -= dx * 0.011;
  });
  window.addEventListener('pointerup', () => { garageDragging = false; });
}

// Event bindings
document.getElementById('btn-play').addEventListener('click', startRace);
document.getElementById('btn-menu-garage').addEventListener('click', openGarage);
document.getElementById('btn-garage-back').addEventListener('click', returnToMenu);
document.getElementById('btn-garage-race').addEventListener('click', startRace);
document.getElementById('btn-menu-career').addEventListener('click', openCareer);
document.getElementById('btn-career-close').addEventListener('click', returnToMenu);
document.getElementById('btn-career-reset').addEventListener('click', () => {
  openConfirmModal('Reset Season?', 'This clears your 24-round championship points and trophies.', () => {
    resetCareer(profile);
    renderCareer();
    updateProfileUI();
  });
});
document.getElementById('btn-menu-profile').addEventListener('click', openStats);
document.getElementById('btn-menu-stats').addEventListener('click', openStats);
document.getElementById('btn-stats-close').addEventListener('click', returnToMenu);
document.getElementById('menu-event-card').addEventListener('click', () => { updateSetupLabels(); setupOverlay.classList.remove('hidden'); });
document.getElementById('btn-menu-tracks').addEventListener('click', () => { renderTrackCards(); trackSelectOverlay.classList.remove('hidden'); });
document.getElementById('btn-tracks-close').addEventListener('click', () => trackSelectOverlay.classList.add('hidden'));
document.querySelectorAll('#track-region-tabs .filter-tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeTrackRegion = btn.dataset.region;
    document.querySelectorAll('#track-region-tabs .filter-tab').forEach((b) => b.classList.toggle('active', b === btn));
    renderTrackCards();
  });
});
document.getElementById('btn-menu-setup').addEventListener('click', () => { updateSetupLabels(); setupOverlay.classList.remove('hidden'); });
document.getElementById('btn-setup-close').addEventListener('click', () => setupOverlay.classList.add('hidden'));
document.getElementById('btn-setup-change-track').addEventListener('click', () => { setupOverlay.classList.add('hidden'); renderTrackCards(); trackSelectOverlay.classList.remove('hidden'); });
document.getElementById('btn-setup-garage').addEventListener('click', openGarage);
document.getElementById('btn-setup-start').addEventListener('click', startRace);
if (btnSetupCam) btnSetupCam.addEventListener('click', cycleCamera);
document.querySelectorAll('.weather-card').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const wId = btn.dataset.weather;
    if (wId === selectedWeatherId) return;
    selectedWeatherId = wId;
    try { localStorage.setItem('lumiere_weather', wId); } catch {}
    loadingOverlay.classList.remove('hidden');
    await buildWorld();
    if (mode === 'menu') setupOverlay.classList.remove('hidden');
  });
});
document.querySelectorAll('.lap-chip').forEach((btn) => {
  btn.addEventListener('click', () => {
    const val = parseInt(btn.dataset.laps, 10);
    if (![1, 3, 5, 10].includes(val)) return;
    raceLaps = val;
    try { localStorage.setItem('lumiere_laps', String(raceLaps)); } catch {}
    updateSetupLabels();
  });
});
document.getElementById('btn-menu-settings').addEventListener('click', () => openSettingsTab('controls'));
document.getElementById('btn-settings-close').addEventListener('click', () => settingsOverlay.classList.add('hidden'));
document.querySelectorAll('.settings-tab').forEach((btn) => {
  btn.addEventListener('click', () => openSettingsTab(btn.dataset.stab));
});
document.getElementById('btn-setting-gfx').addEventListener('click', toggleGraphics);
document.getElementById('btn-setting-cam').addEventListener('click', cycleCamera);
document.getElementById('btn-setting-audio').addEventListener('click', toggleAudio);
document.getElementById('btn-setting-fps').addEventListener('click', toggleFpsCounter);
document.getElementById('btn-setting-speedlines').addEventListener('click', toggleSpeedLines);
document.getElementById('btn-save-driver').addEventListener('click', () => {
  const raw = (driverNameInput?.value || '').trim().toUpperCase().slice(0, 14);
  if (raw) {
    profile.name = raw;
    saveProfile(profile);
    updateProfileUI();
    if (playerEntry) playerEntry.cfg.name = `${profile.name} (#${profile.number})`;
  }
});
document.getElementById('btn-settings-credits').addEventListener('click', () => creditsOverlay.classList.remove('hidden'));
document.getElementById('btn-reset-career').addEventListener('click', () => {
  openConfirmModal('Reset Career Progress?', 'Clears all 2027 round points and best positions.', () => {
    resetCareer(profile);
    updateProfileUI();
  });
});
document.getElementById('btn-clear-stats').addEventListener('click', () => {
  openConfirmModal('Clear All Driver Stats?', 'Removes XP, medals, race history, and personal bests.', () => {
    clearAllStats(profile);
    updateProfileUI();
    updateSetupLabels();
  });
});
document.getElementById('btn-menu-credits').addEventListener('click', () => creditsOverlay.classList.remove('hidden'));
document.getElementById('btn-credits-close').addEventListener('click', () => creditsOverlay.classList.add('hidden'));

document.getElementById('btn-confirm-cancel').addEventListener('click', () => {
  confirmAction = null;
  confirmModal.classList.add('hidden');
});
document.getElementById('btn-confirm-ok').addEventListener('click', () => {
  const fn = confirmAction;
  confirmAction = null;
  confirmModal.classList.add('hidden');
  if (typeof fn === 'function') fn();
});

document.getElementById('btn-reward-continue').addEventListener('click', showPodium);
document.getElementById('btn-podium-results').addEventListener('click', () => { hideAllOverlays(); finishOverlay.classList.remove('hidden'); });
document.getElementById('btn-podium-restart').addEventListener('click', startRace);
document.getElementById('btn-podium-menu').addEventListener('click', returnToMenu);
document.getElementById('btn-finish-podium').addEventListener('click', showPodium);

// Instant multi-touch CAM & DRS buttons next to GAS (fires on touchstart without dropping held GAS + STEER!)
function bindQuickTap(id, handler) {
  const el = document.getElementById(id);
  if (!el) return;
  let lastTouchMs = 0;
  el.addEventListener('touchstart', (e) => {
    e.preventDefault();
    e.stopPropagation();
    lastTouchMs = performance.now();
    el.classList.add('pressed');
    handler();
  }, { passive: false });
  el.addEventListener('touchend', () => el.classList.remove('pressed'));
  el.addEventListener('touchcancel', () => el.classList.remove('pressed'));
  el.addEventListener('click', (e) => {
    if (performance.now() - lastTouchMs < 400) return;
    e.preventDefault();
    handler();
  });
}
bindQuickTap('btn-cam', cycleCamera);
bindQuickTap('btn-drs', requestPlayerDrs);

document.getElementById('btn-pause').addEventListener('click', togglePause);
document.getElementById('btn-resume').addEventListener('click', togglePause);
document.getElementById('btn-pause-settings').addEventListener('click', () => openSettingsTab('controls'));
document.getElementById('btn-pause-cam').addEventListener('click', cycleCamera);
document.getElementById('btn-restart').addEventListener('click', startRace);
document.getElementById('btn-pause-menu').addEventListener('click', () => {
  openConfirmModal('Quit to Main Menu?', 'Current race progress will be lost.', returnToMenu);
});
document.getElementById('btn-finish-restart').addEventListener('click', startRace);
document.getElementById('btn-finish-menu').addEventListener('click', returnToMenu);

if (steerSensSlider) steerSensSlider.addEventListener('input', () => {
  steerSensitivity = Math.max(0.6, Math.min(2.0, parseFloat(steerSensSlider.value) || 1.0));
  if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
  try { localStorage.setItem('lumiere_steer_sens', String(steerSensitivity)); } catch {}
});
if (btnSizeSlider) btnSizeSlider.addEventListener('input', () => {
  applyButtonScale(parseFloat(btnSizeSlider.value) || 1.0);
  try { localStorage.setItem('lumiere_btn_size', String(buttonScale)); } catch {}
});
if (volumeSlider) volumeSlider.addEventListener('input', () => {
  audioVolume = Math.max(0, Math.min(1, parseFloat(volumeSlider.value) || 0));
  audio.setVolume(audioVolume);
  if (volumeValue) volumeValue.textContent = `${Math.round(audioVolume * 100)}%`;
  try { localStorage.setItem('lumiere_volume', String(audioVolume)); } catch {}
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  lastCameraFov = camera.fov;
  controlRectsDirty = true;
  applyGraphicsAndWeather();
});

// --- Camera positioning (bigger, closer heroic F1 framing!) ---
const chaseCamPos = new THREE.Vector3(), chaseLookAt = new THREE.Vector3();
const desiredCamPos = new THREE.Vector3(), desiredLookAt = new THREE.Vector3();
let camInit = false;
let chaseYaw = 0;
let chaseSwing = 0;
const _camQs = { sample: null, idx: 0, y: 0, lateral: 0, absLat: 0, dist: 0, surface: 'asphalt', maxBarrierOffset: 15.85 };
let customCamOverride = null; // used strictly for inspection/close-up screenshots

function setCamFov(targetFov) {
  if (Math.abs(targetFov - lastCameraFov) > 0.15) {
    camera.fov = targetFov;
    camera.updateProjectionMatrix();
    lastCameraFov = targetFov;
  }
}

function updateCamera(dt) {
  if (!playerEntry) return;
  if (customCamOverride) {
    setCamFov(customCamOverride.fov || 46);
    camera.position.set(customCamOverride.px, customCamOverride.py, customCamOverride.pz);
    camera.lookAt(customCamOverride.lx, customCamOverride.ly, customCamOverride.lz);
    return;
  }
  const p = playerEntry.state;
  if (mode === 'menu') {
    menuOrbitAngle += dt * 0.22;
    setCamFov(40);
    // Dramatic hero 3/4 framing keeping the live F1 car large and unobstructed in center
    camera.position.set(p.x + Math.sin(menuOrbitAngle) * 5.2, p.y + 1.48 + Math.sin(menuOrbitAngle * 0.7) * 0.14, p.z + Math.cos(menuOrbitAngle) * 5.2);
    camera.lookAt(p.x, p.y + 0.42, p.z + 0.25);
    camInit = false;
    return;
  }
  if (mode === 'garage') {
    if (!garageDragging) garageOrbitAngle += dt * 0.16;
    setCamFov(40);
    // Wide studio 3/4 hero view: ENTIRE car (front wing to rear wing) framed above bottom 6x2 livery dock!
    camera.position.set(p.x + Math.sin(garageOrbitAngle) * 7.4, p.y + 1.72, p.z + Math.cos(garageOrbitAngle) * 7.4);
    camera.lookAt(p.x, p.y + 0.12, p.z + 0.06);
    camInit = false;
    return;
  }
  const sinY = Math.sin(p.yaw), cosY = Math.cos(p.yaw);
  const lx = cosY, lz = -sinY;
  const speedRatio = Math.min(1, Math.max(0, (Math.abs(p.speed) * 3.6 - 140) / 185));
  const vibAmp = speedRatio * speedRatio * 0.0045;
  const kerbAmp = p.surface === 'kerb' ? 0.011 : p.surface === 'gravel' || p.surface === 'grass' ? 0.015 : 0;
  const tSec = performance.now() * 0.001;
  const shakeX = Math.sin(tSec * 58) * vibAmp + (kerbAmp > 0 ? Math.sin(tSec * 39) * kerbAmp * 0.45 : 0);
  const shakeY = (p.suspBounce || 0) * 0.52 + Math.cos(tSec * 71) * vibAmp + (kerbAmp > 0 ? Math.cos(tSec * 46) * kerbAmp : 0);
  const rPitch = p.roadPitch || 0;
  const sinP = Math.sin(rPitch);

  // Subtle zero-cost cockpit visibility boost so trackside walls, kerbs & wheel stay bright!
  hemiLight.intensity = baseWeatherHemiInt + (cameraMode === 'cockpit' ? 0.48 : 0);

  if (cameraMode === 'cockpit') {
    setCamFov(78 + Math.min(9, Math.max(0, p.speed * 0.095)));
    const eyeY = p.y + 1.19 + shakeY;
    camera.position.set(p.x + lx * shakeX, eyeY, p.z + lz * shakeX);
    const lookX = shakeX * 0.5 - p.steer * 0.65;
    camera.lookAt(
      p.x + sinY * 15.0 + lx * lookX,
      p.y + 0.65 + shakeY * 0.35 - sinP * 15.0,
      p.z + cosY * 15.0 + lz * lookX
    );
    camera.rotateZ((p.visualRoll + (p.suspRoll || 0)) * 0.28);
    camInit = false;
    return;
  }
  if (cameraMode === 'tcam') {
    setCamFov(66 + Math.min(9, Math.max(0, p.speed * 0.09)));
    camera.position.set(p.x - sinY * 0.35 + lx * shakeX * 0.6, p.y + 1.32 + shakeY * 0.5, p.z - cosY * 0.35 + lz * shakeX * 0.6);
    camera.lookAt(
      p.x + sinY * 16.0 - lx * p.steer * 0.4,
      p.y + 0.70 - sinP * 16.0,
      p.z + cosY * 16.0 - lz * p.steer * 0.4
    );
    camInit = false;
    return;
  }
  // Pro racing third-person chase camera:
  // smooth follow, slight high-speed pull-back, gentle corner swing, zero jitter, barrier/ground anti-clip!
  const fwdSpd = Math.max(0, Math.abs(p.speed));
  const spd01 = Math.min(1, fwdSpd / CAR_SPEC.maxSpeed);
  const boostFov = (p.drsActive ? 3.2 : 0) + (p.slipstream || 0) * 1.8;
  const targetFov = 54 + spd01 * 12.5 + boostFov; // smoothly widens 54° -> 66.5° (+DRS/TOW punch!)
  setCamFov(camera.fov + (targetFov - camera.fov) * (1 - Math.exp(-6.5 * dt)));

  const camDist = 5.15 + spd01 * 1.15 + (p.drsActive ? 0.25 : 0); // subtle pull-back at high speed
  const camHeight = 2.18 + spd01 * 0.24 - Math.max(0, -(p.longG || 0)) * 0.025;
  const targetSwing = Math.max(-0.55, Math.min(0.55, (p.yawRate || 0) * 0.28 + p.steer * 0.16));
  chaseSwing += (targetSwing - chaseSwing) * (1 - Math.exp(-7.5 * dt));

  if (!camInit) {
    chaseYaw = p.yaw;
    chaseSwing = 0;
  } else {
    let dYaw = p.yaw - chaseYaw;
    while (dYaw > Math.PI) dYaw -= Math.PI * 2;
    while (dYaw < -Math.PI) dYaw += Math.PI * 2;
    chaseYaw += dYaw * (1 - Math.exp(-9.0 * dt));
  }
  const cSin = Math.sin(chaseYaw), cCos = Math.cos(chaseYaw);
  const cLx = cCos, cLz = -cSin;
  // Gentle swing toward outside of turn reveals the apex ahead without losing the car
  desiredCamPos.set(
    p.x - cSin * camDist + cLx * chaseSwing,
    p.y + camHeight + (p.suspBounce || 0) * 0.20,
    p.z - cCos * camDist + cLz * chaseSwing
  );
  // Look well ahead along the car's line so the road & upcoming landmark are NEVER hidden!
  desiredLookAt.set(
    p.x + sinY * (11.5 + spd01 * 3.5) - lx * chaseSwing * 0.25,
    p.y + 1.12 - sinP * 11.5,
    p.z + cosY * (11.5 + spd01 * 3.5) - lz * chaseSwing * 0.25
  );
  if (!camInit) {
    chaseCamPos.copy(desiredCamPos);
    chaseLookAt.copy(desiredLookAt);
    camInit = true;
  } else {
    const smPos = 1 - Math.exp(-12.5 * dt);
    const smLook = 1 - Math.exp(-15.0 * dt);
    chaseCamPos.lerp(desiredCamPos, smPos);
    chaseLookAt.lerp(desiredLookAt, smLook);
  }
  // Keep camera strictly inside barriers and above ground/kerb surface (zero wall/ground clipping!)
  if (track) {
    const cQs = track.querySurface(chaseCamPos.x, chaseCamPos.z, p.trackIdx, p.y, _camQs);
    const camMaxLat = cQs.maxBarrierOffset - 0.95;
    if (Math.abs(cQs.lateral) > camMaxLat) {
      const side = Math.sign(cQs.lateral);
      const excess = Math.abs(cQs.lateral) - camMaxLat;
      chaseCamPos.x -= cQs.sample.left.x * side * excess;
      chaseCamPos.z -= cQs.sample.left.z * side * excess;
    }
    const minCamY = cQs.y + 1.15;
    if (chaseCamPos.y < minCamY) chaseCamPos.y = minCamY;
  }
  camera.position.copy(chaseCamPos);
  camera.lookAt(chaseLookAt);
}

// --- HUD Update (dirty-checked strings -> zero unnecessary layout thrash!) ---
let lastHudUpdate = 0;
let lastSpeedStr = '', lastGearStr = '', lastGasPct = -1, lastBrakePct = -1, lastWrongWay = false;
let lastDrsCls = '', lastDrsTxt = '';
let prevPlayerDrs = false;
let fpsSum = 0, fpsSamples = 0;
function updateHUD(now) {
  if (!playerEntry || mode === 'menu') return;
  const p = playerEntry.state;
  const spStr = String(Math.round(Math.max(0, Math.abs(p.speed) * 3.6)));
  if (spStr !== lastSpeedStr) { hudSpeed.textContent = spStr; lastSpeedStr = spStr; }
  const gStr = speedToGear(p.speed);
  if (gStr !== lastGearStr) { hudGear.textContent = gStr; lastGearStr = gStr; }
  const gp = Math.round(p.throttle * 100);
  if (gp !== lastGasPct) { barGas.style.height = `${gp}%`; lastGasPct = gp; }
  const bp = Math.round(p.brake * 100);
  if (bp !== lastBrakePct) { barBrake.style.height = `${bp}%`; lastBrakePct = bp; }
  if (barSteer) {
    const pct = Math.min(50, Math.abs(p.steer) * 50);
    barSteer.style.width = `${pct.toFixed(1)}%`;
    barSteer.style.left = p.steer < 0 ? `${(50 - pct).toFixed(1)}%` : '50%';
  }

  // 15-LED F1 steering-wheel RPM shift light strip
  if (hudRpmSpans.length === 15) {
    const rpmNow = p.rpm || CAR_SPEC.idleRpm;
    const rpmFrac = Math.max(0, Math.min(1, (rpmNow - 6800) / (CAR_SPEC.shiftRpm - 6800)));
    const lit = rpmFrac <= 0 ? 0 : Math.min(15, Math.ceil(rpmFrac * 15));
    const flashing = rpmNow >= CAR_SPEC.shiftRpm && (Math.floor(now / 65) % 2 === 0);
    for (let i = 0; i < 15; i++) {
      hudRpmSpans[i].className = flashing ? 'on-flash' : i < lit ? (i < 5 ? 'on-g' : i < 10 ? 'on-r' : 'on-b') : '';
    }
  }
  const inTow = (p.slipstream || 0) > 0.22;
  if (hudTowBadge) hudTowBadge.classList.toggle('hidden', !inTow);
  if (hudTyreDot) {
    const tt = p.tyreTemp || 82;
    const tCol = tt < 86 ? '#38bdf8' : tt <= 112 ? '#22c55e' : '#f97316';
    hudTyreDot.style.background = tCol;
    hudTyreDot.style.boxShadow = `0 0 6px ${tCol}`;
  }
  if (hudGDot) {
    const gx = Math.max(-10, Math.min(10, -(p.latG || 0) * 1.8));
    const gy = Math.max(-10, Math.min(10, -(p.longG || 0) * 1.8));
    hudGDot.style.transform = `translate(${gx.toFixed(1)}px, ${gy.toFixed(1)}px)`;
  }
  if (speedLinesEl) {
    if (!showSpeedLines || mode !== 'racing') {
      speedLinesEl.style.opacity = '0';
    } else {
      const kmhLive = Math.abs(p.speed) * 3.6;
      const slAlpha = kmhLive > 220 ? Math.min(0.62, ((kmhLive - 220) / 115) * 0.48 + (p.drsActive ? 0.14 : 0) + (inTow ? 0.08 : 0)) : 0;
      speedLinesEl.style.opacity = slAlpha.toFixed(2);
    }
  }

  // DRS HUD badge & thumb button state
  let drsCls = 'drs-off', drsTxt = 'DRS';
  if (p.drsActive) { drsCls = 'drs-active'; drsTxt = `DRS ${p.drsTimer.toFixed(1)}s`; }
  else if (p.drsCooldownTimer > 0) { drsCls = 'drs-cool'; drsTxt = `${Math.ceil(p.drsCooldownTimer)}s`; }
  else if (p.drsReady) { drsCls = 'drs-ready'; drsTxt = 'DRS'; }
  if (drsCls !== lastDrsCls || drsTxt !== lastDrsTxt) {
    lastDrsCls = drsCls; lastDrsTxt = drsTxt;
    if (hudDrsBadge) { hudDrsBadge.className = `drs-badge ${drsCls}`; hudDrsBadge.textContent = drsTxt; }
    if (btnDrs) { btnDrs.className = `quick-btn drs-quick-btn ${drsCls}`; btnDrs.textContent = p.drsActive ? 'OPEN' : p.drsCooldownTimer > 0 ? drsTxt : 'DRS'; }
  }

  if (p.wrongWay !== lastWrongWay) {
    hudWrongWay.classList.toggle('hidden', !p.wrongWay);
    lastWrongWay = p.wrongWay;
  }
  if (now - lastHudUpdate > 110) {
    lastHudUpdate = now;
    const rank = getRaceStandings().findIndex((e) => e.cfg.isPlayer) + 1;
    hudPos.innerHTML = `P${rank}<span class="hud-dim">/${DRIVERS.length}</span>`;
    hudLap.innerHTML = `${Math.min(raceLaps, p.lap)}<span class="hud-dim">/${raceLaps}</span>`;
    hudTime.textContent = formatTime(raceTime);
    hudFps.textContent = String(displayFps);
  }
}

// --- Main Loop (fixed 60 Hz physics, input read every frame with zero delay!) ---
const FIXED_DT = 1 / 60;
const autopilotCfg = {
  lineOffset: 0, cornerConfidence: 0.94, brakeEarlyFactor: 0.92,
  throttleRate: 1.0, lookaheadBase: 14, lookaheadGain: 0.34,
  mistakeChance: 0, mistakeStrength: 0, maxSpeedCap: CAR_SPEC.maxSpeed,
};
function tick(now) {
  requestAnimationFrame(tick);
  const wallDt = Math.max(0.001, (now - lastFrameTime) / 1000);
  lastFrameTime = now;
  const rawDt = Math.min(0.50, wallDt); // true 1.0x real-time speed down to 2 FPS (only guards tab switches!)

  // Keep showroom strictly synced with garage mode across every transition
  if (garageShowroom.group.visible !== (mode === 'garage')) {
    syncGarageShowroom();
  }

  fpsAccum += Math.min(0.5, wallDt); fpsFrames++;
  if (fpsAccum >= 0.4) {
    displayFps = Math.round(fpsFrames / fpsAccum);
    if (mode === 'racing') { fpsSum += displayFps; fpsSamples++; }
    fpsAccum = 0; fpsFrames = 0;
  }

  if (mode === 'countdown') {
    countdownTimer += rawDt;
    const lightsOn = Math.min(5, Math.floor(countdownTimer / 0.42) + 1);
    if (countdownTimer < 2.3) {
      if (lightsOn > lastBeepLight) {
        lastBeepLight = lightsOn;
        audio.playBeep(false);
      }
      lightBulbs.forEach((b, i) => b.classList.toggle('red', i < lightsOn));
      startLightsLabel.textContent = lightsOn >= 5 ? 'HOLD…' : 'READY';
    } else {
      audio.playBeep(true);
      vibratePulse(35);
      lightBulbs.forEach((b) => { b.className = 'light-bulb go'; });
      startLightsLabel.textContent = 'GO!';
      mode = 'racing';
      setTimeout(() => { if (mode === 'racing') startLightsEl.classList.add('hidden'); }, 650);
    }
  }

  if (mode === 'racing' || mode === 'countdown') {
    const raceActive = mode === 'racing';
    const wDef = getWeatherDef();
    const wGrip = wDef.gripMult;
    const isSunset = wDef.id === 'sunset';
    const pInputNow = autoPilotTest ? null : readPlayerInput();
    // True real-time fixed-timestep: advances exact elapsed wall time in clean capped substeps!
    const subCount = Math.min(6, Math.max(1, Math.ceil(rawDt / 0.025)));
    const stepDt = rawDt / subCount;
    for (let step = 0; step < subCount; step++) {
      if (raceActive) {
        raceTime += stepDt;
        updateSlipstream(allStates, stepDt);
      }
      for (let i = 0; i < cars.length; i++) {
        const c = cars[i];
        const input = c.cfg.isPlayer
          ? (autoPilotTest
              ? computeAIInput(c.state, autopilotCfg, allStates, track, stepDt)
              : pInputNow)
          : computeAIInput(c.state, c.cfg.ai, allStates, track, stepDt);
        stepCarPhysics(c.state, input, stepDt, track, raceTime, raceActive, c.cfg.isPlayer ? steerSensitivity : 1.0, wGrip, raceLaps);
      }
      if (raceActive) {
        resolveCarCollisions(allStates);
        updateGhostOpacity(playerEntry?.state, aiStates, stepDt);
      }
    }
    if (playerEntry) {
      const ps = playerEntry.state;
      // Trigger DRS haptic tick & close beep when flap closes automatically
      if (!prevPlayerDrs && ps.drsActive) vibratePulse(18);
      if (prevPlayerDrs && !ps.drsActive) audio.playDrsBeep(false);
      prevPlayerDrs = Boolean(ps.drsActive);
      playerEntry.rig.syncVisuals(ps, cameraMode, true, isSunset);
      const nearGrandstand = ps.progress < 0.08 || ps.progress > 0.90;
      audio.update(ps.speed, ps.throttle, raceActive, ps.yawRate || 0, ps.surface, wDef.isWet, ps.gear || speedToGear(ps.speed), ps.drsActive, nearGrandstand, ps.rpm || 0, ps.slipstream || 0, cameraMode);
      if (ps.finished && mode === 'racing') showFinish();
    }
    if (aiFleet) aiFleet.syncFleet(aiStates, isSunset);
    updateHUD(now);
    drawMinimap();
  }

  updateWeatherParticles(rawDt);
  updateCamera(rawDt);
  if (track?.updateVegetationLOD) track.updateVegetationLOD(camera.position.x, camera.position.z);
  if (track?.updateClouds) track.updateClouds(rawDt);
  if (!isLowGfx && playerEntry) {
    const p = playerEntry.state;
    const sp = getWeatherDef().sunPos;
    sunLight.position.set(p.x + sp[0] * 0.65, p.y + sp[1] * 0.65, p.z + sp[2] * 0.65);
    sunLight.target.position.set(p.x, p.y, p.z);
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}

// Debug & verification API
window.__LUMIERE__ = {
  getMode: () => mode,
  getTouchState: () => ({ ...touch }),
  getTouchStats: () => ({ ...touchStats }),
  getCameraMode: () => cameraMode,
  getFps: () => displayFps,
  getAvgFps: () => (fpsSamples > 0 ? +(fpsSum / fpsSamples).toFixed(1) : displayFps),
  setCustomCam: (cfg) => { customCamOverride = cfg; },
  clearCustomCam: () => { customCamOverride = null; camInit = false; },
  forceDrsActive: () => {
    if (!playerEntry) return false;
    const s = playerEntry.state;
    s.inDrsZone = true; s.drsCooldownTimer = 0; s.speed = Math.max(s.speed, 65);
    s.vx = Math.sin(s.yaw) * s.speed; s.vz = Math.cos(s.yaw) * s.speed;
    return tryActivateDrs(s);
  },
  placePlayerOverAI: (aiIndex = 10) => {
    if (!playerEntry || !aiStates[aiIndex]) return null;
    const ai = aiStates[aiIndex];
    const p = playerEntry.state;
    p.x = ai.x + 0.5; p.z = ai.z - 0.8; p.y = ai.y; p.yaw = ai.yaw;
    p.speed = ai.speed; p.vx = ai.vx; p.vz = ai.vz;
    for (let k = 0; k < 25; k++) updateGhostOpacity(p, aiStates, FIXED_DT);
    if (playerEntry) playerEntry.rig.syncVisuals(p, cameraMode, true, selectedWeatherId === 'sunset');
    if (aiFleet) aiFleet.syncFleet(aiStates, selectedWeatherId === 'sunset');
    return { aiId: ai.id, ghostOpacity: +ai.ghostOpacity.toFixed(3) };
  },
  getDrsStatus: () => playerEntry ? {
    inZone: playerEntry.state.inDrsZone,
    ready: playerEntry.state.drsReady,
    active: playerEntry.state.drsActive,
    timer: +playerEntry.state.drsTimer.toFixed(2),
    cooldown: +playerEntry.state.drsCooldownTimer.toFixed(2),
  } : null,
  testLaneChange100: () => {
    if (!track || !playerEntry) return null;
    const cfg = DRIVERS.find((d) => d.isPlayer);
    const s = createCarState(cfg, { x: 0, z: 0, yaw: 0 });
    resetCarToGrid(s, { x: 0, z: 0, yaw: 0 }, track);
    s.speed = 100 / 3.6; s.vx = 0; s.vz = 100 / 3.6;
    const snaps = {};
    for (let f = 1; f <= 60; f++) {
      stepCarPhysics(s, { steer: -1, throttle: 0.4, brake: 0 }, FIXED_DT, track, f * FIXED_DT, true, steerSensitivity, 1.0);
      if (f === 4 || f === 15 || f === 30 || f === 60) {
        snaps[`f${f}_${(f * FIXED_DT * 1000).toFixed(0)}ms`] = {
          steer: +s.steer.toFixed(3),
          wheelDeg: +((s.frontWheelAngle * 180) / Math.PI).toFixed(1),
          headingDeg: +((s.yaw * 180) / Math.PI).toFixed(1),
          lateralM: +s.x.toFixed(2),
          yawRateDegS: +((s.yawRate * 180) / Math.PI).toFixed(1),
        };
      }
    }
    return snaps;
  },
  getTrackId: () => selectedTrackId,
  getWeatherId: () => selectedWeatherId,
  getLiveryId: () => selectedLiveryId,
  getAudioStatus: () => ({ ready: audio.ready, samplesLoaded: audio.samplesLoaded, bufferCount: Object.keys(audio.buffers).length }),
  setLivery: async (id) => {
    if (PLAYER_LIVERIES.some((l) => l.id === id)) {
      selectedLiveryId = id;
      try { localStorage.setItem('lumiere_livery', id); } catch {}
      renderLiveryChips();
      await buildWorld();
    }
  },
  setTrack: async (id, useDefaultWeather = false) => {
    const tDef = TRACKS.find((t) => t.id === id);
    if (tDef) {
      selectedTrackId = id;
      if (useDefaultWeather && tDef.defaultWeather) selectedWeatherId = tDef.defaultWeather;
      try { localStorage.setItem('lumiere_track', id); } catch {}
      await buildWorld();
    }
  },
  setWeather: async (id) => {
    if (WEATHERS.some((w) => w.id === id)) {
      selectedWeatherId = id;
      try { localStorage.setItem('lumiere_weather', id); } catch {}
      await buildWorld();
    }
  },
  setButtonScale: (s) => applyButtonScale(s),
  setSteerSensitivity: (val) => {
    steerSensitivity = Math.max(0.6, Math.min(2.0, Number(val) || 1.0));
    if (steerSensSlider) steerSensSlider.value = String(steerSensitivity);
    if (steerSensValue) steerSensValue.textContent = `${steerSensitivity.toFixed(1)}×`;
  },
  getRenderStats: () => ({
    calls: isLowGfx ? renderer.info.render.calls : lastSceneCalls,
    triangles: isLowGfx ? renderer.info.render.triangles : lastSceneTris,
    geometries: renderer.info.memory.geometries,
    textures: renderer.info.memory.textures,
    isLowGfx,
    composerPasses: isLowGfx ? 0 : composer.passes.length,
    pixelRatio: renderer.getPixelRatio(),
    carCount: cars.length,
    treeCount: track?.vegStats?.nearTotal || 0,
    farTreeCount: track?.vegStats?.farBillboards || 0,
    bushCount: track?.vegStats?.bushes || 0,
    tuftCount: track?.vegStats?.tufts || 0,
    totalVegetation: track?.vegStats?.total || 0,
    vegQuadrants: track?.vegStats?.quadrantMeshes || 0,
    minTreeDistM: track?.vegStats?.minTreeDistM || 0,
    vegStats: track?.vegStats || null,
  }),
  setCameraMode: (m) => {
    if (CAMERA_MODES.includes(m)) {
      cameraMode = m; updateCameraLabels();
      if (playerEntry) playerEntry.rig.syncVisuals(playerEntry.state, cameraMode, true, selectedWeatherId === 'sunset');
    }
  },
  setLowGfx: async (low) => { if (low !== isLowGfx) await toggleGraphics(); },
  setAutoPilotTest: (on) => { autoPilotTest = !!on; },
  startInstantRace: () => {
    startRace();
    countdownTimer = 2.4;
    lightBulbs.forEach((b) => { b.className = 'light-bulb go'; });
    startLightsEl.classList.add('hidden');
    mode = 'racing';
  },
  simulateFullLap: () => {
    if (!track || !playerEntry) return null;
    const simStates = DRIVERS.map((cfg) => {
      const s = createCarState(cfg, track.gridSlots[cfg.gridSlot]);
      resetCarToGrid(s, track.gridSlots[cfg.gridSlot], track);
      return s;
    });
    const wGrip = getWeatherDef().gripMult;
    const pIdx = DRIVERS.findIndex((d) => d.isPlayer);
    const pState = simStates[pIdx];
    let t = 0, maxYaw = 0, maxSpd = 0, minElev = Infinity, maxElev = -Infinity, offTrack = 0, drsUses = 0;
    const maxT = 130;
    let prevDrs = false;
    while (t < maxT && pState.lap < 2) {
      t += FIXED_DT;
      for (let i = 0; i < simStates.length; i++) {
        const cfg = DRIVERS[i];
        const aiCfg = cfg.isPlayer
          ? { lineOffset: 0, cornerConfidence: 0.94, brakeEarlyFactor: 0.92, throttleRate: 1.0, lookaheadBase: 13.5, lookaheadGain: 0.32, mistakeChance: 0, mistakeStrength: 0, maxSpeedCap: CAR_SPEC.maxSpeed }
          : cfg.ai;
        const inp = computeAIInput(simStates[i], aiCfg, simStates, track, FIXED_DT);
        stepCarPhysics(simStates[i], inp, FIXED_DT, track, t, true, 1.0, wGrip);
      }
      resolveCarCollisions(simStates);
      if (pState.drsActive && !prevDrs) drsUses++;
      prevDrs = pState.drsActive;
      maxSpd = Math.max(maxSpd, pState.speed * 3.6);
      maxYaw = Math.max(maxYaw, Math.abs(pState.yawRate || 0) * 180 / Math.PI);
      minElev = Math.min(minElev, pState.y);
      maxElev = Math.max(maxElev, pState.y);
      if (pState.surface === 'grass' || pState.surface === 'gravel') offTrack++;
    }
    const aiTops = simStates.filter((s) => !s.isPlayer).map((s) => +s.topSpeedKmh.toFixed(1));
    return {
      track: selectedTrackId,
      weather: selectedWeatherId,
      gripMult: wGrip,
      completedLap: pState.lap >= 2,
      lapTimeS: +t.toFixed(2),
      playerTopKmh: +maxSpd.toFixed(1),
      aiMaxTopKmh: Math.max(...aiTops),
      aiMinTopKmh: Math.min(...aiTops),
      drsActivations: drsUses,
      maxYawRateDegS: +maxYaw.toFixed(1),
      minElevM: +minElev.toFixed(1),
      maxElevM: +maxElev.toFixed(1),
      offTrackTicks: offTrack,
    };
  },
  placePlayerAt: (frac = 0.05, latOff = 0, steerVal = 0, speedMs = 24, findKerb = false) => {
    if (!track || !playerEntry) return null;
    let idx = Math.floor(((frac % 1) + 1) % 1 * track.samples.length);
    if (findKerb) {
      for (let k = 0; k < track.samples.length; k++) {
        const i = (idx + k) % track.samples.length;
        if (track.samples[i].hasKerb && track.samples[i].isCorner) { idx = i; break; }
      }
    }
    const s = track.samples[idx];
    const p = playerEntry.state;
    p.x = s.pos.x + s.left.x * latOff;
    p.z = s.pos.z + s.left.z * latOff;
    p.yaw = Math.atan2(s.flatTan.x, s.flatTan.z);
    p.trackIdx = idx;
    const qs = track.querySurface(p.x, p.z, idx, s.pos.y);
    p.y = qs.y;
    p.surface = qs.surface;
    p.lateralOffset = qs.lateral;
    p.speed = speedMs;
    p.vx = Math.sin(p.yaw) * speedMs;
    p.vz = Math.cos(p.yaw) * speedMs;
    p.steer = steerVal;
    p.steerTarget = steerVal;
    p.frontWheelAngle = -Math.sign(steerVal) * Math.pow(Math.abs(steerVal), 1.12) * 0.60;
    p.roadPitch = -Math.asin(Math.max(-0.28, Math.min(0.28, s.tangent.y)));
    playerEntry.rig.syncVisuals(p, cameraMode, true, selectedWeatherId === 'sunset');
    camInit = false;
    return { idx, x: +p.x.toFixed(2), y: +p.y.toFixed(3), z: +p.z.toFixed(2), roadY: +s.pos.y.toFixed(3), surface: p.surface, lat: +p.lateralOffset.toFixed(2) };
  },
  stressTestTrack: () => {
    if (!track || !playerEntry) return null;
    const s0 = track.samples[0];
    const p = createCarState(DRIVERS.find((d) => d.isPlayer), track.gridSlots[0]);
    resetCarToGrid(p, track.gridSlots[0], track);
    const maxAllowedLat = 7.25 + 1.6 + 7.0 - 1.29;
    let maxLatHit = 0, clippedWall = false, stuckWall = false, kerbHeightOk = true, minClearance = Infinity;
    // 1. Hit left barrier at 200 km/h angled 25 deg into wall for 2.5s
    p.x = s0.pos.x; p.z = s0.pos.z + 30; p.y = s0.pos.y;
    p.yaw = 0.42; p.speed = 55; p.vx = Math.sin(0.42) * 55; p.vz = Math.cos(0.42) * 55;
    for (let f = 0; f < 150; f++) {
      stepCarPhysics(p, { steer: -0.6, throttle: 1, brake: 0 }, FIXED_DT, track, f * FIXED_DT, true, 1.0, 1.0);
      const qs = track.querySurface(p.x, p.z, p.trackIdx, p.y);
      maxLatHit = Math.max(maxLatHit, Math.abs(qs.lateral));
      if (Math.abs(qs.lateral) > maxAllowedLat) clippedWall = true;
      minClearance = Math.min(minClearance, p.y - (qs.y - 0.015));
    }
    if (p.speed < 8) stuckWall = true;
    const wallSlideSpeedKmh = +(p.speed * 3.6).toFixed(1);
    // 2. Drive over kerb at first corner
    const ks = track.samples.find((s) => s.hasKerb && s.isCorner) || track.samples[100];
    const kq = track.querySurface(ks.pos.x + ks.left.x * 8.4, ks.pos.z + ks.left.z * 8.4, ks.i, ks.pos.y);
    if (kq.surface === 'kerb' && kq.y < ks.pos.y + 0.03) kerbHeightOk = false;
    // 3. Drive off-track onto grass/gravel and return to asphalt
    const offQs = track.querySurface(s0.pos.x + s0.left.x * 11.5, s0.pos.z + 40, s0.i, s0.pos.y);
    const backQs = track.querySurface(s0.pos.x, s0.pos.z + 40, s0.i, s0.pos.y);
    return {
      maxLatHitM: +maxLatHit.toFixed(2),
      maxAllowedLatM: +maxAllowedLat.toFixed(2),
      clippedWall,
      stuckWall,
      wallSlideSpeedKmh,
      kerbHeightOk,
      kerbSurface: kq.surface,
      kerbDeltaM: +(kq.y - ks.pos.y).toFixed(3),
      offTrackSurface: offQs.surface,
      returnedSurface: backQs.surface,
    };
  },
  getTelemetry: () => cars.map((c) => ({
    id: c.cfg.id, name: c.cfg.name, tier: c.cfg.tier || 'Player',
    x: +c.state.x.toFixed(2), y: +c.state.y.toFixed(2), z: +c.state.z.toFixed(2),
    yaw: +c.state.yaw.toFixed(4), yawRateDegS: +((c.state.yawRate || 0) * 180 / Math.PI).toFixed(1),
    steer: +c.state.steer.toFixed(3), speedKmh: +(c.state.speed * 3.6).toFixed(1),
    lap: c.state.lap, progress: +c.state.progress.toFixed(3), surface: c.state.surface,
    drsActive: Boolean(c.state.drsActive),
    rpm: Math.round(c.state.rpm || 0),
    gear: c.state.gear || 'N',
    latG: +(c.state.latG || 0).toFixed(2),
    longG: +(c.state.longG || 0).toFixed(2),
    downforceG: +(c.state.downforceG || 0).toFixed(2),
    rideHeightMm: +(c.state.rideHeightMm || 36).toFixed(1),
    brakeTemp: Math.round(c.state.brakeTemp || 190),
    tyreTemp: Math.round(c.state.tyreTemp || 82),
    slipstream: +(c.state.slipstream || 0).toFixed(2),
    sparkIntensity: +(c.state.sparkIntensity || 0).toFixed(2),
    tyreSmoke: +(c.state.tyreSmoke || 0).toFixed(2),
    ghostOpacity: +(c.state.ghostOpacity ?? 1).toFixed(2),
    maxSpeedCapKmh: c.cfg.ai ? +(c.cfg.ai.maxSpeedCap * 3.6).toFixed(1) : CAR_SPEC.maxSpeedKmh,
  })),
  getTrackInfo: () => ({
    id: selectedTrackId, name: getTrackDef().name, totalLengthM: Math.round(track.totalLength),
    drsZones: track.drsZones.map((z) => ({ label: z.label, startFrac: +z.startFrac.toFixed(2), endFrac: +z.endFrac.toFixed(2) })),
    minTreeDistM: track?.vegStats?.minTreeDistM ?? null,
  }),
  openScreen: (name) => {
    if (name === 'menu') returnToMenu();
    else if (name === 'garage') openGarage();
    else if (name === 'career') openCareer();
    else if (name === 'tracks') { hideAllOverlays(); renderTrackCards(); trackSelectOverlay.classList.remove('hidden'); }
    else if (name === 'setup') { hideAllOverlays(); updateSetupLabels(); setupOverlay.classList.remove('hidden'); }
    else if (name === 'settings_controls') { hideAllOverlays(); openSettingsTab('controls'); }
    else if (name === 'settings_graphics') { hideAllOverlays(); openSettingsTab('graphics'); }
    else if (name === 'settings_audio') { hideAllOverlays(); openSettingsTab('audio'); }
    else if (name === 'settings_system') { hideAllOverlays(); openSettingsTab('system'); }
    else if (name === 'stats') openStats();
    else if (name === 'podium') showPodium();
    else if (name === 'results') { hideAllOverlays(); populateFinishTable(getRaceStandings()); finishOverlay.classList.remove('hidden'); }
    else if (name === 'confirm') openConfirmModal('Quit to Main Menu?', 'Current race progress will be lost.', () => {});
  },
  simulateFinishForTest: (playerPosTarget = 1) => {
    if (!cars.length) return null;
    const baseT = 186.4;
    const pEntry = cars.find((c) => c.cfg.isPlayer);
    const aiList = cars.filter((c) => !c.cfg.isPlayer);
    let rank = 1;
    for (let i = 0; i < cars.length; i++) {
      if (i + 1 === playerPosTarget && pEntry) {
        pEntry.state.finished = true; pEntry.state.lap = raceLaps; pEntry.state.progress = raceLaps + 1;
        pEntry.state.finishTime = baseT + i * 0.9; pEntry.state.bestLapTime = 60.8;
        pEntry.state.topSpeedKmh = 319.4; pEntry.state.avgSpeedAccum = 234 * 10; pEntry.state.avgSpeedSamples = 10;
      } else {
        const ai = aiList.shift();
        if (!ai) continue;
        ai.state.finished = true; ai.state.lap = raceLaps; ai.state.progress = raceLaps + 1 - i * 0.01;
        ai.state.finishTime = baseT + i * 1.1; ai.state.bestLapTime = 61.1 + i * 0.25;
        ai.state.topSpeedKmh = Math.min(315, 314.2 - i * 0.6); ai.state.avgSpeedAccum = (228 - i * 2) * 10; ai.state.avgSpeedSamples = 10;
      }
      rank++;
    }
    raceTime = baseT;
    showFinish(false);
    return { reward: lastRaceReward, rankCount: rank - 1 };
  },
};

buildWorld().then(() => {
  lastFrameTime = performance.now();
  requestAnimationFrame(tick);
});
