import * as THREE from 'three';
import { TRACK_WIDTH, KERB_WIDTH, RUNOFF_WIDTH, CAR_SPEC, TRACKS, WEATHERS } from './config.js';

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

export function buildTrack(scene, isLowGfx = false, trackDef = TRACKS[0], weatherDef = WEATHERS[0]) {
  const controlPts = trackDef.controlPoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(controlPts, true, 'catmullrom', 0.45);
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
      i, t, s: t * totalLength, pos, tangent, flatTan, left, right,
      curvature: 0, absCurvature: 0, safeSpeed: CAR_SPEC.maxSpeed, racingOffset: 0,
      isCorner: false, isHairpin: false,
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
    let bestIdx = 0, bestSq = Infinity;
    if (hintIndex >= 0) {
      const rad = 28;
      for (let k = -rad; k <= rad; k++) {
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
    if (absLat > halfTrack + KERB_WIDTH + RUNOFF_WIDTH) surface = 'grass';
    else if (absLat > halfTrack + KERB_WIDTH) surface = sample.isHairpin || sample.absCurvature > 0.008 ? 'gravel' : 'grass';
    else if (absLat > halfTrack) surface = sample.isCorner ? 'kerb' : 'grass';
    const along = dx * sample.flatTan.x + dz * sample.flatTan.z;
    const yInterp = sample.pos.y + THREE.MathUtils.clamp(along / ds, -1, 1) * sample.tangent.y * ds;
    return {
      sample, idx, y: yInterp, lateral, absLat, dist, surface,
      maxBarrierOffset: halfTrack + KERB_WIDTH + RUNOFF_WIDTH,
    };
  }

  // Texture loader with mipmaps & crisp anisotropy for real PBR photo detail
  const texLoader = new THREE.TextureLoader();
  const maxAniso = isLowGfx ? 1 : 4;

  const isSoleil = trackDef.id === 'soleil';
  const asphaltDiff = getCachedTex(texLoader, '/textures/pbr/asphalt_diff.jpg', 1, 1, true, maxAniso);
  const asphaltNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/asphalt_nor.jpg', 1, 1, false, maxAniso);
  const asphaltRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/asphalt_rough.jpg', 1, 1, false, maxAniso);

  const grassDiff = getCachedTex(texLoader, trackDef.grassTex, 1, 1, true, maxAniso);
  const grassNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/grass_nor.jpg', 1, 1, false, maxAniso);
  const grassRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/grass_rough.jpg', 1, 1, false, maxAniso);

  const hillDiff = getCachedTex(texLoader, isSoleil ? '/textures/pbr/hill_rock_diff.jpg' : '/textures/hill_diff.jpg', isSoleil ? 36 : 54, isSoleil ? 36 : 54, true, maxAniso);
  const hillNor = isLowGfx ? null : getCachedTex(texLoader, isSoleil ? '/textures/pbr/hill_rock_nor.jpg' : '/textures/pbr/aerial_rock_nor.jpg', isSoleil ? 36 : 54, isSoleil ? 36 : 54, false, maxAniso);
  const hillRough = isLowGfx ? null : getCachedTex(texLoader, isSoleil ? '/textures/pbr/hill_rock_rough.jpg' : '/textures/pbr/aerial_rock_rough.jpg', isSoleil ? 36 : 54, isSoleil ? 36 : 54, false, maxAniso);

  const gravelDiff = getCachedTex(texLoader, '/textures/gravel_diff.jpg', 1, 1, true, maxAniso);
  const gravelNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/gravel_nor.jpg', 1, 1, false, maxAniso);
  const gravelRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/gravel_rough.jpg', 1, 1, false, maxAniso);

  const kerbTex = getCachedTex(texLoader, '/textures/kerb_red_white.jpg', 1, 1, true, maxAniso);
  const kerbNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/kerb_nor.jpg', 1, 1, false, maxAniso);
  const kerbRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/kerb_rough.jpg', 1, 1, false, maxAniso);

  const concDiff = getCachedTex(texLoader, '/textures/pbr/concrete_diff.jpg', 3, 2, true, maxAniso);
  const concNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/concrete_nor.jpg', 3, 2, false, maxAniso);
  const concRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/concrete_rough.jpg', 3, 2, false, maxAniso);

  const metalDiff = getCachedTex(texLoader, '/textures/pbr/metal_diff.jpg', 2, 1, true, maxAniso);
  const metalNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/metal_nor.jpg', 2, 1, false, maxAniso);
  const metalRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/pbr/metal_rough.jpg', 2, 1, false, maxAniso);

  const crowdTex = getCachedTex(texLoader, '/textures/crowd_photo.jpg', 3, 1, true, 2);
  const pitTex = getCachedTex(texLoader, '/textures/concrete_pit.jpg', 2, 1, true, 2);
  const treeTex = getCachedTex(texLoader, trackDef.treeTex, 1, 1, true, 2);
  const bushTex = getCachedTex(texLoader, '/textures/pbr/bush_sage.png', 1, 1, true, 2);

  const trackGroup = new THREE.Group();
  trackGroup.name = 'track_world';

  // Low GFX fallback sky sphere (Standard mode renders REAL Poly Haven HDRI clouds directly!)
  if (isLowGfx) {
    const skyTex = getCachedTex(texLoader, weatherDef.skyTex, 1, 1, true, 1);
    const skyGeo = new THREE.SphereGeometry(1050, 24, 12);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false, fog: false });
    trackGroup.add(new THREE.Mesh(skyGeo, skyMat));
  }

  // --- 2. PBR Textured Rolling Hills & Distant Canyon Peaks ---
  const terrainSize = 2000;
  const terrainSegs = isLowGfx ? 44 : 76;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tColors = new Float32Array(tPos.count * 3);
  const colLush = new THREE.Color(trackDef.hillPalette.lush);
  const colMeadow = new THREE.Color(trackDef.hillPalette.meadow);
  const colMoss = new THREE.Color(trackDef.hillPalette.moss);
  const colRock = new THREE.Color(trackDef.hillPalette.rock);
  const cTmp = new THREE.Color();

  const elevAmp = trackDef.id === 'verde' ? 0.56 : trackDef.id === 'silvercrest' ? 0.90 : 1.18;
  function terrainHeight(wx, wz, trackY, dist) {
    if (dist < 32) return trackY - 0.55;
    const onPad =
      (wx > 12 && wx < 66 && wz > -128 && wz < 68) ||
      (wx < -12 && wx > -56 && wz > -128 && wz < 48);
    if (onPad) return trackY - 0.35;
    const closeRise = THREE.MathUtils.smoothstep(dist, 32, 108);
    const farRise = THREE.MathUtils.smoothstep(dist, 95, 310);
    const ridge =
      Math.sin(wx * 0.0095 + 0.6) * Math.cos(wz * 0.0082) * 30 * elevAmp +
      Math.sin((wx - wz) * 0.0062) * 24 * elevAmp +
      Math.sin(wx * 0.025 + wz * 0.019) * 6.5;
    const peak = Math.pow(Math.max(0, Math.sin(wx * 0.0038 + wz * 0.0029 + 1.1)), 2) * 95 * farRise * elevAmp;
    const sideSlope = (closeRise * 24 + farRise * 34 + Math.max(0, dist - 220) * 0.095) * elevAmp;
    return trackY - 0.55 + Math.max(-2.0, sideSlope * 0.68 + ridge * closeRise + peak);
  }

  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) - 220;
    const wz = tPos.getZ(i) + 40;
    tPos.setX(i, wx);
    tPos.setZ(i, wz);
    const { sample, dist } = findClosestSample(wx, wz);
    const y = terrainHeight(wx, wz, sample.pos.y, dist);
    tPos.setY(i, y);

    const patch = 0.5 + 0.5 * Math.sin(wx * 0.018) * Math.cos(wz * 0.015);
    cTmp.copy(colLush).lerp(colMeadow, patch * 0.45);
    cTmp.lerp(colMoss, (0.5 + 0.5 * Math.cos((wx + wz) * 0.013)) * 0.28);
    const rockMix = THREE.MathUtils.smoothstep(y - sample.pos.y, 14, 48);
    cTmp.lerp(colRock, rockMix * 0.68);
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
        normalScale: new THREE.Vector2(1.15, 1.15),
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

  function buildRibbon(leftOffsetFn, rightOffsetFn, yOffset, uScale, vTileMeters, mat, name, receiveShadow = true) {
    const positions = [], normals = [], uvs = [], indices = [];
    for (let i = 0; i <= NUM_SAMPLES; i++) {
      const s = samples[i % NUM_SAMPLES];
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
      if (i < NUM_SAMPLES) {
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

  // --- 3. Full PBR Asphalt (Poly Haven asphalt_02 diff + nor + rough; wet HDRI mirror sheen in Rain!) ---
  const halfW = TRACK_WIDTH * 0.5;
  const isWet = weatherDef.isWet;
  const roadMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: asphaltDiff, color: isWet ? 0xaab4c0 : 0xffffff })
    : new THREE.MeshStandardMaterial({
        map: asphaltDiff,
        normalMap: asphaltNor,
        normalScale: new THREE.Vector2(isWet ? 0.35 : 0.85, isWet ? 0.35 : 0.85),
        roughnessMap: isWet ? null : asphaltRough,
        roughness: isWet ? 0.16 : 0.88,
        metalness: isWet ? 0.35 : 0.04,
        envMapIntensity: isWet ? 1.55 : 0.65,
        color: isWet ? 0x9aa4b2 : 0xd8d6d0,
      });
  trackGroup.add(buildRibbon(halfW, -halfW, 0.0, 2.2, 6.2, roadMat, 'track_asphalt', true));

  // Rubbered racing groove ribbon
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
  const grooveMat = new THREE.MeshBasicMaterial({
    map: new THREE.CanvasTexture(grooveCanvas),
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1,
  });
  trackGroup.add(
    buildRibbon((s) => s.racingOffset + 2.4, (s) => s.racingOffset - 2.4, 0.012, 1, 20, grooveMat, 'racing_groove', false)
  );

  // --- 4. Full PBR Grass Verges + Gravel Traps in Hairpins ---
  const grassVergeMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: grassDiff, color: 0xffffff })
    : new THREE.MeshStandardMaterial({
        map: grassDiff,
        normalMap: grassNor,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: grassRough,
        roughness: 0.94,
        metalness: 0.02,
        color: isSoleil ? 0xcab08a : 0xffffff,
      });
  trackGroup.add(buildRibbon(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5, halfW + 0.08, -0.025, 2.4, 6.0, grassVergeMat, 'verge_left', true));
  trackGroup.add(buildRibbon(-(halfW + 0.08), -(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5), -0.025, 2.4, 6.0, grassVergeMat, 'verge_right', true));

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
      const nearTurn = s0.isCorner || s0.s < 32 || (s0.s > 150 && s0.s < 260);
      if (!nearTurn) continue;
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
  const gridInst = new THREE.InstancedMesh(gridBarGeo, new THREE.MeshBasicMaterial({ color: 0xf8fafc }), 12);
  const gDummy = new THREE.Object3D();
  for (let i = 0; i < 12; i++) {
    const gx = i % 2 === 0 ? -3.3 : 3.3;
    const gz = -10 - i * 8.0; // P1 at z=-10 .. P12 at z=-98 (fits straight on all 3 tracks!)
    gridSlots.push({ x: gx, z: gz, yaw: 0 });
    gDummy.position.set(gx, 0.028, gz + 2.8);
    gDummy.updateMatrix();
    gridInst.setMatrixAt(i, gDummy.matrix);
  }
  gridInst.instanceMatrix.needsUpdate = true;
  trackGroup.add(gridInst);

  // --- 7. Full PBR Corrugated Steel Armco Barriers + Tension-Cable Catch Fence ---
  const barrierOffset = halfW + KERB_WIDTH + RUNOFF_WIDTH + 0.5;
  const barrierMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: metalDiff, side: THREE.DoubleSide })
    : new THREE.MeshStandardMaterial({
        map: metalDiff,
        normalMap: metalNor,
        normalScale: new THREE.Vector2(0.8, 0.8),
        roughnessMap: metalRough,
        roughness: 0.48,
        metalness: 0.72,
        envMapIntensity: 0.95,
        side: THREE.DoubleSide,
      });
  const fenceTex = isLowGfx ? null : buildCatchFenceTexture();
  const fenceMat = fenceTex
    ? new THREE.MeshBasicMaterial({ map: fenceTex, alphaTest: 0.42, side: THREE.DoubleSide })
    : null;

  function buildWall(sideSign, name) {
    const positions = [], normals = [], uvs = [], indices = [];
    const fPos = [], fUv = [], fIdx = [];
    const step = 3, wallHeight = 1.15, fenceHeight = 3.2;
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
    const wm = new THREE.Mesh(geo, barrierMat);
    wm.name = name;
    group.add(wm);
    if (fenceMat) {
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
      new THREE.MeshLambertMaterial({ color: 0x3b4452 }),
      postCount
    );
    const dummy = new THREE.Object3D();
    let pi = 0;
    for (let i = 0; i < NUM_SAMPLES; i += postStep) {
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
  const gantrySteel = new THREE.MeshLambertMaterial({ color: 0x475569 });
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
    ? new THREE.MeshLambertMaterial({ map: concDiff, color: 0xe6e6e0 })
    : new THREE.MeshStandardMaterial({
        map: concDiff,
        normalMap: concNor,
        normalScale: new THREE.Vector2(0.7, 0.7),
        roughnessMap: concRough,
        roughness: 0.88,
        metalness: 0.04,
      });
  const roofMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: metalDiff, color: 0xf1f5f9 })
    : new THREE.MeshStandardMaterial({
        map: metalDiff,
        normalMap: metalNor,
        roughnessMap: metalRough,
        roughness: 0.42,
        metalness: 0.58,
        color: 0xe6ecf2,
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
  const crowdDeck = new THREE.Mesh(deckGeo, new THREE.MeshLambertMaterial({ map: crowdTex }));
  crowdDeck.rotation.z = -0.36; crowdDeck.position.set(standX - 1.2, 7.6, -32); standGroup.add(crowdDeck);
  const vipBox = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 124), glassMat);
  vipBox.position.set(standX + 5.2, 12.2, -32); standGroup.add(vipBox);
  const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.65, 134), roofMat);
  roof.position.set(standX - 0.6, 14.8, -32); roof.rotation.z = 0.08; standGroup.add(roof);
  const fascia = new THREE.Mesh(
    new THREE.PlaneGeometry(58, 1.35),
    new THREE.MeshBasicMaterial({ map: buildBoardTexture(`${trackDef.name.toUpperCase()}`, trackDef.bannerColor, '#f8fafc', trackDef.bannerAccent) })
  );
  fascia.rotation.y = -Math.PI / 2; fascia.position.set(standX - 10.65, 14.0, -32); standGroup.add(fascia);
  trackGroup.add(standGroup);

  const pitBuilding = new THREE.Group();
  const pitBody = new THREE.Mesh(
    new THREE.BoxGeometry(10, 5.2, 92),
    isLowGfx
      ? new THREE.MeshLambertMaterial({ map: pitTex })
      : new THREE.MeshStandardMaterial({ map: pitTex, roughnessMap: concRough, roughness: 0.78, metalness: 0.08 })
  );
  pitBody.position.set(-28.5, 2.6, -34); pitBuilding.add(pitBody);
  const pitRoof = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 94), roofMat);
  pitRoof.position.set(-28.1, 5.45, -34); pitBuilding.add(pitRoof);
  const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 12.5, 10), concreteMat);
  tower.position.set(-29.5, 6.25, 10); pitBuilding.add(tower);
  const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(8.3, 2.6, 10.3), glassMat);
  towerGlass.position.set(-29.5, 10.6, 10); pitBuilding.add(towerGlass);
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
    const gx = THREE.MathUtils.clamp((wx + 220 + terrainSize * 0.5) / cellSize, 0, terrainSegs - 0.001);
    const gz = THREE.MathUtils.clamp((wz - 40 + terrainSize * 0.5) / cellSize, 0, terrainSegs - 0.001);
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

  // --- 11. Photo-Textured Natural Trees (1 InstancedMesh draw call, strictly >= 25m off road!) ---
  const rand = mulberry32(trackDef.id === 'verde' ? 2222 : trackDef.id === 'silvercrest' ? 3333 : 1337);
  const treeCoords = [];
  const maxTrees = isLowGfx ? 65 : 160;
  for (let attempt = 0; attempt < 3800 && treeCoords.length < maxTrees; attempt++) {
    const wx = -660 + rand() * 900;
    const wz = -500 + rand() * 1100;
    const dist = distanceToCenterline(wx, wz);
    if (dist < 25 || dist > 265) continue;
    if (wx > 14 && wx < 58 && wz > -108 && wz < 58) continue;
    if (wx < -14 && wx > -48 && wz > -88 && wz < 34) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.9;
    treeCoords.push({ x: wx, y: wy, z: wz, s: (0.78 + rand() * 0.95) * trackDef.treeScale });
  }
  if (treeCoords.length > 0) {
    const trees = new THREE.InstancedMesh(
      buildCrossCardGeo(9.6, 11.2, 5.1),
      new THREE.MeshLambertMaterial({ map: treeTex, alphaTest: 0.30, side: THREE.DoubleSide }),
      treeCoords.length
    );
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    treeCoords.forEach((tc, i) => {
      dummy.position.set(tc.x, tc.y, tc.z);
      dummy.scale.set(tc.s, tc.s, tc.s);
      dummy.rotation.y = (i * 2.3) % (Math.PI * 2);
      dummy.updateMatrix();
      trees.setMatrixAt(i, dummy.matrix);
      const v = 0.72 + rand() * 0.28;
      tint.setRGB(v * 0.94, v, v * 0.88);
      trees.setColorAt(i, tint);
    });
    trees.instanceMatrix.needsUpdate = true;
    if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
    trees.name = 'distant_trees_crowns';
    trackGroup.add(trees);
  }

  // --- 12. Roadside & Hillside Sage/Olive Bushes (1 InstancedMesh draw call!) ---
  const bushCoords = [];
  const maxBushes = isLowGfx ? 80 : 220;
  for (let attempt = 0; attempt < 4200 && bushCoords.length < maxBushes; attempt++) {
    const wx = -620 + rand() * 820;
    const wz = -460 + rand() * 1020;
    const dist = distanceToCenterline(wx, wz);
    if (dist < 19.5 || dist > 170) continue;
    if (wx > 14 && wx < 58 && wz > -108 && wz < 58) continue;
    if (wx < -14 && wx > -48 && wz > -88 && wz < 34) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.35;
    bushCoords.push({ x: wx, y: wy, z: wz, s: 0.75 + rand() * 1.15 });
  }
  if (bushCoords.length > 0) {
    const bushes = new THREE.InstancedMesh(
      buildCrossCardGeo(3.6, 1.9, 0.8),
      new THREE.MeshLambertMaterial({ map: bushTex, alphaTest: 0.28, side: THREE.DoubleSide }),
      bushCoords.length
    );
    const dummy = new THREE.Object3D();
    const tint = new THREE.Color();
    bushCoords.forEach((bc, i) => {
      dummy.position.set(bc.x, bc.y, bc.z);
      dummy.scale.set(bc.s, bc.s, bc.s);
      dummy.rotation.y = (i * 1.7) % (Math.PI * 2);
      dummy.updateMatrix();
      bushes.setMatrixAt(i, dummy.matrix);
      const v = 0.70 + rand() * 0.30;
      tint.setRGB(v * 0.96, v, v * 0.86);
      bushes.setColorAt(i, tint);
    });
    bushes.instanceMatrix.needsUpdate = true;
    if (bushes.instanceColor) bushes.instanceColor.needsUpdate = true;
    bushes.name = 'roadside_bushes';
    trackGroup.add(bushes);
  }

  scene.add(trackGroup);
  return {
    def: trackDef, curve, samples, numSamples: NUM_SAMPLES, totalLength, ds, gridSlots, barrierOffset,
    findClosestSample, querySurface, distanceToCenterline,
  };
}
