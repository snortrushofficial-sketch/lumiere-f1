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
    steeringWheelPivot.updateMatrixWorld(true);
    bodyGroup.updateMatrixWorld(true);
    for (const [grip, arm, shoulder] of [
      [leftGrip, leftArm, leftShoulder],
      [rightGrip, rightArm, rightShoulder],
    ]) {
      tmpWrist.set(0, -0.008, -0.056);
      grip.children[0].localToWorld(tmpWrist);
      bodyGroup.worldToLocal(tmpWrist);
      const dist = shoulder.distanceTo(tmpWrist);
      tmpMid.addVectors(shoulder, tmpWrist).multiplyScalar(0.5);
      arm.position.copy(tmpMid);
      arm.scale.set(1, 1, Math.max(0.05, dist));
      tmpTarget.copy(tmpWrist);
      bodyGroup.localToWorld(tmpTarget);
      arm.lookAt(tmpTarget);
    }
  }

  return { armsGroup, updateArms };
}

// High-detail Player F1 Car Rig (with separated pure MATTE BLACK Halo, thin pillar, red stripe, hands!)
export async function createF1CarRig(driverCfg, url, isLowGfx = false) {
  const template = await loadCarTemplate(url);

  const root = new THREE.Group();
  root.name = `car_${driverCfg.id}`;

  const bodyTilt = new THREE.Group();
  bodyTilt.position.y = GROUND_OFFSET_Y;
  root.add(bodyTilt);

  const matCache = new Map();
  function customizeMaterial(orig) {
    if (matCache.has(orig.uuid)) return matCache.get(orig.uuid);
    const name = orig.name || '';
    let m;
    if (/^redbull_paint/.test(name)) {
      if (isLowGfx) {
        m = new THREE.MeshPhongMaterial({ color: 0x161b22, specular: 0x4b5868, shininess: 65 });
      } else {
        // Fast MeshStandardMaterial obsidian black (zero heavy clearcoat pass on Moto G45!)
        m = new THREE.MeshStandardMaterial({
          color: 0x0c0f14,
          roughness: 0.24,
          metalness: 0.16,
          envMapIntensity: 0.72,
        });
      }
    } else if (/^redbull_color/.test(name)) {
      m = new THREE.MeshLambertMaterial({ color: driverCfg.accent });
    } else if (/^redbull_carbon1|^redbull_carbon2|^redbull_carbon3/.test(name)) {
      m = new THREE.MeshLambertMaterial({ color: 0x1a1f27 });
    } else if (/^redbull_detail/.test(name)) {
      m = new THREE.MeshLambertMaterial({ color: 0x353d49 });
    } else if (/^redbull_wheel_hub/.test(name)) {
      m = isLowGfx
        ? new THREE.MeshLambertMaterial({ color: 0x2d3540 })
        : new THREE.MeshStandardMaterial({ color: 0x2b323d, metalness: 0.65, roughness: 0.35 });
    } else if (/^sidewall/.test(name)) {
      m = orig.clone();
      if (!isLowGfx) { m.roughness = 0.76; m.metalness = 0.05; }
    } else if (/^redbull_mirror/.test(name)) {
      // Sleek dark-tinted compact mirrors (no glowing light-blue slabs!)
      m = new THREE.MeshLambertMaterial({ color: 0x486078 });
    } else if (/^gp21_LCD/.test(name)) {
      m = orig.clone();
      m.emissive = new THREE.Color(0x1e293b);
      m.emissiveIntensity = 0.65;
    } else {
      m = orig.clone();
    }
    if (isLowGfx && m.normalMap) m.normalMap = null;
    if (isLowGfx && m.roughnessMap) m.roughnessMap = null;
    m.needsUpdate = true;
    matCache.set(orig.uuid, m);
    return m;
  }

  for (const part of template.bodyMeshes) {
    const mesh = new THREE.Mesh(part.geom, customizeMaterial(part.mat));
    mesh.castShadow = !isLowGfx;
    mesh.receiveShadow = false;
    bodyTilt.add(mesh);
  }

  // SEPARATED MATTE DARK CARBON HALO (ZERO silver, ZERO chrome, ZERO glare!)
  const haloMatteBlack = new THREE.MeshLambertMaterial({ color: 0x161a22 });
  for (const hg of template.haloGeoms) {
    const hMesh = new THREE.Mesh(hg, haloMatteBlack);
    hMesh.name = 'halo_matte_black';
    hMesh.castShadow = !isLowGfx;
    bodyTilt.add(hMesh);
  }

  // Signature LUMIERE crimson red racing lines (exact measured RB22 nose contour!)
  const accentMat = new THREE.MeshLambertMaterial({ color: driverCfg.accent });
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
  const segs = 22, hw = 0.018;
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
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), accentMat);
  helmet.scale.set(0.92, 1.0, 1.12);
  helmet.position.set(0, 0.72, 0.14);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.065, 0.12), haloMatteBlack);
  visor.position.set(0, 0.73, 0.25);
  helmetGroup.add(helmet, visor);
  bodyTilt.add(helmetGroup);

  // Steering wheel + LEDs + gloved hands
  const steeringWheelPivot = new THREE.Group();
  steeringWheelPivot.position.copy(STEER_WHEEL_PIVOT_MODEL);
  for (const part of template.steeringGeoms) {
    steeringWheelPivot.add(new THREE.Mesh(part.geom, customizeMaterial(part.mat)));
  }
  const brow = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.017, 0.026), haloMatteBlack);
  brow.position.set(0, 0.072, -0.056);
  steeringWheelPivot.add(brow);

  const ledMeshes = [];
  const ledGeo = new THREE.SphereGeometry(0.0045, 6, 4);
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

  // Wheels
  const wheelSteerPivots = [];
  const wheelSpinPivots = [];
  for (let q = 0; q < 4; q++) {
    const sp = new THREE.Group();
    sp.position.copy(WHEEL_CENTERS[q]);
    sp.position.y += GROUND_OFFSET_Y;
    const rp = new THREE.Group();
    for (const part of template.wheelGeoms[q]) {
      const mesh = new THREE.Mesh(part.geom, customizeMaterial(part.mat));
      mesh.castShadow = !isLowGfx;
      rp.add(mesh);
    }
    sp.add(rp);
    root.add(sp);
    wheelSteerPivots.push(sp);
    wheelSpinPivots.push(rp);
  }

  // Contact shadow blob
  const blob = getSharedShadowBlob();
  const shadowBlob = new THREE.Mesh(
    blob.geo,
    new THREE.MeshBasicMaterial({ map: blob.tex, transparent: true, depthWrite: false, opacity: 0.72 })
  );
  shadowBlob.position.y = 0.03;
  root.add(shadowBlob);

  function syncVisuals(state, cameraMode, isPlayer) {
    root.position.set(state.x, state.y, state.z);
    root.rotation.order = 'YXZ';
    root.rotation.set(state.roadPitch || 0, state.yaw, 0);

    bodyTilt.position.y = GROUND_OFFSET_Y + THREE.MathUtils.clamp(state.suspBounce || 0, -0.04, 0.045);
    bodyTilt.rotation.z = THREE.MathUtils.clamp(state.visualRoll + (state.suspRoll || 0), -0.055, 0.055);
    bodyTilt.rotation.x = THREE.MathUtils.clamp(state.visualPitch + (state.suspPitch || 0), -0.042, 0.038);

    const frontWheelYaw = -state.steer * state.currentSteerLock;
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

// Ultra-lean AI F1 Car Rig (4,798 tris, 6 draw calls, NO shadow map cost, NO arm IK overhead!)
const aiDarkMatShared = new THREE.MeshLambertMaterial({ color: 0x1a1e26 });
const aiWheelMatShared = new THREE.MeshLambertMaterial({ color: 0x20252d });
export async function createAICarRig(driverCfg) {
  const g = await loadAITemplate();
  const root = new THREE.Group();
  root.name = `car_${driverCfg.id}`;

  const bodyTilt = new THREE.Group();
  bodyTilt.position.y = GROUND_OFFSET_Y;
  root.add(bodyTilt);

  const paintMat = new THREE.MeshLambertMaterial({ color: driverCfg.paint });
  const accentMat = new THREE.MeshLambertMaterial({ color: driverCfg.accent });

  bodyTilt.add(new THREE.Mesh(g.paint, paintMat));
  bodyTilt.add(new THREE.Mesh(g.dark, aiDarkMatShared));
  if (g.accent) bodyTilt.add(new THREE.Mesh(g.accent, accentMat));

  const wheelNames = ['wheel_fl', 'wheel_fr', 'wheel_rl', 'wheel_rr'];
  const wheelSteerPivots = [];
  const wheelSpinPivots = [];
  for (let q = 0; q < 4; q++) {
    const sp = new THREE.Group();
    sp.position.copy(WHEEL_CENTERS[q]);
    sp.position.y += GROUND_OFFSET_Y;
    const rp = new THREE.Group();
    rp.add(new THREE.Mesh(g[wheelNames[q]], aiWheelMatShared));
    sp.add(rp);
    root.add(sp);
    wheelSteerPivots.push(sp);
    wheelSpinPivots.push(rp);
  }

  const blob = getSharedShadowBlob();
  const shadowBlob = new THREE.Mesh(
    blob.geo,
    new THREE.MeshBasicMaterial({ map: blob.tex, transparent: true, depthWrite: false, opacity: 0.65 })
  );
  shadowBlob.position.y = 0.03;
  root.add(shadowBlob);

  function syncVisuals(state) {
    root.position.set(state.x, state.y, state.z);
    root.rotation.order = 'YXZ';
    root.rotation.set(state.roadPitch || 0, state.yaw, 0);
    bodyTilt.position.y = GROUND_OFFSET_Y + THREE.MathUtils.clamp(state.suspBounce || 0, -0.03, 0.03);
    bodyTilt.rotation.z = THREE.MathUtils.clamp(state.visualRoll || 0, -0.045, 0.045);

    const fy = -state.steer * state.currentSteerLock;
    wheelSteerPivots[0].rotation.y = fy;
    wheelSteerPivots[1].rotation.y = fy;
    for (let i = 0; i < 4; i++) wheelSpinPivots[i].rotation.x = state.wheelSpin;
  }

  return { root, bodyTilt, wheelSteerPivots, wheelSpinPivots, syncVisuals };
}
