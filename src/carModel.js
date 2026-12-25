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

// High-detail Player F1 Car Rig (merged materials, fast MeshPhongMaterial obsidian black, zero PMREM!)
export async function createF1CarRig(driverCfg, url, isLowGfx = false) {
  const template = await loadCarTemplate(url);

  const root = new THREE.Group();
  root.name = `car_${driverCfg.id}`;

  const bodyTilt = new THREE.Group();
  bodyTilt.position.y = GROUND_OFFSET_Y;
  root.add(bodyTilt);

  const tyreNorTex = new THREE.TextureLoader().load('/textures/pbr/tyre_nor.jpg');
  tyreNorTex.wrapS = tyreNorTex.wrapT = THREE.RepeatWrapping;
  tyreNorTex.repeat.set(3, 1);

  const matCache = new Map();
  const sharedLambert = {
    accent: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: driverCfg.accent })
      : new THREE.MeshPhysicalMaterial({ color: driverCfg.accent, roughness: 0.24, metalness: 0.25, clearcoat: 0.85, clearcoatRoughness: 0.12 }),
    carbon: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x1a1f27 })
      : new THREE.MeshStandardMaterial({ color: 0x1d222b, roughness: 0.52, metalness: 0.35, envMapIntensity: 0.9 }),
    detail: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x353d49 })
      : new THREE.MeshStandardMaterial({ color: 0x3a4350, roughness: 0.42, metalness: 0.55, envMapIntensity: 1.0 }),
    mirror: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x486078 })
      : new THREE.MeshPhysicalMaterial({ color: 0x18222e, roughness: 0.04, metalness: 0.92, clearcoat: 1.0, envMapIntensity: 1.5 }),
    hub: isLowGfx
      ? new THREE.MeshLambertMaterial({ color: 0x3a4352 })
      : new THREE.MeshStandardMaterial({ color: 0x5c6778, metalness: 0.85, roughness: 0.24, envMapIntensity: 1.35 }),
    paint: isLowGfx
      ? new THREE.MeshPhongMaterial({ color: 0x1a1f28, specular: 0x5c6b7e, shininess: 65 })
      : new THREE.MeshPhysicalMaterial({
          color: 0x222730,
          metalness: 0.42,
          roughness: 0.22,
          clearcoat: 1.0,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.55,
        }),
  };

  function customizeMaterial(orig) {
    if (matCache.has(orig.uuid)) return matCache.get(orig.uuid);
    const name = orig.name || '';
    let m;
    if (/^redbull_paint/.test(name)) m = sharedLambert.paint;
    else if (/^redbull_color/.test(name)) m = sharedLambert.accent;
    else if (/^redbull_carbon1|^redbull_carbon2|^redbull_carbon3/.test(name)) m = sharedLambert.carbon;
    else if (/^redbull_detail/.test(name)) m = sharedLambert.detail;
    else if (/^redbull_wheel_hub/.test(name)) m = sharedLambert.hub;
    else if (/^sidewall/.test(name)) {
      if (isLowGfx) {
        m = new THREE.MeshLambertMaterial({ color: orig.color, map: orig.map });
      } else {
        m = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          map: orig.map,
          normalMap: tyreNorTex,
          normalScale: new THREE.Vector2(0.45, 0.45),
          roughness: 0.82,
          metalness: 0.06,
          envMapIntensity: 0.75,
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

  // SEPARATED MATTE DARK CARBON HALO (merged into 1 mesh, ZERO silver/chrome glare!)
  const haloMatteBlack = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x161a22 })
    : new THREE.MeshStandardMaterial({ color: 0x14181f, roughness: 0.62, metalness: 0.25, envMapIntensity: 0.65 });
  if (template.haloGeoms.length > 0) {
    const haloParts = template.haloGeoms.map((g) => ({ geom: g, mat: haloMatteBlack }));
    for (const mp of mergeSameMatMeshes(haloParts, () => haloMatteBlack)) {
      const hMesh = new THREE.Mesh(mp.geom, haloMatteBlack);
      hMesh.name = 'halo_matte_black';
      bodyTilt.add(hMesh);
    }
  }

  // Signature LUMIERE crimson red racing lines
  const accentMat = sharedLambert.accent;
  const finStripe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 1.32), accentMat);
  finStripe.position.set(0, 0.87, -0.78);
  bodyTilt.add(finStripe);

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
  const segs = 16, hw = 0.018;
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

  for (const sx of [-0.66, 0.66]) {
    const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.026, 1.35), accentMat);
    sideRail.position.set(sx, 0.48, -0.05);
    bodyTilt.add(sideRail);
  }

  const numTex = buildNumberPlate(driverCfg.number, driverCfg.accent, '#ffffff');
  const noseNum = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.20), new THREE.MeshBasicMaterial({ map: numTex }));
  noseNum.rotation.x = -Math.PI / 2 + 0.255;
  noseNum.position.set(0, 0.594, 1.98);
  bodyTilt.add(noseNum);

  const wingCapMat = new THREE.MeshLambertMaterial({ color: driverCfg.wing });
  for (const sx of [-0.91, 0.91]) {
    const fwCap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.42), wingCapMat);
    fwCap.position.set(sx, 0.22, 2.38);
    bodyTilt.add(fwCap);
  }

  // Thin matte-carbon Halo centre pillar flush inside built-in Halo hoop
  const haloPillar = new THREE.Group();
  haloPillar.name = 'halo_centre_pillar';
  const pillarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.892, 0.655),
    new THREE.Vector3(0.0, 0.795, 0.745),
    new THREE.Vector3(0.0, 0.695, 0.845),
  ]);
  haloPillar.add(new THREE.Mesh(new THREE.TubeGeometry(pillarCurve, 8, 0.0078, 5, false), haloMatteBlack));
  const seamCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.888, 0.648),
    new THREE.Vector3(0.0, 0.792, 0.738),
    new THREE.Vector3(0.0, 0.695, 0.838),
  ]);
  haloPillar.add(new THREE.Mesh(new THREE.TubeGeometry(seamCurve, 8, 0.002, 4, false), accentMat));
  bodyTilt.add(haloPillar);

  // Driver helmet (hidden in Cockpit view)
  const helmetGroup = new THREE.Group();
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.145, 8, 6), accentMat);
  helmet.scale.set(0.92, 1.0, 1.12);
  helmet.position.set(0, 0.72, 0.14);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.065, 0.12), haloMatteBlack);
  visor.position.set(0, 0.73, 0.25);
  helmetGroup.add(helmet, visor);
  bodyTilt.add(helmetGroup);

  // Steering wheel + LEDs + gloved hands (merged where materials match!)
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

  // Wheels (merged by material per quadrant!)
  const wheelSteerPivots = [];
  const wheelSpinPivots = [];
  for (let q = 0; q < 4; q++) {
    const sp = new THREE.Group();
    sp.position.copy(WHEEL_CENTERS[q]);
    sp.position.y += GROUND_OFFSET_Y;
    const rp = new THREE.Group();
    for (const part of mergeSameMatMeshes(template.wheelGeoms[q], customizeMaterial)) {
      rp.add(new THREE.Mesh(part.geom, part.mat));
    }
    sp.add(rp);
    root.add(sp);
    wheelSteerPivots.push(sp);
    wheelSpinPivots.push(rp);
  }

  // Contact shadow blob (shared material & geometry across all cars!)
  const blob = getSharedShadowBlob();
  const shadowBlob = new THREE.Mesh(blob.geo, getSharedShadowBlobMat());
  shadowBlob.position.y = 0.03;
  root.add(shadowBlob);

  function syncVisuals(state, cameraMode, isPlayer) {
    root.position.set(state.x, state.y, state.z);
    root.rotation.order = 'YXZ';
    root.rotation.set(state.roadPitch || 0, state.yaw, 0);

    bodyTilt.position.y = GROUND_OFFSET_Y + THREE.MathUtils.clamp(state.suspBounce || 0, -0.04, 0.045);
    bodyTilt.rotation.z = THREE.MathUtils.clamp(state.visualRoll + (state.suspRoll || 0), -0.055, 0.055);
    bodyTilt.rotation.x = THREE.MathUtils.clamp(state.visualPitch + (state.suspPitch || 0), -0.042, 0.038);

    // Visual front tyres match physics EXACTLY!
    const frontWheelYaw = state.frontWheelAngle !== undefined ? state.frontWheelAngle : -state.steer * state.currentSteerLock;
    wheelSteerPivots[0].rotation.y = frontWheelYaw;
    wheelSteerPivots[1].rotation.y = frontWheelYaw;

    for (let i = 0; i < 4; i++) wheelSpinPivots[i].rotation.x = state.wheelSpin;

    steeringWheelPivot.rotation.z = state.steer * CAR_SPEC.steeringWheelVisualMaxRad;
    hands.updateArms(bodyTilt);

    if (ledMeshes.length > 0) {
      const kmh = Math.max(0, state.speed * 3.6);
      const litCount = kmh < 10 ? 0 : Math.min(7, Math.floor(((kmh % 42) / 42) * 8));
      for (let i = 0; i < ledMeshes.length; i++) {
        ledMeshes[i].material.color.setHex(i < litCount ? ledMeshes[i].userData.onColor : 0x1e293b);
      }
    }

    if (isPlayer) {
      const inCockpit = cameraMode === 'cockpit';
      helmetGroup.visible = !inCockpit;
      haloPillar.visible = inCockpit || cameraMode === 'tcam';
    }
  }

  return { root, bodyTilt, steeringWheelPivot, wheelSteerPivots, wheelSpinPivots, helmetGroup, syncVisuals };
}

// INSTANCED AI F1 FLEET — Renders ALL 11 AI cars (4,798 tris each, turning front wheels, spinning wheels, shadow blobs!)
// in ONLY 5 DRAW CALLS TOTAL (down from ~88 draw calls!!)!
export async function createInstancedAIFleet(aiConfigs, isLowGfx = false) {
  const g = await loadAITemplate();
  const count = aiConfigs.length;
  const group = new THREE.Group();
  group.name = 'ai_fleet_instanced';

  const paintMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0xffffff })
    : new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.45, clearcoat: 0.85, clearcoatRoughness: 0.1, envMapIntensity: 1.2 });
  const darkMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x1a1e26 })
    : new THREE.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.55, metalness: 0.3 });
  const accentMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0xffffff })
    : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.28, metalness: 0.35, envMapIntensity: 1.0 });
  const wheelMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x20252d })
    : new THREE.MeshStandardMaterial({ color: 0x1d2129, roughness: 0.82, metalness: 0.08 });

  const paintInst = new THREE.InstancedMesh(g.paint, paintMat, count);
  const darkInst = new THREE.InstancedMesh(g.dark, darkMat, count);
  const accentInst = g.accent ? new THREE.InstancedMesh(g.accent, accentMat, count) : null;
  const wheelInst = new THREE.InstancedMesh(g.wheel_fl, wheelMat, count * 4);
  const shadowInst = new THREE.InstancedMesh(getSharedShadowBlob().geo, getSharedShadowBlobMat(), count);

  const colorTmp = new THREE.Color();
  for (let i = 0; i < count; i++) {
    colorTmp.setHex(aiConfigs[i].paint);
    paintInst.setColorAt(i, colorTmp);
    if (accentInst) {
      colorTmp.setHex(aiConfigs[i].accent);
      accentInst.setColorAt(i, colorTmp);
    }
  }
  if (paintInst.instanceColor) paintInst.instanceColor.needsUpdate = true;
  if (accentInst?.instanceColor) accentInst.instanceColor.needsUpdate = true;

  paintInst.frustumCulled = false;
  darkInst.frustumCulled = false;
  if (accentInst) accentInst.frustumCulled = false;
  wheelInst.frustumCulled = false;
  shadowInst.frustumCulled = false;

  group.add(paintInst, darkInst, wheelInst, shadowInst);
  if (accentInst) group.add(accentInst);

  // Pre-allocated scratch math (ZERO heap allocations per frame!)
  const mCar = new THREE.Matrix4();
  const mTilt = new THREE.Matrix4();
  const mBody = new THREE.Matrix4();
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
    for (let i = 0; i < count; i++) {
      const s = aiStates[i];
      eTmp.set(s.roadPitch || 0, s.yaw, 0, 'YXZ');
      qCar.setFromEuler(eTmp);
      vPos.set(s.x, s.y, s.z);
      mCar.compose(vPos, qCar, vScale1);

      const bounce = THREE.MathUtils.clamp(s.suspBounce || 0, -0.03, 0.03);
      const roll = THREE.MathUtils.clamp(s.visualRoll || 0, -0.045, 0.045);
      eTmp.set(0, 0, roll, 'YXZ');
      qTilt.setFromEuler(eTmp);
      vPos.set(0, GROUND_OFFSET_Y + bounce, 0);
      mTilt.compose(vPos, qTilt, vScale1);
      mBody.multiplyMatrices(mCar, mTilt);

      paintInst.setMatrixAt(i, mBody);
      darkInst.setMatrixAt(i, mBody);
      if (accentInst) accentInst.setMatrixAt(i, mBody);

      if (isSunset) vPos.set(-0.55, 0.03, -0.45);
      else vPos.set(0, 0.03, 0);
      qTilt.identity();
      mTilt.compose(vPos, qTilt, isSunset ? vShadowSunset : vScale1);
      mShadow.multiplyMatrices(mCar, mTilt);
      shadowInst.setMatrixAt(i, mShadow);

      const fy = s.frontWheelAngle !== undefined ? s.frontWheelAngle : -s.steer * s.currentSteerLock;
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
    wheelInst.instanceMatrix.needsUpdate = true;
    shadowInst.instanceMatrix.needsUpdate = true;
  }

  return { group, syncFleet };
}
