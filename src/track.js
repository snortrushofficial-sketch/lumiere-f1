import * as THREE from 'three';
import { TRACK_WIDTH, KERB_WIDTH, RUNOFF_WIDTH, CAR_SPEC, TRACKS, WEATHERS } from './config.js';
import { buildBiomeAndProps } from './trackProps.js';
import { buildVolumetricClouds } from './volumetricClouds.js';
import { getCC0Models } from './cc0Models.js';

const NUM_SAMPLES = 720;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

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
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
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

function buildCatchFenceTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.fillStyle = 'rgba(42, 50, 62, 0.92)';
  for (const y of [4, 28, 54, 80, 106, 123]) ctx.fillRect(0, y, 128, 3);
  ctx.fillStyle = 'rgba(55, 65, 78, 0.55)';
  for (let x = 0; x < 128; x += 32) ctx.fillRect(x, 0, 2, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

const texCache = new Map();
function getCachedTex(loader, url, rx = 1, ry = 1, isColor = true, aniso = 2) {
  const key = `${url}|${rx}|${ry}|${isColor}|${aniso}`;
  if (texCache.has(key)) return texCache.get(key);
  const tex = loader.load(url);
  tex.wrapS = rx === 1 && ry === 1 && url.includes('sky_') ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.wrapT = url.includes('sky_') ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.anisotropy = aniso;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

const patchyGrassCache = new Map();
function buildImperfectGrassTex(baseUrl, seed = 42, isDry = false) {
  const key = `${baseUrl}|${seed}|${isDry}`;
  if (patchyGrassCache.has(key)) return patchyGrassCache.get(key);
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const rng = mulberry32(seed);

  // Immediate rich base so frame 1 already looks organic and non-uniform
  ctx.fillStyle = isDry ? '#8c7e4e' : '#4a6432';
  ctx.fillRect(0, 0, 512, 512);

  function paintImperfections() {
    // Organic patches: dry yellow-olive straw, damp dark moss, worn dirt spots
    const patchColors = isDry
      ? ['rgba(130,108,64,0.34)', 'rgba(88,82,42,0.28)', 'rgba(162,142,88,0.28)', 'rgba(72,62,40,0.24)']
      : ['rgba(32,52,24,0.38)', 'rgba(104,114,48,0.34)', 'rgba(128,112,62,0.30)', 'rgba(62,56,36,0.26)', 'rgba(46,74,34,0.28)'];
    for (let i = 0; i < 165; i++) {
      const px = rng() * 512;
      const py = rng() * 512;
      const rad = 14 + rng() * 56;
      const col = patchColors[Math.floor(rng() * patchColors.length)];
      const g = ctx.createRadialGradient(px, py, rad * 0.1, px, py, rad);
      g.addColorStop(0, col);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      // Tile seamlessly across canvas borders
      for (const ox of [-512, 0, 512]) {
        for (const oy of [-512, 0, 512]) {
          if (px + ox + rad < 0 || px + ox - rad > 512 || py + oy + rad < 0 || py + oy - rad > 512) continue;
          ctx.beginPath();
          ctx.arc(px + ox, py + oy, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    // Subtle bare earth/gravel flecks & blade texture streaks
    for (let i = 0; i < 1400; i++) {
      const bx = rng() * 512;
      const by = rng() * 512;
      const len = 3 + rng() * 9;
      const t = rng();
      ctx.strokeStyle = t < 0.35
        ? 'rgba(30,44,20,0.28)'
        : t < 0.68
          ? 'rgba(148,140,72,0.26)'
          : 'rgba(92,78,52,0.22)';
      ctx.lineWidth = 1 + rng() * 1.4;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (rng() - 0.5) * 4, by - len);
      ctx.stroke();
    }
  }

  paintImperfections();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    ctx.drawImage(img, 0, 0, 512, 512);
    paintImperfections();
    // Subtle dry dirt track-edge wear along left/right strip edges
    const edgeGradL = ctx.createLinearGradient(0, 0, 96, 0);
    edgeGradL.addColorStop(0, isDry ? 'rgba(122,96,60,0.34)' : 'rgba(84,74,50,0.32)');
    edgeGradL.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = edgeGradL;
    ctx.fillRect(0, 0, 96, 512);
    tex.needsUpdate = true;
    if (tex.userData?.onReady) tex.userData.onReady.forEach((fn) => fn());
  };
  img.src = baseUrl;

  patchyGrassCache.set(key, tex);
  return tex;
}

const TRACK_SCALE = 1.85;

export function buildTrack(scene, isLowGfx = false, trackDef = TRACKS[0], weatherDef = WEATHERS[0]) {
  const runoffW = trackDef.isOsmReal ? 3.2 : RUNOFF_WIDTH;
  const effScale = trackDef.isOsmReal ? 1.0 : TRACK_SCALE;
  const controlPts = trackDef.controlPoints.map(([x, y, z]) => new THREE.Vector3(x * effScale, y, z * effScale));
  const curve = new THREE.CatmullRomCurve3(controlPts, true, 'catmullrom', 0.45);
  const totalLength = curve.getLength();

  const samples = [];
  const up = new THREE.Vector3(0, 1, 0);
  let tMinX = Infinity, tMaxX = -Infinity, tMinZ = Infinity, tMaxZ = -Infinity;
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const t = i / NUM_SAMPLES;
    const pos = curve.getPointAt(t);
    if (pos.x < tMinX) tMinX = pos.x; if (pos.x > tMaxX) tMaxX = pos.x;
    if (pos.z < tMinZ) tMinZ = pos.z; if (pos.z > tMaxZ) tMaxZ = pos.z;
    const tangent = curve.getTangentAt(t).normalize();
    const flatTan = new THREE.Vector3(tangent.x, 0, tangent.z).normalize();
    const left = new THREE.Vector3().crossVectors(up, flatTan).normalize();
    const right = new THREE.Vector3().copy(left).negate();
    samples.push({
      i, t, s: t * totalLength, pos, tangent, flatTan, left, right,
      curvature: 0, absCurvature: 0, safeSpeed: CAR_SPEC.maxSpeed, racingOffset: 0,
      isCorner: false, isHairpin: false, hasKerb: false,
    });
  }
  const trackCx = (tMinX + tMaxX) * 0.5;
  const trackCz = (tMinZ + tMaxZ) * 0.5;
  const trackMaxR = Math.hypot(tMaxX - tMinX, tMaxZ - tMinZ) * 0.5;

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
    let sumSigned = 0, sumAbs = 0, maxAbs = 0;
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
    samples[i].isHairpin = avgAbs > 0.0110;
    samples[i].racingOffset = THREE.MathUtils.clamp(avgSigned * 290, -3.8, 3.8);

    const k = Math.max(0.0001, Math.max(avgAbs, maxAbs * 0.92));
    let v = CAR_SPEC.maxSpeed;
    for (let it = 0; it < 6; it++) {
      const f = v / CAR_SPEC.maxSpeed;
      const latGrip = CAR_SPEC.baseLateralGrip + CAR_SPEC.aeroLateralGrip * f * f;
      v = Math.min(CAR_SPEC.maxSpeed, Math.sqrt((latGrip * 0.85) / k));
    }
    samples[i].safeSpeed = Math.max(19, v);
  }

  const brakeA = CAR_SPEC.brakeDecel * 0.86;
  for (let pass = 0; pass < 3; pass++) {
    for (let i = NUM_SAMPLES - 1; i >= 0; i--) {
      const cur = samples[i];
      const next = samples[(i + 1) % NUM_SAMPLES];
      const vMaxEntry = Math.sqrt(next.safeSpeed * next.safeSpeed + 2 * brakeA * ds);
      if (vMaxEntry < cur.safeSpeed) cur.safeSpeed = vMaxEntry;
    }
  }

  // Mark 2 clear straight-line DRS zones on every circuit:
  // Zone 1: Main Start/Finish straight (after final corner exit)
  // Zone 2: Longest straight run in the middle half of the lap (frac 0.30..0.78)
  const drsZones = [];
  function markDrsZone(startIdx, lenSteps, label) {
    const endIdx = (startIdx + lenSteps) % NUM_SAMPLES;
    for (let k = 0; k <= lenSteps; k++) {
      samples[(startIdx + k) % NUM_SAMPLES].isDrsZone = true;
    }
    drsZones.push({ startIdx, endIdx, startFrac: startIdx / NUM_SAMPLES, endFrac: endIdx / NUM_SAMPLES, label });
  }
  // Zone 1: main straight
  markDrsZone(2, Math.round(145 / ds), 'DRS 1');
  // Zone 2: find straightest window in second half of circuit
  let bestMidStart = Math.round(NUM_SAMPLES * 0.45);
  let bestMidCurv = Infinity;
  const midWin = Math.round(165 / ds);
  for (let i = Math.round(NUM_SAMPLES * 0.28); i < Math.round(NUM_SAMPLES * 0.72); i += 4) {
    let sum = 0;
    for (let k = 0; k < midWin; k++) sum += samples[(i + k) % NUM_SAMPLES].absCurvature;
    if (sum < bestMidCurv) { bestMidCurv = sum; bestMidStart = i; }
  }
  markDrsZone(bestMidStart, midWin, 'DRS 2');

  for (let i = 0; i < NUM_SAMPLES; i++) {
    const s = samples[i];
    s.hasKerb = s.isCorner || s.s < 32 || (s.s > 150 && s.s < 260);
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

  // Returns lowest road Y within radius (prevents terrain poking through Suzuka underpass!)
  function minTrackHeightNear(x, z, radius = 38) {
    const rSq = radius * radius;
    let minY = Infinity;
    for (let i = 0; i < NUM_SAMPLES; i += 2) {
      const p = samples[i].pos;
      const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
      if (dSq <= rSq && p.y < minY) minY = p.y;
    }
    return minY;
  }

  function findClosestSample(x, z, hintIndex = -1, refY = null) {
    let bestIdx = 0, bestScore = Infinity, bestDistSq = Infinity;
    const hasY = refY !== null && refY !== undefined;
    if (hintIndex >= 0) {
      const rad = 34;
      for (let k = -rad; k <= rad; k++) {
        const idx = (hintIndex + k + NUM_SAMPLES) % NUM_SAMPLES;
        const p = samples[idx].pos;
        const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
        const yPen = hasY ? Math.pow(p.y - refY, 2) * 25.0 : 0;
        const score = dSq + yPen;
        if (score < bestScore) { bestScore = score; bestDistSq = dSq; bestIdx = idx; }
      }
      if (bestDistSq < 46 * 46) return { sample: samples[bestIdx], dist: Math.sqrt(bestDistSq), idx: bestIdx };
    }
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const p = samples[i].pos;
      const dSq = (x - p.x) ** 2 + (z - p.z) ** 2;
      const yPen = hasY ? Math.pow(p.y - refY, 2) * 25.0 : 0;
      const score = dSq + yPen;
      if (score < bestScore) { bestScore = score; bestDistSq = dSq; bestIdx = i; }
    }
    return { sample: samples[bestIdx], dist: Math.sqrt(bestDistSq), idx: bestIdx };
  }

  function querySurface(x, z, hintIndex = -1, refY = null, out = null) {
    const found = findClosestSample(x, z, hintIndex, refY);
    const idx = found.idx;
    const s = samples[idx];
    const dx = x - s.pos.x;
    const dz = z - s.pos.z;
    const along = dx * s.flatTan.x + dz * s.flatTan.z;

    // Exact chord segment interpolation between adjacent rendered mesh vertices
    let i0 = idx, i1 = (idx + 1) % NUM_SAMPLES;
    if (along < 0) {
      i0 = (idx - 1 + NUM_SAMPLES) % NUM_SAMPLES;
      i1 = idx;
    }
    const p0 = samples[i0].pos;
    const p1 = samples[i1].pos;
    const sx = p1.x - p0.x, sz = p1.z - p0.z;
    const segLenSq = sx * sx + sz * sz;
    let alpha = segLenSq > 1e-6 ? ((x - p0.x) * sx + (z - p0.z) * sz) / segLenSq : 0;
    if (alpha < 0) alpha = 0;
    else if (alpha > 1) alpha = 1;

    const baseY = p0.y + (p1.y - p0.y) * alpha;
    const s0 = samples[i0], s1 = samples[i1];
    const lx = s0.left.x + (s1.left.x - s0.left.x) * alpha;
    const lz = s0.left.z + (s1.left.z - s0.left.z) * alpha;
    const lLen = Math.hypot(lx, lz) || 1;
    const cxSeg = p0.x + sx * alpha;
    const czSeg = p0.z + sz * alpha;
    const lateral = ((x - cxSeg) * lx + (z - czSeg) * lz) / lLen;
    const absLat = Math.abs(lateral);
    const halfTrack = TRACK_WIDTH * 0.5;
    const hasKerb = s0.hasKerb || s1.hasKerb;

    let surface = 'asphalt';
    let surfaceYOffset = 0.015; // slight clearance above asphalt ribbon & decals so road never renders over car floor
    if (absLat > halfTrack + KERB_WIDTH + runoffW) {
      surface = 'grass';
      surfaceYOffset = 0.0;
    } else if (absLat > halfTrack + KERB_WIDTH) {
      surface = (s.isHairpin || s.absCurvature > 0.008) ? 'gravel' : 'grass';
      surfaceYOffset = surface === 'gravel' ? 0.004 : -0.006;
    } else if (absLat > halfTrack) {
      if (hasKerb) {
        surface = 'kerb';
        const kerbFrac = (absLat - halfTrack) / KERB_WIDTH;
        surfaceYOffset = 0.022 + kerbFrac * 0.050 + 0.012; // exact rendered kerb slope + clearance
      } else {
        surface = 'grass';
        surfaceYOffset = -0.006;
      }
    }

    const res = out || { sample: s, idx, y: 0, lateral: 0, absLat: 0, dist: 0, surface, maxBarrierOffset: halfTrack + KERB_WIDTH + runoffW };
    res.sample = s;
    res.idx = idx;
    res.y = baseY + surfaceYOffset;
    res.lateral = lateral;
    res.absLat = absLat;
    res.dist = Math.abs(lateral);
    res.surface = surface;
    res.maxBarrierOffset = halfTrack + KERB_WIDTH + runoffW;
    return res;
  }

  // Texture loader with mipmaps & crisp anisotropy for real PBR photo detail
  const texLoader = new THREE.TextureLoader();
  const maxAniso = isLowGfx ? 1 : 4;

  const biome = trackDef.biome || 'modern';
  const isDesert = biome === 'desert';
  const isStreetNight = biome === 'street_night';
  const isMonaco = biome === 'monaco';
  const isForest = biome === 'forest' || biome === 'old_park';
  const isSoleil = trackDef.id === 'spa' || trackDef.id === 'portimao';
  const asphaltDiff = getCachedTex(texLoader, '/textures/pbr/asphalt_rich.jpg', 1, 1, true, maxAniso);
  const asphaltNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/asphalt_nor.jpg', 1, 1, false, maxAniso);
  const asphaltRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/asphalt_rough.jpg', 1, 1, false, maxAniso);

  const grassDiff = getCachedTex(texLoader, trackDef.grassTex, 1, 1, true, maxAniso);
  const grassNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/grass_nor.jpg', 1, 1, false, maxAniso);
  const grassRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/grass_rough.jpg', 1, 1, false, maxAniso);

  const hillTexUrl = isDesert ? '/textures/sand_desert.jpg' : isForest ? '/textures/grass_rich.jpg' : '/textures/hill_diff.jpg';
  const hillBaseSeed = trackDef.id.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 1337);
  let hillDiff;
  if (isForest) {
    const hillPatchBase = buildImperfectGrassTex(trackDef.grassTex, hillBaseSeed + 17, false);
    hillDiff = hillPatchBase.clone();
    hillDiff.wrapS = THREE.RepeatWrapping;
    hillDiff.wrapT = THREE.RepeatWrapping;
    hillDiff.repeat.set(42, 42);
    hillDiff.anisotropy = maxAniso;
    hillDiff.needsUpdate = true;
    // Keep cloned wrapper updated when async photo grass image finishes compositing
    if (!hillPatchBase.userData) hillPatchBase.userData = {};
    if (!hillPatchBase.userData.onReady) hillPatchBase.userData.onReady = [];
    hillPatchBase.userData.onReady.push(() => { hillDiff.needsUpdate = true; });
  } else {
    hillDiff = getCachedTex(texLoader, hillTexUrl, isDesert ? 52 : 44, isDesert ? 52 : 44, true, maxAniso);
  }
  const hillNor = isLowGfx ? null : getCachedTex(texLoader, isDesert ? '/textures/pbr/gravel_nor.jpg' : '/textures/pbr/aerial_rock_nor.jpg', isDesert ? 52 : 44, isDesert ? 52 : 44, false, maxAniso);
  const hillRough = isLowGfx ? null : getCachedTex(texLoader, isDesert ? '/textures/pbr/gravel_rough.jpg' : '/textures/pbr/aerial_rock_rough.jpg', isDesert ? 52 : 44, isDesert ? 52 : 44, false, maxAniso);

  const gravelDiff = getCachedTex(texLoader, isDesert ? '/textures/sand_desert.jpg' : '/textures/gravel_diff.jpg', 1, 1, true, maxAniso);
  const gravelNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/gravel_nor.jpg', 1, 1, false, maxAniso);
  const gravelRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/gravel_rough.jpg', 1, 1, false, maxAniso);

  const kerbUrl = trackDef.kerbStyle === 'red_yellow' ? '/textures/kerb_red_yellow.jpg' : '/textures/kerb_worn.jpg';
  const kerbTex = getCachedTex(texLoader, kerbUrl, 1, 1, true, maxAniso);
  const kerbNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/kerb_nor.jpg', 1, 1, false, maxAniso);
  const kerbRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/kerb_rough.jpg', 1, 1, false, maxAniso);

  const concDiff = getCachedTex(texLoader, '/textures/pbr/concrete_diff.jpg', 3, 2, true, maxAniso);
  const concNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/concrete_nor.jpg', 3, 2, false, maxAniso);
  const concRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/concrete_rough.jpg', 3, 2, false, maxAniso);

  const metalDiff = getCachedTex(texLoader, '/textures/pbr/metal_diff.jpg', 2, 1, true, maxAniso);
  const metalNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/metal_nor.jpg', 2, 1, false, maxAniso);
  const metalRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/metal_rough.jpg', 2, 1, false, maxAniso);

  const crowdTex = getCachedTex(texLoader, '/textures/crowd_real.jpg', 3, 1, true, maxAniso);
  const pitTex = getCachedTex(texLoader, '/textures/pit_real.jpg', 2, 1, true, maxAniso);
  const treeTex = getCachedTex(texLoader, trackDef.treeTex, 1, 1, true, 2);
  const bushTex = getCachedTex(texLoader, '/textures/pbr/bush_sage.png', 1, 1, true, 2);
  const tuftTex = getCachedTex(texLoader, '/textures/pbr/grass_tuft.png', 1, 1, true, 2);

  const trackGroup = new THREE.Group();
  trackGroup.name = 'track_world';

  // --- 1. Real Photographic Cloud Sky Dome (ALL weathers & quality modes — ZERO flat colour skies!) ---
  const skyTex = getCachedTex(texLoader, weatherDef.skyTex, 2, 1, true, 2);
  skyTex.wrapS = THREE.MirroredRepeatWrapping;
  skyTex.needsUpdate = true;
  const skyGeo = new THREE.SphereGeometry(1580, 28, 16);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false, fog: false });
  const skyDome = new THREE.Mesh(skyGeo, skyMat);
  skyDome.position.set(trackCx, -40, trackCz);
  skyDome.name = 'cloud_sky_dome';
  trackGroup.add(skyDome);

  // Volumetric-style 3D drifting FBM cloud shell (Standard mode; Low GFX skips for max FPS!)
  const volClouds = isLowGfx ? null : buildVolumetricClouds(weatherDef, trackCx, trackCz);
  if (volClouds) trackGroup.add(volClouds.mesh);
  const updateClouds = volClouds ? volClouds.update : () => {};

  // Visible glowing sun disc + atmospheric halo in Sunny & Sunset!
  if (weatherDef.id === 'sunny' || weatherDef.id === 'sunset') {
    const isSet = weatherDef.id === 'sunset';
    const sunSpriteCanvas = document.createElement('canvas');
    sunSpriteCanvas.width = 256; sunSpriteCanvas.height = 256;
    const sctx = sunSpriteCanvas.getContext('2d');
    const sg = sctx.createRadialGradient(128, 128, 6, 128, 128, 124);
    if (isSet) {
      sg.addColorStop(0.0, 'rgba(255, 250, 224, 1.0)');
      sg.addColorStop(0.14, 'rgba(255, 200, 120, 0.92)');
      sg.addColorStop(0.36, 'rgba(255, 130, 56, 0.42)');
      sg.addColorStop(1.0, 'rgba(255, 110, 40, 0.0)');
    } else {
      sg.addColorStop(0.0, 'rgba(255, 255, 240, 1.0)');
      sg.addColorStop(0.16, 'rgba(255, 245, 210, 0.65)');
      sg.addColorStop(0.45, 'rgba(255, 235, 185, 0.16)');
      sg.addColorStop(1.0, 'rgba(255, 235, 185, 0.0)');
    }
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 256, 256);
    const sunSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(sunSpriteCanvas),
      transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    }));
    const sp = weatherDef.sunPos;
    const dir = new THREE.Vector3(sp[0], sp[1], sp[2]).normalize();
    sunSprite.position.set(trackCx + dir.x * 1350, dir.y * 1350, trackCz + dir.z * 1350);
    sunSprite.scale.set(isSet ? 420 : 250, isSet ? 420 : 250, 1);
    trackGroup.add(sunSprite);
  }

  // --- 2. Sharp Ridged PBR Mountains & Layered Distant Alpine/Canyon Ranges ---
  const terrainSize = Math.max(2600, Math.ceil((trackMaxR * 2 + 1200) / 100) * 100);
  const terrainSegs = isLowGfx ? 52 : 88;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tColors = new Float32Array(tPos.count * 3);
  const colLush = new THREE.Color(trackDef.hillPalette.lush);
  const colMeadow = new THREE.Color(trackDef.hillPalette.meadow);
  const colMoss = new THREE.Color(trackDef.hillPalette.moss);
  const colRock = new THREE.Color(trackDef.hillPalette.rock);
  const colDarkCliff = new THREE.Color(isSoleil ? 0x56463b : 0x4c5358);
  const colSnow = new THREE.Color(0xeef2f6);
  const cTmp = new THREE.Color();

  // Sharp ridged multifractal wave (gives real craggy ridges instead of soft sine blobs!)
  function ridged(v) {
    const r = 1.0 - Math.abs(Math.sin(v));
    return r * r;
  }

  const elevAmp =
    isStreetNight ? 0.04 :
    isDesert ? 0.08 :
    trackDef.id === 'silverstone' ? 0.22 :
    (biome === 'park_lake' || biome === 'modern' || biome === 'old_park') ? 0.28 :
    isMonaco ? 0.68 :
    biome === 'hills_festival' ? 0.52 :
    biome === 'rolling_hills' ? 0.92 :
    0.72;
  function sampleDemTerrain(wx, wz) {
    const dt = trackDef.demTerrain;
    if (!dt) return null;
    const u = (wx - dt.xMin) / Math.max(1, dt.xMax - dt.xMin);
    const v = (wz - dt.zMin) / Math.max(1, dt.zMax - dt.zMin);
    const gx = THREE.MathUtils.clamp(u * (dt.nx - 1), 0, dt.nx - 1.001);
    const gz = THREE.MathUtils.clamp(v * (dt.nz - 1), 0, dt.nz - 1.001);
    const ix = Math.floor(gx), iz = Math.floor(gz);
    const fx = gx - ix, fz = gz - iz;
    const h00 = dt.heights[iz][ix];
    const h10 = dt.heights[iz][ix + 1];
    const h01 = dt.heights[iz + 1][ix];
    const h11 = dt.heights[iz + 1][ix + 1];
    return (h00 * (1 - fx) + h10 * fx) * (1 - fz) + (h01 * (1 - fx) + h11 * fx) * fz;
  }

  function terrainHeight(wx, wz, trackY, dist) {
    const safeBaseY = trackDef.hasBridge ? Math.min(trackY, minTrackHeightNear(wx, wz, 52)) : trackY;
    // Wide flat apron keeps 25-30m terrain grid triangles strictly BELOW road, kerbs, runoff & barriers!
    if (dist < 42) return safeBaseY - 1.05;
    const onPad =
      (wx > 10 && wx < 78 && wz > -145 && wz < 82) ||
      (wx < -10 && wx > -68 && wz > -145 && wz < 60);
    if (onPad) return safeBaseY - 0.85;

    // REAL AWS Terrarium DEM elevation relief (SRTM / EU-DEM / Copernicus)!
    if (trackDef.demTerrain) {
      const demY = sampleDemTerrain(wx, wz);
      const blend = THREE.MathUtils.smoothstep(dist, 42, 118);
      // Keep tiny fine rock detail on high cliffs without distorting road apron or sea harbour
      const micro = demY > 8 ? (ridged(wx * 0.015 + wz * 0.012) - 0.35) * 4.2 * blend : 0;
      const roadSafe = safeBaseY - 1.05;
      // Blend smoothly from safe flat apron into exact DEM hillside / sea floor!
      return roadSafe * (1 - blend) + (demY + micro) * blend;
    }

    const closeRise = THREE.MathUtils.smoothstep(dist, 52, 165);
    const farRise = THREE.MathUtils.smoothstep(dist, 120, 390);
    const r1 = ridged(wx * 0.0056 + wz * 0.0029 + 0.5);
    const r2 = ridged(wx * 0.0094 - wz * 0.0072 + 1.9);
    const r3 = ridged(wx * 0.019 + wz * 0.015 + 0.8);
    const crag = (r1 * 56 + r2 * 34 + r3 * 13) * elevAmp;
    const massif = Math.pow(ridged(wx * 0.0027 - wz * 0.0022 + 0.7), 1.6) * 142 * farRise * elevAmp;
    const gully = Math.sin(wx * 0.032 + wz * 0.024) * 4.5 * closeRise;
    const baseSlope = (closeRise * 18 + farRise * 28 + Math.max(0, dist - 300) * 0.11) * elevAmp;
    return safeBaseY - 0.95 + Math.max(-2.0, baseSlope * 0.62 + crag * closeRise * 0.78 + massif + gully);
  }

  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) + trackCx;
    const wz = tPos.getZ(i) + trackCz;
    tPos.setX(i, wx);
    tPos.setZ(i, wz);
    const { sample, dist } = findClosestSample(wx, wz);
    const y = terrainHeight(wx, wz, sample.pos.y, dist);
    tPos.setY(i, y);

    const hRel = y - sample.pos.y;
    const patch = 0.5 + 0.5 * Math.sin(wx * 0.019) * Math.cos(wz * 0.015);
    const patchFine = 0.5 + 0.5 * Math.sin(wx * 0.061 + wz * 0.047) * Math.cos(wz * 0.053 - wx * 0.029);
    const dryPatch = THREE.MathUtils.smoothstep(Math.sin(wx * 0.024 - wz * 0.017) * Math.cos(wx * 0.011 + wz * 0.027), 0.12, 0.72);
    cTmp.copy(colLush).lerp(colMeadow, patch * 0.52);
    cTmp.lerp(colMoss, (0.5 + 0.5 * Math.cos((wx + wz) * 0.013)) * 0.36);
    if (!isDesert && !isStreetNight) {
      // Break up uniform clean green with dry olive-straw and dark mossy soil mottling
      cTmp.lerp(colRock, dryPatch * 0.24 + patchFine * 0.12);
      const darkFloor = THREE.MathUtils.smoothstep(patchFine, 0.58, 0.96);
      cTmp.lerp(colDarkCliff, darkFloor * 0.18);
    }
    const rockMix = THREE.MathUtils.smoothstep(hRel, 16, 56);
    cTmp.lerp(colRock, rockMix * 0.76);
    // Dark rocky cliff bands along steeper ridges
    const cliffNoise = ridged(wx * 0.014 - wz * 0.011 + 2.1);
    if (hRel > 22 && cliffNoise > 0.55) {
      cTmp.lerp(colDarkCliff, (cliffNoise - 0.55) * 1.4);
    }
    // Natural snow dusting only on high alpine Spielberg / Portimao peaks
    const hasSnow = trackDef.id === 'spielberg' || trackDef.id === 'portimao';
    if (hasSnow) {
      const snowStart = trackDef.id === 'spielberg' ? 92 : 112;
      const snowMix = THREE.MathUtils.smoothstep(hRel, snowStart, snowStart + 42);
      if (snowMix > 0) cTmp.lerp(colSnow, snowMix * (0.72 + 0.25 * patch));
    }
    tColors[i * 3] = cTmp.r;
    tColors[i * 3 + 1] = cTmp.g;
    tColors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tColors, 3));
  terrainGeo.computeVertexNormals();
  const terrainMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: hillDiff, vertexColors: true, color: 0xffffff })
    : new THREE.MeshStandardMaterial({
        map: hillDiff,
        normalMap: hillNor,
        normalScale: new THREE.Vector2(1.45, 1.45),
        roughnessMap: hillRough,
        roughness: 0.94,
        metalness: 0.02,
        vertexColors: true,
        color: 0xffffff,
      });
  const terrain = new THREE.Mesh(terrainGeo, terrainMat);
  terrain.receiveShadow = !isLowGfx;
  terrain.name = 'terrain';
  trackGroup.add(terrain);

  // Outer layered distant mountain/horizon ring (1 draw call — biome-scaled so flat cities/deserts stay flat!)
  {
    const ringSegs = 128;
    const innerR = Math.max(960, trackMaxR + 320);
    const hasAlpineRing = trackDef.id === 'spielberg' || trackDef.id === 'portimao';
    const ringScale = isStreetNight ? 0.06 : isDesert ? 0.12 : trackDef.id === 'silverstone' ? 0.18 : Math.max(0.28, elevAmp * 0.95);
    const rPos = [], rNor = [], rCol = [], rIdx = [];
    const hazeBase = new THREE.Color(weatherDef.fogHex).lerp(colDarkCliff, isStreetNight ? 0.10 : 0.22);
    const hazePeak = new THREE.Color(weatherDef.fogHex).lerp(colRock, isStreetNight ? 0.12 : 0.26).lerp(colSnow, hasAlpineRing ? 0.20 : 0.0);
    for (let i = 0; i <= ringSegs; i++) {
      const ang = (i / ringSegs) * Math.PI * 2;
      const rad = innerR + Math.sin(ang * 4.0) * 55;
      const rx = trackCx + Math.cos(ang) * rad;
      const rz = trackCz + Math.sin(ang) * rad;
      const h1 = 0.5 + 0.5 * Math.sin(ang * 5.0 + 0.4);
      const h2 = 0.5 + 0.5 * Math.cos(ang * 11.0 + 1.9);
      const h3 = 0.5 + 0.5 * Math.sin(ang * 21.0 + 0.8);
      const pk = (h1 * 68 + h2 * 38 + h3 * 16) * ringScale;
      const topH = (isStreetNight ? 4 : isDesert ? 8 : 20) + pk;
      rPos.push(rx, -20, rz, rx, topH, rz);
      const nx = -Math.cos(ang), nz = -Math.sin(ang);
      rNor.push(nx, 0.2, nz, nx, 0.45, nz);
      rCol.push(hazeBase.r, hazeBase.g, hazeBase.b, hazePeak.r, hazePeak.g, hazePeak.b);
      if (i < ringSegs) {
        const b = i * 2;
        rIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const rGeo = new THREE.BufferGeometry();
    rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
    rGeo.setAttribute('normal', new THREE.Float32BufferAttribute(rNor, 3));
    rGeo.setAttribute('color', new THREE.Float32BufferAttribute(rCol, 3));
    rGeo.setIndex(rIdx);
    const rMesh = new THREE.Mesh(
      rGeo,
      new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: true })
    );
    rMesh.name = 'distant_mountain_ring';
    trackGroup.add(rMesh);
  }

  function buildRibbon(leftOffsetFn, rightOffsetFn, yOffset, uScale, vTileMeters, mat, name, receiveShadow = true, vertexColorFn = null) {
    const positions = [], normals = [], uvs = [], indices = [];
    const colors = vertexColorFn ? [] : null;
    const cBuf = vertexColorFn ? new THREE.Color() : null;
    for (let i = 0; i <= NUM_SAMPLES; i++) {
      const s = samples[i % NUM_SAMPLES];
      const lOff = typeof leftOffsetFn === 'function' ? leftOffsetFn(s) : leftOffsetFn;
      const rOff = typeof rightOffsetFn === 'function' ? rightOffsetFn(s) : rightOffsetFn;
      const pl = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, lOff);
      const pr = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, rOff);
      pl.y += yOffset;
      pr.y += yOffset;
      positions.push(pl.x, pl.y, pl.z, pr.x, pr.y, pr.z);
      if (vertexColorFn) {
        vertexColorFn(pl.x, pl.z, 0, cBuf); colors.push(cBuf.r, cBuf.g, cBuf.b);
        vertexColorFn(pr.x, pr.z, 1, cBuf); colors.push(cBuf.r, cBuf.g, cBuf.b);
      }
      const n = new THREE.Vector3().crossVectors(s.left, s.tangent).normalize();
      if (n.y < 0) n.negate();
      normals.push(n.x, n.y, n.z, n.x, n.y, n.z);
      const v = (i * ds) / vTileMeters;
      uvs.push(0, v, uScale, v);
      if (i < NUM_SAMPLES) {
        const a = i * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    if (colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = receiveShadow && !isLowGfx;
    mesh.name = name;
    return mesh;
  }

  // --- 3. Full PBR Asphalt (rich high-contrast aggregate; wet sky-mirror sheen in Rain!) ---
  const halfW = TRACK_WIDTH * 0.5;
  const isWet = weatherDef.isWet;
  const isNight = Boolean(weatherDef.isNight);
  const theme = trackDef.theme || {};
  const roadColor = isWet ? 0x6f7c8a : (theme.asphalt ?? (isNight ? 0xb4bcc8 : 0xd0cec8));
  const roadMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: asphaltDiff, color: isWet ? 0x7b8794 : roadColor })
    : new THREE.MeshStandardMaterial({
        map: asphaltDiff,
        normalMap: asphaltNor,
        normalScale: new THREE.Vector2(isWet ? 0.25 : 1.28, isWet ? 0.25 : 1.28),
        roughnessMap: isWet ? null : asphaltRough,
        roughness: isWet ? 0.11 : isNight ? 0.60 : 0.84,
        metalness: isWet ? 0.46 : isNight ? 0.14 : 0.06,
        envMapIntensity: isWet ? 1.95 : isNight ? 1.0 : 0.80,
        color: roadColor,
      });
  trackGroup.add(buildRibbon(halfW, -halfW, 0.0, 2.5, 5.4, roadMat, 'track_asphalt', true));

  // Rubbered racing groove ribbon (stronger dark rubbered twin-track contrast!)
  const grooveCanvas = document.createElement('canvas');
  grooveCanvas.width = 128;
  grooveCanvas.height = 16;
  const gctx = grooveCanvas.getContext('2d');
  const gGrad = gctx.createLinearGradient(0, 0, 128, 0);
  gGrad.addColorStop(0.0, 'rgba(12,15,20,0)');
  gGrad.addColorStop(0.24, 'rgba(12,15,20,0.44)');
  gGrad.addColorStop(0.42, 'rgba(12,15,20,0.16)');
  gGrad.addColorStop(0.58, 'rgba(12,15,20,0.16)');
  gGrad.addColorStop(0.76, 'rgba(12,15,20,0.44)');
  gGrad.addColorStop(1.0, 'rgba(12,15,20,0)');
  gctx.fillStyle = gGrad;
  gctx.fillRect(0, 0, 128, 16);
  const grooveMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(grooveCanvas),
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  });
  trackGroup.add(
    buildRibbon((s) => s.racingOffset + 2.7, (s) => s.racingOffset - 2.7, 0.013, 1, 18, grooveMat, 'racing_groove', false)
  );

  // Corner braking & apex tyre skid marks (automatically laid along every corner zone!)
  {
    const skCanvas = document.createElement('canvas');
    skCanvas.width = 64; skCanvas.height = 16;
    const skCtx = skCanvas.getContext('2d');
    skCtx.fillStyle = 'rgba(10,12,16,0.52)';
    skCtx.fillRect(10, 0, 9, 16);
    skCtx.fillRect(45, 0, 9, 16);
    const skMat = new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(skCanvas),
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2,
    });
    const skPos = [], skNor = [], skUv = [], skIdx = [];
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const s0 = samples[i], s1 = samples[(i + 1) % NUM_SAMPLES];
      const nextCorner = samples[(i + 6) % NUM_SAMPLES].isCorner;
      if (!s0.isCorner && !nextCorner) continue;
      const off0 = s0.racingOffset * 0.92;
      const off1 = s1.racingOffset * 0.92;
      const p0l = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, off0 + 1.15);
      const p0r = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, off0 - 1.15);
      const p1l = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, off1 + 1.15);
      const p1r = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, off1 - 1.15);
      const idx = skPos.length / 3;
      skPos.push(p0l.x, p0l.y + 0.017, p0l.z, p0r.x, p0r.y + 0.017, p0r.z, p1l.x, p1l.y + 0.017, p1l.z, p1r.x, p1r.y + 0.017, p1r.z);
      skNor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
      skUv.push(0, 0, 1, 0, 0, 1, 1, 1);
      skIdx.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
    }
    const skGeo = new THREE.BufferGeometry();
    skGeo.setAttribute('position', new THREE.Float32BufferAttribute(skPos, 3));
    skGeo.setAttribute('normal', new THREE.Float32BufferAttribute(skNor, 3));
    skGeo.setAttribute('uv', new THREE.Float32BufferAttribute(skUv, 2));
    skGeo.setIndex(skIdx);
    trackGroup.add(new THREE.Mesh(skGeo, skMat));
  }

  // Painted DRS Zone Start/End bars & green-trimmed trackside DRS boards
  const drsBoardTex = buildBoardTexture('DRS', '#065f46', '#ecfdf5', '#22c55e');
  const drsLineMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, polygonOffset: true, polygonOffsetFactor: -2 });
  const drsBoardGeo = new THREE.PlaneGeometry(4.6, 1.35);
  const drsBoardMat = new THREE.MeshBasicMaterial({ map: drsBoardTex, side: THREE.DoubleSide });
  for (const dz of drsZones) {
    const sStart = samples[dz.startIdx];
    const bar = new THREE.Mesh(new THREE.PlaneGeometry(TRACK_WIDTH - 1.2, 0.42), drsLineMat);
    bar.rotation.x = -Math.PI / 2;
    bar.rotation.z = Math.atan2(sStart.flatTan.x, sStart.flatTan.z);
    bar.position.set(sStart.pos.x, sStart.pos.y + 0.024, sStart.pos.z);
    trackGroup.add(bar);
    // DRS signpost board beside right edge of straight
    const brd = new THREE.Mesh(drsBoardGeo, drsBoardMat);
    brd.position.copy(sStart.pos).addScaledVector(sStart.left, -(halfW + KERB_WIDTH + runoffW + 0.85));
    brd.position.y += 2.3;
    brd.lookAt(sStart.pos.x - sStart.flatTan.x * 20, sStart.pos.y + 2.3, sStart.pos.z - sStart.flatTan.z * 20);
    trackGroup.add(brd);
  }

  // --- 4. Biome-Matched Verges (Mixed Imperfect Grass / Desert Sand / Street Slate) + Gravel Traps ---
  const isUrbanVerge = isStreetNight || isMonaco;
  const vergeTint = theme.verge ?? (isDesert ? 0xd8b882 : isUrbanVerge ? 0x56606e : isForest ? 0x6ea052 : 0x7aa85c);
  const trackSeed = trackDef.id.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 1337);
  const vergeMap = isUrbanVerge
    ? asphaltDiff
    : isDesert
      ? grassDiff
      : buildImperfectGrassTex(trackDef.grassTex, trackSeed + 91, trackDef.id === 'bahrain' || trackDef.id === 'madrid');
  const vergeNor = isUrbanVerge ? asphaltNor : grassNor;
  const vergeRough = isUrbanVerge ? asphaltRough : grassRough;
  const usePatchyVergeColors = !isUrbanVerge && !isDesert;
  const grassVergeMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: vergeMap, color: vergeTint, vertexColors: usePatchyVergeColors })
    : new THREE.MeshStandardMaterial({
        map: vergeMap,
        normalMap: vergeNor,
        normalScale: new THREE.Vector2(isUrbanVerge ? 0.55 : 0.95, isUrbanVerge ? 0.55 : 0.95),
        roughnessMap: vergeRough,
        roughness: isUrbanVerge ? 0.88 : 0.96,
        metalness: 0.01,
        color: vergeTint,
        vertexColors: usePatchyVergeColors,
      });
  const vergeColorFn = usePatchyVergeColors ? (wx, wz, edgeSide, out) => {
    const n1 = 0.5 + 0.5 * Math.sin(wx * 0.095 + wz * 0.072);
    const n2 = 0.5 + 0.5 * Math.cos(wx * 0.044 - wz * 0.058);
    const dry = THREE.MathUtils.smoothstep(n1 * 0.58 + n2 * 0.42, 0.46, 0.86);
    const moss = THREE.MathUtils.smoothstep(1.0 - n1, 0.48, 0.88);
    // Noticeable olive-straw dry patches & darker damp moss mottling
    out.setRGB(
      0.92 + dry * 0.28 - moss * 0.28,
      0.96 - dry * 0.08 - moss * 0.18,
      0.84 - dry * 0.30 - moss * 0.22
    );
  } : null;
  const vergeOuter = halfW + KERB_WIDTH + runoffW + 6.5;
  trackGroup.add(buildRibbon(vergeOuter, halfW + 0.08, -0.025, 2.8, 7.5, grassVergeMat, 'verge_left', true, vergeColorFn));
  trackGroup.add(buildRibbon(-(halfW + 0.08), -vergeOuter, -0.025, 2.8, 7.5, grassVergeMat, 'verge_right', true, vergeColorFn));

  const gravelMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: gravelDiff, color: 0xebe6d6 })
    : new THREE.MeshStandardMaterial({
        map: gravelDiff,
        normalMap: gravelNor,
        normalScale: new THREE.Vector2(1.0, 1.0),
        roughnessMap: gravelRough,
        roughness: 0.95,
        metalness: 0.02,
        color: 0xe6decb,
      });
  {
    const gPos = [], gNor = [], gUv = [], gIdx = [];
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const s0 = samples[i], s1 = samples[(i + 1) % NUM_SAMPLES];
      if (!s0.isHairpin && s0.absCurvature <= 0.008) continue;
      for (const side of [1, -1]) {
        const iOff = side * (halfW + KERB_WIDTH - 0.05);
        const oOff = side * (halfW + KERB_WIDTH + runoffW + 0.1);
        const p0i = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, iOff);
        const p0o = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, oOff);
        const p1i = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, iOff);
        const p1o = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, oOff);
        p0i.y -= 0.012; p0o.y -= 0.012; p1i.y -= 0.012; p1o.y -= 0.012;
        const idx = gPos.length / 3;
        if (side === 1) gPos.push(p0o.x, p0o.y, p0o.z, p0i.x, p0i.y, p0i.z, p1o.x, p1o.y, p1o.z, p1i.x, p1i.y, p1i.z);
        else gPos.push(p0i.x, p0i.y, p0i.z, p0o.x, p0o.y, p0o.z, p1i.x, p1i.y, p1i.z, p1o.x, p1o.y, p1o.z);
        gNor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
        const v0 = (i * ds) / 5.5, v1 = ((i + 1) * ds) / 5.5;
        gUv.push(0, v0, 1.4, v0, 0, v1, 1.4, v1);
        gIdx.push(idx, idx + 1, idx + 2, idx + 1, idx + 3, idx + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(gNor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(gUv, 2));
    geo.setIndex(gIdx);
    const gm = new THREE.Mesh(geo, gravelMat);
    gm.receiveShadow = !isLowGfx;
    trackGroup.add(gm);
  }

  // White Track Edge Lines
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf4f4f0, polygonOffset: true, polygonOffsetFactor: -1 });
  trackGroup.add(buildRibbon(halfW - 0.16, halfW - 0.42, 0.016, 1, 10, lineMat, 'edge_line_left', false));
  trackGroup.add(buildRibbon(-(halfW - 0.42), -(halfW - 0.16), 0.016, 1, 10, lineMat, 'edge_line_right', false));

  // --- 5. Full PBR Red & White FIA Kerbs ---
  const kerbMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: kerbTex })
    : new THREE.MeshStandardMaterial({
        map: kerbTex,
        normalMap: kerbNor,
        normalScale: new THREE.Vector2(0.75, 0.75),
        roughnessMap: kerbRough,
        roughness: 0.78,
        metalness: 0.05,
      });
  {
    const positions = [], normals = [], uvs = [], indices = [];
    let vBase = 0;
    for (let i = 0; i < NUM_SAMPLES; i++) {
      const s0 = samples[i], s1 = samples[(i + 1) % NUM_SAMPLES];
      if (!s0.hasKerb) continue;
      for (const side of [1, -1]) {
        const innerOff = side * halfW, outerOff = side * (halfW + KERB_WIDTH);
        const p0i = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, innerOff);
        const p0o = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, outerOff);
        const p1i = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, innerOff);
        const p1o = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, outerOff);
        p0i.y += 0.022; p1i.y += 0.022; p0o.y += 0.072; p1o.y += 0.072;
        const idx = positions.length / 3;
        const v0 = vBase, v1 = vBase + ds / 2.2;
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
    const km = new THREE.Mesh(geo, kerbMat);
    km.receiveShadow = !isLowGfx;
    trackGroup.add(km);
  }

  // --- 6. Start/Finish Checkered Line & 12-Car Staggered 2×6 Starting Grid ---
  const checkerCanvas = document.createElement('canvas');
  checkerCanvas.width = 256; checkerCanvas.height = 64;
  const cctx = checkerCanvas.getContext('2d');
  for (let r = 0; r < 4; r++) for (let c = 0; c < 16; c++) {
    cctx.fillStyle = (r + c) % 2 === 0 ? '#f8fafc' : '#1e293b';
    cctx.fillRect(c * 16, r * 16, 16, 16);
  }
  const startLine = new THREE.Mesh(
    new THREE.PlaneGeometry(TRACK_WIDTH - 0.6, 2.8),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(checkerCanvas), polygonOffset: true, polygonOffsetFactor: -2 })
  );
  startLine.rotation.x = -Math.PI / 2;
  startLine.position.set(0, 0.025, 0);
  trackGroup.add(startLine);

  const gridSlots = [];
  const gridBarGeo = new THREE.PlaneGeometry(2.6, 0.16);
  gridBarGeo.rotateX(-Math.PI / 2);
  const gridSideGeo = new THREE.PlaneGeometry(0.14, 1.35);
  gridSideGeo.rotateX(-Math.PI / 2);
  const gridMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, polygonOffset: true, polygonOffsetFactor: -2 });
  const GRID_COUNT = 16;
  const gridInst = new THREE.InstancedMesh(gridBarGeo, gridMat, GRID_COUNT);
  const gridSidesInst = new THREE.InstancedMesh(gridSideGeo, gridMat, GRID_COUNT * 2);
  const gDummy = new THREE.Object3D();
  const sUp = new THREE.Vector3(0, 1, 0);
  for (let i = 0; i < GRID_COUNT; i++) {
    // Place every car strictly along the track centerline spline behind start/finish (P1=-10m .. P16=-106m)
    const distBack = 10 + i * 6.4;
    const slotS = totalLength - distBack;
    const tSlot = ((slotS / totalLength) % 1 + 1) % 1;
    const sPos = curve.getPointAt(tSlot);
    const sTan = curve.getTangentAt(tSlot);
    sTan.y = 0; sTan.normalize();
    const sLeft = new THREE.Vector3().crossVectors(sUp, sTan).normalize();
    const latOff = i % 2 === 0 ? 3.2 : -3.2; // strictly +/-3.2m inside 11.4m-half-width asphalt
    const gx = sPos.x + sLeft.x * latOff;
    const gz = sPos.z + sLeft.z * latOff;
    const yaw = Math.atan2(sTan.x, sTan.z);
    gridSlots.push({ x: gx, z: gz, yaw, s: slotS, slotIndex: i });
    const boxY = sPos.y + 0.028;
    // Front stop bar aligned with road heading
    gDummy.position.set(gx + sTan.x * 2.8, boxY, gz + sTan.z * 2.8);
    gDummy.rotation.set(0, yaw, 0);
    gDummy.scale.set(1, 1, 1);
    gDummy.updateMatrix();
    gridInst.setMatrixAt(i, gDummy.matrix);
    // U-shaped left & right box return lines rotated with heading
    gDummy.position.set(gx + sTan.x * 2.18 + sLeft.x * 1.23, boxY, gz + sTan.z * 2.18 + sLeft.z * 1.23);
    gDummy.updateMatrix();
    gridSidesInst.setMatrixAt(i * 2, gDummy.matrix);
    gDummy.position.set(gx + sTan.x * 2.18 - sLeft.x * 1.23, boxY, gz + sTan.z * 2.18 - sLeft.z * 1.23);
    gDummy.updateMatrix();
    gridSidesInst.setMatrixAt(i * 2 + 1, gDummy.matrix);
  }
  gridInst.instanceMatrix.needsUpdate = true;
  gridSidesInst.instanceMatrix.needsUpdate = true;
  trackGroup.add(gridInst, gridSidesInst);

  // --- 7. Full PBR Corrugated Steel Armco Barriers + Tension-Cable Catch Fence ---
  const barrierOffset = halfW + KERB_WIDTH + runoffW + 0.5;
  const barrierColor = theme.barrier ?? 0xd8dee6;
  const barrierMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: metalDiff, color: barrierColor, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({
        map: metalDiff,
        normalMap: metalNor,
        normalScale: new THREE.Vector2(1.15, 1.15),
        roughnessMap: metalRough,
        roughness: 0.40,
        metalness: 0.72,
        envMapIntensity: 1.05,
        color: barrierColor,
        side: THREE.DoubleSide,
      });
  const fenceTex = isLowGfx ? null : buildCatchFenceTexture();
  const fenceMat = fenceTex
    ? new THREE.MeshBasicMaterial({ map: fenceTex, alphaTest: 0.42, side: THREE.DoubleSide })
    : null;

  const tunnelStartIdx = isMonaco ? Math.round(NUM_SAMPLES * (trackDef.isOsmReal ? 0.46 : 0.44)) : -1;
  const tunnelEndIdx = isMonaco ? tunnelStartIdx + Math.round(NUM_SAMPLES * (trackDef.isOsmReal ? 0.09 : 0.10)) : -1;
  const inTunnel = (idx) => isMonaco && idx >= tunnelStartIdx && idx <= tunnelEndIdx;

  function buildWall(sideSign, name) {
    const positions = [], normals = [], uvs = [], indices = [];
    const fPos = [], fUv = [], fIdx = [];
    const step = 3, wallHeight = 1.15, fenceHeight = 3.2;
    let uAccum = 0;
    const count = Math.floor(NUM_SAMPLES / step);
    for (let k = 0; k <= count; k++) {
      const si = (k * step) % NUM_SAMPLES;
      const s = samples[si];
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
        if (fenceMat && !inTunnel(si) && !inTunnel((si + step) % NUM_SAMPLES)) {
          fIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const group = new THREE.Group();
    const wm = new THREE.Mesh(geo, barrierMat);
    wm.name = name;
    group.add(wm);
    if (fenceMat && fIdx.length > 0) {
      const fGeo = new THREE.BufferGeometry();
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fPos, 3));
      fGeo.setAttribute('uv', new THREE.Float32BufferAttribute(fUv, 2));
      fGeo.setIndex(fIdx);
      group.add(new THREE.Mesh(fGeo, fenceMat));
    }
    return group;
  }
  trackGroup.add(buildWall(1, 'barrier_left'));
  trackGroup.add(buildWall(-1, 'barrier_right'));

  // Instanced catch fence posts (1 draw call!)
  if (!isLowGfx) {
    const postStep = 6;
    const postCount = Math.floor(NUM_SAMPLES / postStep) * 2;
    const postInst = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.11, 3.6, 0.11),
      isLowGfx
        ? new THREE.MeshLambertMaterial({ color: 0x3b4452 })
        : new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.36, metalness: 0.78 }),
      postCount
    );
    const dummy = new THREE.Object3D();
    let pi = 0;
    for (let i = 0; i < NUM_SAMPLES; i += postStep) {
      if (inTunnel(i)) continue;
      const s = samples[i];
      for (const sideSign of [1, -1]) {
        if (pi >= postCount) break;
        dummy.position.copy(s.pos).addScaledVector(s.left, sideSign * barrierOffset);
        dummy.position.y += 2.7;
        dummy.rotation.set(0, Math.atan2(s.left.x, s.left.z), 0);
        dummy.updateMatrix();
        postInst.setMatrixAt(pi++, dummy.matrix);
      }
    }
    postInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(postInst);
  }

  // --- 8. Steel Lattice Truss Start/Finish Gantry (1 InstancedMesh draw call!) ---
  const gantry = new THREE.Group();
  const gantrySteel = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x475569 })
    : new THREE.MeshStandardMaterial({ color: 0x526070, roughness: 0.34, metalness: 0.80, envMapIntensity: 1.05 });
  const pillarX = barrierOffset + 1.5;
  const gBoxes = [];
  for (const sx of [-pillarX, pillarX]) {
    for (const dx of [-0.45, 0.45]) for (const dz of [-0.45, 0.45]) {
      gBoxes.push([sx + dx, 4.5, dz, 0.14, 9.0, 0.14]);
    }
    for (let hy = 1.8; hy <= 8.5; hy += 2.2) {
      gBoxes.push([sx, hy, 0, 1.05, 0.11, 1.05]);
    }
  }
  gBoxes.push([0, 8.95, 0, pillarX * 2 + 1.2, 0.22, 1.2]);
  gBoxes.push([0, 7.25, 0, pillarX * 2 + 1.2, 0.22, 1.2]);
  const steelInst = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), gantrySteel, gBoxes.length);
  const sDum = new THREE.Object3D();
  for (let i = 0; i < gBoxes.length; i++) {
    const [bx, by, bz, sw, sh, sd] = gBoxes[i];
    sDum.position.set(bx, by, bz);
    sDum.scale.set(sw, sh, sd);
    sDum.updateMatrix();
    steelInst.setMatrixAt(i, sDum.matrix);
  }
  steelInst.instanceMatrix.needsUpdate = true;
  gantry.add(steelInst);

  const banCanvas = document.createElement('canvas');
  banCanvas.width = 1280; banCanvas.height = 112;
  const bn = banCanvas.getContext('2d');
  bn.fillStyle = trackDef.bannerColor; bn.fillRect(0, 0, 1280, 112);
  bn.fillStyle = trackDef.bannerAccent; bn.fillRect(0, 0, 1280, 8); bn.fillRect(0, 104, 1280, 8);
  bn.fillStyle = '#f8fafc'; bn.font = '800 50px sans-serif'; bn.textAlign = 'center'; bn.textBaseline = 'middle';
  bn.fillText(`LUMIERE  ·  ${trackDef.name.toUpperCase()}`, 640, 58);
  const banTex = new THREE.CanvasTexture(banCanvas);
  banTex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(23, 1.8), new THREE.MeshBasicMaterial({ map: banTex, side: THREE.DoubleSide }));
  banner.position.set(0, 8.1, -0.63); banner.rotation.y = Math.PI; gantry.add(banner);
  trackGroup.add(gantry);

  // --- 9. Grandstand with Photo-Textured Crowd & PBR Concrete Pit Building ---
  const standGroup = new THREE.Group();
  const concreteMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: concDiff, color: theme.stand ?? 0xe6e6e0 })
    : new THREE.MeshStandardMaterial({
        map: concDiff,
        normalMap: concNor,
        normalScale: new THREE.Vector2(0.7, 0.7),
        roughnessMap: concRough,
        roughness: 0.88,
        metalness: 0.04,
        color: theme.stand ?? 0xe6e6e0,
      });
  const roofMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: metalDiff, color: theme.roof ?? 0xf1f5f9 })
    : new THREE.MeshStandardMaterial({
        map: metalDiff,
        normalMap: metalNor,
        roughnessMap: metalRough,
        roughness: 0.42,
        metalness: 0.50,
        color: theme.roof ?? 0xe6ecf2,
      });
  const glassMat = isLowGfx
    ? new THREE.MeshBasicMaterial({ map: buildHospitalityGlassTexture() })
    : new THREE.MeshStandardMaterial({
        map: buildHospitalityGlassTexture(),
        roughness: 0.08,
        metalness: 0.85,
        envMapIntensity: 1.35,
      });
  const standX = 34.0;

  const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(12, 3.6, 128), concreteMat);
  baseBlock.position.set(standX, 1.8, -32); standGroup.add(baseBlock);
  const deckGeo = new THREE.PlaneGeometry(128, 12.2); deckGeo.rotateY(-Math.PI / 2);
  const crowdDeck = new THREE.Mesh(
    deckGeo,
    isLowGfx
      ? new THREE.MeshLambertMaterial({ map: crowdTex })
      : new THREE.MeshStandardMaterial({ map: crowdTex, roughness: 0.94, metalness: 0.0 })
  );
  crowdDeck.rotation.z = -0.36; crowdDeck.position.set(standX - 1.2, 7.6, -32); standGroup.add(crowdDeck);

  // Soft roof-overhang shadow gradient band draped cleanly across upper crowd rows
  {
    const shC = document.createElement('canvas'); shC.width = 16; shC.height = 128;
    const shX = shC.getContext('2d');
    const sg = shX.createLinearGradient(0, 0, 0, 128);
    sg.addColorStop(0.0, 'rgba(10,14,20,0.68)');
    sg.addColorStop(0.45, 'rgba(10,14,20,0.28)');
    sg.addColorStop(1.0, 'rgba(10,14,20,0.0)');
    shX.fillStyle = sg; shX.fillRect(0, 0, 16, 128);
    const shDeck = new THREE.Mesh(
      deckGeo,
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shC), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1 })
    );
    shDeck.rotation.z = -0.36; shDeck.position.set(standX - 1.32, 7.62, -32);
    standGroup.add(shDeck);
  }

  const vipBox = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 124), glassMat);
  vipBox.position.set(standX + 5.2, 12.2, -32); standGroup.add(vipBox);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(21, 0.65, 134), roofMat);
  roof.position.set(standX - 0.8, 14.8, -32); roof.rotation.z = 0.08; standGroup.add(roof);

  // Structural steel roof columns (1 InstancedMesh draw call!)
  const colGeo = new THREE.BoxGeometry(0.48, 11.4, 0.48);
  const colInst = new THREE.InstancedMesh(colGeo, gantrySteel, 14);
  const cDum = new THREE.Object3D();
  for (let i = 0; i < 7; i++) {
    const cz = -92 + i * 20;
    cDum.position.set(standX - 4.4, 9.1, cz); cDum.updateMatrix(); colInst.setMatrixAt(i * 2, cDum.matrix);
    cDum.position.set(standX + 6.6, 9.1, cz); cDum.updateMatrix(); colInst.setMatrixAt(i * 2 + 1, cDum.matrix);
  }
  colInst.instanceMatrix.needsUpdate = true;
  standGroup.add(colInst);

  // Clean fascia & lower track-facing concrete balustrade banners (pulled cleanly outward so zero z-fighting!)
  const fascia = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 1.45),
    new THREE.MeshBasicMaterial({ map: buildBoardTexture(`${trackDef.name.toUpperCase()}`, trackDef.bannerColor, '#f8fafc', trackDef.bannerAccent), side: THREE.DoubleSide })
  );
  fascia.rotation.y = -Math.PI / 2; fascia.position.set(standX - 11.48, 14.05, -32); standGroup.add(fascia);
  const railBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(42, 1.4),
    new THREE.MeshBasicMaterial({ map: buildBoardTexture('LUMIERE GRAND PRIX', '#0f172a', '#f8fafc', '#e62b2d'), side: THREE.DoubleSide })
  );
  railBanner.rotation.y = -Math.PI / 2; railBanner.position.set(standX - 6.18, 2.55, -32); standGroup.add(railBanner);
  trackGroup.add(standGroup);

  // Modern F1 Pit Building with photorealistic open garages + upper glass windows
  const pitBuilding = new THREE.Group();
  const pitBody = new THREE.Mesh(
    new THREE.BoxGeometry(10, 7.6, 102),
    isLowGfx
      ? new THREE.MeshLambertMaterial({ map: pitTex })
      : new THREE.MeshStandardMaterial({ map: pitTex, roughnessMap: concRough, roughness: 0.56, metalness: 0.22, envMapIntensity: 0.9 })
  );
  pitBody.position.set(-28.5, 3.8, -34); pitBuilding.add(pitBody);
  const pitRoof = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.55, 104), roofMat);
  pitRoof.position.set(-27.8, 7.85, -34); pitBuilding.add(pitRoof);
  const pitFascia = new THREE.Mesh(
    new THREE.PlaneGeometry(32, 1.25),
    new THREE.MeshBasicMaterial({ map: buildBoardTexture('PIT LANE  ·  LUMIERE', '#111827', '#f8fafc', '#e62b2d'), side: THREE.DoubleSide })
  );
  pitFascia.rotation.y = Math.PI / 2; pitFascia.position.set(-21.45, 7.85, -34); pitBuilding.add(pitFascia);
  const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 13.8, 10), concreteMat);
  tower.position.set(-29.5, 6.9, 20); pitBuilding.add(tower);
  const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(8.3, 3.2, 10.3), glassMat);
  towerGlass.position.set(-29.5, 11.4, 20); pitBuilding.add(towerGlass);
  trackGroup.add(pitBuilding);

  // --- 10. Sponsor Boards (4 InstancedMesh draw calls!) ---
  const boardDefs = [
    buildBoardTexture('LUMIERE', '#0f172a', '#ffffff', '#e62b2d'),
    buildBoardTexture('SOLEIL GP', '#f8fafc', '#0f172a', '#e62b2d'),
    buildBoardTexture('CHRONO', '#18202c', '#f8fafc', '#facc15'),
    buildBoardTexture('AERO', '#14532d', '#f8fafc', '#facc15'),
  ];
  const boardGeo = new THREE.PlaneGeometry(7.2, 1.5);
  const boardBuckets = [[], [], [], []];
  for (let i = 14; i < NUM_SAMPLES; i += 24) {
    const s = samples[i];
    const side = (i / 24) % 2 === 0 ? 1 : -1;
    const dummy = new THREE.Object3D();
    dummy.position.copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 1.05));
    dummy.position.y += 1.68;
    dummy.lookAt(s.pos.x - s.flatTan.x * 16, s.pos.y + 1.68, s.pos.z - s.flatTan.z * 16);
    dummy.updateMatrix();
    boardBuckets[Math.floor(i / 24) % boardDefs.length].push(dummy.matrix.clone());
  }
  boardBuckets.forEach((mats, bi) => {
    if (!mats.length) return;
    const inst = new THREE.InstancedMesh(boardGeo, new THREE.MeshBasicMaterial({ map: boardDefs[bi], side: THREE.DoubleSide }), mats.length);
    mats.forEach((m, idx) => inst.setMatrixAt(idx, m));
    inst.instanceMatrix.needsUpdate = true;
    trackGroup.add(inst);
  });

  // Exact bilinear height lookup matching the rendered terrain mesh triangles so ZERO trees/bushes float!
  const gridStride = terrainSegs + 1;
  const cellSize = terrainSize / terrainSegs;
  function sampleRenderedTerrainY(wx, wz) {
    const gx = THREE.MathUtils.clamp((wx - trackCx + terrainSize * 0.5) / cellSize, 0, terrainSegs - 0.001);
    const gz = THREE.MathUtils.clamp((wz - trackCz + terrainSize * 0.5) / cellSize, 0, terrainSegs - 0.001);
    const ix = Math.floor(gx);
    const iz = Math.floor(gz);
    const fx = gx - ix;
    const fz = gz - iz;
    const y00 = tPos.getY(iz * gridStride + ix);
    const y10 = tPos.getY(iz * gridStride + ix + 1);
    const y01 = tPos.getY((iz + 1) * gridStride + ix);
    const y11 = tPos.getY((iz + 1) * gridStride + ix + 1);
    const y0 = y00 * (1 - fx) + y10 * fx;
    const y1 = y01 * (1 - fx) + y11 * fx;
    return Math.min(y0 * (1 - fz) + y1 * fz, Math.min(y00, y10, y01, y11) * 0.35 + (y0 * (1 - fz) + y1 * fz) * 0.65);
  }

  function buildCrossCardGeo(w, h, yShift) {
    const p1 = new THREE.PlaneGeometry(w, h); p1.translate(0, yShift, 0);
    const p2 = p1.clone(); p2.rotateY(Math.PI / 2);
    const g = new THREE.BufferGeometry();
    const pos = new Float32Array(8 * 3), uv = new Float32Array(8 * 2), nor = new Float32Array(8 * 3), idx = [];
    [p1, p2].forEach((pg, gi) => {
      pos.set(pg.attributes.position.array, gi * 12);
      uv.set(pg.attributes.uv.array, gi * 8);
      nor.set(pg.attributes.normal.array, gi * 12);
      const b = gi * 4;
      idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3);
    });
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    g.setIndex(idx);
    return g;
  }

  // --- 11. High-Density Instanced Vegetation (10,000+ on forest/park tracks with LOD billboards & quadrant frustum/distance culling) ---
  const rand = mulberry32(trackSeed);
  const isParkOrHills = biome === 'park_lake' || biome === 'rolling_hills' || biome === 'hills_festival' || biome === 'modern';
  const altTreeUrl =
    trackDef.id === 'monza' ? '/textures/tree_cypress.png' :
    trackDef.treeTex.includes('pine') ? '/textures/tree_oak.png' :
    '/textures/pbr/tree_pine.png';
  const useMixedSpecies = (isForest || isParkOrHills) && !isDesert && !isStreetNight && !isMonaco;
  const altTreeTex = useMixedSpecies ? getCachedTex(texLoader, altTreeUrl, 1, 1, true, 2) : treeTex;

  // Fast O(1) spatial hash over centerline samples for exact intrusion checks during 10k+ placement
  const CELL = 32;
  const sampleGrid = new Map();
  for (let i = 0; i < NUM_SAMPLES; i++) {
    const p = samples[i].pos;
    const key = `${Math.floor(p.x / CELL)},${Math.floor(p.z / CELL)}`;
    let arr = sampleGrid.get(key);
    if (!arr) { arr = []; sampleGrid.set(key, arr); }
    arr.push(i);
  }
  function exactMinDistUnder64(wx, wz) {
    const cx = Math.floor(wx / CELL);
    const cz = Math.floor(wz / CELL);
    let bestSq = Infinity;
    for (let dx = -2; dx <= 2; dx++) {
      for (let dz = -2; dz <= 2; dz++) {
        const arr = sampleGrid.get(`${cx + dx},${cz + dz}`);
        if (!arr) continue;
        for (let k = 0; k < arr.length; k++) {
          const p = samples[arr[k]].pos;
          const dSq = (wx - p.x) * (wx - p.x) + (wz - p.z) * (wz - p.z);
          if (dSq < bestSq) bestSq = dSq;
        }
      }
    }
    return bestSq === Infinity ? 999 : Math.sqrt(bestSq);
  }
  function isInBuildingPad(wx, wz) {
    if (wx > 8 && wx < 74 && wz > -130 && wz < 70) return true; // Main grandstand
    if (wx < -8 && wx > -62 && wz > -116 && wz < 50) return true; // Pit building & tower
    return false;
  }

  // Natural 6-tone foliage palette (never uniform green!) modulated by weather mood
  const foliagePalette = isDesert
    ? [[0.78, 0.80, 0.56], [0.66, 0.72, 0.48], [0.84, 0.78, 0.52], [0.58, 0.64, 0.44]]
    : trackDef.id === 'monza'
      ? [[0.54, 0.68, 0.42], [0.68, 0.80, 0.48], [0.84, 0.82, 0.48], [0.96, 0.84, 0.50], [0.64, 0.74, 0.46], [0.92, 0.76, 0.46]]
      : [[0.46, 0.64, 0.44], [0.58, 0.78, 0.50], [0.72, 0.88, 0.54], [0.84, 0.90, 0.56], [0.60, 0.74, 0.54], [0.78, 0.80, 0.50]];
  const wR = weatherDef.id === 'rain' ? 0.62 : weatherDef.id === 'sunset' ? 1.12 : weatherDef.id === 'cloudy' ? 0.86 : weatherDef.id === 'night' ? 0.40 : 1.0;
  const wG = weatherDef.id === 'rain' ? 0.66 : weatherDef.id === 'sunset' ? 0.96 : weatherDef.id === 'cloudy' ? 0.88 : weatherDef.id === 'night' ? 0.44 : 1.0;
  const wB = weatherDef.id === 'rain' ? 0.68 : weatherDef.id === 'sunset' ? 0.68 : weatherDef.id === 'cloudy' ? 0.90 : weatherDef.id === 'night' ? 0.52 : 1.0;

  function buildSingleQuadGeo(w, h, yShift) {
    const g = new THREE.PlaneGeometry(w, h);
    g.translate(0, yShift, 0);
    return g;
  }

  const vegLodGroups = [];
  function addQuadrantInstanced(items, geo, mat, baseName, maxDist, scaleFn, rotFn, tintFn) {
    if (items.length === 0) return 0;
    const buckets = [[], [], [], []];
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const q = (it.x >= trackCx ? 1 : 0) + (it.z >= trackCz ? 2 : 0);
      buckets[q].push(it);
    }
    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    let total = 0;
    buckets.forEach((b, qi) => {
      if (b.length === 0) return;
      const inst = new THREE.InstancedMesh(geo, mat, b.length);
      let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
      for (let i = 0; i < b.length; i++) {
        const it = b[i];
        dummy.position.set(it.x, it.y, it.z);
        scaleFn(it, dummy);
        rotFn(it, dummy);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
        tintFn(it, col);
        inst.setColorAt(i, col);
        if (it.x < minX) minX = it.x;
        if (it.x > maxX) maxX = it.x;
        if (it.z < minZ) minZ = it.z;
        if (it.z > maxZ) maxZ = it.z;
      }
      inst.instanceMatrix.needsUpdate = true;
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
      inst.computeBoundingSphere();
      inst.frustumCulled = true;
      inst.name = `${baseName}_q${qi}`;
      trackGroup.add(inst);
      const bCx = (minX + maxX) * 0.5;
      const bCz = (minZ + maxZ) * 0.5;
      const bR = Math.hypot((maxX - minX) * 0.5, (maxZ - minZ) * 0.5) + 18;
      vegLodGroups.push({ mesh: inst, cx: bCx, cz: bCz, r: bR, maxDist });
      total += b.length;
    });
    return total;
  }

  // Target counts: 15,000 on forest/old_park (Spa, Monza, Suzuka, Silverstone)!
  const counts = isLowGfx
    ? isForest ? { near1: 580, near2: 320, far: 1850, bush: 1050, tuft: 780 }
      : isParkOrHills ? { near1: 340, near2: 180, far: 860, bush: 560, tuft: 480 }
      : { near1: 110, near2: 0, far: 100, bush: 110, tuft: 90 }
    : isForest ? { near1: 1800, near2: 1000, far: 5800, bush: 3600, tuft: 2800 }
      : isParkOrHills ? { near1: 1100, near2: 600, far: 3100, bush: 2200, tuft: 2000 }
      : isMonaco ? { near1: 320, near2: 0, far: 280, bush: 240, tuft: 180 }
      : isStreetNight ? { near1: 240, near2: 0, far: 160, bush: 180, tuft: 100 }
      : { near1: 220, near2: 0, far: 140, bush: 180, tuft: 160 }; // desert

  // Seed 44 organic grove clusters around the circuit & rolling hills
  const groves = [];
  for (let attempt = 0; attempt < 1200 && groves.length < 44; attempt++) {
    const gx = trackCx + (rand() - 0.5) * (trackMaxR * 2.5 + 420);
    const gz = trackCz + (rand() - 0.5) * (trackMaxR * 2.5 + 420);
    const d = exactMinDistUnder64(gx, gz);
    if (d < 40) continue;
    const dFull = d < 64 ? d : distanceToCenterline(gx, gz);
    if (dFull > 440 || isInBuildingPad(gx, gz)) continue;
    groves.push({ x: gx, z: gz, r: 28 + rand() * 58 });
  }

  let minTreeDistM = Infinity;
  function pickTreeList(targetCount, minOff, maxOff, corridorShare, scaleMin, scaleMax) {
    const list = [];
    // Pass 1: dense staggered forest wall tightly lining BOTH sides of the track!
    const corridorTarget = Math.floor(targetCount * corridorShare);
    for (let attempt = 0; attempt < corridorTarget * 10 && list.length < corridorTarget; attempt++) {
      const s = samples[Math.floor(rand() * NUM_SAMPLES)];
      const side = rand() < 0.5 ? 1 : -1;
      // Exponential weighting puts dense overlapping rows right behind barriers (23.8..42 m)
      const rOff = Math.pow(rand(), 1.55);
      const off = minOff + rOff * (maxOff - minOff);
      const wx = s.pos.x + s.left.x * side * off;
      const wz = s.pos.z + s.left.z * side * off;
      if (isInBuildingPad(wx, wz)) continue;
      const d = exactMinDistUnder64(wx, wz);
      if (d < minOff - 0.4) continue;
      const wy = sampleRenderedTerrainY(wx, wz) - 1.1;
      if (wy > 100 || (trackDef.demTerrain && wy < -0.6)) continue;
      if (d < minTreeDistM) minTreeDistM = d;
      // Cap scale slightly for closest row so branches never poke across the 16.35m barrier
      const maxS = off < 27.5 ? Math.min(scaleMax, 1.24) : scaleMax;
      const pal = foliagePalette[Math.floor(rand() * foliagePalette.length)];
      const jit = 0.88 + rand() * 0.24;
      list.push({
        x: wx, y: wy, z: wz,
        s: (scaleMin + rand() * (maxS - scaleMin)) * trackDef.treeScale,
        sy: 0.84 + rand() * 0.34,
        rot: rand() * Math.PI * 2,
        r: pal[0] * jit, g: pal[1] * jit, b: pal[2] * jit,
      });
    }
    // Pass 2: natural groves & hillside canopy blanket
    for (let attempt = 0; attempt < (targetCount - list.length) * 10 + 1200 && list.length < targetCount; attempt++) {
      let wx, wz;
      if (groves.length > 0 && rand() < 0.68) {
        const gv = groves[Math.floor(rand() * groves.length)];
        const ang = rand() * Math.PI * 2;
        const rad = Math.sqrt(rand()) * gv.r;
        wx = gv.x + Math.cos(ang) * rad;
        wz = gv.z + Math.sin(ang) * rad;
      } else {
        wx = trackCx + (rand() - 0.5) * (trackMaxR * 2.6 + 520);
        wz = trackCz + (rand() - 0.5) * (trackMaxR * 2.6 + 520);
      }
      if (isInBuildingPad(wx, wz)) continue;
      const d = exactMinDistUnder64(wx, wz);
      if (d < minOff) continue;
      if (d >= 64 && distanceToCenterline(wx, wz) > 475) continue;
      const wy = sampleRenderedTerrainY(wx, wz) - 1.2;
      if (wy > 106 || (trackDef.demTerrain && wy < -0.6)) continue;
      if (d < minTreeDistM) minTreeDistM = d;
      const pal = foliagePalette[Math.floor(rand() * foliagePalette.length)];
      const jit = 0.84 + rand() * 0.30;
      list.push({
        x: wx, y: wy, z: wz,
        s: (scaleMin + rand() * (scaleMax - scaleMin)) * trackDef.treeScale,
        sy: 0.84 + rand() * 0.34,
        rot: Math.atan2(trackCx - wx, trackCz - wz) + (rand() - 0.5) * 0.85,
        r: pal[0] * jit, g: pal[1] * jit, b: pal[2] * jit,
      });
    }
    return list;
  }

  const nearPrimaryList = pickTreeList(counts.near1, 23.8, isForest ? 68 : 96, isForest ? 0.68 : 0.45, 0.78, 1.48);
  const nearSecondaryList = counts.near2 > 0 ? pickTreeList(counts.near2, 24.4, isForest ? 76 : 112, isForest ? 0.60 : 0.40, 0.74, 1.42) : [];
  const farBillboardList = pickTreeList(counts.far, 54.0, 210.0, isForest ? 0.36 : 0.25, 0.90, 1.72);

  // Materials use alphaTest + depthWrite=true (early-Z opaque discard, zero alpha-blending overdraw on Adreno 619!)
  const treeMat1 = new THREE.MeshBasicMaterial({ map: treeTex, alphaTest: 0.38, depthWrite: true, side: THREE.DoubleSide });
  const treeMat2 = useMixedSpecies
    ? new THREE.MeshBasicMaterial({ map: altTreeTex, alphaTest: 0.38, depthWrite: true, side: THREE.DoubleSide })
    : treeMat1;
  const farTreeMat = new THREE.MeshBasicMaterial({ map: treeTex, alphaTest: 0.42, depthWrite: true, side: THREE.DoubleSide });

  const isPine1 = trackDef.treeTex.includes('pine');
  const nearGeo1 = buildCrossCardGeo(isPine1 ? 10.2 : 10.6, isPine1 ? 13.4 : 12.2, isPine1 ? 6.1 : 5.5);
  const nearGeo2 = buildCrossCardGeo(altTreeUrl.includes('cypress') ? 6.8 : 10.4, altTreeUrl.includes('cypress') ? 14.6 : 12.4, altTreeUrl.includes('cypress') ? 6.5 : 5.6);
  // Far canopy LOD: single quad = only 2 triangles per tree!
  const farBillboardGeo = buildSingleQuadGeo(14.0, 15.6, 6.4);

  const nearPrimaryCount = addQuadrantInstanced(
    nearPrimaryList, nearGeo1, treeMat1, 'distant_trees_crowns', 620,
    (it, d) => d.scale.set(it.s, it.s * it.sy, it.s),
    (it, d) => { d.rotation.y = it.rot; },
    (it, c) => c.setRGB(it.r * wR, it.g * wG, it.b * wB)
  );
  const nearSecondaryCount = addQuadrantInstanced(
    nearSecondaryList, nearGeo2, treeMat2, 'near_trees_alt', 620,
    (it, d) => d.scale.set(it.s, it.s * it.sy, it.s),
    (it, d) => { d.rotation.y = it.rot; },
    (it, c) => c.setRGB(it.r * wR, it.g * wG, it.b * wB)
  );
  const farBillboardCount = addQuadrantInstanced(
    farBillboardList, farBillboardGeo, farTreeMat, 'far_trees_billboards', 980,
    (it, d) => d.scale.set(it.s, it.s * it.sy, it.s),
    (it, d) => { d.rotation.y = it.rot; },
    (it, c) => c.setRGB(it.r * wR * 0.94, it.g * wG * 0.95, it.b * wB * 0.96)
  );

  // --- 12. Dense Forest-Floor & Roadside Undergrowth Bushes ---
  const bushCoords = [];
  const corridorBushes = Math.floor(counts.bush * (isForest ? 0.65 : 0.45));
  for (let attempt = 0; attempt < corridorBushes * 8 && bushCoords.length < corridorBushes; attempt++) {
    const s = samples[Math.floor(rand() * NUM_SAMPLES)];
    const side = rand() < 0.5 ? 1 : -1;
    const off = 20.8 + Math.pow(rand(), 1.6) * 28.0;
    const wx = s.pos.x + s.left.x * side * off;
    const wz = s.pos.z + s.left.z * side * off;
    if (isInBuildingPad(wx, wz)) continue;
    if (exactMinDistUnder64(wx, wz) < 20.4) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.35;
    if (wy > 86 || (trackDef.demTerrain && wy < -0.5)) continue;
    const pal = foliagePalette[Math.floor(rand() * foliagePalette.length)];
    const jit = 0.80 + rand() * 0.28;
    bushCoords.push({ x: wx, y: wy, z: wz, s: 0.65 + rand() * 1.45, rot: rand() * Math.PI * 2, r: pal[0] * jit, g: pal[1] * jit, b: pal[2] * jit });
  }
  for (let attempt = 0; attempt < (counts.bush - bushCoords.length) * 8 + 1000 && bushCoords.length < counts.bush; attempt++) {
    let wx, wz;
    if (groves.length > 0 && rand() < 0.55) {
      const gv = groves[Math.floor(rand() * groves.length)];
      const ang = rand() * Math.PI * 2;
      const rad = gv.r * (0.4 + rand() * 0.85);
      wx = gv.x + Math.cos(ang) * rad;
      wz = gv.z + Math.sin(ang) * rad;
    } else {
      wx = trackCx + (rand() - 0.5) * (trackMaxR * 2.4 + 260);
      wz = trackCz + (rand() - 0.5) * (trackMaxR * 2.4 + 260);
    }
    if (isInBuildingPad(wx, wz)) continue;
    const d = exactMinDistUnder64(wx, wz);
    if (d < 20.6) continue;
    if (d >= 64 && distanceToCenterline(wx, wz) > 280) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.35;
    if (wy > 86 || (trackDef.demTerrain && wy < -0.5)) continue;
    const pal = foliagePalette[Math.floor(rand() * foliagePalette.length)];
    const jit = 0.80 + rand() * 0.28;
    bushCoords.push({ x: wx, y: wy, z: wz, s: 0.72 + rand() * 1.60, rot: rand() * Math.PI * 2, r: pal[0] * jit, g: pal[1] * jit, b: pal[2] * jit });
  }
  const bushCount = addQuadrantInstanced(
    bushCoords,
    buildCrossCardGeo(3.9, 2.2, 0.88),
    new THREE.MeshBasicMaterial({ map: bushTex, alphaTest: 0.36, depthWrite: true, side: THREE.DoubleSide }),
    'roadside_bushes', 380,
    (it, d) => d.scale.set(it.s, it.s * (0.85 + (it.rot % 0.3)), it.s),
    (it, d) => { d.rotation.y = it.rot; },
    (it, c) => c.setRGB(it.r * wR, it.g * wG, it.b * wB)
  );

  // Real 3D CC0 Hero Trackside Trees (pine / oak / palm) & Bushes lining the closest row behind barriers!
  let hero3DTreeCount = 0;
  let hero3DBushCount = 0;
  if (!isLowGfx) {
    const cc0 = getCC0Models();
    const usePalm = isDesert || isMonaco || isStreetNight || trackDef.treeTex.includes('palm');
    const usePine = !usePalm && trackDef.treeTex.includes('pine');
    const heroModel = usePalm ? cc0.palm : (usePine ? cc0.pine : cc0.oak);
    const altModel = (!usePalm && isForest) ? (usePine ? cc0.oak : cc0.pine) : null;
    const heroTarget = isForest ? 24 : isParkOrHills ? 18 : (usePalm ? 8 : 16);

    if (heroModel) {
      const heroList = [];
      for (let attempt = 0; attempt < heroTarget * 12 && heroList.length < heroTarget; attempt++) {
        const s = samples[Math.floor(rand() * NUM_SAMPLES)];
        const side = rand() < 0.5 ? 1 : -1;
        const off = 23.6 + rand() * 34.0;
        const wx = s.pos.x + s.left.x * side * off;
        const wz = s.pos.z + s.left.z * side * off;
        if (isInBuildingPad(wx, wz)) continue;
        const d = exactMinDistUnder64(wx, wz);
        if (d < 22.8) continue;
        const wy = sampleRenderedTerrainY(wx, wz) - 0.55;
        if (wy > 98 || (trackDef.demTerrain && wy < -0.5)) continue;
        if (d < minTreeDistM) minTreeDistM = d;
        const targetH = (usePalm ? 11.5 : 13.0) * (0.78 + rand() * 0.44) * trackDef.treeScale;
        heroList.push({ x: wx, y: wy, z: wz, h: targetH, rot: rand() * Math.PI * 2 });
      }
      const primary = heroList.filter((_, i) => !altModel || i % 3 !== 0);
      const secondary = altModel ? heroList.filter((_, i) => i % 3 === 0) : [];
      const add3DTreeSet = (modelObj, list, nameTag) => {
        if (!modelObj || !list.length) return;
        const normH = Math.max(0.2, modelObj.size.y);
        for (const part of (modelObj.parts || [{ geometry: modelObj.geometry, material: modelObj.material }])) {
          hero3DTreeCount += addQuadrantInstanced(
            list, part.geometry, part.material, nameTag, 220,
            (it, d) => { const s = it.h / normH; d.scale.set(s, s, s); },
            (it, d) => { d.rotation.y = it.rot; },
            (it, c) => c.setRGB(wR, wG, wB)
          );
        }
      };
      add3DTreeSet(heroModel, primary, 'hero_3d_trees');
      add3DTreeSet(altModel, secondary, 'hero_3d_trees_alt');
    }

    if (cc0.bush && !isStreetNight) {
      const bush3DList = [];
      const bTarget = isForest ? 24 : isDesert ? 12 : 16;
      for (let attempt = 0; attempt < bTarget * 10 && bush3DList.length < bTarget; attempt++) {
        const s = samples[Math.floor(rand() * NUM_SAMPLES)];
        const side = rand() < 0.5 ? 1 : -1;
        const off = 21.4 + rand() * 18.0;
        const wx = s.pos.x + s.left.x * side * off;
        const wz = s.pos.z + s.left.z * side * off;
        if (isInBuildingPad(wx, wz)) continue;
        if (exactMinDistUnder64(wx, wz) < 20.8) continue;
        const wy = sampleRenderedTerrainY(wx, wz) - 0.25;
        if (wy > 88 || (trackDef.demTerrain && wy < -0.5)) continue;
        bush3DList.push({ x: wx, y: wy, z: wz, h: 1.9 + rand() * 1.8, rot: rand() * Math.PI * 2 });
      }
      const bNorm = Math.max(0.2, cc0.bush.size.y);
      hero3DBushCount += addQuadrantInstanced(
        bush3DList, cc0.bush.geometry, cc0.bush.material, 'hero_3d_bushes', 220,
        (it, d) => { const s = it.h / bNorm; d.scale.set(s * 1.15, s, s * 1.15); },
        (it, d) => { d.rotation.y = it.rot; },
        (it, c) => c.setRGB(wR * 0.95, wG * 0.98, wB * 0.94)
      );
    }
  }

  // --- 13. Wild Imperfect Meadow Grass Tufts along Verges (strictly behind barrier!) ---
  const tuftCoords = [];
  for (let attempt = 0; attempt < counts.tuft * 6 && tuftCoords.length < counts.tuft; attempt++) {
    const s = samples[Math.floor(rand() * NUM_SAMPLES)];
    const side = rand() < 0.5 ? 1 : -1;
    const off = barrierOffset + 1.15 + Math.pow(rand(), 1.35) * 32.0;
    const wx = s.pos.x + s.left.x * side * off;
    const wz = s.pos.z + s.left.z * side * off;
    if (isInBuildingPad(wx, wz)) continue;
    if (exactMinDistUnder64(wx, wz) < barrierOffset + 1.0) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.14;
    if (trackDef.demTerrain && wy < -0.5) continue;
    const isStraw = rand() < 0.30;
    const v = 0.72 + rand() * 0.32;
    tuftCoords.push({
      x: wx, y: wy, z: wz,
      s: 0.72 + rand() * 1.25,
      rot: rand() * Math.PI * 2,
      r: v * (isDesert ? 1.08 : isStraw ? 1.04 : 0.78),
      g: v * (isDesert ? 0.94 : isStraw ? 0.92 : 0.94),
      b: v * (isDesert ? 0.64 : isStraw ? 0.56 : 0.66),
    });
  }
  const tuftCount = addQuadrantInstanced(
    tuftCoords,
    buildCrossCardGeo(2.4, 1.35, 0.58),
    new THREE.MeshBasicMaterial({ map: tuftTex, alphaTest: 0.36, depthWrite: true, side: THREE.DoubleSide }),
    'roadside_grass_tufts', 195,
    (it, d) => d.scale.set(it.s, it.s, it.s),
    (it, d) => { d.rotation.y = it.rot; },
    (it, c) => c.setRGB(it.r * wR, it.g * wG, it.b * wB)
  );

  // Per-frame zero-allocation distance culling for quadrant InstancedMeshes
  let lastLodX = Infinity, lastLodZ = Infinity;
  function updateVegetationLOD(camX, camZ) {
    if ((camX - lastLodX) * (camX - lastLodX) + (camZ - lastLodZ) * (camZ - lastLodZ) < 64) return;
    lastLodX = camX; lastLodZ = camZ;
    for (let i = 0; i < vegLodGroups.length; i++) {
      const g = vegLodGroups[i];
      const dx = camX - g.cx;
      const dz = camZ - g.cz;
      const lim = g.maxDist + g.r;
      g.mesh.visible = (dx * dx + dz * dz) <= lim * lim;
    }
  }

  const vegStats = {
    nearPrimary: nearPrimaryCount,
    nearSecondary: nearSecondaryCount,
    nearTotal: nearPrimaryCount + nearSecondaryCount,
    farBillboards: farBillboardCount,
    bushes: bushCount,
    tufts: tuftCount,
    total: nearPrimaryCount + nearSecondaryCount + farBillboardCount + bushCount + tuftCount,
    quadrantMeshes: vegLodGroups.length,
    minTreeDistM: minTreeDistM === Infinity ? 0 : +minTreeDistM.toFixed(1),
  };

  // Biome-specific & universal motorsport props (big screens, marshal posts, tyre stacks, pit crew, behind-fence crowd + flags, boulders, floodlights, skyscrapers, Ferris wheels, Bahrain tower, Monaco harbour/yachts/tunnel, lakes, Suzuka bridge!)
  buildBiomeAndProps({
    trackGroup, samples, numSamples: NUM_SAMPLES, ds, barrierOffset, trackDef, weatherDef, isLowGfx,
    texLoader, getCachedTex, distanceToCenterline, sampleRenderedTerrainY, crowdTex,
  });

  scene.add(trackGroup);
  return {
    def: trackDef, curve, samples, numSamples: NUM_SAMPLES, totalLength, ds, gridSlots, barrierOffset, drsZones,
    findClosestSample, querySurface, distanceToCenterline, updateVegetationLOD, updateClouds, vegStats,
  };
}
