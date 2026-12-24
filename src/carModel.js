import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'meshoptimizer';
import { CAR_SPEC } from './config.js';

// Verified measurements from dequantized rb22.glb (nose at +Z, +X left, -X right):
// Whole car: min [-0.955, -0.032, -2.459], max [0.955, 1.153, 2.938]
const GROUND_OFFSET_Y = 0.032; // lift tyres flush onto y = 0
const STEERING_BOX = new THREE.Box3(
  new THREE.Vector3(-0.145, 0.48, 0.63),
  new THREE.Vector3(0.145, 0.69, 0.81)
);
const WHEEL_MAT_RE = /^(discs|redbull_wheel_hub|sidewall)/;

// Exact wheel center pivots in model space (measured directly from rb22.glb)
const WHEEL_CENTERS = [
  new THREE.Vector3(0.775, 0.322, 1.701),   // FL (+x, +z)
  new THREE.Vector3(-0.775, 0.322, 1.701),  // FR (-x, +z)
  new THREE.Vector3(0.736, 0.324, -1.701),  // RL (+x, -z)
  new THREE.Vector3(-0.736, 0.324, -1.701), // RR (-x, -z)
];

const STEER_WHEEL_PIVOT_MODEL = new THREE.Vector3(0, 0.578, 0.715);

// Cache loaded GLTF scenes so we only fetch & decode each LOD once
const templateCache = new Map();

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

// Split a non-indexed BufferGeometry into 4 wheel quadrants around (x>0, z>0)
function splitByQuadrant(geom, pivotCenters) {
  const pos = geom.attributes.position;
  const nor = geom.attributes.normal;
  const uv = geom.attributes.uv;
  const buckets = [[], [], [], []]; // FL, FR, RL, RR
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
    wheelGeoms: [[], [], [], []], // FL, FR, RL, RR
    steeringGeoms: [],
  };

  gltf.scene.traverse((obj) => {
    if (!obj.isMesh) return;
    const matName = obj.material?.name || '';
    // Hide third-party decals and race number texture so cars are clean LUMIERE liveries
    if (/^redbull_decals|^redbull_number/.test(matName)) return;

    const geom = dequantizeAndTransform(obj.geometry, obj.matrixWorld);

    if (WHEEL_MAT_RE.test(matName)) {
      const split = splitByQuadrant(geom, WHEEL_CENTERS);
      split.forEach((g, q) => {
        if (g) parts.wheelGeoms[q].push({ geom: g, mat: obj.material });
      });
      return;
    }

    // Check if wholly inside steering wheel box
    if (STEERING_BOX.containsBox(geom.boundingBox) || /^redbull_steeringwheel|^gp21_LCD|^sw_decals|^kers_blue|^clearled/.test(matName)) {
      recenterGeometry(geom, STEER_WHEEL_PIVOT_MODEL);
      parts.steeringGeoms.push({ geom, mat: obj.material });
      return;
    }

    parts.bodyMeshes.push({ geom, mat: obj.material });
  });

  templateCache.set(url, parts);
  return parts;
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

// Animated gloved hands gripping the steering wheel at 9 & 3 + articulated racing suit forearms!
function buildDriverHands(driverCfg, steeringWheelPivot) {
  const sleeveColor = driverCfg.suit;
  const suitMat = new THREE.MeshStandardMaterial({
    color: sleeveColor,
    roughness: 0.8,
    metalness: 0.04,
  });
  const gloveMat = new THREE.MeshStandardMaterial({
    color: driverCfg.glove,
    roughness: 0.68,
    metalness: 0.05,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.65,
  });

  // Left (+X) and Right (-X) gloved hands parented directly to the rotating steering wheel
  const leftGrip = new THREE.Group();
  const rightGrip = new THREE.Group();

  function makeHand(sideSign) {
    const g = new THREE.Group();
    // Compact sculpted racing glove gripping wheel rim at 9 & 3
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.062, 0.042), gloveMat);
    g.add(palm);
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
    // Exact grip position on rb22 steering wheel rim (11.6 cm radius left/right)
    g.position.set(sideSign * 0.116, -0.005, -0.008);
    return g;
  }

  leftGrip.add(makeHand(1));
  rightGrip.add(makeHand(-1));
  steeringWheelPivot.add(leftGrip, rightGrip);

  // Articulated forearms tucked naturally low & wide below eye-line
  const armGeo = new THREE.CylinderGeometry(0.022, 0.029, 1.0, 8);
  armGeo.rotateX(Math.PI / 2);
  const leftArm = new THREE.Mesh(armGeo, suitMat);
  const rightArm = new THREE.Mesh(armGeo, suitMat);
  leftArm.name = 'driver_arm_left';
  rightArm.name = 'driver_arm_right';

  const leftShoulder = new THREE.Vector3(0.24, 0.36, 0.24);
  const rightShoulder = new THREE.Vector3(-0.24, 0.36, 0.24);

  const armsGroup = new THREE.Group();
  armsGroup.add(leftArm, rightArm);

  const tmpWrist = new THREE.Vector3();
  const tmpMid = new THREE.Vector3();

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
      arm.lookAt(bodyGroup.localToWorld(tmpWrist.clone()));
    }
  }

  return { armsGroup, updateArms };
}

export async function createF1CarRig(driverCfg, url, isLowGfx = false) {
  const template = await loadCarTemplate(url);

  const root = new THREE.Group();
  root.name = `car_${driverCfg.id}`;

  // Body group tilts subtly with roll (Z) and pitch (X) under braking/accel/cornering
  const bodyTilt = new THREE.Group();
  bodyTilt.position.y = GROUND_OFFSET_Y;
  root.add(bodyTilt);

  // Clone & customize livery materials cleanly (zero Red Bull colors/logos!)
  const matCache = new Map();
  function customizeMaterial(orig) {
    if (matCache.has(orig.uuid)) return matCache.get(orig.uuid);
    const name = orig.name || '';
    let m;
    const isPlayer = driverCfg.isPlayer;
    const useCheap = isLowGfx || !isPlayer;
    if (/^redbull_paint/.test(name)) {
      if (isPlayer && !isLowGfx) {
        // Rich satin-gloss Obsidian Black reflecting sky softly with minimal Halo glare
        m = new THREE.MeshPhysicalMaterial({
          color: 0x0c0f14,
          roughness: 0.28,
          metalness: 0.22,
          clearcoat: 0.85,
          clearcoatRoughness: 0.14,
          envMapIntensity: 0.82,
        });
      } else if (isPlayer && isLowGfx) {
        // Glossy specular fallback so black car still catches sunlight in Low GFX
        m = new THREE.MeshPhongMaterial({
          color: 0x161b22,
          specular: 0x58687c,
          shininess: 72,
        });
      } else {
        m = useCheap
          ? new THREE.MeshLambertMaterial({ color: driverCfg.paint })
          : orig.clone();
        if (!useCheap) {
          m.map = null;
          m.color = new THREE.Color(driverCfg.paint);
          m.roughness = 0.24;
          m.metalness = 0.35;
        }
      }
    } else if (/^redbull_color/.test(name)) {
      m = useCheap
        ? new THREE.MeshLambertMaterial({ color: driverCfg.accent })
        : orig.clone();
      if (!useCheap) {
        m.color = new THREE.Color(driverCfg.accent);
        m.roughness = 0.24;
        m.metalness = 0.38;
      }
    } else if (/^redbull_carbon1|^redbull_carbon2|^redbull_carbon3/.test(name)) {
      if (isPlayer && !isLowGfx) {
        m = orig.clone();
        m.color = new THREE.Color(0x1f252e);
        m.roughness = 0.42;
        m.metalness = 0.28;
      } else {
        m = new THREE.MeshLambertMaterial({ color: isPlayer ? 0x1d232b : 0x2d333b });
      }
    } else if (/^redbull_detail/.test(name)) {
      m = orig.clone();
      m.color = new THREE.Color(isPlayer ? 0x3b4452 : 0xdbe3ec);
      if (!useCheap) {
        m.roughness = 0.34;
        m.metalness = isPlayer ? 0.55 : 0.2;
      }
    } else if (/^redbull_wheel_hub/.test(name)) {
      m = orig.clone();
      if (!isLowGfx) {
        m.color = new THREE.Color(isPlayer ? 0xcfd6df : 0xdbe3ec);
        m.metalness = 0.78;
        m.roughness = 0.24;
      }
    } else if (/^sidewall/.test(name)) {
      m = orig.clone();
      if (!isLowGfx) {
        m.roughness = 0.72;
        m.metalness = 0.08;
      }
    } else if (/^redbull_mirror/.test(name)) {
      m = orig.clone();
      m.color = new THREE.Color(0x9fc8f0);
      m.roughness = 0.08;
      m.metalness = 0.92;
    } else if (/^gp21_LCD/.test(name)) {
      m = orig.clone();
      m.emissive = new THREE.Color(0x1e293b);
      m.emissiveIntensity = 0.6;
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

  // Distinct team colour accent stripe on engine cover + sidepod badges + driver number plate
  const accentMat = new THREE.MeshLambertMaterial({ color: driverCfg.accent });
  const finStripe = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 1.32), accentMat);
  finStripe.position.set(0, 0.87, -0.78);
  bodyTilt.add(finStripe);

  // Signature LUMIERE crimson red racing lines on black player car (measured directly from rb22.glb)
  if (driverCfg.isPlayer) {
    // Crisp centre nose racing stripe hugging exact measured RB22 nose contour (+0.008m clearance)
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
    const ribVerts = [];
    const ribIdx = [];
    const segs = 24;
    const hw = 0.018;
    for (let i = 0; i <= segs; i++) {
      const p = noseCurve.getPoint(i / segs);
      ribVerts.push(-hw, p.y, p.z, hw, p.y, p.z);
      if (i < segs) {
        const b = i * 2;
        ribIdx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }
    const ribGeo = new THREE.BufferGeometry();
    ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribVerts, 3));
    ribGeo.setIndex(ribIdx);
    ribGeo.computeVertexNormals();
    const ribMat = new THREE.MeshLambertMaterial({ color: driverCfg.accent, side: THREE.DoubleSide });
    bodyTilt.add(new THREE.Mesh(ribGeo, ribMat));

    // Twin subtle sidepod red accent rails
    for (const sx of [-0.66, 0.66]) {
      const sideRail = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.026, 1.35), accentMat);
      sideRail.position.set(sx, 0.48, -0.05);
      bodyTilt.add(sideRail);
    }
  }

  const numTex = buildNumberPlate(driverCfg.number, driverCfg.accent, '#ffffff');
  const numMat = new THREE.MeshBasicMaterial({ map: numTex });
  const noseNum = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.20), numMat);
  noseNum.rotation.x = -Math.PI / 2 + 0.255;
  noseNum.position.set(0, 0.594, 1.98);
  bodyTilt.add(noseNum);

  // Subtle wing accent endplate caps for instant recognition between all 4 cars
  const wingCapMat = new THREE.MeshLambertMaterial({ color: driverCfg.wing });
  for (const sx of [-0.91, 0.91]) {
    const fwCap = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.22, 0.42), wingCapMat);
    fwCap.position.set(sx, 0.22, 2.38);
    bodyTilt.add(fwCap);
  }

  // Clearly visible slim dark carbon Halo centre pillar anchored flush inside built-in Halo hoop
  // (measured rb22.glb Halo apex: z=0.65 y=0.848..0.910, pillar base: z=0.85 y=0.720)
  const haloGroup = new THREE.Group();
  haloGroup.name = 'halo_centre_pillar';
  const pillarMat = new THREE.MeshBasicMaterial({ color: 0x1a2029 });
  const pillarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.0, 0.858, 0.675),
    new THREE.Vector3(0.0, 0.785, 0.755),
    new THREE.Vector3(0.0, 0.695, 0.845),
  ]);
  const pillarGeo = new THREE.TubeGeometry(pillarCurve, 10, 0.011, 6, false);
  haloGroup.add(new THREE.Mesh(pillarGeo, pillarMat));
  if (driverCfg.isPlayer) {
    const seamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, 0.854, 0.666),
      new THREE.Vector3(0.0, 0.783, 0.746),
      new THREE.Vector3(0.0, 0.695, 0.836),
    ]);
    haloGroup.add(new THREE.Mesh(new THREE.TubeGeometry(seamCurve, 10, 0.0032, 4, false), accentMat));
  }
  bodyTilt.add(haloGroup);
  const haloPillar = haloGroup;

  // Driver helmet (visible in Chase / T-cam, hidden in Cockpit view so it never blocks camera!)
  const helmetGroup = new THREE.Group();
  helmetGroup.name = 'driver_helmet';
  const helmetMat = new THREE.MeshLambertMaterial({ color: driverCfg.accent });
  const visorMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), helmetMat);
  helmet.scale.set(0.92, 1.0, 1.12);
  helmet.position.set(0, 0.72, 0.14);
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.065, 0.12), visorMat);
  visor.position.set(0, 0.73, 0.25);
  helmetGroup.add(helmet, visor);
  bodyTilt.add(helmetGroup);

  // Steering wheel pivot (rotates around local +Z axis!)
  const steeringWheelPivot = new THREE.Group();
  steeringWheelPivot.name = 'steering_wheel_pivot';
  steeringWheelPivot.position.copy(STEER_WHEEL_PIVOT_MODEL);
  const steeringWheelMeshHolder = new THREE.Group();
  steeringWheelPivot.add(steeringWheelMeshHolder);
  for (const part of template.steeringGeoms) {
    const mesh = new THREE.Mesh(part.geom, customizeMaterial(part.mat));
    steeringWheelMeshHolder.add(mesh);
  }
  bodyTilt.add(steeringWheelPivot);

  // Clean carbon brow strip covering faint third-party text at top of steering wheel rim
  if (driverCfg.isPlayer) {
    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(0.098, 0.017, 0.026),
      new THREE.MeshBasicMaterial({ color: 0x161b22 })
    );
    brow.position.set(0, 0.072, -0.056);
    steeringWheelPivot.add(brow);
  }

  // Shift LED lights strip on top of steering wheel
  const ledMeshes = [];
  if (driverCfg.isPlayer) {
    const ledGeo = new THREE.SphereGeometry(0.0045, 6, 4);
    for (let i = 0; i < 7; i++) {
      const col = i < 2 ? 0x22c55e : i < 5 ? 0xef4444 : 0x3b82f6;
      const lm = new THREE.Mesh(
        ledGeo,
        new THREE.MeshBasicMaterial({ color: 0x1e293b })
      );
      lm.userData.onColor = col;
      lm.position.set(-0.042 + i * 0.014, 0.072, -0.071);
      steeringWheelPivot.add(lm);
      ledMeshes.push(lm);
    }
  }

  // Animated driver hands + articulated forearms
  const hands = buildDriverHands(driverCfg, steeringWheelPivot);
  bodyTilt.add(hands.armsGroup);

  const cockpitHalo = haloPillar;

  // Split 4 wheel rigs: steerPivot (+Y yaw for front wheels) -> spinPivot (+X roll for all 4)
  const wheelSteerPivots = [];
  const wheelSpinPivots = [];
  for (let q = 0; q < 4; q++) {
    const sp = new THREE.Group();
    sp.name = ['FL', 'FR', 'RL', 'RR'][q];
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

  // Lightweight grounded contact shadow blob (huge realism boost, especially in Low GFX!)
  const blobCanvas = document.createElement('canvas');
  blobCanvas.width = 64;
  blobCanvas.height = 128;
  const bl = blobCanvas.getContext('2d');
  const grad = bl.createRadialGradient(32, 64, 6, 32, 64, 54);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.55)');
  grad.addColorStop(0.65, 'rgba(15, 23, 42, 0.22)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0.0)');
  bl.fillStyle = grad;
  bl.fillRect(0, 0, 64, 128);
  const blobTex = new THREE.CanvasTexture(blobCanvas);
  const shadowBlob = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 5.8),
    new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, opacity: 0.72 })
  );
  shadowBlob.rotation.x = -Math.PI / 2;
  shadowBlob.position.y = 0.03;
  root.add(shadowBlob);

  // Sync visual car rig with physics state
  function syncVisuals(state, cameraMode, isPlayer) {
    root.position.set(state.x, state.y, state.z);
    root.rotation.order = 'YXZ';
    root.rotation.set(state.roadPitch || 0, state.yaw, 0);

    // Subtle suspension bounce, roll & pitch feedback over kerbs, bumps, and aero load
    bodyTilt.position.y = GROUND_OFFSET_Y + THREE.MathUtils.clamp(state.suspBounce || 0, -0.04, 0.045);
    bodyTilt.rotation.z = THREE.MathUtils.clamp(state.visualRoll + (state.suspRoll || 0), -0.055, 0.055);
    bodyTilt.rotation.x = THREE.MathUtils.clamp(state.visualPitch + (state.suspPitch || 0), -0.042, 0.038);

    // EXACT SIGN CONVENTION (right-handed, +Z forward, +X left, -X right):
    // state.steer = -1 (LEFT)  => front wheel yaw (+Y) = +maxSteerRad (turns LEFT!)
    //                          => steering wheel rot (+Z) = -maxVisualRad (turns LEFT!)
    // state.steer = +1 (RIGHT) => front wheel yaw (+Y) = -maxSteerRad (turns RIGHT!)
    //                          => steering wheel rot (+Z) = +maxVisualRad (turns RIGHT!)
    const frontWheelYaw = -state.steer * state.currentSteerLock;
    wheelSteerPivots[0].rotation.y = frontWheelYaw;
    wheelSteerPivots[1].rotation.y = frontWheelYaw;

    // Spin all 4 tyres forward (+X rotation rolls top toward +Z)
    for (let i = 0; i < 4; i++) {
      wheelSpinPivots[i].rotation.x = state.wheelSpin;
    }

    // Rotate steering wheel (+Z axis matches driver perspective!)
    steeringWheelPivot.rotation.z = state.steer * CAR_SPEC.steeringWheelVisualMaxRad;
    hands.updateArms(bodyTilt);

    // Update shift LEDs on player steering wheel
    if (ledMeshes.length > 0) {
      const kmh = Math.max(0, state.speed * 3.6);
      const gearPct = (kmh % 42) / 42;
      const litCount = kmh < 10 ? 0 : Math.min(7, Math.floor(gearPct * 8));
      for (let i = 0; i < ledMeshes.length; i++) {
        ledMeshes[i].material.color.setHex(i < litCount ? ledMeshes[i].userData.onColor : 0x1e293b);
      }
    }

    // Toggle helmet & slim carbon Halo centre pillar cleanly
    if (isPlayer) {
      const inCockpit = cameraMode === 'cockpit';
      helmetGroup.visible = !inCockpit;
      if (cockpitHalo) cockpitHalo.visible = inCockpit || cameraMode === 'tcam';
    }
  }

  return {
    root,
    bodyTilt,
    steeringWheelPivot,
    wheelSteerPivots,
    wheelSpinPivots,
    cockpitHalo,
    helmetGroup,
    hands,
    syncVisuals,
  };
}
