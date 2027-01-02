import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer';
import { CAR_SPEC } from './config.js';

// Verified measurements from dequantized rb22.glb (nose at +Z, +X left, -X right):
const GROUND_OFFSET_Y = 0.032;
const STEERING_BOX = new THREE.Box3(
  new THREE.Vector3(-0.145, 0.48, 0.63),
  new THREE.Vector3(0.145, 0.69, 0.81)
);
const WHEEL_MAT_RE = /^(discs|redbull_wheel_hub|sidewall)/;

const WHEEL_CENTERS = [
  new THREE.Vector3(0.775, 0.322, 1.701),   // FL (+x, +z)
  new THREE.Vector3(-0.775, 0.322, 1.701),  // FR (-x, +z)
  new THREE.Vector3(0.736, 0.324, -1.701),  // RL (+x, -z)
  new THREE.Vector3(-0.736, 0.324, -1.701), // RR (-x, -z)
];

const STEER_WHEEL_PIVOT_MODEL = new THREE.Vector3(0, 0.578, 0.715);

const templateCache = new Map();
let aiTemplatePromise = null;
let sharedShadowBlobTex = null;
let sharedShadowBlobGeo = null;

function getSharedShadowBlob() {
  if (!sharedShadowBlobTex) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 64, 6, 32, 64, 54);
    g.addColorStop(0, 'rgba(10, 14, 22, 0.62)');
    g.addColorStop(0.6, 'rgba(10, 14, 22, 0.25)');
    g.addColorStop(1, 'rgba(10, 14, 22, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 128);
    sharedShadowBlobTex = new THREE.CanvasTexture(c);
    sharedShadowBlobGeo = new THREE.PlaneGeometry(2.55, 5.85);
    sharedShadowBlobGeo.rotateX(-Math.PI / 2);
  }
  return { tex: sharedShadowBlobTex, geo: sharedShadowBlobGeo };
}

function dequantizeAndTransform(geometry, matrixWorld) {
  const src = geometry.index ? geometry.toNonIndexed() : geometry;
  const out = new THREE.BufferGeometry();
  const posAttr = src.attributes.position;
  const count = posAttr.count;
  const posArr = new Float32Array(count * 3);
  const v = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    v.fromBufferAttribute(posAttr, i).applyMatrix4(matrixWorld);
    posArr[i * 3] = v.x;
    posArr[i * 3 + 1] = v.y;
    posArr[i * 3 + 2] = v.z;
  }
  out.setAttribute('position', new THREE.BufferAttribute(posArr, 3));

  if (src.attributes.normal) {
    const norAttr = src.attributes.normal;
    const norArr = new Float32Array(count * 3);
    const nMat = new THREE.Matrix3().getNormalMatrix(matrixWorld);
    for (let i = 0; i < count; i++) {
      v.fromBufferAttribute(norAttr, i).applyMatrix3(nMat).normalize();
      norArr[i * 3] = v.x;
      norArr[i * 3 + 1] = v.y;
      norArr[i * 3 + 2] = v.z;
    }
    out.setAttribute('normal', new THREE.BufferAttribute(norArr, 3));
  } else {
    out.computeVertexNormals();
  }

  if (src.attributes.uv) {
    const uvAttr = src.attributes.uv;
    const uvArr = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      uvArr[i * 2] = uvAttr.getX(i);
      uvArr[i * 2 + 1] = uvAttr.getY(i);
    }
    out.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  }

  out.computeBoundingBox();
  return out;
}

// Separate Halo triangles out of the painted body mesh so Halo renders pure MATTE BLACK (ZERO chrome glare!)
function splitHaloTriangles(geom) {
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const uv = geom.attributes.uv;
  const bodyTris = [];
  const haloTris = [];
  for (let i = 0; i < pos.count; i += 3) {
    const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
    const cy = (pos.getY(i) + pos.getY(i + 1) + pos.getY(i + 2)) / 3;
    const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
    // Built-in RB22 Halo sits in y = 0.72..0.93, z = 0.12..0.94, |x| < 0.40
    if (cy > 0.715 && cy < 0.94 && cz > 0.11 && cz < 0.94 && Math.abs(cx) < 0.40) {
      haloTris.push(i);
    } else {
      bodyTris.push(i);
    }
  }
  function pack(tris) {
    if (tris.length === 0) return null;
    const pArr = new Float32Array(tris.length * 9);
    const nArr = nor ? new Float32Array(tris.length * 9) : null;
    const uArr = uv ? new Float32Array(tris.length * 6) : null;
    tris.forEach((si0, t) => {
      for (let k = 0; k < 3; k++) {
        const si = si0 + k;
        const di = t * 3 + k;
        pArr[di * 3] = pos.getX(si);
        pArr[di * 3 + 1] = pos.getY(si);
        pArr[di * 3 + 2] = pos.getZ(si);
        if (nArr) {
          nArr[di * 3] = nor.getX(si);
          nArr[di * 3 + 1] = nor.getY(si);
          nArr[di * 3 + 2] = nor.getZ(si);
        }
        if (uArr) {
          uArr[di * 2] = uv.getX(si);
          uArr[di * 2 + 1] = uv.getY(si);
        }
      }
    });
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    if (nArr) out.setAttribute('normal', new THREE.BufferAttribute(nArr, 3));
    if (uArr) out.setAttribute('uv', new THREE.BufferAttribute(uArr, 2));
    out.computeBoundingSphere();
    return out;
  }
  return { bodyGeom: pack(bodyTris), haloGeom: pack(haloTris) };
}

function splitByQuadrant(geom, pivotCenters) {
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const uv = geom.attributes.uv;
  const buckets = [[], [], [], []];
  for (let i = 0; i < pos.count; i += 3) {
    const cx = (pos.getX(i) + pos.getX(i + 1) + pos.getX(i + 2)) / 3;
    const cz = (pos.getZ(i) + pos.getZ(i + 1) + pos.getZ(i + 2)) / 3;
    const q = (cz >= 0 ? 0 : 2) + (cx >= 0 ? 0 : 1);
    buckets[q].push(i);
  }
  return buckets.map((tris, q) => {
    if (tris.length === 0) return null;
    const c = pivotCenters[q];
    const pArr = new Float32Array(tris.length * 9);
    const nArr = nor ? new Float32Array(tris.length * 9) : null;
    const uArr = uv ? new Float32Array(tris.length * 6) : null;
    tris.forEach((triStart, t) => {
      for (let k = 0; k < 3; k++) {
        const si = triStart + k;
        const di = t * 3 + k;
        pArr[di * 3] = pos.getX(si) - c.x;
        pArr[di * 3 + 1] = pos.getY(si) - c.y;
        pArr[di * 3 + 2] = pos.getZ(si) - c.z;
        if (nArr) {
          nArr[di * 3] = nor.getX(si);
          nArr[di * 3 + 1] = nor.getY(si);
          nArr[di * 3 + 2] = nor.getZ(si);
        }
        if (uArr) {
          uArr[di * 2] = uv.getX(si);
          uArr[di * 2 + 1] = uv.getY(si);
        }
      }
    });
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    if (nArr) out.setAttribute('normal', new THREE.BufferAttribute(nArr, 3));
    if (uArr) out.setAttribute('uv', new THREE.BufferAttribute(uArr, 2));
    out.computeBoundingSphere();
    return out;
  });
}

function recenterGeometry(geom, pivot) {
  const pos = geom.attributes.position;
  const arr = pos.array;
  for (let i = 0; i < pos.count; i++) {
    arr[i * 3] -= pivot.x;
    arr[i * 3 + 1] -= pivot.y;
    arr[i * 3 + 2] -= pivot.z;
  }
  pos.needsUpdate = true;
  geom.computeBoundingBox();
  geom.computeBoundingSphere();
  return geom;
}

export async function loadCarTemplate(url) {
  if (templateCache.has(url)) return templateCache.get(url);
  await MeshoptDecoder.ready;
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  gltf.scene.updateMatrixWorld(true);

  const parts = {
    bodyMeshes: [],
    haloGeoms: [],
    wheelGeoms: [[], [], [], []],
    steeringGeoms: [],
  };

  gltf.scene.traverse((obj) => {
    if (!obj.isMesh) return;
    const matName = obj.material?.name || '';
    if (/^redbull_decals|^redbull_number/.test(matName)) return;

    const geom = dequantizeAndTransform(obj.geometry, obj.matrixWorld);

    if (WHEEL_MAT_RE.test(matName)) {
      const split = splitByQuadrant(geom, WHEEL_CENTERS);
      split.forEach((g, q) => {
        if (g) parts.wheelGeoms[q].push({ geom: g, mat: obj.material });
      });
      return;
    }

    if (STEERING_BOX.containsBox(geom.boundingBox) || /^redbull_steeringwheel|^gp21_LCD|^sw_decals|^kers_blue|^clearled/.test(matName)) {
      recenterGeometry(geom, STEER_WHEEL_PIVOT_MODEL);
      parts.steeringGeoms.push({ geom, mat: obj.material });
      return;
    }

    if (/^redbull_paint/.test(matName)) {
      const { bodyGeom, haloGeom } = splitHaloTriangles(geom);
      if (bodyGeom) parts.bodyMeshes.push({ geom: bodyGeom, mat: obj.material });
      if (haloGeom) parts.haloGeoms.push(haloGeom);
      return;
    }

    parts.bodyMeshes.push({ geom, mat: obj.material });
  });

  templateCache.set(url, parts);
  return parts;
}

// Load ultra-lean 4,798-tri pre-simplified AI F1 model (97 KB binary, 11 cars = only ~52K tris total!)
export function loadAITemplate(url = '/models/rb22_ai.bin') {
  if (aiTemplatePromise) return aiTemplatePromise;
  aiTemplatePromise = (async () => {
    const res = await fetch(url);
    const ab = await res.arrayBuffer();
    const hdrLen = new Uint32Array(ab, 0, 1)[0];
    const manifestJson = new TextDecoder().decode(new Uint8Array(ab, 4, hdrLen)).replace(/\0+$/, '');
    const manifest = JSON.parse(manifestJson);
    const base = 4 + hdrLen;
    const geoms = {};
    for (const [k, info] of Object.entries(manifest)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ab, base + info.posOff, info.vertCount * 3), 3));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(ab, base + info.norOff, info.vertCount * 3), 3));
      g.setIndex(new THREE.BufferAttribute(new Uint16Array(ab, base + info.idxOff, info.idxCount), 1));
      g.computeBoundingSphere();
      geoms[k] = g;
    }
    return geoms;
  })();
  return aiTemplatePromise;
}

function buildNumberPlate(numText, bgHex, fgHex = '#ffffff') {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = `#${bgHex.toString(16).padStart(6, '0')}`;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = fgHex;
  ctx.font = '800 72px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(numText, 64, 68);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildDriverHands(driverCfg, steeringWheelPivot) {
  const suitMat = new THREE.MeshLambertMaterial({ color: driverCfg.suit || 0x11161d });
  const gloveMat = new THREE.MeshLambertMaterial({ color: driverCfg.glove || 0xe62b2d });
  const trimMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });

  const leftGrip = new THREE.Group();
  const rightGrip = new THREE.Group();

  function makeHand(sideSign) {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.062, 0.042), gloveMat));
    const fingers = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.058, 0.02), gloveMat);
    fingers.position.set(-sideSign * 0.008, 0.002, 0.024);
    g.add(fingers);
    const thumb = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.018, 0.022), trimMat);
    thumb.position.set(-sideSign * 0.02, 0.022, -0.006);
    g.add(thumb);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.048, 8), suitMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.set(0, -0.006, -0.038);
    g.add(cuff);
    g.position.set(sideSign * 0.116, -0.005, -0.008);
    return g;
  }

  leftGrip.add(makeHand(1));
  rightGrip.add(makeHand(-1));
  steeringWheelPivot.add(leftGrip, rightGrip);

  const armGeo = new THREE.CylinderGeometry(0.022, 0.029, 1.0, 8);
  armGeo.rotateX(Math.PI / 2);
  const leftArm = new THREE.Mesh(armGeo, suitMat);
  const rightArm = new THREE.Mesh(armGeo, suitMat);
  const leftShoulder = new THREE.Vector3(0.24, 0.36, 0.24);
  const rightShoulder = new THREE.Vector3(-0.24, 0.36, 0.24);
  const armsGroup = new THREE.Group();
  armsGroup.add(leftArm, rightArm);

  const tmpWrist = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();
  const tmpTarget = new THREE.Vector3();

  function updateArms(bodyGroup) {
    // Direct local-space update avoids full matrix-world traversal every frame on mobile CPUs
    const sz = steeringWheelPivot.rotation.z;
    const cz = Math.cos(sz);
    const sn = Math.sin(sz);
    for (let i = 0; i < 2; i++) {
      const sideSign = i === 0 ? 1 : -1;
      const arm = i === 0 ? leftArm : rightArm;
      const shoulder = i === 0 ? leftShoulder : rightShoulder;
      const gx = sideSign * 0.116;
      const gy = -0.013;
      const gz = -0.064;
      tmpWrist.set(
        STEER_WHEEL_PIVOT_MODEL.x + gx * cz - gy * sn,
        STEER_WHEEL_PIVOT_MODEL.y + gx * sn + gy * cz,
        STEER_WHEEL_PIVOT_MODEL.z + gz
      );
      const dist = shoulder.distanceTo(tmpWrist);
      tmpMid.addVectors(shoulder, tmpWrist).multiplyScalar(0.5);
      arm.position.copy(tmpMid);
      arm.scale.set(1, 1, Math.max(0.05, dist));
      arm.quaternion.setFromUnitVectors(tmpFwdAxis, tmpDir.subVectors(tmpWrist, shoulder).normalize());
    }
  }
  const tmpFwdAxis = new THREE.Vector3(0, 0, 1);
  const tmpDir = new THREE.Vector3();

  return { armsGroup, updateArms };
}

function getSharedShadowBlobMat() {
  if (!sharedShadowBlobMat) {
    sharedShadowBlobMat = new THREE.MeshBasicMaterial({
      map: getSharedShadowBlob().tex,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    });
  }
  return sharedShadowBlobMat;
}
let sharedShadowBlobMat = null;

function mergeSameMatMeshes(parts, matResolver) {
  const buckets = new Map();
  for (const part of parts) {
    const mat = matResolver(part.mat);
    let bucket = buckets.get(mat);
    if (!bucket) { bucket = { mat, geoms: [] }; buckets.set(mat, bucket); }
    bucket.geoms.push(part.geom);
  }
  const merged = [];
  for (const { mat, geoms } of buckets.values()) {
    if (geoms.length === 1) {
      merged.push({ geom: geoms[0], mat });
      continue;
    }
    let totalVerts = 0;
    let hasNor = true;
    let hasUv = true;
    for (const g of geoms) {
      totalVerts += g.attributes.position.count;
      if (!g.attributes.normal) hasNor = false;
      if (!g.attributes.uv) hasUv = false;
    }
    const posArr = new Float32Array(totalVerts * 3);
    const norArr = hasNor ? new Float32Array(totalVerts * 3) : null;
    const uvArr = hasUv ? new Float32Array(totalVerts * 2) : null;
    let offset = 0;
    for (const g of geoms) {
      const p = g.attributes.position;
      posArr.set(p.array, offset * 3);
      if (norArr) norArr.set(g.attributes.normal.array, offset * 3);
      if (uvArr) uvArr.set(g.attributes.uv.array, offset * 2);
      offset += p.count;
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
    if (norArr) out.setAttribute('normal', new THREE.BufferAttribute(norArr, 3));
    if (uvArr) out.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
    out.computeBoundingSphere();
    merged.push({ geom: out, mat });
  }
  return merged;
}

// Crisp Pirelli-style sidewall ring + curved lettering texture (shared across player tyres)
const tyreSidewallCache = new Map();
function getTyreSidewallTexture(compoundHex = '#e62b2d', compoundLabel = 'SOFT') {
  const key = `${compoundHex}_${compoundLabel}`;
  if (tyreSidewallCache.has(key)) return tyreSidewallCache.get(key);
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#191c22';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle concentric moulded rubber rings
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(128, 128, 118, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(128, 128, 86, 0, Math.PI * 2); ctx.stroke();

  // Crisp compound colour ring (classic Soft Red / Wet Blue — clean & thin!)
  ctx.strokeStyle = compoundHex;
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(128, 128, 105, 0, Math.PI * 2); ctx.stroke();

  // Subtle unbranded motorsport sidewall arcs (ZERO P ZERO / PIRELLI branding!)
  ctx.save();
  ctx.translate(128, 128);
  ctx.fillStyle = compoundHex;
  ctx.font = '800 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const labels = ['LUMIERE', compoundLabel, 'LUMIERE', compoundLabel];
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2);
    ctx.fillText(labels[i], 0, -105);
    ctx.restore();
  }
  ctx.restore();

  // Cut crisp transparent center hole so the real 3D metallic spoked wheel rim shines right through!
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath(); ctx.arc(128, 128, 69, 0, Math.PI * 2); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tyreSidewallCache.set(key, tex);
  return tex;
}

// High-detail Player F1 Car Rig (clearcoat obsidian black, Pirelli-style tyre rings, animated DRS flap, rain/brake glow!)
export async function createF1CarRig(driverCfg, url, isLowGfx = false, isWet = false) {
  const template = await loadCarTemplate(url);

  const root = new THREE.Group();
  root.name = `car_${driverCfg.id}`;

  const bodyTilt = new THREE.Group();
  bodyTilt.position.y = GROUND_OFFSET_Y;
  root.add(bodyTilt);

  const tyreNorTex = new THREE.TextureLoader().load('/textures/pbr/tyre_nor.jpg');
  tyreNorTex.wrapS = tyreNorTex.wrapT = THREE.RepeatWrapping;
  tyreNorTex.repeat.set(4, 1);

  const sidewallTex = getTyreSidewallTexture(isWet ? '#38bdf8' : '#e62b2d', isWet ? 'WET' : 'SOFT');

  const matCache = new Map();
  const sharedLambert = {
    accent: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: driverCfg.accent })
      : new THREE.MeshPhysicalMaterial({ color: driverCfg.accent, roughness: 0.22, metalness: 0.25, clearcoat: 0.9, clearcoatRoughness: 0.1 }),
    carbon: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x12161d })
      : new THREE.MeshStandardMaterial({
          color: 0x141820,
          roughness: isWet ? 0.56 : 0.48,
          metalness: isWet ? 0.12 : 0.22,
          envMapIntensity: isWet ? 0.22 : 0.48,
        }),
    detail: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x262c36 })
      : new THREE.MeshStandardMaterial({
          color: 0x242a34,
          roughness: isWet ? 0.46 : 0.40,
          metalness: isWet ? 0.25 : 0.42,
          envMapIntensity: isWet ? 0.28 : 0.60,
        }),
    mirror: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x5c7a96 })
      : new THREE.MeshPhysicalMaterial({ color: 0x202e3e, roughness: 0.04, metalness: 0.94, clearcoat: 1.0, envMapIntensity: 1.4 }),
    hub: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x465264 })
      : new THREE.MeshStandardMaterial({ color: 0x627084, metalness: 0.85, roughness: 0.24, envMapIntensity: 1.15 }),
    paint: (() => {
      const isStealthBlack = driverCfg.paint === 0x161a22 || driverCfg.paint === 0x0f1216;
      const bodyHex = driverCfg.paint === 0x161a22 ? 0x0a0c10 : driverCfg.paint;
      return isLowGfx
        ? new THREE.MeshPhongMaterial({ color: bodyHex, specular: isWet ? 0x1c232d : 0x3a4454, shininess: isWet ? 28 : 52 })
        : new THREE.MeshPhysicalMaterial({
            color: bodyHex,
            metalness: isStealthBlack ? (isWet ? 0.05 : 0.10) : (isWet ? 0.12 : 0.24),
            roughness: isStealthBlack ? (isWet ? 0.34 : 0.28) : (isWet ? 0.28 : 0.22),
            clearcoat: isStealthBlack ? (isWet ? 0.22 : 0.42) : (isWet ? 0.42 : 0.85),
            clearcoatRoughness: isWet ? 0.22 : 0.12,
            envMapIntensity: isStealthBlack ? (isWet ? 0.18 : 0.38) : (isWet ? 0.42 : 0.78),
          });
    })(),
  };

  const cleanSidewallTex = new THREE.TextureLoader().load('/textures/tyre_sidewall_clean.png');
  cleanSidewallTex.colorSpace = THREE.SRGBColorSpace;
  cleanSidewallTex.flipY = false;

  const cleanSwDecalsTex = new THREE.TextureLoader().load('/textures/sw_decals_clean.png');
  cleanSwDecalsTex.colorSpace = THREE.SRGBColorSpace;
  cleanSwDecalsTex.flipY = false;

  const secondaryHex = driverCfg.secondary ?? 0xf1f5f9;
  const secondaryMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: secondaryHex })
    : new THREE.MeshPhysicalMaterial({ color: secondaryHex, roughness: 0.24, metalness: 0.28, clearcoat: 0.82, clearcoatRoughness: 0.12 });

  function customizeMaterial(orig) {
    if (matCache.has(orig.uuid)) return matCache.get(orig.uuid);
    const name = orig.name || '';
    let m;
    if (/^redbull_paint/.test(name)) m = sharedLambert.paint;
    else if (/^redbull_color/.test(name)) m = sharedLambert.accent;
    else if (/^redbull_carbon1|^redbull_carbon2|^redbull_carbon3/.test(name)) m = sharedLambert.carbon;
    else if (/^redbull_detail/.test(name)) m = sharedLambert.detail;
    else if (/^redbull_wheel_hub/.test(name)) m = sharedLambert.hub;
    else if (/^sw_decals/.test(name)) {
      m = new THREE.MeshBasicMaterial({ map: cleanSwDecalsTex, transparent: true, alphaTest: 0.18, depthWrite: false });
    } else if (/^redbull_steeringwheel/.test(name)) {
      m = isLowGfx
        ? new THREE.MeshLambertMaterial({ color: 0x3a4352, emissive: 0x161c26 })
        : new THREE.MeshStandardMaterial({ color: 0x2f3745, emissive: 0x141923, roughness: 0.52, metalness: 0.25, envMapIntensity: 0.9 });
    } else if (/^gp21_cinture/.test(name)) {
      m = isLowGfx
        ? new THREE.MeshLambertMaterial({ color: 0x1b202a })
        : new THREE.MeshStandardMaterial({ color: 0x1b202a, roughness: 0.85, metalness: 0.05 });
    } else if (/^sidewall/.test(name)) {
      if (isLowGfx) {
        m = new THREE.MeshLambertMaterial({ color: 0xffffff, map: cleanSidewallTex });
      } else {
        m = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: cleanSidewallTex,
          normalMap: tyreNorTex,
          normalScale: new THREE.Vector2(0.55, 0.55),
          roughness: 0.78,
          metalness: 0.08,
          envMapIntensity: 0.85,
        });
      }
    } else if (/^redbull_mirror/.test(name)) m = sharedLambert.mirror;
    else if (/^gp21_LCD/.test(name)) {
      m = new THREE.MeshBasicMaterial({ map: orig.map || null, color: orig.map ? 0xffffff : 0x1e293b });
    } else {
      m = isLowGfx
        ? new THREE.MeshLambertMaterial({ color: orig.color, map: orig.map })
        : orig.clone();
    }
    m.needsUpdate = true;
    matCache.set(orig.uuid, m);
    return m;
  }

  for (const part of mergeSameMatMeshes(template.bodyMeshes, customizeMaterial)) {
    const mesh = new THREE.Mesh(part.geom, part.mat);
    mesh.castShadow = !isLowGfx;
    mesh.receiveShadow = false;
    bodyTilt.add(mesh);
  }

  // SEPARATED MATTE DARK CARBON HALO (merged into 1 mesh; lifted slightly so clearly carbon, never chunky black blob!)
  const haloMatteBlack = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x28303d, emissive: 0x0d121a })
    : new THREE.MeshStandardMaterial({ color: 0x262d38, emissive: 0x0d1118, roughness: 0.48, metalness: 0.32, envMapIntensity: 0.92 });
  const extHaloMeshes = [];
  if (template.haloGeoms.length > 0) {
    const haloParts = template.haloGeoms.map((g) => ({ geom: g, mat: haloMatteBlack }));
    for (const mp of mergeSameMatMeshes(haloParts, () => haloMatteBlack)) {
      const hMesh = new THREE.Mesh(mp.geom, haloMatteBlack);
      hMesh.name = 'halo_matte_black';
      bodyTilt.add(hMesh);
      extHaloMeshes.push(hMesh);
    }
  }

  // Signature multi-tone F1 livery graphics (paint + accent + secondary stripes & team decals!)
  const accentMat = sharedLambert.accent;
  const finStripe = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.22, 1.32), accentMat);
  finStripe.position.set(0, 0.87, -0.78);
  bodyTilt.add(finStripe);
  // Crisp secondary fin top trim + original LUMIERE wordmark side decal on shark fin!
  const finCap = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.045, 1.24), secondaryMat);
  finCap.position.set(0, 0.965, -0.80);
  bodyTilt.add(finCap);
  const livBadgeTex = (() => {
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 64;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = `#${(driverCfg.accent ?? 0xe62b2d).toString(16).padStart(6, '0')}`;
    bctx.fillRect(0, 0, 256, 64);
    bctx.fillStyle = `#${secondaryHex.toString(16).padStart(6, '0')}`;
    bctx.fillRect(0, 50, 256, 14);
    bctx.fillStyle = '#ffffff';
    bctx.font = 'italic 900 32px sans-serif';
    bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
    bctx.fillText(`LUMIERE  #${driverCfg.number}`, 128, 28);
    const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace; return bt;
  })();
  const finDecalMat = new THREE.MeshBasicMaterial({ map: livBadgeTex });
  for (const side of [-1, 1]) {
    const fd = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.20), finDecalMat);
    fd.position.set(side * 0.036, 0.87, -0.84);
    fd.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
    bodyTilt.add(fd);
  }

  const nosePoints = [
    new THREE.Vector3(0, 0.742, 1.05),
    new THREE.Vector3(0, 0.706, 1.30),
    new THREE.Vector3(0, 0.688, 1.50),
    new THREE.Vector3(0, 0.642, 1.72),
    new THREE.Vector3(0, 0.608, 1.88),
    new THREE.Vector3(0, 0.534, 2.20),
    new THREE.Vector3(0, 0.483, 2.42),
  ];
  const noseCurve = new THREE.CatmullRomCurve3(nosePoints);
  const ribVerts = [], ribIdx = [];
  const segs = 16, hw = 0.026;
  for (let i = 0; i <= segs; i++) {
    const p = noseCurve.getPoint(i / segs);
    ribVerts.push(-hw, p.y, p.z, hw, p.y, p.z);
    if (i < segs) { const b = i * 2; ribIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
  }
  const ribGeo = new THREE.BufferGeometry();
  ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribVerts, 3));
  ribGeo.setIndex(ribIdx);
  ribGeo.computeVertexNormals();
  bodyTilt.add(new THREE.Mesh(ribGeo, new THREE.MeshLambertMaterial({ color: driverCfg.accent, side: THREE.DoubleSide })));
  // Twin secondary racing pinstripes flanking nose centerline!
  for (const ox of [-0.072, 0.072]) {
    const sVerts = [], sIdx = [];
    for (let i = 0; i <= segs; i++) {
      const p = noseCurve.getPoint(i / segs);
      sVerts.push(ox - 0.011, p.y - 0.008, p.z, ox + 0.011, p.y - 0.008, p.z);
      if (i < segs) { const b = i * 2; sIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.Float32BufferAttribute(sVerts, 3));
    sGeo.setIndex(sIdx);
    sGeo.computeVertexNormals();
    bodyTilt.add(new THREE.Mesh(sGeo, new THREE.MeshBasicMaterial({ color: secondaryHex, side: THREE.DoubleSide })));
  }

  // Sculpted two-tone sidepod accent slashes + rear wing endplate dual-tone panels
  for (const sx of [-0.66, 0.66]) {
    const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.056, 1.42), accentMat);
    sideRail.position.set(sx, 0.48, -0.05);
    sideRail.rotation.x = 0.07;
    bodyTilt.add(sideRail);
    const sideBlade = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.042, 0.96), secondaryMat);
    sideBlade.position.set(sx * 1.01, 0.415, 0.04);
    sideBlade.rotation.x = 0.14;
    bodyTilt.add(sideBlade);
    // Crisp lower edge pinstripe for unmistakable silhouette on asphalt & studio floor!
    const trimLine = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.018, 1.48), accentMat);
    trimLine.position.set(sx * 1.03, 0.25, -0.08);
    bodyTilt.add(trimLine);
  }
  for (const sx of [-0.495, 0.495]) {
    const rwEp = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.36, 0.34), secondaryMat);
    rwEp.position.set(sx, 0.72, -2.06);
    bodyTilt.add(rwEp);
    const rwStripe = new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.09, 0.36), accentMat);
    rwStripe.position.set(sx, 0.85, -2.06);
    bodyTilt.add(rwStripe);
  }

  // Visible sculpted front carbon wishbone suspension arms (great in cockpit & close-up!)
  const suspMat = haloMatteBlack;
  for (const side of [1, -1]) {
    for (const [yIn, zIn, yOut, zOut] of [
      [0.44, 1.82, 0.40, 1.70],
      [0.44, 1.54, 0.40, 1.70],
      [0.24, 1.82, 0.24, 1.70],
    ]) {
      const p1 = new THREE.Vector3(side * 0.16, yIn, zIn);
      const p2 = new THREE.Vector3(side * 0.67, yOut, zOut);
      const len = p1.distanceTo(p2);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.016, len), suspMat);
      arm.position.copy(p1).add(p2).multiplyScalar(0.5);
      arm.lookAt(p2);
      bodyTilt.add(arm);
    }
  }

  const numTex = buildNumberPlate(driverCfg.number, driverCfg.accent, '#ffffff');
  const noseNum = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), new THREE.MeshBasicMaterial({ map: numTex }));
  noseNum.rotation.x = -Math.PI / 2 + 0.255;
  noseNum.position.set(0, 0.596, 1.98);
  bodyTilt.add(noseNum);

  const fwCapCarbon = haloMatteBlack;
  for (const sx of [-0.92, 0.92]) {
    const fwCap = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.19, 0.36), fwCapCarbon);
    fwCap.position.set(sx, 0.22, 2.38);
    bodyTilt.add(fwCap);
    const fwTrim = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.36), accentMat);
    fwTrim.position.set(sx, 0.31, 2.38);
    bodyTilt.add(fwTrim);
  }

  // Animated DRS Rear Wing Upper Flap (opens smoothly +30° when DRS active!)
  const drsFlapPivot = new THREE.Group();
  drsFlapPivot.name = 'drs_flap_pivot';
  drsFlapPivot.position.set(0, 0.87, -2.02);
  const drsFlap = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.036, 0.24), accentMat);
  drsFlap.position.set(0, 0.02, -0.09);
  drsFlapPivot.add(drsFlap);
  const drsLip = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.018, 0.03), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
  drsLip.position.set(0, 0.035, -0.205);
  drsFlapPivot.add(drsLip);
  bodyTilt.add(drsFlapPivot);

  // Rear F1 safety/rain/brake LED light bar + subtle wet glow halo
  const rainLightMat = new THREE.MeshBasicMaterial({ color: isWet ? 0xff2222 : 0x551111 });
  const rainLight = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.145, 0.04), rainLightMat);
  rainLight.position.set(0, 0.34, -2.26);
  bodyTilt.add(rainLight);

  let rainGlow = null;
  if (isWet) {
    const gc = document.createElement('canvas'); gc.width = 64; gc.height = 64;
    const gctx = gc.getContext('2d');
    const rg = gctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    rg.addColorStop(0, 'rgba(255,48,48,0.92)');
    rg.addColorStop(0.4, 'rgba(255,24,24,0.38)');
    rg.addColorStop(1, 'rgba(255,24,24,0)');
    gctx.fillStyle = rg; gctx.fillRect(0, 0, 64, 64);
    rainGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(gc), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    rainGlow.scale.set(1.15, 0.72, 1);
    rainGlow.position.set(0, 0.34, -2.32);
    bodyTilt.add(rainGlow);

    // Subtle front aero/rain headlamp glow for Rain visibility
    const hc = document.createElement('canvas'); hc.width = 64; hc.height = 64;
    const hctx = hc.getContext('2d');
    const hg = hctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    hg.addColorStop(0, 'rgba(240,248,255,0.65)');
    hg.addColorStop(0.45, 'rgba(200,228,255,0.22)');
    hg.addColorStop(1, 'rgba(200,228,255,0)');
    hctx.fillStyle = hg; hctx.fillRect(0, 0, 64, 64);
    const hlTex = new THREE.CanvasTexture(hc);
    for (const sx of [-0.36, 0.36]) {
      const hl = new THREE.Sprite(new THREE.SpriteMaterial({ map: hlTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      hl.scale.set(1.2, 0.5, 1);
      hl.position.set(sx, 0.32, 2.35);
      bodyTilt.add(hl);
    }
  }

  // Thin matte-carbon Halo centre pillar flush inside built-in Halo hoop
  const haloPillar = new THREE.Group();
  haloPillar.name = 'halo_centre_pillar';
  const pillarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.905, 0.655),
    new THREE.Vector3(0.0, 0.805, 0.750),
    new THREE.Vector3(0.0, 0.700, 0.845),
  ]);
  haloPillar.add(new THREE.Mesh(new THREE.TubeGeometry(pillarCurve, 8, 0.0055, 5, false), haloMatteBlack));
  const seamCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.902, 0.648),
    new THREE.Vector3(0.0, 0.802, 0.742),
    new THREE.Vector3(0.0, 0.700, 0.838),
  ]);
  haloPillar.add(new THREE.Mesh(new THREE.TubeGeometry(seamCurve, 8, 0.0018, 4, false), accentMat));
  // Sleek ultra-thin top hoop shown only in cockpit view so halo never blocks road or horizon!
  const cockpitHaloArch = new THREE.Group();
  cockpitHaloArch.name = 'cockpit_halo_slim';
  const archCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.34, 0.915, 0.14),
    new THREE.Vector3(-0.31, 0.922, 0.42),
    new THREE.Vector3(-0.18, 0.922, 0.62),
    new THREE.Vector3(0.0, 0.920, 0.67),
    new THREE.Vector3(0.18, 0.922, 0.62),
    new THREE.Vector3(0.31, 0.922, 0.42),
    new THREE.Vector3(0.34, 0.915, 0.14),
  ]);
  cockpitHaloArch.add(new THREE.Mesh(new THREE.TubeGeometry(archCurve, 20, 0.0155, 6, false), haloMatteBlack));
  cockpitHaloArch.visible = false;
  bodyTilt.add(haloPillar, cockpitHaloArch);

  // Detailed Driver helmet with visor strip & spoiler (hidden in Cockpit view)
  const helmetGroup = new THREE.Group();
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.148, 12, 8), accentMat);
  helmet.scale.set(0.92, 1.0, 1.14);
  helmet.position.set(0, 0.72, 0.14);
  const helmetCrown = new THREE.Mesh(new THREE.SphereGeometry(0.132, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.45), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
  helmetCrown.scale.set(0.93, 1.02, 1.15);
  helmetCrown.position.set(0, 0.725, 0.14);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.068, 0.12), new THREE.MeshPhysicalMaterial({ color: 0x0b1118, roughness: 0.08, metalness: 0.9, clearcoat: 1 }));
  visor.position.set(0, 0.73, 0.252);
  helmetGroup.add(helmet, helmetCrown, visor);
  bodyTilt.add(helmetGroup);

  // Steering wheel + LEDs + gloved hands
  const steeringWheelPivot = new THREE.Group();
  steeringWheelPivot.position.copy(STEER_WHEEL_PIVOT_MODEL);
  for (const part of mergeSameMatMeshes(template.steeringGeoms, customizeMaterial)) {
    steeringWheelPivot.add(new THREE.Mesh(part.geom, part.mat));
  }
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.017, 0.026), haloMatteBlack);
  brow.position.set(0, 0.072, -0.056);
  steeringWheelPivot.add(brow);

  const ledMeshes = [];
  const ledGeo = new THREE.BoxGeometry(0.008, 0.008, 0.006);
  for (let i = 0; i < 7; i++) {
    const lm = new THREE.Mesh(ledGeo, new THREE.MeshBasicMaterial({ color: 0x1e293b }));
    lm.userData.onColor = i < 2 ? 0x22c55e : i < 5 ? 0xef4444 : 0x3b82f6;
    lm.position.set(-0.042 + i * 0.014, 0.072, -0.071);
    steeringWheelPivot.add(lm);
    ledMeshes.push(lm);
  }
  bodyTilt.add(steeringWheelPivot);

  const hands = buildDriverHands(driverCfg, steeringWheelPivot);
  bodyTilt.add(hands.armsGroup);

  // Wheels with Pirelli-style sidewall lettering rings (transparent center hole shows real spoked rim!)
  const wheelSteerPivots = [];
  const wheelSpinPivots = [];
  const swRingMat = new THREE.MeshBasicMaterial({ map: sidewallTex, transparent: true, alphaTest: 0.35, side: THREE.DoubleSide });
  const swDiscGeo = new THREE.CircleGeometry(0.325, 24);
  swDiscGeo.rotateY(Math.PI / 2);

  const brakeDiscMat = new THREE.MeshBasicMaterial({ color: 0x262626, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
  const brakeDiscGeo = new THREE.RingGeometry(0.09, 0.19, 14);
  brakeDiscGeo.rotateY(Math.PI / 2);

  for (let q = 0; q < 4; q++) {
    const sp = new THREE.Group();
    sp.position.copy(WHEEL_CENTERS[q]);
    sp.position.y += GROUND_OFFSET_Y;
    const rp = new THREE.Group();
    for (const part of mergeSameMatMeshes(template.wheelGeoms[q], customizeMaterial)) {
      rp.add(new THREE.Mesh(part.geom, part.mat));
    }
    // Outer compound sidewall ring decals
    const isLeft = q % 2 === 0;
    const halfTyre = q < 2 ? 0.178 : 0.222;
    const swOuter = new THREE.Mesh(swDiscGeo, swRingMat);
    swOuter.position.x = isLeft ? halfTyre : -halfTyre;
    rp.add(swOuter);

    // Glowing carbon-ceramic brake disc inside wheel hub (lights up bright orange under heavy braking!)
    const disc = new THREE.Mesh(brakeDiscGeo, brakeDiscMat);
    disc.position.x = isLeft ? -0.06 : 0.06;
    sp.add(disc);

    sp.add(rp);
    root.add(sp);
    wheelSteerPivots.push(sp);
    wheelSpinPivots.push(rp);
  }

  // Exhaust backfire flame cone (flashes crisp blue-amber-white on upshifts & downshift blips!)
  const exhaustFlameMat = new THREE.MeshBasicMaterial({
    color: 0xffa630, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  const exhaustFlameGeo = new THREE.ConeGeometry(0.095, 0.68, 7, 1, true);
  exhaustFlameGeo.rotateX(-Math.PI / 2);
  exhaustFlameGeo.translate(0, 0, -0.34);
  const exhaustFlame = new THREE.Mesh(exhaustFlameGeo, exhaustFlameMat);
  exhaustFlame.position.set(0, 0.36, -2.02);
  exhaustFlame.visible = false;
  bodyTilt.add(exhaustFlame);

  // Contact shadow blob (shared material & geometry across all cars!)
  const blob = getSharedShadowBlob();
  const shadowBlob = new THREE.Mesh(blob.geo, getSharedShadowBlobMat());
  shadowBlob.position.y = 0.03;
  root.add(shadowBlob);

  let drsAngleCur = 0;
  function syncVisuals(state, cameraMode, isPlayer, isSunset = false) {
    root.position.set(state.x, state.y, state.z);
    root.rotation.order = 'YXZ';
    root.rotation.set(state.roadPitch || 0, state.yaw, 0);

    // Ground-effect ride-height compression lowers body slightly toward asphalt at high speed!
    const dfSquat = state.rideHeightMm !== undefined ? (state.rideHeightMm - CAR_SPEC.groundEffectMm) * 0.001 : 0;
    bodyTilt.position.y = GROUND_OFFSET_Y + dfSquat * 0.45 + THREE.MathUtils.clamp(state.suspBounce || 0, -0.04, 0.045);
    bodyTilt.rotation.z = THREE.MathUtils.clamp(state.visualRoll + (state.suspRoll || 0), -0.06, 0.06);
    bodyTilt.rotation.x = THREE.MathUtils.clamp(state.visualPitch + (state.suspPitch || 0), -0.046, 0.04);

    // Visual front tyres match physics EXACTLY!
    const frontWheelYaw = state.frontWheelAngle !== undefined ? state.frontWheelAngle : -state.steer * state.currentSteerLock;
    wheelSteerPivots[0].rotation.y = frontWheelYaw;
    wheelSteerPivots[1].rotation.y = frontWheelYaw;

    for (let i = 0; i < 4; i++) wheelSpinPivots[i].rotation.x = state.wheelSpin;

    steeringWheelPivot.rotation.z = state.steer * CAR_SPEC.steeringWheelVisualMaxRad;
    hands.updateArms(bodyTilt);

    // DRS rear wing flap smoothly opens (+0.52 rad ≈ 30°) when active!
    const targetDrs = state.drsActive ? 0.52 : 0.0;
    drsAngleCur += (targetDrs - drsAngleCur) * 0.25;
    drsFlapPivot.rotation.x = -drsAngleCur;

    // Exhaust upshift / downshift flame flash!
    const ef = state.exhaustFlame || 0;
    if (ef > 0.05) {
      exhaustFlame.visible = true;
      exhaustFlame.scale.set(0.75 + ef * 0.55, 0.75 + ef * 0.55, 0.55 + ef * 0.95);
      exhaustFlameMat.opacity = Math.min(0.95, ef * 0.95);
      exhaustFlameMat.color.setHex(ef > 0.65 ? 0x67e8f9 : 0xff8c1a);
    } else {
      exhaustFlame.visible = false;
    }

    // Glowing carbon-ceramic brake discs (380°C cherry -> 950°C hot orange-yellow!)
    const bGlow = Math.max(0, Math.min(1, ((state.brakeTemp || 190) - 340) / 520));
    brakeDiscMat.opacity = bGlow * 0.92;
    if (bGlow > 0.01) {
      brakeDiscMat.color.setRGB(1.0, 0.16 + bGlow * 0.55, bGlow * 0.14);
    }

    // Rear rain / ERS harvest / braking light
    const braking = state.brake > 0.15;
    const nowMs = performance.now();
    const blink = (isWet || (state.slipstream || 0) > 0.35 || state.drsActive) && (Math.floor(nowMs / 180) % 2 === 0);
    if (braking) rainLightMat.color.setHex(0xff3b3b);
    else if (blink) rainLightMat.color.setHex(state.drsActive ? 0x22c55e : 0xff1e1e);
    else rainLightMat.color.setHex(isWet ? 0xaa1111 : 0x440d0d);
    if (rainGlow) rainGlow.material.opacity = braking || blink ? 0.95 : 0.35;

    // Stretched golden-hour contact shadow
    if (isSunset) {
      shadowBlob.position.set(-0.58, 0.03, -0.46);
      shadowBlob.scale.set(1.24, 1, 1.34);
    } else {
      shadowBlob.position.set(0, 0.03, 0);
      shadowBlob.scale.set(1, 1, 1);
    }

    // Steering wheel shift LEDs driven directly by real engine RPM!
    if (ledMeshes.length > 0) {
      const rpmFrac = Math.max(0, Math.min(1, ((state.rpm || CAR_SPEC.idleRpm) - 6200) / (CAR_SPEC.shiftRpm - 6200)));
      const litCount = rpmFrac <= 0 ? 0 : Math.min(7, Math.ceil(rpmFrac * 7));
      const flashRed = (state.rpm || 0) >= CAR_SPEC.shiftRpm && (Math.floor(nowMs / 65) % 2 === 0);
      for (let i = 0; i < ledMeshes.length; i++) {
        ledMeshes[i].material.color.setHex(flashRed ? 0x38bdf8 : i < litCount ? ledMeshes[i].userData.onColor : 0x1e293b);
      }
    }

    if (isPlayer) {
      const inCockpit = cameraMode === 'cockpit';
      helmetGroup.visible = !inCockpit;
      haloPillar.visible = inCockpit || cameraMode === 'tcam';
      cockpitHaloArch.visible = inCockpit;
      for (let i = 0; i < extHaloMeshes.length; i++) {
        extHaloMeshes[i].visible = !inCockpit;
      }
    }
  }

  return { root, bodyTilt, steeringWheelPivot, wheelSteerPivots, wheelSpinPivots, helmetGroup, drsFlapPivot, syncVisuals };
}

// INSTANCED AI F1 FLEET — Renders solid AI cars in minimal draw calls, with:
//  - Multi-tone F1 liveries (paint + accent + secondary racing stripe + driver helmet!)
//  - Animated DRS rear wing flaps that visibly open on straights!
//  - Rear red rain/brake lights (glowing brightly in Rain!)
//  - Pooled smooth-fading ghost rigs (exact ~0.35 transparency with zero sorting bugs when player drives through!)
export async function createInstancedAIFleet(aiConfigs, isLowGfx = false, isWet = false) {
  const g = await loadAITemplate();
  const count = aiConfigs.length;
  const group = new THREE.Group();
  group.name = 'ai_fleet_instanced';

  const paintMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0xffffff })
    : new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.20, metalness: 0.42, clearcoat: 0.92, clearcoatRoughness: 0.08, envMapIntensity: 1.45 });
  const darkMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x1a1e26 })
    : new THREE.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.52, metalness: 0.32 });
  const accentMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0xffffff })
    : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.24, metalness: 0.35, envMapIntensity: 1.15 });
  const wheelMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x20252d })
    : new THREE.MeshStandardMaterial({ color: 0x1d2129, roughness: 0.78, metalness: 0.1 });
  const drsMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0xffffff })
    : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.26, metalness: 0.3 });
  const helmetMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const rainLightMat = new THREE.MeshBasicMaterial({ color: isWet ? 0xff2222 : 0x881111 });

  const drsFlapGeo = new THREE.BoxGeometry(0.96, 0.036, 0.24);
  drsFlapGeo.translate(0, 0.02, -0.09);
  const helmetGeo = new THREE.SphereGeometry(0.145, 8, 6);
  const rainGeo = new THREE.BoxGeometry(0.065, 0.145, 0.04);

  const paintInst = new THREE.InstancedMesh(g.paint, paintMat, count);
  const darkInst = new THREE.InstancedMesh(g.dark, darkMat, count);
  const accentInst = g.accent ? new THREE.InstancedMesh(g.accent, accentMat, count) : null;
  const drsInst = new THREE.InstancedMesh(drsFlapGeo, drsMat, count);
  const helmetInst = new THREE.InstancedMesh(helmetGeo, helmetMat, count);
  const rainInst = new THREE.InstancedMesh(rainGeo, rainLightMat, count);
  const wheelInst = new THREE.InstancedMesh(g.wheel_fl, wheelMat, count * 4);
  const shadowInst = new THREE.InstancedMesh(getSharedShadowBlob().geo, getSharedShadowBlobMat(), count);

  const colorTmp = new THREE.Color();
  for (let i = 0; i < count; i++) {
    colorTmp.setHex(aiConfigs[i].paint);
    paintInst.setColorAt(i, colorTmp);
    colorTmp.setHex(aiConfigs[i].accent);
    if (accentInst) accentInst.setColorAt(i, colorTmp);
    drsInst.setColorAt(i, colorTmp);
    colorTmp.setHex(aiConfigs[i].secondary || aiConfigs[i].accent);
    helmetInst.setColorAt(i, colorTmp);
  }
  if (paintInst.instanceColor) paintInst.instanceColor.needsUpdate = true;
  if (accentInst?.instanceColor) accentInst.instanceColor.needsUpdate = true;
  if (drsInst.instanceColor) drsInst.instanceColor.needsUpdate = true;
  if (helmetInst.instanceColor) helmetInst.instanceColor.needsUpdate = true;

  for (const im of [paintInst, darkInst, accentInst, drsInst, helmetInst, rainInst, wheelInst, shadowInst]) {
    if (im) im.frustumCulled = false;
  }

  group.add(paintInst, darkInst, drsInst, helmetInst, rainInst, wheelInst, shadowInst);
  if (accentInst) group.add(accentInst);

  // Pool of 4 smooth-fading ghost rigs (used ONLY when an AI car overlaps the player!)
  const GHOST_POOL_SIZE = 4;
  const ghostPool = [];
  for (let k = 0; k < GHOST_POOL_SIZE; k++) {
    const gr = new THREE.Group();
    gr.visible = false;
    const gPaintMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.25, metalness: 0.35 });
    const gDarkMat = new THREE.MeshStandardMaterial({ color: 0x1a1e26, transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.55 });
    const gAccMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.28 });
    const gWheelMat = new THREE.MeshStandardMaterial({ color: 0x1d2129, transparent: true, opacity: 0.35, depthWrite: false, roughness: 0.8 });

    const bodyG = new THREE.Group();
    bodyG.add(new THREE.Mesh(g.paint, gPaintMat));
    bodyG.add(new THREE.Mesh(g.dark, gDarkMat));
    if (g.accent) bodyG.add(new THREE.Mesh(g.accent, gAccMat));
    const hl = new THREE.Mesh(helmetGeo, gAccMat);
    hl.position.set(0, 0.72, 0.14);
    bodyG.add(hl);
    const dFlap = new THREE.Mesh(drsFlapGeo, gAccMat);
    dFlap.position.set(0, 0.87, -2.02);
    bodyG.add(dFlap);
    gr.add(bodyG);

    const wMeshes = [];
    for (let q = 0; q < 4; q++) {
      const wm = new THREE.Mesh(g.wheel_fl, gWheelMat);
      gr.add(wm);
      wMeshes.push(wm);
    }
    group.add(gr);
    ghostPool.push({ group: gr, bodyG, dFlap, wMeshes, mats: [gPaintMat, gDarkMat, gAccMat, gWheelMat] });
  }

  // Pre-allocated scratch math (ZERO heap allocations per frame!)
  const mZero = new THREE.Matrix4().makeScale(0, 0, 0);
  const mCar = new THREE.Matrix4();
  const mTilt = new THREE.Matrix4();
  const mBody = new THREE.Matrix4();
  const mSub = new THREE.Matrix4();
  const mSubOut = new THREE.Matrix4();
  const mShadow = new THREE.Matrix4();
  const mWheelLocal = new THREE.Matrix4();
  const mWheelWorld = new THREE.Matrix4();
  const qCar = new THREE.Quaternion();
  const qTilt = new THREE.Quaternion();
  const qWheel = new THREE.Quaternion();
  const eTmp = new THREE.Euler(0, 0, 0, 'YXZ');
  const vPos = new THREE.Vector3();
  const vScale1 = new THREE.Vector3(1, 1, 1);
  const vShadowSunset = new THREE.Vector3(1.22, 1, 1.32);

  function syncFleet(aiStates, isSunset = false) {
    let ghostIdx = 0;
    for (let k = 0; k < GHOST_POOL_SIZE; k++) ghostPool[k].group.visible = false;

    for (let i = 0; i < count; i++) {
      const s = aiStates[i];
      const op = s.ghostOpacity === undefined ? 1.0 : s.ghostOpacity;
      const isGhost = op < 0.99;

      eTmp.set(s.roadPitch || 0, s.yaw, 0, 'YXZ');
      qCar.setFromEuler(eTmp);
      vPos.set(s.x, s.y, s.z);
      mCar.compose(vPos, qCar, vScale1);

      const bounce = THREE.MathUtils.clamp(s.suspBounce || 0, -0.03, 0.03);
      const roll = THREE.MathUtils.clamp(s.visualRoll || 0, -0.045, 0.045);
      const drsRot = s.drsActive ? -0.52 : 0.0;
      const fy = s.frontWheelAngle !== undefined ? s.frontWheelAngle : -s.steer * s.currentSteerLock;

      if (isGhost && ghostIdx < GHOST_POOL_SIZE) {
        // Hide solid instanced slot and render smooth-fading ghost clone!
        paintInst.setMatrixAt(i, mZero);
        darkInst.setMatrixAt(i, mZero);
        if (accentInst) accentInst.setMatrixAt(i, mZero);
        drsInst.setMatrixAt(i, mZero);
        helmetInst.setMatrixAt(i, mZero);
        rainInst.setMatrixAt(i, mZero);
        shadowInst.setMatrixAt(i, mZero);
        for (let q = 0; q < 4; q++) wheelInst.setMatrixAt(i * 4 + q, mZero);

        const gp = ghostPool[ghostIdx++];
        gp.group.visible = true;
        gp.group.position.set(s.x, s.y, s.z);
        gp.group.rotation.order = 'YXZ';
        gp.group.rotation.set(s.roadPitch || 0, s.yaw, 0);
        gp.bodyG.position.y = GROUND_OFFSET_Y + bounce;
        gp.bodyG.rotation.z = roll;
        gp.dFlap.rotation.x = drsRot;
        gp.mats[0].color.setHex(aiConfigs[i].paint);
        gp.mats[2].color.setHex(aiConfigs[i].accent);
        for (let mi = 0; mi < gp.mats.length; mi++) gp.mats[mi].opacity = op;
        for (let q = 0; q < 4; q++) {
          const wc = WHEEL_CENTERS[q];
          const wm = gp.wMeshes[q];
          wm.position.set(wc.x, wc.y + GROUND_OFFSET_Y, wc.z);
          wm.rotation.order = 'YXZ';
          wm.rotation.set(s.wheelSpin, q < 2 ? fy : 0, 0);
        }
        continue;
      }

      eTmp.set(0, 0, roll, 'YXZ');
      qTilt.setFromEuler(eTmp);
      vPos.set(0, GROUND_OFFSET_Y + bounce, 0);
      mTilt.compose(vPos, qTilt, vScale1);
      mBody.multiplyMatrices(mCar, mTilt);

      paintInst.setMatrixAt(i, mBody);
      darkInst.setMatrixAt(i, mBody);
      if (accentInst) accentInst.setMatrixAt(i, mBody);

      // DRS Rear Wing flap matrix
      eTmp.set(drsRot, 0, 0, 'YXZ');
      qTilt.setFromEuler(eTmp);
      vPos.set(0, 0.87, -2.02);
      mSub.compose(vPos, qTilt, vScale1);
      mSubOut.multiplyMatrices(mBody, mSub);
      drsInst.setMatrixAt(i, mSubOut);

      // Driver helmet
      qTilt.identity();
      vPos.set(0, 0.72, 0.14);
      mSub.compose(vPos, qTilt, vScale1);
      mSubOut.multiplyMatrices(mBody, mSub);
      helmetInst.setMatrixAt(i, mSubOut);

      // Rear rain/brake light
      vPos.set(0, 0.34, -2.26);
      mSub.compose(vPos, qTilt, vScale1);
      mSubOut.multiplyMatrices(mBody, mSub);
      rainInst.setMatrixAt(i, mSubOut);

      if (isSunset) vPos.set(-0.55, 0.03, -0.45);
      else vPos.set(0, 0.03, 0);
      mTilt.compose(vPos, qTilt, isSunset ? vShadowSunset : vScale1);
      mShadow.multiplyMatrices(mCar, mTilt);
      shadowInst.setMatrixAt(i, mShadow);

      for (let q = 0; q < 4; q++) {
        const wc = WHEEL_CENTERS[q];
        eTmp.set(s.wheelSpin, q < 2 ? fy : 0, 0, 'YXZ');
        qWheel.setFromEuler(eTmp);
        vPos.set(wc.x, wc.y + GROUND_OFFSET_Y, wc.z);
        mWheelLocal.compose(vPos, qWheel, vScale1);
        mWheelWorld.multiplyMatrices(mCar, mWheelLocal);
        wheelInst.setMatrixAt(i * 4 + q, mWheelWorld);
      }
    }

    paintInst.instanceMatrix.needsUpdate = true;
    darkInst.instanceMatrix.needsUpdate = true;
    if (accentInst) accentInst.instanceMatrix.needsUpdate = true;
    drsInst.instanceMatrix.needsUpdate = true;
    helmetInst.instanceMatrix.needsUpdate = true;
    rainInst.instanceMatrix.needsUpdate = true;
    wheelInst.instanceMatrix.needsUpdate = true;
    shadowInst.instanceMatrix.needsUpdate = true;
  }

  return { group, syncFleet };
}
