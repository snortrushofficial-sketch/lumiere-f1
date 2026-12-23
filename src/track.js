import * as THREE from 'three';
import { TRACK_WIDTH, KERB_WIDTH, RUNOFF_WIDTH, CAR_SPEC } from './config.js';

// Circuit du Soleil — one distinct, flowing, sunlit European circuit.
// Clockwise loop viewed from above. Pit straight runs along +Z at x = 0.
// Strictly right-handed (+Y up, +Z forward, +X left, -X right).
const CONTROL_POINTS = [
  new THREE.Vector3(0, 0, 0),        // Start/finish line (s = 0)
  new THREE.Vector3(0, 0, 120),      // Pit straight
  new THREE.Vector3(0, 0, 225),      // End of pit straight
  new THREE.Vector3(-42, 0, 325),    // Turn 1 — fast right-hander
  new THREE.Vector3(-152, 0, 355),   // Turn 1 exit
  new THREE.Vector3(-262, 2.0, 285), // Turn 2 — sweeping entry
  new THREE.Vector3(-295, 4.5, 165), // Turn 3 — crest esses
  new THREE.Vector3(-398, 6.0, 98),  // Turn 4 — uphill sweep
  new THREE.Vector3(-476, 5.0, -25), // Turn 5 — fast left/right arc
  new THREE.Vector3(-452, 2.5, -172),// Turn 6 — heavy braking zone
  new THREE.Vector3(-368, 0.8, -278),// Turn 6 — hairpin apex
  new THREE.Vector3(-248, 0.0, -245),// Back sweep
  new THREE.Vector3(-172, 0.0, -328),// Turn 7 — fast final corner entry
  new THREE.Vector3(-64, 0.0, -308), // Turn 8 — final corner apex
  new THREE.Vector3(-6, 0.0, -240),  // Pit straight entry
  new THREE.Vector3(0, 0, -140),     // Grid straight approach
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

// Rich organic alpha-cutout tree canopy texture (NO lollipop spheres/cones!)
function buildTreeFoliageTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const rand = mulberry32(4242);

  // Subtle internal branches
  ctx.strokeStyle = '#534131';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 250); ctx.lineTo(126, 95);
  ctx.moveTo(127, 195); ctx.lineTo(74, 130);
  ctx.moveTo(127, 175); ctx.lineTo(182, 118);
  ctx.moveTo(126, 138); ctx.lineTo(92, 74);
  ctx.moveTo(126, 130); ctx.lineTo(164, 68);
  ctx.stroke();

  // Layered Mediterranean olive / pine foliage clusters
  const palette = ['#3d5c32', '#4c703c', '#5b8244', '#6d944e', '#7ea359', '#90b066'];
  const clusters = [
    { x: 128, y: 126, r: 62, n: 55 },
    { x: 84, y: 132, r: 44, n: 36 },
    { x: 172, y: 128, r: 45, n: 36 },
    { x: 108, y: 82, r: 44, n: 38 },
    { x: 152, y: 80, r: 42, n: 36 },
    { x: 128, y: 54, r: 34, n: 28 },
    { x: 96, y: 174, r: 36, n: 26 },
    { x: 160, y: 172, r: 36, n: 26 },
  ];
  for (const cl of clusters) {
    for (let i = 0; i < cl.n; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * cl.r;
      const lx = cl.x + Math.cos(ang) * dist;
      const ly = cl.y + Math.sin(ang) * dist * 0.85;
      // Sunlit leaves on top, deeper olive underneath
      const shadeIdx = Math.min(
        palette.length - 1,
        Math.max(0, Math.floor((1 - ly / 225) * 4.6 + rand() * 1.9))
      );
      ctx.fillStyle = palette[shadeIdx];
      ctx.beginPath();
      const rx = 8 + rand() * 11;
      const ry = 6 + rand() * 9;
      ctx.ellipse(lx, ly, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Detailed seated crowd texture (dense realistic daylight spectators on shaded stadium tiers)
function buildCrowdTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  const rand = mulberry32(9001);

  // Realistic shaded concrete/slate stadium seating background (no harsh white blocks)
  ctx.fillStyle = '#475569';
  ctx.fillRect(0, 0, 512, 192);

  const shirtColors = [
    '#e2e8f0', '#cbd5e1', '#1e40af', '#2563eb', '#0284c7',
    '#b91c1c', '#dc2626', '#ea580c', '#ca8a04', '#15803d',
    '#334155', '#0f172a', '#9f1239', '#0f766e', '#78716c', '#94a3b8',
  ];
  const skinTones = ['#f0c6a5', '#dfb08a', '#c48c64', '#9a6542'];

  const rows = 16;
  const rowH = 192 / rows;
  for (let r = 0; r < rows; r++) {
    const y0 = r * rowH;
    // Concrete step shadow band + blue seat backs
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, y0, 512, rowH * 0.45);
    ctx.fillStyle = '#1e3a5f';
    ctx.fillRect(0, y0 + rowH * 0.45, 512, rowH * 0.55);

    for (let x = 3; x < 509; x += 5) {
      if ((x > 120 && x < 134) || (x > 250 && x < 264) || (x > 380 && x < 394)) {
        ctx.fillStyle = '#94a3b8';
        ctx.fillRect(x, y0, 5, rowH);
        continue;
      }
      if (rand() < 0.24) continue;
      const shirt = shirtColors[Math.floor(rand() * shirtColors.length)];
      const skin = skinTones[Math.floor(rand() * skinTones.length)];
      ctx.fillStyle = shirt;
      ctx.fillRect(x, y0 + rowH * 0.34, 4.2, rowH * 0.58);
      ctx.fillStyle = skin;
      ctx.beginPath();
      ctx.arc(x + 2.1, y0 + rowH * 0.24, 1.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Subtle roof overhang shade gradient along upper rows
  const shade = ctx.createLinearGradient(0, 0, 0, 192);
  shade.addColorStop(0, 'rgba(15,23,42,0.42)');
  shade.addColorStop(0.55, 'rgba(15,23,42,0.08)');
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

// VIP Glass hospitality facade texture (bright daytime sky reflections + mullions)
function buildHospitalityGlassTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, '#7db4e8');
  grad.addColorStop(0.55, '#bdd9f0');
  grad.addColorStop(0.56, '#64748b');
  grad.addColorStop(1, '#334155');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);
  // Diagonal glass glare streaks
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let x = 20; x < 512; x += 96) {
    ctx.beginPath();
    ctx.moveTo(x, 0); ctx.lineTo(x + 28, 0); ctx.lineTo(x - 8, 128); ctx.lineTo(x - 36, 128);
    ctx.closePath(); ctx.fill();
  }
  // Vertical window mullions & horizontal floor slab
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 512, 10);
  ctx.fillRect(0, 114, 512, 14);
  ctx.fillStyle = '#cbd5e1';
  for (let x = 0; x < 512; x += 32) {
    ctx.fillRect(x, 0, 4, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

// Pit garage bay facade texture (numbered garages 01-06 + awning)
function buildPitGarageTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#eef2f6';
  ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#0b5ed7';
  ctx.fillRect(0, 0, 512, 22);
  ctx.fillStyle = '#ffffff';
  ctx.font = '800 13px sans-serif';
  ctx.textAlign = 'center';
  const bays = 6;
  const bw = 512 / bays;
  for (let i = 0; i < bays; i++) {
    const x = i * bw;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`BAY 0${i + 1}`, x + bw / 2, 15);
    // Shaded recessed garage interior
    ctx.fillStyle = '#334155';
    ctx.fillRect(x + 9, 40, bw - 18, 86);
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x + 12, 48, bw - 24, 78);
    // Subtle overhead light strip inside pit box
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(x + 18, 52, bw - 36, 4);
    // Subtle pillar shadow lines
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(x, 22, 4, 106);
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
  ctx.fillRect(0, 0, 14, 64);
  ctx.fillRect(242, 0, 14, 64);
  ctx.fillStyle = fg;
  ctx.font = '800 32px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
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
    const left = new THREE.Vector3().crossVectors(up, tangent).normalize();
    const right = new THREE.Vector3().copy(left).negate();
    samples.push({
      i,
      t,
      s: t * totalLength,
      pos,
      tangent,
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
    const dTan = new THREE.Vector3().subVectors(next.tangent, prev.tangent);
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
    return {
      sample,
      idx,
      y: sample.pos.y,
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
  const hillDiff = loadRepeatTex('/textures/hill_diff.jpg', 54, 54, true);
  const gravelDiff = loadRepeatTex('/textures/gravel_diff.jpg', 1, 1, true);

  const trackGroup = new THREE.Group();
  trackGroup.name = 'track_world';

  // --- 1. Sunlit Daylight Sky Dome (crisp blue sky + subtle horizon clouds band) ---
  const skyGeo = new THREE.SphereGeometry(1000, 24, 12);
  const sunDir = new THREE.Vector3(0.45, 0.72, 0.52).normalize();
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x4b92e3) },
      uMidColor: { value: new THREE.Color(0x9bcbf2) },
      uHorizonColor: { value: new THREE.Color(0xe1effa) },
      uSunDir: { value: sunDir },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      varying vec3 vWorldDir;
      void main() {
        vec3 d = normalize(vWorldDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.25, h));
        col = mix(col, uTopColor, smoothstep(0.22, 0.85, h));
        // Soft sunlit wispy cirrus clouds
        float cloud = sin(d.x * 9.0 + d.z * 5.0) * cos(d.z * 7.5 - d.x * 3.0);
        float cloudMask = smoothstep(0.25, 0.82, cloud) * smoothstep(0.06, 0.25, h) * (1.0 - smoothstep(0.45, 0.8, h));
        col = mix(col, vec3(0.97, 0.98, 1.0), cloudMask * 0.42);
        float sunAmt = max(dot(d, uSunDir), 0.0);
        col += vec3(1.0, 0.96, 0.86) * pow(sunAmt, 140.0) * 1.0;
        col += vec3(1.0, 0.94, 0.82) * pow(sunAmt, 10.0) * 0.14;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  trackGroup.add(new THREE.Mesh(skyGeo, skyMat));

  // --- 2. Textured Multi-Zone Rolling Hills (Poly Haven aerial_grass_rock CC0 + vertex colors!) ---
  const terrainSize = 1800;
  const terrainSegs = isLowGfx ? 44 : 76;
  const terrainGeo = new THREE.PlaneGeometry(terrainSize, terrainSize, terrainSegs, terrainSegs);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tColors = new Float32Array(tPos.count * 3);
  const colGrass = new THREE.Color(0xb2d484);
  const colDry = new THREE.Color(0xd2cc94);
  const colOlive = new THREE.Color(0x9cb372);
  const colRock = new THREE.Color(0xc2beb2);
  const cTmp = new THREE.Color();

  function terrainHeight(wx, wz, trackY, dist) {
    if (dist < 40) return trackY - 0.18;
    const hillBlend = THREE.MathUtils.smoothstep(dist, 40, 145);
    const ridge =
      Math.sin(wx * 0.0085) * Math.cos(wz * 0.0075) * 28 +
      Math.sin((wx + wz) * 0.0052) * 19 +
      Math.sin(wx * 0.021 + wz * 0.017) * 5.5 +
      Math.max(0, (dist - 190) * 0.12);
    return trackY - 0.18 + ridge * hillBlend;
  }

  for (let i = 0; i < tPos.count; i++) {
    const wx = tPos.getX(i) - 220;
    const wz = tPos.getZ(i) + 20;
    tPos.setX(i, wx);
    tPos.setZ(i, wz);
    const { sample, dist } = findClosestSample(wx, wz);
    const y = terrainHeight(wx, wz, sample.pos.y, dist);
    tPos.setY(i, y);

    // Rich natural Mediterranean hill color blending (meadow -> sage/dry -> limestone crests)
    const patch = 0.5 + 0.5 * Math.sin(wx * 0.016) * Math.cos(wz * 0.014);
    cTmp.copy(colGrass).lerp(colDry, patch * 0.45);
    cTmp.lerp(colOlive, (0.5 + 0.5 * Math.cos((wx - wz) * 0.012)) * 0.35);
    const rockMix = THREE.MathUtils.smoothstep(y, 12, 34);
    cTmp.lerp(colRock, rockMix * 0.72);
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

  // Upward (+Y) counter-clockwise ribbon builder (no DoubleSide overhead!)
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
      normals.push(0, 1, 0, 0, 1, 0);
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

  // --- 3. Bright Daylight Asphalt + Rubbered Racing Groove ---
  const halfW = TRACK_WIDTH * 0.5;
  const roadMat = isLowGfx
    ? new THREE.MeshBasicMaterial({ map: asphaltDiff, color: 0xdfe4ea })
    : new THREE.MeshStandardMaterial({
        map: asphaltDiff,
        normalMap: asphaltNor,
        normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 0.85,
        metalness: 0.03,
        color: 0xe9edf2,
      });
  trackGroup.add(buildRibbon(halfW, -halfW, 0.0, 2.2, 6.5, roadMat, 'track_asphalt'));

  // Subtle rubbered tyre groove ribbon following the racing line
  const grooveCanvas = document.createElement('canvas');
  grooveCanvas.width = 64;
  grooveCanvas.height = 16;
  const gctx = grooveCanvas.getContext('2d');
  const gGrad = gctx.createLinearGradient(0, 0, 64, 0);
  gGrad.addColorStop(0, 'rgba(30,36,46,0)');
  gGrad.addColorStop(0.28, 'rgba(30,36,46,0.22)');
  gGrad.addColorStop(0.5, 'rgba(30,36,46,0.1)');
  gGrad.addColorStop(0.72, 'rgba(30,36,46,0.22)');
  gGrad.addColorStop(1, 'rgba(30,36,46,0)');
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
    buildRibbon(
      (s) => s.racingOffset + 2.4,
      (s) => s.racingOffset - 2.4,
      0.012,
      1,
      20,
      grooveMat,
      'racing_groove',
      false
    )
  );

  // --- 4. Pale Natural Limestone Gravel Runoff (NO muddy orange!) ---
  const runoffMat = new THREE.MeshLambertMaterial({
    map: gravelDiff,
    color: 0xf4f1e8,
  });
  trackGroup.add(
    buildRibbon(halfW + KERB_WIDTH + RUNOFF_WIDTH, halfW + 0.08, -0.025, 1.5, 5.5, runoffMat, 'runoff_left')
  );
  trackGroup.add(
    buildRibbon(-(halfW + 0.08), -(halfW + KERB_WIDTH + RUNOFF_WIDTH), -0.025, 1.5, 5.5, runoffMat, 'runoff_right')
  );

  // --- 5. Crisp White Track Edge Lines ---
  const lineMat = new THREE.MeshBasicMaterial({
    color: 0xf8fafc,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  trackGroup.add(buildRibbon(halfW - 0.16, halfW - 0.42, 0.016, 1, 10, lineMat, 'edge_line_left', false));
  trackGroup.add(buildRibbon(-(halfW - 0.42), -(halfW - 0.16), 0.016, 1, 10, lineMat, 'edge_line_right', false));

  // --- 6. Red & White Painted Apex Kerbs (corners + entry/exit visual kerbing!) ---
  const kerbTexCanvas = document.createElement('canvas');
  kerbTexCanvas.width = 64;
  kerbTexCanvas.height = 128;
  const kctx = kerbTexCanvas.getContext('2d');
  kctx.fillStyle = '#d9383a';
  kctx.fillRect(0, 0, 64, 64);
  kctx.fillStyle = '#f8fafc';
  kctx.fillRect(0, 64, 64, 64);
  // Subtle rubber scuff edge
  kctx.fillStyle = 'rgba(30,41,59,0.16)';
  kctx.fillRect(0, 0, 10, 128);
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
      // Show subtle red/white kerbs at all corners AND along pit-straight braking zones
      const nearTurn = s0.isCorner || s0.s < 28 || (s0.s > 165 && s0.s < 245);
      if (!nearTurn) continue;
      for (const side of [1, -1]) {
        const innerOff = side * halfW;
        const outerOff = side * (halfW + KERB_WIDTH);
        const p0i = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, innerOff);
        const p0o = new THREE.Vector3().copy(s0.pos).addScaledVector(s0.left, outerOff);
        const p1i = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, innerOff);
        const p1o = new THREE.Vector3().copy(s1.pos).addScaledVector(s1.left, outerOff);
        p0i.y += 0.022; p1i.y += 0.022;
        p0o.y += 0.068; p1o.y += 0.068;
        const idx = positions.length / 3;
        const v0 = vBase;
        const v1 = vBase + ds / 2.2;
        if (side === 1) {
          positions.push(p0o.x, p0o.y, p0o.z, p0i.x, p0i.y, p0i.z, p1o.x, p1o.y, p1o.z, p1i.x, p1i.y, p1i.z);
        } else {
          positions.push(p0i.x, p0i.y, p0i.z, p0o.x, p0o.y, p0o.z, p1i.x, p1i.y, p1i.z, p1o.x, p1o.y, p1o.z);
        }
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

  // --- 8. White/Blue Armco Safety Barriers + Catch Fence Posts ---
  const barrierOffset = halfW + KERB_WIDTH + RUNOFF_WIDTH + 0.5;
  const barrierTexCanvas = document.createElement('canvas');
  barrierTexCanvas.width = 256;
  barrierTexCanvas.height = 64;
  const bctx = barrierTexCanvas.getContext('2d');
  bctx.fillStyle = '#f1f5f9';
  bctx.fillRect(0, 0, 256, 64);
  bctx.fillStyle = '#0b5ed7';
  bctx.fillRect(0, 14, 256, 18);
  bctx.fillStyle = '#dbe3ec';
  bctx.fillRect(0, 44, 256, 20);
  // Subtle panel seam
  bctx.fillStyle = 'rgba(15,23,42,0.18)';
  bctx.fillRect(0, 0, 3, 64);
  bctx.fillRect(128, 0, 3, 64);
  const barrierTex = new THREE.CanvasTexture(barrierTexCanvas);
  barrierTex.colorSpace = THREE.SRGBColorSpace;
  barrierTex.wrapS = THREE.RepeatWrapping;
  const barrierMat = new THREE.MeshLambertMaterial({ map: barrierTex, side: THREE.DoubleSide });

  function buildWall(sideSign, name) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    const step = 3; // lean geometry
    const wallHeight = 1.25;
    let uAccum = 0;
    const count = Math.floor(NUM_SAMPLES / step);
    for (let k = 0; k <= count; k++) {
      const s = samples[(k * step) % NUM_SAMPLES];
      const base = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, sideSign * barrierOffset);
      const n = new THREE.Vector3().copy(s.left).multiplyScalar(-sideSign);
      positions.push(base.x, base.y - 0.1, base.z, base.x, base.y + wallHeight, base.z);
      normals.push(n.x, 0, n.z, n.x, 0, n.z);
      uvs.push(uAccum, 0, uAccum, 1);
      uAccum += (ds * step) / 8;
      if (k < count) {
        const a = k * 2;
        indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    const mesh = new THREE.Mesh(geo, barrierMat);
    mesh.name = name;
    return mesh;
  }
  trackGroup.add(buildWall(1, 'barrier_left'));
  trackGroup.add(buildWall(-1, 'barrier_right'));

  // --- 9. Start/Finish Overhead Gantry (pillars strictly outside barriers) ---
  const gantry = new THREE.Group();
  const gantrySteel = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
  const pillarX = barrierOffset + 1.5;
  for (const sx of [-pillarX, pillarX]) {
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 8.8, 1.1), gantrySteel);
    pillar.position.set(sx, 4.4, 0);
    gantry.add(pillar);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(pillarX * 2 + 1.2, 1.4, 1.6), gantrySteel);
  bridge.position.set(0, 8.2, 0);
  gantry.add(bridge);

  const banCanvas = document.createElement('canvas');
  banCanvas.width = 1280;
  banCanvas.height = 104;
  const bn = banCanvas.getContext('2d');
  bn.fillStyle = '#0b5ed7';
  bn.fillRect(0, 0, 1280, 104);
  bn.fillStyle = '#ffffff';
  bn.font = '800 54px sans-serif';
  bn.textAlign = 'center';
  bn.textBaseline = 'middle';
  bn.fillText('LUMIERE   ·   CIRCUIT DU SOLEIL', 640, 54);
  const banTex = new THREE.CanvasTexture(banCanvas);
  banTex.colorSpace = THREE.SRGBColorSpace;
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 1.95),
    new THREE.MeshBasicMaterial({ map: banTex })
  );
  banner.position.set(0, 8.2, -0.83);
  banner.rotation.y = Math.PI;
  gantry.add(banner);
  const bannerBack = banner.clone();
  bannerBack.position.set(0, 8.2, 0.83);
  bannerBack.rotation.y = 0;
  gantry.add(bannerBack);
  trackGroup.add(gantry);

  // --- 10. Detailed Main Grandstand with Seated Crowd & VIP Glass Boxes ---
  const standGroup = new THREE.Group();
  standGroup.name = 'main_grandstand';
  const concreteMat = new THREE.MeshLambertMaterial({ color: 0xe6ebf0 });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });
  const crowdMat = new THREE.MeshLambertMaterial({ map: buildCrowdTexture() });
  const glassMat = new THREE.MeshBasicMaterial({ map: buildHospitalityGlassTexture() });
  const standX = 33.5;

  // Lower concrete concourse
  const baseBlock = new THREE.Mesh(new THREE.BoxGeometry(12, 3.6, 108), concreteMat);
  baseBlock.position.set(standX, 1.8, -14);
  standGroup.add(baseBlock);

  // Sloped seated spectator deck facing track (-X), leaning back toward +X
  const deckGeo = new THREE.PlaneGeometry(108, 12.2);
  deckGeo.rotateY(-Math.PI / 2);
  const crowdDeck = new THREE.Mesh(deckGeo, crowdMat);
  crowdDeck.rotation.z = -0.36;
  crowdDeck.position.set(standX - 1.2, 7.6, -14);
  standGroup.add(crowdDeck);

  // Upper VIP glass hospitality suites box
  const vipBox = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 104), glassMat);
  vipBox.position.set(standX + 5.2, 12.2, -14);
  standGroup.add(vipBox);

  // Cantilevered steel roof canopy + support struts + fascia banner
  const roof = new THREE.Mesh(new THREE.BoxGeometry(20, 0.65, 114), roofMat);
  roof.position.set(standX - 0.6, 14.8, -14);
  roof.rotation.z = 0.08;
  standGroup.add(roof);

  const fasciaTex = buildBoardTexture('LUMIERE GRANDSTAND', '#ffffff', '#0f172a', '#0b5ed7');
  const fascia = new THREE.Mesh(
    new THREE.PlaneGeometry(54, 1.35),
    new THREE.MeshBasicMaterial({ map: fasciaTex })
  );
  fascia.rotation.y = -Math.PI / 2;
  fascia.position.set(standX - 10.65, 14.0, -14);
  standGroup.add(fascia);

  const strutGeo = new THREE.BoxGeometry(0.55, 11.4, 0.55);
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

  // --- 11. Opposite-Side Pit Garages & Race Control Tower (x = -29 m) ---
  const pitBuilding = new THREE.Group();
  pitBuilding.name = 'pit_building';
  const pitMat = new THREE.MeshLambertMaterial({ map: buildPitGarageTexture() });
  const pitBody = new THREE.Mesh(new THREE.BoxGeometry(10, 5.2, 74), pitMat);
  pitBody.position.set(-28, 2.6, -24);
  pitBuilding.add(pitBody);
  const pitRoof = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.5, 76), roofMat);
  pitRoof.position.set(-27.6, 5.45, -24);
  pitBuilding.add(pitRoof);
  // Sleek Race Control Tower near start/finish
  const tower = new THREE.Mesh(new THREE.BoxGeometry(8, 12.5, 10), concreteMat);
  tower.position.set(-29, 6.25, 8);
  pitBuilding.add(tower);
  const towerGlass = new THREE.Mesh(new THREE.BoxGeometry(8.3, 2.6, 10.3), glassMat);
  towerGlass.position.set(-29, 10.6, 8);
  pitBuilding.add(towerGlass);
  trackGroup.add(pitBuilding);

  // --- 12. Trackside Sponsor Boards (batched into 4 InstancedMesh draw calls!) ---
  const boardDefs = [
    buildBoardTexture('LUMIERE', '#0b5ed7', '#ffffff', '#e6493d'),
    buildBoardTexture('SOLEIL GP', '#f8fafc', '#0f172a', '#0b5ed7'),
    buildBoardTexture('CHRONO', '#0f172a', '#f8fafc', '#f59e0b'),
    buildBoardTexture('AERO', '#14918c', '#ffffff', '#f8fafc'),
  ];
  const boardGeo = new THREE.PlaneGeometry(7.2, 1.55);
  const boardBuckets = [[], [], [], []];
  for (let i = 12; i < NUM_SAMPLES; i += 24) {
    const s = samples[i];
    const side = (i / 24) % 2 === 0 ? 1 : -1;
    const matIdx = Math.floor(i / 24) % boardDefs.length;
    const distOut = barrierOffset + 1.1;
    const dummy = new THREE.Object3D();
    dummy.position.copy(s.pos).addScaledVector(s.left, side * distOut);
    dummy.position.y += 1.68;
    // Slight angle toward approaching cars so graphics are legible along straights!
    dummy.lookAt(s.pos.x - s.tangent.x * 16, s.pos.y + 1.68, s.pos.z - s.tangent.z * 16);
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

  // Braking distance marker boards (150 / 100 / 50m) approaching Turn 1 (s ≈ 210) & Hairpin (s ≈ 1070)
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
      sign.lookAt(s.pos.x - s.tangent.x * 16, s.pos.y + 1.85, s.pos.z - s.tangent.z * 16);
      trackGroup.add(sign);
    }
  }

  // --- 13. Proper Layered Alpha-Cutout Trees (2 draw calls total, ZERO lollipop cones!) ---
  const rand = mulberry32(1337);
  const treeCoords = [];
  const maxTrees = isLowGfx ? 65 : 115;
  for (let attempt = 0; attempt < 1100 && treeCoords.length < maxTrees; attempt++) {
    const wx = -660 + rand() * 860;
    const wz = -460 + rand() * 980;
    const dist = distanceToCenterline(wx, wz);
    if (dist < 36 || dist > 250) continue;
    // Clear of grandstand & pit building
    if (wx > 16 && wx < 54 && wz > -85 && wz < 52) continue;
    if (wx < -18 && wx > -45 && wz > -72 && wz < 26) continue;
    const { sample } = findClosestSample(wx, wz);
    const wy = terrainHeight(wx, wz, sample.pos.y, dist);
    treeCoords.push({ x: wx, y: wy, z: wz, s: 0.78 + rand() * 0.75 });
  }
  if (treeCoords.length > 0) {
    const foliageTex = buildTreeFoliageTexture();
    const trunkGeo = new THREE.CylinderGeometry(0.24, 0.42, 4.2, 5);
    trunkGeo.translate(0, 2.1, 0);
    // Crossed 3-plane canopy card (6 tris per tree, lush organic silhouette!)
    const p1 = new THREE.PlaneGeometry(8.5, 9.2); p1.translate(0, 6.2, 0);
    const p2 = p1.clone(); p2.rotateY(Math.PI / 3);
    const p3 = p1.clone(); p3.rotateY((Math.PI * 2) / 3);

    // Manually combine 3 crossed planes into one lean BufferGeometry (no extra import needed)
    const canopyGeo = new THREE.BufferGeometry();
    const srcGeos = [p1, p2, p3];
    const totalVerts = 12;
    const pos = new Float32Array(totalVerts * 3);
    const uv = new Float32Array(totalVerts * 2);
    const nor = new Float32Array(totalVerts * 3);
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

    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x6b533e });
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
      // Natural sunlit green variation per tree
      const v = 0.88 + rand() * 0.24;
      tint.setRGB(v * 0.96, v, v * 0.88);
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
