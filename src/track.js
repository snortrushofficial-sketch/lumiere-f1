import * as THREE from 'three';
import { TRACK_WIDTH, KERB_WIDTH, RUNOFF_WIDTH, CAR_SPEC } from './config.js';

// Circuit du Soleil — flowing sunlit European circuit with real elevation changes.
// Clockwise loop viewed from above. Pit straight runs along +Z at x = 0.
// Strictly right-handed (+Y up, +Z forward, +X left, -X right).
const CONTROL_POINTS = [
  new THREE.Vector3(0, 0.0, 0),         // Start/finish line (s = 0)
  new THREE.Vector3(0, 0.0, 120),       // Pit straight (flat)
  new THREE.Vector3(0, 0.5, 225),       // End of pit straight, subtle rise
  new THREE.Vector3(-42, 3.2, 325),     // Turn 1 — fast uphill right-hander
  new THREE.Vector3(-152, 7.8, 355),    // Turn 1 exit climb
  new THREE.Vector3(-262, 12.2, 285),   // Turn 2 — sweeping crest entry
  new THREE.Vector3(-295, 14.5, 165),   // Turn 3 — high hilltop esses
  new THREE.Vector3(-398, 13.0, 98),    // Turn 4 — ridge sweep
  new THREE.Vector3(-476, 6.5, -25),    // Turn 5 — fast downhill plunge
  new THREE.Vector3(-452, -0.5, -172),  // Turn 6 — downhill braking zone
  new THREE.Vector3(-368, -2.5, -278),  // Turn 6 — valley hairpin apex
  new THREE.Vector3(-248, -1.8, -245),  // Back sweep
  new THREE.Vector3(-172, -0.5, -328),  // Turn 7 — fast final corner entry
  new THREE.Vector3(-64, 0.0, -308),    // Turn 8 — final corner apex
  new THREE.Vector3(-6, 0.0, -240),     // Pit straight entry
  new THREE.Vector3(0, 0.0, -140),      // Grid straight approach (flat)
];

const NUM_SAMPLES = 720;

// Deterministic PRNG for reproducible scenery layout
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Rich organic alpha-cutout Mediterranean/alpine tree texture (NO lollipop shapes!)
function buildTreeFoliageTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const rand = mulberry32(4242);

  // Subtle internal trunk & branches
  ctx.strokeStyle = '#4c3a2c';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 252); ctx.lineTo(126, 92);
  ctx.moveTo(127, 196); ctx.lineTo(72, 128);
  ctx.moveTo(127, 174); ctx.lineTo(186, 118);
  ctx.moveTo(126, 136); ctx.lineTo(90, 72);
  ctx.moveTo(126, 128); ctx.lineTo(166, 66);
  ctx.stroke();

  // Layered realistic daylight olive / oak / pine clusters
  const palette = ['#2f4d26', '#3c6130', '#4a743a', '#598744', '#6b9a50', '#7eae5e'];
  const clusters = [
    { x: 128, y: 126, r: 64, n: 60 },
    { x: 82, y: 132, r: 46, n: 40 },
    { x: 174, y: 128, r: 46, n: 40 },
    { x: 106, y: 80, r: 46, n: 42 },
    { x: 152, y: 78, r: 44, n: 38 },
    { x: 128, y: 50, r: 34, n: 28 },
    { x: 96, y: 174, r: 36, n: 28 },
    { x: 160, y: 172, r: 36, n: 28 },
  ];
  for (const cl of clusters) {
    for (let i = 0; i < cl.n; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * cl.r;
      const lx = cl.x + Math.cos(ang) * dist;
      const ly = cl.y + Math.sin(ang) * dist * 0.85;
      const shadeIdx = Math.min(
        palette.length - 1,
        Math.max(0, Math.floor((1 - ly / 225) * 4.8 + rand() * 1.8))
      );
      ctx.fillStyle = palette[shadeIdx];
      ctx.beginPath();
      ctx.ellipse(lx, ly, 8 + rand() * 11, 6 + rand() * 9, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Detailed seated crowd texture
function buildCrowdTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  const rand = mulberry32(9001);
  ctx.fillStyle = '#3e4756';
  ctx.fillRect(0, 0, 512, 192);

  const shirtColors = [
    '#e2e8f0', '#cbd5e1', '#1e3a8a', '#2563eb', '#334155',
    '#b91c1c', '#dc2626', '#d97706', '#475569', '#15803d',
    '#0f172a', '#9f1239', '#0f766e', '#78716c', '#94a3b8',
  ];
  const skinTones = ['#f0c6a5', '#dfb08a', '#c48c64', '#9a6542'];

  const rows = 16;
  const rowH = 192 / rows;
  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(0, y0, 512, rowH * 0.45);
    ctx.fillStyle = '#1f2937';
    ctx.fillRect(0, y0 + rowH * 0.45, 512, rowH * 0.55);

    for (let x = 3; x < 509; x += 5) {
      if ((x > 120 && x < 134) || (x > 250 && x < 264) || (x > 380 && x < 394)) {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x, y0, 5, rowH);
        continue;
      }
      if (rand() < 0.22) continue;
      ctx.fillStyle = shirtColors[Math.floor(rand() * shirtColors.length)];
      ctx.fillRect(x, y0 + rowH * 0.34, 4.2, rowH * 0.58);
      ctx.fillStyle = skinTones[Math.floor(rand() * skinTones.length)];
      ctx.beginPath();
      ctx.arc(x + 2.1, y0 + rowH * 0.24, 1.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const shade = ctx.createLinearGradient(0, 0, 0, 192);
  shade.addColorStop(0, 'rgba(15,23,42,0.48)');
  shade.addColorStop(0.55, 'rgba(15,23,42,0.10)');
  shade.addColorStop(1, 'rgba(15,23,42,0.0)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 512, 192);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

// VIP Glass hospitality facade texture
function buildHospitalityGlassTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#78aad9');
  grad.addColorStop(0.55, '#b6d2eb');
  grad.addColorStop(0.56, '#475569');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  for (let x = 20; x < 512; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 28, 0); ctx.lineTo(x - 8, 128); ctx.lineTo(x - 36, 128);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#dbe2ea';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 114, 512, 14);
  ctx.fillStyle = '#94a3b8';
  for (let x = 0; x < 512; x += 32) ctx.fillRect(x, 0, 4, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

// Modern charcoal/white pit garage facade with subtle LUMIERE red accent stripe
function buildPitGarageTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5e9ee';
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#18202c';
  ctx.fillRect(0, 0, 512, 22);
  ctx.fillStyle = '#e62b2d';
  ctx.fillRect(0, 22, 512, 4);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 13px sans-serif';
  ctx.textAlign = 'center';
  const bays = 6;
  const bw = 512 / bays;
  for (let i = 0; i < bays; i++) {
    const x = i * bw;
    ctx.fillStyle = '#f8fafc';
    ctx.fillText(`BAY 0${i + 1}`, x + bw / 2, 15);
    ctx.fillStyle = '#2d3748';
    ctx.fillRect(x + 9, 42, bw - 18, 84);
    ctx.fillStyle = '#111827';
    ctx.fillRect(x + 12, 50, bw - 24, 76);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(x + 18, 54, bw - 36, 3);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x, 26, 4, 102);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

// Crisp billboard signage texture
function buildBoardTexture(text, bg, fg, accent) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, 12, 64);
  ctx.fillRect(244, 0, 12, 64);
  ctx.fillStyle = fg;
  ctx.font = '800 32px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Clean steel tension-cable catch fence texture (zero shimmering alphaTest dots!)
function buildCatchFenceTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  // Crisp horizontal tension cables
  ctx.fillStyle = 'rgba(42, 50, 62, 0.92)';
  for (const y of [4, 28, 54, 80, 106, 123]) ctx.fillRect(0, y, 128, 3);
  // Subtle vertical mesh ribs (wide enough not to alias/sparkle)
  ctx.fillStyle = 'rgba(55, 65, 78, 0.55)';
  for (let x = 0; x < 128; x += 32) ctx.fillRect(x, 0, 2, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

export function buildTrack(scene, isLowGfx = false) {
  const curve = new THREE.CatmullRomCurve3(CONTROL_POINTS, true, 'catmullrom', 0.45);
  const totalLength = curve.getLength();

  const samples = [];
  const up = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const t = i / NUM_SAMPLES;
    const pos = curve.getPointAt(t);
    const tangent = curve.getTangentAt(t).normalize();
    const flatTan = new THREE.Vector3(tangent.x, 0, tangent.z).normalize();
    const left = new THREE.Vector3().crossVectors(up, flatTan).normalize();
    const right = new THREE.Vector3().copy(left).negate();
    samples.push({
      i,
      t,
      s: t * totalLength,
      pos,
      tangent,
      flatTan,
      left,
      right,
      curvature: 0,
      absCurvature: 0,
      safeSpeed: CAR_SPEC.maxSpeed,
      racingOffset: 0,
      isCorner: false,
      isHairpin: false,
    });
  }

  const ds = totalLength / NUM_SAMPLES;
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const prev = samples[(i - 2 + NUM_SAMPLES) % NUM_SAMPLES];
    const next = samples[(i + 2) % NUM_SAMPLES];
    const dTan = new THREE.Vector3().subVectors(next.flatTan, prev.flatTan);
    const signed = dTan.dot(samples[i].left) / (4 * ds);
    samples[i].curvature = signed;
    samples[i].absCurvature = Math.abs(signed);
  }

  for (let i = 0; i < NUM_SAMPLES; i++) {
    let sumSigned = 0;
    let sumAbs = 0;
    let maxAbs = 0;
    const win = 4;
    for (let k = -win; k <= win; k++) {
      const s = samples[(i + k + NUM_SAMPLES) % NUM_SAMPLES];
      sumSigned += s.curvature;
      sumAbs += s.absCurvature;
      if (s.absCurvature > maxAbs) maxAbs = s.absCurvature;
    }
    const avgSigned = sumSigned / (win * 2 + 1);
    const avgAbs = sumAbs / (win * 2 + 1);
    samples[i].smoothCurv = avgSigned;
    samples[i].isCorner = avgAbs > 0.0040;
    samples[i].isHairpin = avgAbs > 0.0112;
    samples[i].racingOffset = THREE.MathUtils.clamp(avgSigned * 290, -3.8, 3.8);

    const k = Math.max(0.0001, Math.max(avgAbs, maxAbs * 0.92));
    let v = CAR_SPEC.maxSpeed;
    for (let it = 0; it < 6; it++) {
      const f = v / CAR_SPEC.maxSpeed;
      const latGrip = CAR_SPEC.baseLateralGrip + CAR_SPEC.aeroLateralGrip * f * f;
      v = Math.min(CAR_SPEC.maxSpeed, Math.sqrt((latGrip * 0.86) / k));
    }
    samples[i].safeSpeed = Math.max(20, v);
  }

  const brakeA = CAR_SPEC.brakeDecel * 0.88;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = NUM_SAMPLES - 1; i >= 0; i--) {
      const cur = samples[i];
      const next = samples[(i + 1) % NUM_SAMPLES];
      const vMaxEntry = Math.sqrt(next.safeSpeed * next.safeSpeed + 2 * brakeA * ds);
      if (vMaxEntry < cur.safeSpeed) cur.safeSpeed = vMaxEntry;
    }
  }

  function distanceToCenterline(x, z) {
    let bestSq = Infinity;
    for (let i = 0; i < NUM_SAMPLES; i += 2) {
      const p = samples[i].pos;
      const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
      if (dSq < bestSq) bestSq = dSq;
    }
    return Math.sqrt(bestSq);
  }

  function findClosestSample(x, z, hintIndex = -1) {
    let bestIdx = 0;
    let bestSq = Infinity;
    if (hintIndex >= 0) {
      const searchRad = 28;
      for (let k = -searchRad; k <= searchRad; k++) {
        const idx = (hintIndex + k + NUM_SAMPLES) % NUM_SAMPLES;
        const p = samples[idx].pos;
        const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
        if (dSq < bestSq) { bestSq = dSq; bestIdx = idx; }
      }
      if (bestSq < 40 * 40) return { sample: samples[bestIdx], dist: Math.sqrt(bestSq), idx: bestIdx };
    }
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const p = samples[i].pos;
      const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
      if (dSq < bestSq) { bestSq = dSq; bestIdx = i; }
    }
    return { sample: samples[bestIdx], dist: Math.sqrt(bestSq), idx: bestIdx };
  }

  function querySurface(x, z, hintIndex = -1) {
    const { sample, dist, idx } = findClosestSample(x, z, hintIndex);
    const dx = x - sample.pos.x;
    const dz = z - sample.pos.z;
    const lateral = dx * sample.left.x + dz * sample.left.z;
    const absLat = Math.abs(lateral);
    const halfTrack = TRACK_WIDTH * 0.5;
    let surface = 'asphalt';
    if (absLat > halfTrack + KERB_WIDTH + RUNOFF_WIDTH) {
      surface = 'grass';
    } else if (absLat > halfTrack + KERB_WIDTH) {
      surface = sample.isHairpin || sample.absCurvature > 0.008 ? 'gravel' : 'grass';
    } else if (absLat > halfTrack) {
      surface = sample.isCorner ? 'kerb' : 'grass';
    }
    // Smooth linear height interpolation along segment for buttery uphill/downhill transitions!
    const segLen = ds;
    const along = dx * sample.flatTan.x + dz * sample.flatTan.z;
    const yInterp = sample.pos.y + THREE.MathUtils.clamp(along / segLen, -1, 1) * sample.tangent.y * segLen;
    return {
      sample,
      idx,
      y: yInterp,
      lateral,
      absLat,
      dist,
      surface,
      maxBarrierOffset: halfTrack + KERB_WIDTH + RUNOFF_WIDTH,
    };
  }

  const texLoader = new THREE.TextureLoader();
  const maxAniso = isLowGfx ? 1 : 4;

  function loadRepeatTex(url, rx, ry, isColor = true) {
    const tex = texLoader.load(url);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(rx, ry);
    tex.anisotropy = maxAniso;
    if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const asphaltDiff = loadRepeatTex('/textures/asphalt_diff.jpg', 1, 1, true);
  const asphaltNor = isLowGfx ? null : loadRepeatTex('/textures/asphalt_nor.jpg', 1, 1, false);
  const grassDiff = loadRepeatTex('/textures/grass_diff.jpg', 1, 1, true);
  const hillDiff = loadRepeatTex('/textures/hill_diff.jpg', 58, 58, true);
  const gravelDiff = loadRepeatTex('/textures/gravel_diff.jpg', 1, 1, true);

  const trackGroup = new THREE.Group();
  trackGroup.name = 'track_world';

  // --- 1. Baked Daylight Cumulus Sky Dome (zero per-pixel fbm cost, blazing fast on Moto G45!) ---
  const sunDir = new THREE.Vector3(0.45, 0.68, 0.56).normalize();
  const skyCanvas = document.createElement('canvas');
  skyCanvas.width = 1024;
  skyCanvas.height = 512;
  const sctx = skyCanvas.getContext('2d');
  const sGrad = sctx.createLinearGradient(0, 0, 0, 320);
  sGrad.addColorStop(0.0, '#2d72c4');
  sGrad.addColorStop(0.32, '#5e9fe2');
  sGrad.addColorStop(0.62, '#9bc9ef');
  sGrad.addColorStop(0.84, '#d8ebfa');
  sGrad.addColorStop(1.0, '#cfe2f2');
  sctx.fillStyle = sGrad;
  sctx.fillRect(0, 0, 1024, 512);

  // Soft warm daylight sun glow
  const sunX = 680;
  const sunY = 128;
  const sunGlow = sctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 170);
  sunGlow.addColorStop(0.0, 'rgba(255, 252, 238, 0.95)');
  sunGlow.addColorStop(0.18, 'rgba(255, 245, 214, 0.45)');
  sunGlow.addColorStop(1.0, 'rgba(255, 245, 214, 0.0)');
  sctx.fillStyle = sunGlow;
  sctx.fillRect(0, 0, 1024, 340);

  // Layered realistic sunlit puffy cumulus cloud banks
  const cloudRand = mulberry32(7711);
  for (let i = 0; i < 42; i++) {
    const cx = cloudRand() * 1024;
    const cy = 95 + cloudRand() * 140;
    const bw = 55 + cloudRand() * 115;
    const bh = 16 + cloudRand() * 28;
    // Soft cool underside shade
    for (let j = 0; j < 5; j++) {
      const ox = (cloudRand() - 0.5) * bw * 0.9;
      const oy = 5 + cloudRand() * 8;
      const r = bh * (0.65 + cloudRand() * 0.55);
      const cg = sctx.createRadialGradient(cx + ox, cy + oy, r * 0.1, cx + ox, cy + oy, r);
      cg.addColorStop(0, 'rgba(196, 212, 229, 0.48)');
      cg.addColorStop(1, 'rgba(196, 212, 229, 0)');
      sctx.fillStyle = cg;
      sctx.beginPath();
      sctx.ellipse(cx + ox, cy + oy, r * 1.4, r * 0.72, 0, 0, Math.PI * 2);
      sctx.fill();
    }
    // Bright sunlit white puffs on top
    for (let j = 0; j < 7; j++) {
      const ox = (cloudRand() - 0.5) * bw;
      const oy = (cloudRand() - 0.5) * bh * 0.65;
      const r = bh * (0.6 + cloudRand() * 0.65);
      const cg = sctx.createRadialGradient(cx + ox, cy + oy - 3, r * 0.1, cx + ox, cy + oy, r);
      cg.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      cg.addColorStop(0.55, 'rgba(246, 250, 255, 0.45)');
      cg.addColorStop(1, 'rgba(246, 250, 255, 0)');
      sctx.fillStyle = cg;
      sctx.beginPath();
      sctx.ellipse(cx + ox, cy + oy, r * 1.35, r * 0.82, 0, 0, Math.PI * 2);
      sctx.fill();
    }
  }
  const skyTex = new THREE.CanvasTexture(skyCanvas);
  skyTex.colorSpace = THREE.SRGBColorSpace;
  const skyGeo = new THREE.SphereGeometry(1050, 24, 12);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false, fog: false });
  trackGroup.add(new THREE.Mesh(skyGeo, skyMat));

  // --- 2. Dramatic Rocky-Green Alpine Hills Amphitheatre (matches reference!) ---
  const terrainSize = 1850;
  const terrainSegs = isLowGfx ? 48 : 88;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tColors = new Float32Array(tPos.count * 3);
  const colLush = new THREE.Color(0x5d843c);
  const colMeadow = new THREE.Color(0x7ca252);
  const colMoss = new THREE.Color(0x456930);
  const colLimestone = new THREE.Color(0x9ca198);
  const cTmp = new THREE.Color();

  function terrainHeight(wx, wz, trackY, dist) {
    if (dist < 24) return trackY - 0.16;
    // Close sweeping grassy hillsides rising dramatically outside catch fences!
    const closeRise = THREE.MathUtils.smoothstep(dist, 24, 95);
    const farRise = THREE.MathUtils.smoothstep(dist, 80, 260);
    // Keep pit building & grandstand ground flat so structures sit flush
    const onPad =
      (wx > 14 && wx < 56 && wz > -88 && wz < 52) ||
      (wx < -14 && wx > -46 && wz > -72 && wz < 32);
    if (onPad) return trackY - 0.12;
    const ridge =
      Math.sin(wx * 0.0095 + 0.6) * Math.cos(wz * 0.0082) * 26 +
      Math.sin((wx - wz) * 0.006) * 22 +
      Math.sin(wx * 0.025 + wz * 0.019) * 6.5;
    // Dramatic left hillside overlooking pit straight & main loop (like reference frames 1-3!)
    const sideSlope = closeRise * 24 + farRise * 32 + Math.max(0, dist - 220) * 0.10;
    return trackY - 0.16 + Math.max(-2.5, sideSlope * 0.68 + ridge * closeRise);
  }

  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) - 220;
    const wz = tPos.getZ(i) + 20;
    tPos.setX(i, wx);
    tPos.setZ(i, wz);
    const { sample, dist } = findClosestSample(wx, wz);
    const y = terrainHeight(wx, wz, sample.pos.y, dist);
    tPos.setY(i, y);

    const patch = 0.5 + 0.5 * Math.sin(wx * 0.018) * Math.cos(wz * 0.015);
    cTmp.copy(colLush).lerp(colMeadow, patch * 0.52);
    cTmp.lerp(colMoss, (0.5 + 0.5 * Math.cos((wx + wz) * 0.013)) * 0.36);
    const rockMix = THREE.MathUtils.smoothstep(y - sample.pos.y, 14, 38);
    cTmp.lerp(colLimestone, rockMix * 0.62);
    tColors[i * 3] = cTmp.r;
    tColors[i * 3 + 1] = cTmp.g;
    tColors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tColors, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = new THREE.MeshLambertMaterial({
    map: hillDiff,
    vertexColors: true,
    color: 0xffffff,
  });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = !isLowGfx;
  terrain.name = 'terrain';
  trackGroup.add(terrain);

  // Upward (+Y) counter-clockwise ribbon builder (follows track elevation accurately!)
  function buildRibbon(leftOffsetFn, rightOffsetFn, yOffset, uScale, vTileMeters, mat, name, receiveShadow = true) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const N = NUM_SAMPLES;
    for (let i = 0; i <= N; i++) {
      const s = samples[i % N];
      const lOff = typeof leftOffsetFn === 'function' ? leftOffsetFn(s) : leftOffsetFn;
      const rOff = typeof rightOffsetFn === 'function' ? rightOffsetFn(s) : rightOffsetFn;
      const pl = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, lOff);
      const pr = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, rOff);
      pl.y += yOffset;
      pr.y += yOffset;
      positions.push(pl.x, pl.y, pl.z, pr.x, pr.y, pr.z);
      const n = new THREE.Vector3().crossVectors(s.left, s.tangent).normalize();
      if (n.y < 0) n.negate();
      normals.push(n.x, n.y, n.z, n.x, n.y, n.z);
      const v = (i * ds) / vTileMeters;
      uvs.push(0, v, uScale, v);
      if (i < N) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = receiveShadow && !isLowGfx;
    mesh.name = name;
    return mesh;
  }

  // --- 3. Realistic Dark Motorsport Tarmac + Rubbered Groove ---
  const halfW = TRACK_WIDTH * 0.5;
  const roadMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: asphaltDiff, color: 0xf4f6f9 })
    : new THREE.MeshStandardMaterial({
        map: asphaltDiff,
        normalMap: asphaltNor,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.84,
        metalness: 0.04,
        color: 0xd0d6de,
      });
  trackGroup.add(buildRibbon(halfW, -halfW, 0.0, 2.2, 6.2, roadMat, 'track_asphalt'));

  // Subtle rubbered tyre groove ribbon
  const grooveCanvas = document.createElement('canvas');
  grooveCanvas.width = 64;
  grooveCanvas.height = 16;
  const gctx = grooveCanvas.getContext('2d');
  const gGrad = gctx.createLinearGradient(0, 0, 64, 0);
  gGrad.addColorStop(0, 'rgba(15,20,28,0)');
  gGrad.addColorStop(0.28, 'rgba(15,20,28,0.28)');
  gGrad.addColorStop(0.5, 'rgba(15,20,28,0.12)');
  gGrad.addColorStop(0.72, 'rgba(15,20,28,0.28)');
  gGrad.addColorStop(1, 'rgba(15,20,28,0)');
  gctx.fillStyle = gGrad;
  gctx.fillRect(0, 0, 64, 16);
  const grooveTex = new THREE.CanvasTexture(grooveCanvas);
  const grooveMat = new THREE.MeshBasicMaterial({
    map: grooveTex,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  trackGroup.add(
    buildRibbon((s) => s.racingOffset + 2.4, (s) => s.racingOffset - 2.4, 0.012, 1, 20, grooveMat, 'racing_groove', false)
  );

  // --- 4. Lush Grass Verges Along Straights + Limestone Gravel Traps in Heavy Corners! ---
  const grassVergeMat = new THREE.MeshLambertMaterial({
    map: grassDiff,
    color: 0xa4c973,
  });
  trackGroup.add(buildRibbon(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5, halfW + 0.08, -0.025, 2.4, 6.0, grassVergeMat, 'verge_left'));
  trackGroup.add(buildRibbon(-(halfW + 0.08), -(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5), -0.025, 2.4, 6.0, grassVergeMat, 'verge_right'));

  // Limestone gravel trap patches strictly outside sharp braking corners
  const gravelMat = new THREE.MeshLambertMaterial({ map: gravelDiff, color: 0xebe6d6 });
  {
    const gPos = [];
    const gNor = [];
    const gUv = [];
    const gIdx = [];
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const s0 = samples[i];
      const s1 = samples[(i + 1) % NUM_SAMPLES];
      if (!s0.isHairpin && s0.absCurvature <= 0.008) continue;
      for (const side of [1, -1]) {
        const iOff = side * (halfW + KERB_WIDTH - 0.05);
        const oOff = side * (halfW + KERB_WIDTH + RUNOFF_WIDTH + 0.1);
        const p0i = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, iOff);
        const p0o = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, oOff);
        const p1i = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, iOff);
        const p1o = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, oOff);
        p0i.y -= 0.012; p0o.y -= 0.012; p1i.y -= 0.012; p1o.y -= 0.012;
        const idx = gPos.length / 3;
        if (side === 1) gPos.push(p0o.x, p0o.y, p0o.z, p0i.x, p0i.y, p0i.z, p1o.x, p1o.y, p1o.z, p1i.x, p1i.y, p1i.z);
        else gPos.push(p0i.x, p0i.y, p0i.z, p0o.x, p0o.y, p0o.z, p1i.x, p1i.y, p1i.z, p1o.x, p1o.y, p1o.z);
        gNor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
        const v0 = (i * ds) / 5.5;
        const v1 = ((i + 1) * ds) / 5.5;
        gUv.push(0, v0, 1.4, v0, 0, v1, 1.4, v1);
        gIdx.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(gNor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(gUv, 2));
    geo.setIndex(gIdx);
    const mesh = new THREE.Mesh(geo, gravelMat);
    mesh.receiveShadow = !isLowGfx;
    mesh.name = 'gravel_traps';
    trackGroup.add(mesh);
  }

  // --- 5. Crisp White Track Edge Lines ---
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  trackGroup.add(buildRibbon(halfW - 0.16, halfW - 0.42, 0.016, 1, 10, lineMat, 'edge_line_left', false));
  trackGroup.add(buildRibbon(-(halfW - 0.42), -(halfW - 0.16), 0.016, 1, 10, lineMat, 'edge_line_right', false));

  // --- 6. FIA Red & Yellow Serrated Kerbs (matches reference frames 2 & 4!) ---
  const kerbTexCanvas = document.createElement('canvas');
  kerbTexCanvas.width = 64;
  kerbTexCanvas.height = 128;
  const kctx = kerbTexCanvas.getContext('2d');
  kctx.fillStyle = '#dc2626'; // bold FIA red
  kctx.fillRect(0, 0, 64, 64);
  kctx.fillStyle = '#facc15'; // bright FIA yellow
  kctx.fillRect(0, 64, 64, 64);
  // Subtle rubber scuff & raised edge shading
  kctx.fillStyle = 'rgba(20, 24, 32, 0.22)';
  kctx.fillRect(0, 0, 8, 128);
  kctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  kctx.fillRect(58, 0, 6, 128);
  const kerbTex = new THREE.CanvasTexture(kerbTexCanvas);
  kerbTex.colorSpace = THREE.SRGBColorSpace;
  kerbTex.wrapS = THREE.RepeatWrapping;
  kerbTex.wrapT = THREE.RepeatWrapping;
  kerbTex.anisotropy = maxAniso;
  const kerbMat = new THREE.MeshLambertMaterial({ map: kerbTex });

  function buildCornerKerbs() {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    let vBase = 0;
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const s0 = samples[i];
      const s1 = samples[(i + 1) % NUM_SAMPLES];
      const nearTurn = s0.isCorner || s0.s < 32 || (s0.s > 150 && s0.s < 260);
      if (!nearTurn) continue;
      for (const side of [1, -1]) {
        const innerOff = side * halfW;
        const outerOff = side * (halfW + KERB_WIDTH);
        const p0i = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, innerOff);
        const p0o = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, outerOff);
        const p1i = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, innerOff);
        const p1o = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, outerOff);
        p0i.y += 0.022; p1i.y += 0.022;
        p0o.y += 0.072; p1o.y += 0.072;
        const idx = positions.length / 3;
        const v0 = vBase;
        const v1 = vBase + ds / 2.2;
        if (side === 1) positions.push(p0o.x, p0o.y, p0o.z, p0i.x, p0i.y, p0i.z, p1o.x, p1o.y, p1o.z, p1i.x, p1i.y, p1i.z);
        else positions.push(p0i.x, p0i.y, p0i.z, p0o.x, p0o.y, p0o.z, p1i.x, p1i.y, p1i.z, p1o.x, p1o.y, p1o.z);
        normals.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
        uvs.push(0, v0, 1, v0, 0, v1, 1, v1);
        indices.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      }
      vBase += ds / 2.2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, kerbMat);
    mesh.receiveShadow = !isLowGfx;
    mesh.name = 'kerbs';
    return mesh;
  }
  trackGroup.add(buildCornerKerbs());

  // --- 7. Start/Finish Checkered Line & Grid Boxes ---
  const checkerCanvas = document.createElement('canvas');
  checkerCanvas.width = 256;
  checkerCanvas.height = 64;
  const cctx = checkerCanvas.getContext('2d');
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 16; c++) {
      cctx.fillStyle = (r + c) % 2 === 0 ? '#f8fafc' : '#1e293b';
      cctx.fillRect(c * 16, r * 16, 16, 16);
    }
  }
  const checkerTex = new THREE.CanvasTexture(checkerCanvas);
  checkerTex.colorSpace = THREE.SRGBColorSpace;
  const startLine = new THREE.Mesh(
    new THREE.PlaneGeometry(TRACK_WIDTH - 0.6, 2.8),
    new THREE.MeshBasicMaterial({ map: checkerTex, polygonOffset: true, polygonOffsetFactor: -2 })
  );
  startLine.rotation.x = -Math.PI / 2;
  startLine.position.set(0, 0.025, 0);
  trackGroup.add(startLine);

  const gridSlots = [
    { x: -3.2, z: -10, yaw: 0 },
    { x: 3.2, z: -18, yaw: 0 },
    { x: -3.2, z: -26, yaw: 0 },
    { x: 3.2, z: -34, yaw: 0 },
  ];
  const gridBoxMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  gridSlots.forEach((slot) => {
    const front = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.16), gridBoxMat);
    front.rotation.x = -Math.PI / 2;
    front.position.set(slot.x, 0.028, slot.z + 2.8);
    trackGroup.add(front);
    for (const sx of [-1.22, 1.22]) {
      const side = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 1.8), gridBoxMat);
      side.rotation.x = -Math.PI / 2;
      side.position.set(slot.x + sx, 0.028, slot.z + 1.9);
      trackGroup.add(side);
    }
  });

  // --- 8. Realistic Slate Armco Barriers + Chain-Link Catch Fencing (lean InstancedMesh!) ---
  const barrierOffset = halfW + KERB_WIDTH + RUNOFF_WIDTH + 0.5;
  const barrierTexCanvas = document.createElement('canvas');
  barrierTexCanvas.width = 256;
  barrierTexCanvas.height = 64;
  const bctx = barrierTexCanvas.getContext('2d');
  bctx.fillStyle = '#dde2e8';
  bctx.fillRect(0, 0, 256, 64);
  bctx.fillStyle = '#334155'; // clean dark slate horizontal steel band
  bctx.fillRect(0, 14, 256, 14);
  bctx.fillStyle = '#b9c1cb';
  bctx.fillRect(0, 44, 256, 20);
  bctx.fillStyle = '#e62b2d'; // crisp subtle motorsport safety stripe
  bctx.fillRect(0, 28, 256, 3);
  bctx.fillStyle = 'rgba(15,23,42,0.22)';
  bctx.fillRect(0, 0, 3, 64);
  bctx.fillRect(128, 0, 3, 64);
  const barrierTex = new THREE.CanvasTexture(barrierTexCanvas);
  barrierTex.colorSpace = THREE.SRGBColorSpace;
  barrierTex.wrapS = THREE.RepeatWrapping;
  const barrierMat = new THREE.MeshLambertMaterial({ map: barrierTex, side: THREE.DoubleSide });

  const fenceTex = isLowGfx ? null : buildCatchFenceTexture();
  if (fenceTex) fenceTex.repeat.set(1, 1);
  const fenceMat = fenceTex
    ? new THREE.MeshBasicMaterial({ map: fenceTex, alphaTest: 0.42, side: THREE.DoubleSide })
    : null;

  function buildWall(sideSign, name) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const fPos = [], fUv = [], fIdx = [];
    const step = 3;
    const wallHeight = 1.15;
    const fenceHeight = 3.2;
    let uAccum = 0;
    const count = Math.floor(NUM_SAMPLES / step);
    for (let k = 0; k <= count; k++) {
      const s = samples[(k * step) % NUM_SAMPLES];
      const base = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, sideSign * barrierOffset);
      const n = new THREE.Vector3().copy(s.left).multiplyScalar(-sideSign);
      positions.push(base.x, base.y - 0.1, base.z, base.x, base.y + wallHeight, base.z);
      normals.push(n.x, 0, n.z, n.x, 0, n.z);
      uvs.push(uAccum, 0, uAccum, 1);

      if (fenceMat) {
        fPos.push(base.x, base.y + wallHeight, base.z, base.x, base.y + wallHeight + fenceHeight, base.z);
        fUv.push(uAccum * 2, 0, uAccum * 2, 1);
      }

      uAccum += (ds * step) / 8;
      if (k < count) {
        const a = k * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        if (fenceMat) fIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const group = new THREE.Group();
    const wallMesh = new THREE.Mesh(geo, barrierMat);
    wallMesh.name = name;
    group.add(wallMesh);

    if (fenceMat) {
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fPos, 3));
      fGeo.setAttribute('uv', new THREE.Float32BufferAttribute(fUv, 2));
      fGeo.setIndex(fIdx);
      const fMesh = new THREE.Mesh(fGeo, fenceMat);
      fMesh.name = `${name}_fence`;
      group.add(fMesh);
    }
    return group;
  }
  trackGroup.add(buildWall(1, 'barrier_left'));
  trackGroup.add(buildWall(-1, 'barrier_right'));

  // Instanced catch fence steel posts (1 draw call total!)
  if (!isLowGfx) {
    const postStep = 6;
    const postCount = Math.floor(NUM_SAMPLES / postStep) * 2;
    const postGeo = new THREE.BoxGeometry(0.11, 3.6, 0.11);
    const postMat = new THREE.MeshLambertMaterial({ color: 0x3b4452 });
    const postInst = new THREE.InstancedMesh(postGeo, postMat, postCount);
    const dummy = new THREE.Object3D();
    let pi = 0;
    for (let i = 0; i < NUM_SAMPLES; i += postStep) {
      const s = samples[i];
      for (const sideSign of [1, -1]) {
        if (pi >= postCount) break;
        dummy.position.copy(s.pos).addScaledVector(s.left, sideSign * barrierOffset);
        dummy.position.y += 2.7;
        dummy.rotation.set(0, Math.atan2(s.left.x, s.left.z), 0);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        postInst.setMatrixAt(pi++, dummy.matrix);
      }
    }
    postInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(postInst);
  }

  // --- 9. Sleek Steel Lattice Truss Start/Finish Gantry (matches reference!) ---
  const gantry = new THREE.Group();
  const gantrySteel = new THREE.MeshLambertMaterial({ color: 0x475569 });
  const pillarX = barrierOffset + 1.5;
  for (const sx of [-pillarX, pillarX]) {
    // 4-leg open truss corner columns instead of chunky solid boxes
    for (const dx of [-0.45, 0.45]) {
      for (const dz of [-0.45, 0.45]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 9.0, 0.14), gantrySteel);
        leg.position.set(sx + dx, 4.5, dz);
        gantry.add(leg);
      }
    }
    for (let hy = 1.5; hy <= 8.5; hy += 1.75) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.11, 1.05), gantrySteel);
      rung.position.set(sx, hy, 0);
      gantry.add(rung);
    }
  }
  const bridgeTop = new THREE.Mesh(new THREE.BoxGeometry(pillarX * 2 + 1.2, 0.22, 1.2), gantrySteel);
  bridgeTop.position.set(0, 8.95, 0);
  gantry.add(bridgeTop);
  const bridgeBot = new THREE.Mesh(new THREE.BoxGeometry(pillarX * 2 + 1.2, 0.22, 1.2), gantrySteel);
  bridgeBot.position.set(0, 7.25, 0);
  gantry.add(bridgeBot);

  const banCanvas = document.createElement('canvas');
  banCanvas.width = 1280;
  banCanvas.height = 112;
  const bn = banCanvas.getContext('2d');
  bn.fillStyle = '#0f172a';
  bn.fillRect(0, 0, 1280, 112);
  bn.fillStyle = '#e62b2d';
  bn.fillRect(0, 0, 1280, 8);
  bn.fillRect(0, 104, 1280, 8);
  bn.fillStyle = '#f8fafc';
  bn.font = '800 54px sans-serif';
  bn.textAlign = 'center';
  bn.textBaseline = 'middle';
  bn.fillText('LUMIERE   ·   CIRCUIT DU SOLEIL', 640, 58);
  const banTex = new THREE.CanvasTexture(banCanvas);
  banTex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(23, 1.8),
    new THREE.MeshBasicMaterial({ map: banTex })
  );
  banner.position.set(0, 8.1, -0.63);
  banner.rotation.y = Math.PI;
  gantry.add(banner);
  const bannerBack = banner.clone();
  bannerBack.position.set(0, 8.1, 0.63);
  bannerBack.rotation.y = 0;
  gantry.add(bannerBack);
  trackGroup.add(gantry);

  // --- 10. Main Grandstand with Seated Crowd & VIP Glass Boxes ---
  const standGroup = new THREE.Group();
  standGroup.name = 'main_grandstand';
  const concreteMat = new THREE.MeshLambertMaterial({ color: 0xd9dee5 });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0xf1f5f9 });
  const crowdMat = new THREE.MeshLambertMaterial({ map: buildCrowdTexture() });
  const glassMat = new THREE.MeshBasicMaterial({ map: buildHospitalityGlassTexture() });
  const standX = 33.5;

  const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(12, 3.6, 108), concreteMat);
  baseBlock.position.set(standX, 1.8, -14);
  standGroup.add(baseBlock);

  const deckGeo = new THREE.PlaneGeometry(108, 12.2);
  deckGeo.rotateY(-Math.PI / 2);
  const crowdDeck = new THREE.Mesh(deckGeo, crowdMat);
  crowdDeck.rotation.z = -0.36;
  crowdDeck.position.set(standX - 1.2, 7.6, -14);
  standGroup.add(crowdDeck);

  const vipBox = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 104), glassMat);
  vipBox.position.set(standX + 5.2, 12.2, -14);
  standGroup.add(vipBox);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.65, 114), roofMat);
  roof.position.set(standX - 0.6, 14.8, -14);
  roof.rotation.z = 0.08;
  standGroup.add(roof);

  const fasciaTex = buildBoardTexture('LUMIERE GRANDSTAND', '#0f172a', '#f8fafc', '#e62b2d');
  const fascia = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 1.35),
    new THREE.MeshBasicMaterial({ map: fasciaTex })
  );
  fascia.rotation.y = -Math.PI / 2;
  fascia.position.set(standX - 10.65, 14.0, -14);
  standGroup.add(fascia);

  const strutGeo = new THREE.BoxGeometry(0.5, 11.4, 0.5);
  const strutInst = new THREE.InstancedMesh(strutGeo, gantrySteel, 5);
  const sDummy = new THREE.Object3D();
  [-66, -40, -14, 12, 38].forEach((rz, idx) => {
    sDummy.position.set(standX + 7.2, 9.2, rz);
    sDummy.rotation.set(0, 0, 0);
    sDummy.scale.set(1, 1, 1);
    sDummy.updateMatrix();
    strutInst.setMatrixAt(idx, sDummy.matrix);
  });
  strutInst.instanceMatrix.needsUpdate = true;
  standGroup.add(strutInst);
  trackGroup.add(standGroup);

  // --- 11. Pit Garages & Race Control Tower (x = -28 m) ---
  const pitBuilding = new THREE.Group();
  pitBuilding.name = 'pit_building';
  const pitMat = new THREE.MeshLambertMaterial({ map: buildPitGarageTexture() });
  const pitBody = new THREE.Mesh(new THREE.BoxGeometry(10, 5.2, 74), pitMat);
  pitBody.position.set(-28, 2.6, -24);
  pitBuilding.add(pitBody);
  const pitRoof = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 76), roofMat);
  pitRoof.position.set(-27.6, 5.45, -24);
  pitBuilding.add(pitRoof);
  const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 12.5, 10), concreteMat);
  tower.position.set(-29, 6.25, 8);
  pitBuilding.add(tower);
  const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(8.3, 2.6, 10.3), glassMat);
  towerGlass.position.set(-29, 10.6, 8);
  pitBuilding.add(towerGlass);
  trackGroup.add(pitBuilding);

  // --- 12. Trackside Sponsor Boards (batched into 4 InstancedMesh draw calls!) ---
  const boardDefs = [
    buildBoardTexture('LUMIERE', '#0f172a', '#ffffff', '#e62b2d'),
    buildBoardTexture('SOLEIL GP', '#f8fafc', '#0f172a', '#e62b2d'),
    buildBoardTexture('CHRONO', '#18202c', '#f8fafc', '#facc15'),
    buildBoardTexture('AERO', '#14532d', '#f8fafc', '#facc15'),
  ];
  const boardGeo = new THREE.PlaneGeometry(7.2, 1.5);
  const boardBuckets = [[], [], [], []];
  for (let i = 12; i < NUM_SAMPLES; i += 22) {
    const s = samples[i];
    const side = (i / 22) % 2 === 0 ? 1 : -1;
    const matIdx = Math.floor(i / 22) % boardDefs.length;
    const distOut = barrierOffset + 1.05;
    const dummy = new THREE.Object3D();
    dummy.position.copy(s.pos).addScaledVector(s.left, side * distOut);
    dummy.position.y += 1.68;
    dummy.lookAt(s.pos.x - s.flatTan.x * 16, s.pos.y + 1.68, s.pos.z - s.flatTan.z * 16);
    dummy.updateMatrix();
    boardBuckets[matIdx].push(dummy.matrix.clone());
  }
  boardBuckets.forEach((mats, bi) => {
    if (!mats.length) return;
    const inst = new THREE.InstancedMesh(
      boardGeo,
      new THREE.MeshBasicMaterial({ map: boardDefs[bi], side: THREE.DoubleSide }),
      mats.length
    );
    mats.forEach((m, idx) => inst.setMatrixAt(idx, m));
    inst.instanceMatrix.needsUpdate = true;
    trackGroup.add(inst);
  });

  // Braking distance marker boards (150 / 100 / 50m) approaching Turn 1 & Hairpin
  const brakeSigns = [
    { distFromZone: 150, label: '150' },
    { distFromZone: 100, label: '100' },
    { distFromZone: 50, label: '50' },
  ];
  const signTexCache = {};
  for (const targetS of [210, 1070]) {
    for (const bs of brakeSigns) {
      const s = samples[Math.floor(((targetS - bs.distFromZone + totalLength) % totalLength) / ds) % NUM_SAMPLES];
      if (!signTexCache[bs.label]) {
        signTexCache[bs.label] = buildBoardTexture(bs.label, '#f8fafc', '#0f172a', '#dc2626');
      }
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.35),
        new THREE.MeshBasicMaterial({ map: signTexCache[bs.label], side: THREE.DoubleSide })
      );
      sign.position.copy(s.pos).addScaledVector(s.left, barrierOffset + 0.9);
      sign.position.y += 1.85;
      sign.lookAt(s.pos.x - s.flatTan.x * 16, s.pos.y + 1.85, s.pos.z - s.flatTan.z * 16);
      trackGroup.add(sign);
    }
  }

  // --- 13. Dense Layered Alpha-Cutout Treeline (2 draw calls total, strictly ≥ 24 m from road!) ---
  const rand = mulberry32(1337);
  const treeCoords = [];
  const maxTrees = isLowGfx ? 110 : 230;
  for (let attempt = 0; attempt < 2600 && treeCoords.length < maxTrees; attempt++) {
    const wx = -640 + rand() * 840;
    const wz = -460 + rand() * 980;
    const dist = distanceToCenterline(wx, wz);
    if (dist < 24 || dist > 235) continue;
    if (wx > 14 && wx < 56 && wz > -88 && wz < 52) continue;
    if (wx < -14 && wx > -46 && wz > -72 && wz < 32) continue;
    const { sample } = findClosestSample(wx, wz);
    const wy = terrainHeight(wx, wz, sample.pos.y, dist);
    treeCoords.push({ x: wx, y: wy, z: wz, s: 0.72 + rand() * 0.88 });
  }
  if (treeCoords.length > 0) {
    const foliageTex = buildTreeFoliageTexture();
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 4.4, 5);
    trunkGeo.translate(0, 2.2, 0);
    const p1 = new THREE.PlaneGeometry(8.8, 9.6); p1.translate(0, 6.4, 0);
    const p2 = p1.clone(); p2.rotateY(Math.PI / 3);
    const p3 = p1.clone(); p3.rotateY((Math.PI * 2) / 3);

    const canopyGeo = new THREE.BufferGeometry();
    const srcGeos = [p1, p2, p3];
    const pos = new Float32Array(12 * 3);
    const uv = new Float32Array(12 * 2);
    const nor = new Float32Array(12 * 3);
    const idx = [];
    srcGeos.forEach((g, gi) => {
      pos.set(g.attributes.position.array, gi * 12);
      uv.set(g.attributes.uv.array, gi * 8);
      nor.set(g.attributes.normal.array, gi * 12);
      const b = gi * 4;
      idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    });
    canopyGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    canopyGeo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    canopyGeo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    canopyGeo.setIndex(idx);

    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c4632 });
    const canopyMat = new THREE.MeshBasicMaterial({
      map: foliageTex,
      alphaTest: 0.45,
      side: THREE.DoubleSide,
    });
    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
    const canopies = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    treeCoords.forEach((tc, i) => {
      dummy.position.set(tc.x, tc.y, tc.z);
      dummy.scale.set(tc.s, tc.s, tc.s);
      dummy.rotation.y = (i * 2.3) % (Math.PI * 2);
      dummy.updateMatrix();
      trunks.setMatrixAt(i, dummy.matrix);
      canopies.setMatrixAt(i, dummy.matrix);
      const v = 0.84 + rand() * 0.28;
      tint.setRGB(v * 0.94, v, v * 0.86);
      canopies.setColorAt(i, tint);
    });
    trunks.instanceMatrix.needsUpdate = true;
    canopies.instanceMatrix.needsUpdate = true;
    if (canopies.instanceColor) canopies.instanceColor.needsUpdate = true;
    trunks.name = 'distant_trees_trunks';
    canopies.name = 'distant_trees_crowns';
    trackGroup.add(trunks, canopies);
  }

  scene.add(trackGroup);

  return {
    curve,
    samples,
    numSamples: NUM_SAMPLES,
    totalLength,
    ds,
    gridSlots,
    barrierOffset,
    sunDir,
    findClosestSample,
    querySurface,
    distanceToCenterline,
  };
}
