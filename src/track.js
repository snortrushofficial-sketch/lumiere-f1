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

  // Texture loader with mipmaps & capped anisotropy for Moto G45 smoothness
  const texLoader = new THREE.TextureLoader();
  const maxAniso = isLowGfx ? 1 : 2;

  const skyTex = getCachedTex(texLoader, weatherDef.skyTex, 1, 1, true, 1);
  const asphaltDiff = getCachedTex(texLoader, '/textures/asphalt_diff.jpg', 1, 1, true, maxAniso);
  const asphaltNor = isLowGfx ? null : getCachedTex(texLoader, '/textures/asphalt_nor.jpg', 1, 1, false, maxAniso);
  const asphaltRough = isLowGfx ? null : getCachedTex(texLoader, '/textures/asphalt_rough.jpg', 1, 1, false, maxAniso);
  const grassDiff = getCachedTex(texLoader, trackDef.grassTex, 1, 1, true, maxAniso);
  const hillDiff = getCachedTex(texLoader, '/textures/hill_diff.jpg', 54, 54, true, maxAniso);
  const gravelDiff = getCachedTex(texLoader, '/textures/gravel_diff.jpg', 1, 1, true, maxAniso);
  const kerbTex = getCachedTex(texLoader, '/textures/kerb_red_white.jpg', 1, 1, true, maxAniso);
  const crowdTex = getCachedTex(texLoader, '/textures/crowd_photo.jpg', 3, 1, true, 1);
  const pitTex = getCachedTex(texLoader, '/textures/concrete_pit.jpg', 2, 1, true, 1);
  const barrierTex = getCachedTex(texLoader, '/textures/barrier_armco.jpg', 1, 1, true, 1);
  const treeTex = getCachedTex(texLoader, trackDef.treeTex, 1, 1, true, 1);

  const trackGroup = new THREE.Group();
  trackGroup.name = 'track_world';

  // --- 1. Photo-Derived Weather Sky Dome ---
  const skyGeo = new THREE.SphereGeometry(1050, 24, 12);
  const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, depthWrite: false, fog: false });
  trackGroup.add(new THREE.Mesh(skyGeo, skyMat));

  // --- 2. Textured Rolling Hills (unique palette & height per track!) ---
  const terrainSize = 1900;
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

  const elevAmp = trackDef.id === 'verde' ? 0.52 : trackDef.id === 'silvercrest' ? 0.85 : 1.0;
  function terrainHeight(wx, wz, trackY, dist) {
    if (dist < 24) return trackY - 0.16;
    const onPad =
      (wx > 14 && wx < 58 && wz > -105 && wz < 55) ||
      (wx < -14 && wx > -48 && wz > -85 && wz < 32);
    if (onPad) return trackY - 0.12;
    const closeRise = THREE.MathUtils.smoothstep(dist, 24, 98);
    const farRise = THREE.MathUtils.smoothstep(dist, 80, 260);
    const ridge =
      Math.sin(wx * 0.0095 + 0.6) * Math.cos(wz * 0.0082) * 26 * elevAmp +
      Math.sin((wx - wz) * 0.006) * 20 * elevAmp +
      Math.sin(wx * 0.025 + wz * 0.019) * 5.5;
    const sideSlope = (closeRise * 22 + farRise * 30 + Math.max(0, dist - 220) * 0.09) * elevAmp;
    return trackY - 0.16 + Math.max(-2.5, sideSlope * 0.68 + ridge * closeRise);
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
    cTmp.copy(colLush).lerp(colMeadow, patch * 0.52);
    cTmp.lerp(colMoss, (0.5 + 0.5 * Math.cos((wx + wz) * 0.013)) * 0.36);
    const rockMix = THREE.MathUtils.smoothstep(y - sample.pos.y, 12, 36);
    cTmp.lerp(colRock, rockMix * 0.62);
    tColors[i * 3] = cTmp.r;
    tColors[i * 3 + 1] = cTmp.g;
    tColors[i * 3 + 2] = cTmp.b;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tColors, 3));
  terrainGeo.computeVertexNormals();
  const terrain = new THREE.Mesh(
    terrainGeo,
    new THREE.MeshLambertMaterial({ map: hillDiff, vertexColors: true, color: 0xffffff })
  );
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

  // --- 3. Photo-Textured Asphalt (with wet sky reflection in Rain!) ---
  const halfW = TRACK_WIDTH * 0.5;
  const isWet = weatherDef.isWet;
  const roadMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ map: asphaltDiff, color: isWet ? 0xaab4c0 : 0xffffff })
    : new THREE.MeshStandardMaterial({
        map: asphaltDiff,
        normalMap: asphaltNor,
        normalScale: new THREE.Vector2(isWet ? 0.25 : 0.55, isWet ? 0.25 : 0.55),
        roughnessMap: isWet ? null : asphaltRough,
        roughness: isWet ? 0.29 : 0.86,
        metalness: isWet ? 0.26 : 0.04,
        envMapIntensity: isWet ? 1.18 : 0.45,
        color: isWet ? 0x828e9b : 0xd6dce4,
      });
  trackGroup.add(buildRibbon(halfW, -halfW, 0.0, 2.2, 6.2, roadMat, 'track_asphalt'));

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

  // --- 4. Photo-Textured Grass Verges + Gravel Traps in Hairpins ---
  const grassVergeMat = new THREE.MeshLambertMaterial({ map: grassDiff, color: 0xffffff });
  trackGroup.add(buildRibbon(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5, halfW + 0.08, -0.025, 2.4, 6.0, grassVergeMat, 'verge_left'));
  trackGroup.add(buildRibbon(-(halfW + 0.08), -(halfW + KERB_WIDTH + RUNOFF_WIDTH + 4.5), -0.025, 2.4, 6.0, grassVergeMat, 'verge_right'));

  const gravelMat = new THREE.MeshLambertMaterial({ map: gravelDiff, color: 0xebe6d6 });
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
  const lineMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, polygonOffset: true, polygonOffsetFactor: -1 });
  trackGroup.add(buildRibbon(halfW - 0.16, halfW - 0.42, 0.016, 1, 10, lineMat, 'edge_line_left', false));
  trackGroup.add(buildRibbon(-(halfW - 0.42), -(halfW - 0.16), 0.016, 1, 10, lineMat, 'edge_line_right', false));

  // --- 5. Photo-Textured Red & White FIA Kerbs ---
  const kerbMat = new THREE.MeshLambertMaterial({ map: kerbTex });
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
  const gridBoxMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  for (let i = 0; i < 12; i++) {
    const gx = i % 2 === 0 ? -3.3 : 3.3;
    const gz = -10 - i * 8.0; // P1 at z=-10 .. P12 at z=-98 (fits straight on all 3 tracks!)
    gridSlots.push({ x: gx, z: gz, yaw: 0 });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.16), gridBoxMat);
    front.rotation.x = -Math.PI / 2;
    front.position.set(gx, 0.028, gz + 2.8);
    trackGroup.add(front);
  }

  // --- 7. Photo-Textured Armco Barriers + Horizontal Tension-Cable Catch Fence ---
  const barrierOffset = halfW + KERB_WIDTH + RUNOFF_WIDTH + 0.5;
  const barrierMat = new THREE.MeshLambertMaterial({ map: barrierTex, side: THREE.DoubleSide });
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

  // --- 8. Steel Lattice Truss Start/Finish Gantry (merged steel material!) ---
  const gantry = new THREE.Group();
  const gantrySteel = new THREE.MeshLambertMaterial({ color: 0x475569 });
  const pillarX = barrierOffset + 1.5;
  for (const sx of [-pillarX, pillarX]) {
    for (const dx of [-0.45, 0.45]) for (const dz of [-0.45, 0.45]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 9.0, 0.14), gantrySteel);
      leg.position.set(sx + dx, 4.5, dz);
      gantry.add(leg);
    }
    for (let hy = 1.8; hy <= 8.5; hy += 2.2) {
      const rung = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.11, 1.05), gantrySteel);
      rung.position.set(sx, hy, 0);
      gantry.add(rung);
    }
  }
  const bridgeTop = new THREE.Mesh(new THREE.BoxGeometry(pillarX * 2 + 1.2, 0.22, 1.2), gantrySteel);
  bridgeTop.position.set(0, 8.95, 0); gantry.add(bridgeTop);
  const bridgeBot = new THREE.Mesh(new THREE.BoxGeometry(pillarX * 2 + 1.2, 0.22, 1.2), gantrySteel);
  bridgeBot.position.set(0, 7.25, 0); gantry.add(bridgeBot);

  const banCanvas = document.createElement('canvas');
  banCanvas.width = 1280; banCanvas.height = 112;
  const bn = banCanvas.getContext('2d');
  bn.fillStyle = trackDef.bannerColor; bn.fillRect(0, 0, 1280, 112);
  bn.fillStyle = trackDef.bannerAccent; bn.fillRect(0, 0, 1280, 8); bn.fillRect(0, 104, 1280, 8);
  bn.fillStyle = '#f8fafc'; bn.font = '800 50px sans-serif'; bn.textAlign = 'center'; bn.textBaseline = 'middle';
  bn.fillText(`LUMIERE  ·  ${trackDef.name.toUpperCase()}`, 640, 58);
  const banTex = new THREE.CanvasTexture(banCanvas);
  banTex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(23, 1.8), new THREE.MeshBasicMaterial({ map: banTex }));
  banner.position.set(0, 8.1, -0.63); banner.rotation.y = Math.PI; gantry.add(banner);
  const bannerBack = banner.clone(); bannerBack.position.set(0, 8.1, 0.63); bannerBack.rotation.y = 0; gantry.add(bannerBack);
  trackGroup.add(gantry);

  // --- 9. Grandstand with Photo-Textured Crowd & Pit Building ---
  const standGroup = new THREE.Group();
  const concreteMat = new THREE.MeshLambertMaterial({ color: 0xd9dee5 });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0xf1f5f9 });
  const glassMat = new THREE.MeshBasicMaterial({ map: buildHospitalityGlassTexture() });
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
  const pitBody = new THREE.Mesh(new THREE.BoxGeometry(10, 5.2, 92), new THREE.MeshLambertMaterial({ map: pitTex }));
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

  // Exact bilinear height lookup matching the rendered terrain mesh triangles so ZERO trees float!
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
    // Conservative min slightly on steep slopes so trunk roots stay buried
    return Math.min(y0 * (1 - fz) + y1 * fz, Math.min(y00, y10, y01, y11) * 0.35 + (y0 * (1 - fz) + y1 * fz) * 0.65);
  }

  // --- 11. Photo-Textured Natural Trees (1 InstancedMesh draw call, strictly >= 25m off road!) ---
  const rand = mulberry32(trackDef.id === 'verde' ? 2222 : trackDef.id === 'silvercrest' ? 3333 : 1337);
  const treeCoords = [];
  const maxTrees = isLowGfx ? 95 : 190;
  for (let attempt = 0; attempt < 2600 && treeCoords.length < maxTrees; attempt++) {
    const wx = -640 + rand() * 860;
    const wz = -480 + rand() * 1060;
    const dist = distanceToCenterline(wx, wz);
    if (dist < 25 || dist > 235) continue;
    if (wx > 14 && wx < 58 && wz > -108 && wz < 58) continue;
    if (wx < -14 && wx > -48 && wz > -88 && wz < 34) continue;
    const wy = sampleRenderedTerrainY(wx, wz) - 0.9;
    treeCoords.push({ x: wx, y: wy, z: wz, s: (0.78 + rand() * 0.85) * trackDef.treeScale });
  }
  if (treeCoords.length > 0) {
    const p1 = new THREE.PlaneGeometry(9.2, 10.6); p1.translate(0, 4.9, 0);
    const p2 = p1.clone(); p2.rotateY(Math.PI / 2);
    const canopyGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(8 * 3), uv = new Float32Array(8 * 2), nor = new Float32Array(8 * 3), idx = [];
    [p1, p2].forEach((g, gi) => {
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
    // Lit MeshLambertMaterial blends trees naturally into hillside sun/shade (zero glowing floating look!)
    const trees = new THREE.InstancedMesh(
      canopyGeo,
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
      const v = 0.72 + rand() * 0.24;
      tint.setRGB(v * 0.94, v, v * 0.88);
      trees.setColorAt(i, tint);
    });
    trees.instanceMatrix.needsUpdate = true;
    if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
    trees.name = 'distant_trees_crowns';
    trackGroup.add(trees);
  }

  scene.add(trackGroup);
  return {
    def: trackDef, curve, samples, numSamples: NUM_SAMPLES, totalLength, ds, gridSlots, barrierOffset,
    findClosestSample, querySurface, distanceToCenterline,
  };
}
