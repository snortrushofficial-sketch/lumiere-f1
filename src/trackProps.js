import * as THREE from 'three';
import { buildTrackLandmark } from './trackLandmarks.js';
import { getCC0Models } from './cc0Models.js';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let cachedMonacoTex = null;
function getMonacoFacadeTex() {
  if (cachedMonacoTex) return cachedMonacoTex;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const palettes = ['#f5e6d3', '#e8c4a2', '#f2dcb8', '#dfb28c', '#ede4d8'];
  for (let b = 0; b < 4; b++) {
    ctx.fillStyle = palettes[b % palettes.length];
    ctx.fillRect(b * 128, 0, 128, 512);
    ctx.fillStyle = 'rgba(0,0,0,0.08)';
    ctx.fillRect(b * 128 + 124, 0, 4, 512);
    for (let fy = 24; fy < 490; fy += 54) {
      for (let wx = b * 128 + 14; wx < (b + 1) * 128 - 18; wx += 34) {
        ctx.fillStyle = '#36556f';
        ctx.fillRect(wx, fy, 18, 28);
        ctx.fillStyle = '#8aa2b5';
        ctx.fillRect(wx + 2, fy + 2, 14, 10);
        // Balcony rail
        ctx.fillStyle = '#e8eaed';
        ctx.fillRect(wx - 4, fy + 24, 26, 6);
        ctx.fillStyle = '#475569';
        ctx.fillRect(wx - 4, fy + 20, 26, 2);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  cachedMonacoTex = tex;
  return tex;
}

const screenTexCache = new Map();
function getBigScreenTex(trackDef) {
  if (screenTexCache.has(trackDef.id)) return screenTexCache.get(trackDef.id);
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0a0f1a';
  ctx.fillRect(0, 0, 512, 256);
  ctx.fillStyle = trackDef.bannerAccent || '#e62b2d';
  ctx.fillRect(0, 0, 512, 14);
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 34px sans-serif';
  ctx.fillText(`LUMIERE LIVE  ·  ${trackDef.shortName.toUpperCase()}`, 22, 54);
  ctx.fillStyle = '#22c55e';
  ctx.fillRect(22, 68, 468, 4);
  const rows = ['1  MOR   1:24.812', '2  CHE   +0.184', '3  LIN   +0.421', '4  SIL   +0.785', '5  YOU   TRACK LIVE'];
  ctx.font = '700 26px monospace';
  rows.forEach((r, idx) => {
    ctx.fillStyle = idx === 4 ? '#facc15' : '#cbd5e1';
    ctx.fillText(r, 26, 108 + idx * 32);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  screenTexCache.set(trackDef.id, tex);
  return tex;
}

function getFlagBannerTex(trackDef) {
  const cols = trackDef.flag?.colors || ['#e62b2d', '#f8fafc', '#0f172a'];
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const ctx = c.getContext('2d');
  const h = 64 / cols.length;
  cols.forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(0, i * h, 128, h + 1); });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

let cachedLampGlowTex = null;
function getLampGlowTex() {
  if (cachedLampGlowTex) return cachedLampGlowTex;
  const c = document.createElement('canvas');
  c.width = 64; c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(255,252,240,1.0)');
  g.addColorStop(0.32, 'rgba(235,244,255,0.68)');
  g.addColorStop(0.7, 'rgba(180,210,255,0.18)');
  g.addColorStop(1.0, 'rgba(180,210,255,0.0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  cachedLampGlowTex = new THREE.CanvasTexture(c);
  return cachedLampGlowTex;
}

export function buildBiomeAndProps({
  trackGroup, samples, numSamples, ds = 10, barrierOffset, trackDef, weatherDef, isLowGfx,
  texLoader, getCachedTex, distanceToCenterline, sampleRenderedTerrainY, crowdTex,
}) {
  const biome = trackDef.biome || 'modern';
  const isDesert = biome === 'desert';
  const isStreetNight = biome === 'street_night';
  const isMonaco = biome === 'monaco';
  const isParkLake = biome === 'park_lake';
  const isNight = Boolean(weatherDef.isNight);
  const rand = mulberry32(trackDef.id.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7));
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();

  // Compute circuit center & bounding box for lakes/harbours/skyline placement
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (let i = 0; i < numSamples; i += 4) {
    const p = samples[i].pos;
    if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
    if (p.z < minZ) minZ = p.z; if (p.z > maxZ) maxZ = p.z;
  }
  const cx = (minX + maxX) * 0.5;
  const cz = (minZ + maxZ) * 0.5;

  // --- 1. Big LED Race Screens (4 iconic gantry screens per track!) ---
  const screenTex = getBigScreenTex(trackDef);
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, side: THREE.DoubleSide });
  const trussMat = isLowGfx
    ? new THREE.MeshLambertMaterial({ color: 0x334155 })
    : new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.36, metalness: 0.78, envMapIntensity: 1.0 });
  const screenIndices = [
    Math.round(numSamples * 0.08),
    Math.round(numSamples * 0.28),
    Math.round(numSamples * 0.52),
    Math.round(numSamples * 0.78),
  ];
  for (let sIdx = 0; sIdx < screenIndices.length; sIdx++) {
    const si = screenIndices[sIdx];
    const s = samples[si % numSamples];
    const side = sIdx % 2 === 0 ? 1 : -1;
    const base = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 6.5));
    const g = new THREE.Group();
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 7.2), screenMat);
    scr.position.set(0, 10.6, 0);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(14.6, 7.8, 0.55), trussMat);
    frame.position.set(0, 10.6, -0.35);
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 11.2, 0.65), trussMat);
    p1.position.set(-5.2, 5.2, -0.4);
    const p2 = p1.clone(); p2.position.x = 5.2;
    g.add(scr, frame, p1, p2);
    g.position.copy(base);
    g.lookAt(s.pos.x - s.flatTan.x * 24, s.pos.y + 8.0, s.pos.z - s.flatTan.z * 24);
    trackGroup.add(g);
  }

  // --- 2. Marshal Posts & TV Camera Towers at corners (batched InstancedMesh!) ---
  const marshalPositions = [];
  for (let i = 16; i < numSamples; i += 38) {
    const s = samples[i];
    if (!s.isCorner && marshalPositions.length > 2) continue;
    const side = (i % 76 === 16) ? 1 : -1;
    const pos = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 3.2));
    if (distanceToCenterline(pos.x, pos.z) < barrierOffset + 1.8) continue;
    marshalPositions.push({ pos, yaw: Math.atan2(s.left.x, s.left.z), isTall: marshalPositions.length % 3 === 0 });
    if (marshalPositions.length >= (isLowGfx ? 10 : 16)) break;
  }
  if (marshalPositions.length > 0) {
    const hutInst = new THREE.InstancedMesh(new THREE.BoxGeometry(2.6, 2.5, 2.6), isLowGfx ? new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }) : new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.86, metalness: 0.05 }), marshalPositions.length);
    const roofInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.0, 0.34, 3.0), isLowGfx ? new THREE.MeshLambertMaterial({ color: 0xf97316 }) : new THREE.MeshStandardMaterial({ color: 0xea580c, roughness: 0.42, metalness: 0.45 }), marshalPositions.length);
    marshalPositions.forEach((mp, idx) => {
      const hLift = mp.isTall ? 3.2 : 1.25;
      dummy.position.set(mp.pos.x, mp.pos.y + hLift, mp.pos.z);
      dummy.rotation.set(0, mp.yaw, 0); dummy.scale.set(1, mp.isTall ? 2.2 : 1, 1); dummy.updateMatrix();
      hutInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.y = mp.pos.y + (mp.isTall ? 6.1 : 2.65); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      roofInst.setMatrixAt(idx, dummy.matrix);
    });
    hutInst.instanceMatrix.needsUpdate = true;
    roofInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(hutInst, roofInst);
  }

  // --- 3. Real CC0 3D Scanned Tyre Stacks, Jersey Barriers, Safety Barrels & Racing Cones (ALL Instanced!) ---
  const cc0 = getCC0Models();
  const tyreMats = [];
  for (let i = 0; i < numSamples; i += 6) {
    const s = samples[i];
    if (!s.isHairpin && s.absCurvature < 0.011) continue;
    const side = s.curvature >= 0 ? -1 : 1; // outside of corner
    const p = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 0.15));
    tyreMats.push({ x: p.x, y: p.y, z: p.z, yaw: Math.atan2(s.flatTan.x, s.flatTan.z) });
    if (tyreMats.length >= (isLowGfx ? 28 : 44)) break;
  }
  if (tyreMats.length > 0) {
    if (cc0.tyre) {
      // Real scanned old_tyre.glb (CC0 1.0) stacked cleanly in 1 InstancedMesh draw call!
      const stackH = isLowGfx ? 2 : 3;
      const tScale = 1.65 / Math.max(0.2, cc0.tyre.size.x);
      const layerStep = cc0.tyre.size.y * tScale * 0.94;
      const tyreInst = new THREE.InstancedMesh(cc0.tyre.geometry, cc0.tyre.material, tyreMats.length * stackH);
      let idx = 0;
      tyreMats.forEach((tm) => {
        for (let h = 0; h < stackH; h++) {
          dummy.position.set(tm.x, tm.y + h * layerStep, tm.z);
          dummy.rotation.set(0, tm.yaw + h * 0.7, 0);
          dummy.scale.set(tScale, tScale, tScale);
          dummy.updateMatrix();
          tyreInst.setMatrixAt(idx++, dummy.matrix);
        }
      });
      tyreInst.count = idx;
      tyreInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(tyreInst);
    } else {
      const tyreGeo = new THREE.CylinderGeometry(0.62, 0.62, 1.15, 8);
      const tyreInst = new THREE.InstancedMesh(tyreGeo, new THREE.MeshStandardMaterial({ color: 0x20232a, roughness: 0.92 }), tyreMats.length);
      tyreMats.forEach((tm, idx) => {
        dummy.position.set(tm.x, tm.y + 0.58, tm.z);
        dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        tyreInst.setMatrixAt(idx, dummy.matrix);
      });
      tyreInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(tyreInst);
    }
  }

  // Real CC0 Concrete Jersey Road Barriers (concrete_road_barrier_02.glb) — authentic F1 pit-wall height
  if (cc0.barrier) {
    const barPlacements = [];
    for (let z = -96; z <= 32; z += 4.2) {
      barPlacements.push({ x: -17.3, y: 0, z, yaw: Math.PI * 0.5, scaleY: 0.68 });
    }
    for (let i = 20; i < numSamples; i += 14) {
      const s = samples[i];
      if (!s.isCorner || s.absCurvature < 0.011) continue;
      const side = s.curvature >= 0 ? -1 : 1;
      const p = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 1.45));
      if (distanceToCenterline(p.x, p.z) < barrierOffset + 1.0) continue;
      barPlacements.push({ x: p.x, y: p.y, z: p.z, yaw: Math.atan2(s.flatTan.x, s.flatTan.z) + Math.PI * 0.5, scaleY: 0.85 });
      if (barPlacements.length >= (isLowGfx ? 40 : 72)) break;
    }
    if (barPlacements.length > 0) {
      const bScale = 3.2 / Math.max(0.5, cc0.barrier.size.x, cc0.barrier.size.z);
      const bInst = new THREE.InstancedMesh(cc0.barrier.geometry, cc0.barrier.material, barPlacements.length);
      barPlacements.forEach((bp, idx) => {
        dummy.position.set(bp.x, bp.y - 0.04, bp.z);
        dummy.rotation.set(0, bp.yaw, 0);
        dummy.scale.set(bScale, bScale * bp.scaleY, bScale);
        dummy.updateMatrix();
        bInst.setMatrixAt(idx, dummy.matrix);
      });
      bInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(bInst);
    }
  }

  // Real CC0 Steel Safety Barrels (Barrel_01.glb) at marshal posts & pit garage bays
  if (cc0.barrel) {
    const barrelPts = [];
    for (let z = -78; z <= 18; z += 14) {
      barrelPts.push({ x: -24.5, y: 0, z, yaw: rand() * Math.PI * 2 });
      barrelPts.push({ x: -24.5, y: 0, z: z + 1.15, yaw: rand() * Math.PI * 2 });
    }
    marshalPositions.forEach((mp) => {
      barrelPts.push({ x: mp.pos.x + 1.9, y: mp.pos.y, z: mp.pos.z + 1.1, yaw: rand() * Math.PI * 2 });
    });
    if (barrelPts.length > 0) {
      const brScale = 1.02 / Math.max(0.3, cc0.barrel.size.y);
      const brInst = new THREE.InstancedMesh(cc0.barrel.geometry, cc0.barrel.material, barrelPts.length);
      barrelPts.forEach((bp, idx) => {
        dummy.position.set(bp.x, bp.y, bp.z);
        dummy.rotation.set(0, bp.yaw, 0);
        dummy.scale.set(brScale, brScale, brScale);
        dummy.updateMatrix();
        brInst.setMatrixAt(idx, dummy.matrix);
      });
      brInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(brInst);
    }
  }

  // Instanced Reflective Braking-Zone & Track-Limit Cones/Bollards (strictly outside kerbs, NEVER on road!)
  {
    const conePts = [];
    for (let i = 10; i < numSamples; i += 10) {
      const s = samples[i];
      if (!s.isCorner && s.absCurvature < 0.008) continue;
      const side = s.curvature >= 0 ? -1 : 1; // outside marker bollards
      const px = s.pos.x + s.left.x * side * (barrierOffset - 0.65);
      const pz = s.pos.z + s.left.z * side * (barrierOffset - 0.65);
      if (distanceToCenterline(px, pz) < barrierOffset - 1.2) continue;
      conePts.push({ x: px, y: s.pos.y, z: pz });
      if (conePts.length >= (isLowGfx ? 40 : 96)) break;
    }
    if (conePts.length > 0) {
      const cGeo = new THREE.ConeGeometry(0.24, 0.72, 8);
      const bandGeo = new THREE.CylinderGeometry(0.11, 0.16, 0.16, 8);
      const cMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.42, metalness: 0.05 });
      const bMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.10, emissive: isNight ? 0x334155 : 0x000000 });
      const cInst = new THREE.InstancedMesh(cGeo, cMat, conePts.length);
      const cbInst = new THREE.InstancedMesh(bandGeo, bMat, conePts.length);
      conePts.forEach((cp, idx) => {
        dummy.position.set(cp.x, cp.y + 0.36, cp.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        cInst.setMatrixAt(idx, dummy.matrix);
        dummy.position.set(cp.x, cp.y + 0.44, cp.z); dummy.updateMatrix();
        cbInst.setMatrixAt(idx, dummy.matrix);
      });
      cInst.instanceMatrix.needsUpdate = true;
      cbInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(cInst, cbInst);
    }
  }

  // --- 4. Pit Crew Figures & Team Hospitality Motorhomes along Pit Apron (instanced!) ---
  {
    const crewCount = isLowGfx ? 24 : 48;
    const bodyGeo = new THREE.CylinderGeometry(0.24, 0.28, 1.35, 6);
    const headGeo = new THREE.SphereGeometry(0.22, 6, 5);
    const crewBody = new THREE.InstancedMesh(bodyGeo, isLowGfx ? new THREE.MeshLambertMaterial({ color: 0xffffff }) : new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78, metalness: 0.05 }), crewCount);
    const crewHead = new THREE.InstancedMesh(headGeo, isLowGfx ? new THREE.MeshLambertMaterial({ color: 0xf8fafc }) : new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.15 }), crewCount);
    const teamCols = [0xe62b2d, 0xea580c, 0x06b6d4, 0x1d4ed8, 0x065f46, 0xfacc15, 0xec4899, 0x7c3aed];
    for (let i = 0; i < crewCount; i++) {
      const z = -82 + (i / crewCount) * 96;
      const x = -21.8 - (i % 4) * 0.72;
      dummy.position.set(x, 0.68, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
      crewBody.setMatrixAt(i, dummy.matrix);
      tint.setHex(teamCols[i % teamCols.length]);
      crewBody.setColorAt(i, tint);
      dummy.position.set(x, 1.56, z); dummy.updateMatrix();
      crewHead.setMatrixAt(i, dummy.matrix);
    }
    crewBody.instanceMatrix.needsUpdate = true;
    if (crewBody.instanceColor) crewBody.instanceColor.needsUpdate = true;
    crewHead.instanceMatrix.needsUpdate = true;
    trackGroup.add(crewBody, crewHead);

    // Paddock team hospitality motorhomes strictly behind pit building (x = -46..-39, zero road overlap!)
    if (!isLowGfx) {
      const mhCount = 6;
      const mhInst = new THREE.InstancedMesh(new THREE.BoxGeometry(8.5, 5.2, 13.5), new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.55, metalness: 0.20 }), mhCount);
      const mhRoof = new THREE.InstancedMesh(new THREE.BoxGeometry(8.9, 0.55, 13.9), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.55 }), mhCount);
      for (let i = 0; i < mhCount; i++) {
        const mz = -78 + i * 17.5;
        const mx = -44.0;
        if (distanceToCenterline(mx, mz) < 26) continue;
        dummy.position.set(mx, 2.6, mz); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        mhInst.setMatrixAt(i, dummy.matrix);
        dummy.position.set(mx, 5.45, mz); dummy.updateMatrix();
        mhRoof.setMatrixAt(i, dummy.matrix);
        tint.setHex(teamCols[i % teamCols.length]);
        mhRoof.setColorAt(i, tint);
      }
      mhInst.instanceMatrix.needsUpdate = true;
      mhRoof.instanceMatrix.needsUpdate = true;
      if (mhRoof.instanceColor) mhRoof.instanceColor.needsUpdate = true;
      trackGroup.add(mhInst, mhRoof);
    }
  }

  // --- 5. 18 Batched Tiered Corner Grandstands (2K photo crowd + canopy roofs + 24+ fluttering flags!) ---
  {
    const standSpots = [];
    const maxStands = isLowGfx ? 8 : 18;
    const step = Math.max(24, Math.floor(numSamples / (maxStands + 3)));
    for (let i = 42; i < numSamples - 24 && standSpots.length < maxStands; i += step) {
      const s = samples[i];
      const side = (standSpots.length % 2 === 0) ? 1 : -1;
      const bp = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 6.8));
      if (distanceToCenterline(bp.x, bp.z) < barrierOffset + 4.4) continue;
      standSpots.push({ x: bp.x, y: bp.y, z: bp.z, tx: s.pos.x, tz: s.pos.z, tanX: s.flatTan.x, tanZ: s.flatTan.z });
    }
    if (standSpots.length > 0) {
      const nS = standSpots.length;
      const crowdStripGeo = new THREE.PlaneGeometry(34, 6.2);
      const crowdStripMat = isLowGfx
        ? new THREE.MeshBasicMaterial({ map: crowdTex, side: THREE.DoubleSide })
        : new THREE.MeshStandardMaterial({ map: crowdTex, roughness: 0.94, metalness: 0.0, side: THREE.DoubleSide });
      const baseGeo = new THREE.BoxGeometry(34.6, 2.2, 5.2);
      const roofGeo = new THREE.BoxGeometry(35.4, 0.45, 7.6);
      const baseInst = new THREE.InstancedMesh(baseGeo, isLowGfx ? new THREE.MeshLambertMaterial({ color: trackDef.theme?.stand ?? 0x475569 }) : new THREE.MeshStandardMaterial({ color: trackDef.theme?.stand ?? 0x475569, roughness: 0.88, metalness: 0.08 }), nS);
      const crowdInst = new THREE.InstancedMesh(crowdStripGeo, crowdStripMat, nS);
      const roofInst = new THREE.InstancedMesh(roofGeo, isLowGfx ? new THREE.MeshLambertMaterial({ color: trackDef.theme?.roof ?? 0xe2e8f0 }) : new THREE.MeshStandardMaterial({ color: trackDef.theme?.roof ?? 0xe2e8f0, roughness: 0.42, metalness: 0.56, envMapIntensity: 0.95 }), nS);

      // Real 3D CC0 racing grandstand wing accents (cc0_grandstand.glb, 128 tris!) flanking alternate stands
      const gsPts = [];
      const gsScaleX = 11.0 / Math.max(0.2, cc0.grandstand?.size?.x || 1.9);
      const gsScaleY = 9.5 / Math.max(0.2, cc0.grandstand?.size?.y || 1.7);
      const gsScaleZ = 8.0 / Math.max(0.2, cc0.grandstand?.size?.z || 1.9);

      const poles = [];
      const flags = [];
      const lookObj = new THREE.Object3D();
      standSpots.forEach((sp, idx) => {
        lookObj.position.set(sp.x, sp.y + 4.4, sp.z);
        lookObj.lookAt(sp.tx, sp.y + 2.2, sp.tz);
        lookObj.rotateX(-0.24);
        lookObj.scale.set(1, 1, 1);
        lookObj.updateMatrix();
        crowdInst.setMatrixAt(idx, lookObj.matrix);

        lookObj.position.set(sp.x, sp.y + 1.1, sp.z);
        lookObj.lookAt(sp.tx, sp.y + 1.1, sp.tz);
        lookObj.updateMatrix();
        baseInst.setMatrixAt(idx, lookObj.matrix);

        lookObj.position.set(sp.x, sp.y + 7.6, sp.z);
        lookObj.lookAt(sp.tx, sp.y + 7.6, sp.tz);
        lookObj.updateMatrix();
        roofInst.setMatrixAt(idx, lookObj.matrix);

        if (cc0.grandstand && idx % 3 === 0) {
          gsPts.push({ x: sp.x + sp.tanX * 22.0, y: sp.y, z: sp.z + sp.tanZ * 22.0, tx: sp.tx, tz: sp.tz });
        }

        // Two fluttering flags per grandstand wing!
        poles.push({ x: sp.x + sp.tanX * 15, y: sp.y + 5.2, z: sp.z + sp.tanZ * 15 });
        flags.push({ x: sp.x + sp.tanX * 15 + 1.3, y: sp.y + 7.9, z: sp.z + sp.tanZ * 15 });
        if (!isLowGfx && idx % 2 === 0) {
          poles.push({ x: sp.x - sp.tanX * 15, y: sp.y + 5.2, z: sp.z - sp.tanZ * 15 });
          flags.push({ x: sp.x - sp.tanX * 15 + 1.3, y: sp.y + 7.9, z: sp.z - sp.tanZ * 15 });
        }
      });
      baseInst.instanceMatrix.needsUpdate = true;
      crowdInst.instanceMatrix.needsUpdate = true;
      roofInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(baseInst, crowdInst, roofInst);
      if (cc0.grandstand && gsPts.length > 0) {
        const gsValid = gsPts.filter((p) => distanceToCenterline(p.x, p.z) >= barrierOffset + 4.0);
        if (gsValid.length > 0) {
          for (const part of (cc0.grandstand.parts || [{ geometry: cc0.grandstand.geometry, material: cc0.grandstand.material }])) {
            const gInst = new THREE.InstancedMesh(part.geometry, part.material, gsValid.length);
            gsValid.forEach((gp, idx) => {
              lookObj.position.set(gp.x, gp.y, gp.z);
              lookObj.lookAt(gp.tx, gp.y, gp.tz);
              lookObj.scale.set(gsScaleX, gsScaleY, gsScaleZ);
              lookObj.updateMatrix();
              gInst.setMatrixAt(idx, lookObj.matrix);
            });
            gInst.instanceMatrix.needsUpdate = true;
            trackGroup.add(gInst);
          }
        }
      }

      const flagTex = getFlagBannerTex(trackDef);
      const flagGeo = new THREE.PlaneGeometry(2.8, 1.4);
      const flagMat = new THREE.MeshBasicMaterial({ map: flagTex, side: THREE.DoubleSide });
      const poleGeo = new THREE.CylinderGeometry(0.06, 0.08, 6.8, 5);
      const pInst = new THREE.InstancedMesh(poleGeo, trussMat, poles.length);
      const fInst = new THREE.InstancedMesh(flagGeo, flagMat, flags.length);
      poles.forEach((p, idx) => {
        dummy.position.set(p.x, p.y, p.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        pInst.setMatrixAt(idx, dummy.matrix);
      });
      flags.forEach((f, idx) => {
        dummy.position.set(f.x, f.y, f.z); dummy.rotation.set(0, idx * 0.5, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
        fInst.setMatrixAt(idx, dummy.matrix);
      });
      pInst.instanceMatrix.needsUpdate = true;
      fInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(pInst, fInst);
    }
  }

  // --- 6. Real CC0 Scanned Boulders (rock_07.glb) & Forest Ferns (fern_02.glb) ---
  if (!isStreetNight && !isLowGfx) {
    const rockCount = isDesert ? 70 : 48;
    const rockGeo = cc0.boulder ? cc0.boulder.geometry : new THREE.DodecahedronGeometry(1.0, 0);
    const rockMat = cc0.boulder
      ? cc0.boulder.material
      : new THREE.MeshStandardMaterial({ color: isDesert ? 0xb58f63 : 0x7b7872, roughness: 0.96, metalness: 0.02 });
    const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, rockCount);
    const rNorm = cc0.boulder ? (1.0 / Math.max(0.2, cc0.boulder.size.x, cc0.boulder.size.z)) : 1.0;
    let placed = 0;
    for (let attempt = 0; attempt < 900 && placed < rockCount; attempt++) {
      const wx = cx + (rand() - 0.5) * 1100;
      const wz = cz + (rand() - 0.5) * 1100;
      const d = distanceToCenterline(wx, wz);
      if (d < 40 || d > 480) continue;
      const wy = sampleRenderedTerrainY(wx, wz);
      const sx = (2.4 + rand() * 5.8) * rNorm, sy = (1.6 + rand() * 4.0) * rNorm, sz = (2.4 + rand() * 5.6) * rNorm;
      dummy.position.set(wx, wy - 0.15, wz);
      dummy.rotation.set(rand() * 0.25, rand() * Math.PI * 2, rand() * 0.25);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      rockInst.setMatrixAt(placed++, dummy.matrix);
    }
    rockInst.count = placed;
    rockInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(rockInst);
  }

  // Real CC0 3D Forest Ferns (fern_02.glb) lining trackside grass strictly outside barriers
  if (cc0.fern && !isDesert && !isStreetNight && !isLowGfx) {
    const fernCount = 85;
    const fScale = 1.65 / Math.max(0.2, cc0.fern.size.x, cc0.fern.size.z);
    const fernInst = new THREE.InstancedMesh(cc0.fern.geometry, cc0.fern.material, fernCount);
    let fPlaced = 0;
    for (let attempt = 0; attempt < 900 && fPlaced < fernCount; attempt++) {
      const s = samples[Math.floor(rand() * numSamples)];
      const side = rand() < 0.5 ? -1 : 1;
      const dist = barrierOffset + 2.4 + rand() * 14.0;
      const px = s.pos.x + s.left.x * side * dist;
      const pz = s.pos.z + s.left.z * side * dist;
      if (distanceToCenterline(px, pz) < barrierOffset + 1.9) continue;
      const py = sampleRenderedTerrainY(px, pz);
      const sc = fScale * (0.75 + rand() * 0.85);
      dummy.position.set(px, py - 0.04, pz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(sc, sc, sc);
      dummy.updateMatrix();
      fernInst.setMatrixAt(fPlaced++, dummy.matrix);
    }
    fernInst.count = fPlaced;
    fernInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(fernInst);
  }

  // Real CC0 3D Scanned Coastal Cliffs / Rock Outcrops (namaqualand_cliff_01.glb) framing hilly/coastal circuits!
  if (cc0.cliff && !isStreetNight && !isLowGfx) {
    const cliffCount = (isMonaco || biome === 'rolling_hills' || biome === 'hills_festival' || isDesert) ? 14 : 8;
    const cNorm = 1.0 / Math.max(0.5, cc0.cliff.size.x, cc0.cliff.size.z);
    const cInst = new THREE.InstancedMesh(cc0.cliff.geometry, cc0.cliff.material, cliffCount);
    let cp = 0;
    for (let attempt = 0; attempt < 900 && cp < cliffCount; attempt++) {
      const wx = cx + (rand() - 0.5) * 1450;
      const wz = cz + (rand() - 0.5) * 1450;
      const d = distanceToCenterline(wx, wz);
      if (d < 85 || d > 540) continue;
      const wy = sampleRenderedTerrainY(wx, wz);
      if (trackDef.demTerrain && wy < 2.0) continue;
      const sx = (26 + rand() * 34) * cNorm;
      const sy = (20 + rand() * 36) * cNorm;
      const sz = (22 + rand() * 30) * cNorm;
      dummy.position.set(wx, wy - 4.0, wz);
      dummy.rotation.set(0, rand() * Math.PI * 2, 0);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      cInst.setMatrixAt(cp++, dummy.matrix);
    }
    if (cp > 0) {
      cInst.count = cp;
      cInst.instanceMatrix.needsUpdate = true;
      trackGroup.add(cInst);
    }
  }

  // --- 7. Real CC0 3D Floodlight Towers & Street Lamps + Batched Glow Points ---
  if (isNight || isStreetNight || isDesert || isMonaco) {
    const mastPositions = [];
    const step = isLowGfx ? 50 : 32;
    for (let i = 0; i < numSamples; i += step) {
      const s = samples[i];
      const side = (i / step) % 2 === 0 ? 1 : -1;
      const p = new THREE.Vector3().copy(s.pos).addScaledVector(s.left, side * (barrierOffset + 2.8));
      if (distanceToCenterline(p.x, p.z) < barrierOffset + 1.5) continue;
      mastPositions.push({ p, yaw: Math.atan2(s.left.x, s.left.z) + (side > 0 ? Math.PI : 0) });
    }
    if (mastPositions.length > 0) {
      const useLamp = isMonaco;
      const poleH = useLamp ? 9.5 : 16.5;
      const glowPts = [];
      if (useLamp && cc0.lamp && !isLowGfx) {
        const mScale = poleH / Math.max(0.15, cc0.lamp.size.y);
        for (const part of (cc0.lamp.parts || [{ geometry: cc0.lamp.geometry, material: cc0.lamp.material }])) {
          const mInst = new THREE.InstancedMesh(part.geometry, part.material, mastPositions.length);
          mastPositions.forEach((mp, idx) => {
            dummy.position.set(mp.p.x, mp.p.y - 0.15, mp.p.z);
            dummy.rotation.set(0, mp.yaw, 0);
            dummy.scale.set(mScale, mScale, mScale);
            dummy.updateMatrix();
            mInst.setMatrixAt(idx, dummy.matrix);
          });
          mInst.instanceMatrix.needsUpdate = true;
          trackGroup.add(mInst);
        }
      } else {
        // Grounded tapered galvanized steel stadium floodlight mast (sunk -1.5m into ground!)
        const mastGeo = new THREE.CylinderGeometry(0.18, 0.36, poleH + 1.5, 7);
        const poleInst = new THREE.InstancedMesh(mastGeo, trussMat, mastPositions.length);
        const barInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.8, 0.28, 0.45), trussMat, mastPositions.length);
        const headInst = new THREE.InstancedMesh(new THREE.BoxGeometry(3.6, 1.05, 0.55), new THREE.MeshBasicMaterial({ color: 0xf8fbff }), mastPositions.length);
        mastPositions.forEach((mp, idx) => {
          dummy.position.set(mp.p.x, mp.p.y + (poleH - 1.5) * 0.5, mp.p.z);
          dummy.rotation.set(0, mp.yaw, 0); dummy.scale.set(1, 1, 1); dummy.updateMatrix();
          poleInst.setMatrixAt(idx, dummy.matrix);
          dummy.position.set(mp.p.x, mp.p.y + poleH - 0.1, mp.p.z); dummy.updateMatrix();
          barInst.setMatrixAt(idx, dummy.matrix);
          dummy.position.set(mp.p.x, mp.p.y + poleH + 0.45, mp.p.z);
          dummy.rotation.set(0.18, mp.yaw, 0); dummy.updateMatrix();
          headInst.setMatrixAt(idx, dummy.matrix);
        });
        poleInst.instanceMatrix.needsUpdate = true;
        barInst.instanceMatrix.needsUpdate = true;
        headInst.instanceMatrix.needsUpdate = true;
        trackGroup.add(poleInst, barInst, headInst);
      }
      mastPositions.forEach((mp, idx) => {
        if (isNight || isDesert || idx % 2 === 0) {
          glowPts.push(mp.p.x, mp.p.y + poleH + 0.4, mp.p.z);
        }
      });
      if (glowPts.length > 0 && (isNight || isDesert || isStreetNight)) {
        const gGeo = new THREE.BufferGeometry();
        gGeo.setAttribute('position', new THREE.Float32BufferAttribute(glowPts, 3));
        const gMat = new THREE.PointsMaterial({
          map: getLampGlowTex(),
          size: isNight ? 19 : 11,
          sizeAttenuation: true,
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        trackGroup.add(new THREE.Points(gGeo, gMat));
      }
    }
  }

  // --- 8. Real CC0 3D City Buildings (Skyscrapers, Riviera Apartments, Luxury Hotels) + ambientCG PBR Facade Towers ---
  if (isStreetNight || isMonaco || isParkLake || biome === 'modern') {
    // Gather clean building positions once, then split across real 3D GLBs & PBR skyscraper towers!
    const bPts = [];
    const targetB = isLowGfx ? 28 : (isStreetNight || isMonaco) ? 90 : 38;
    const minD = (isStreetNight || isMonaco) ? 48 : 175;
    const maxD = (isStreetNight || isMonaco) ? (trackDef.demTerrain ? 480 : 280) : 580;
    for (let attempt = 0; attempt < 4600 && bPts.length < targetB; attempt++) {
      const wx = cx + (rand() - 0.5) * (trackDef.demTerrain ? 1750 : 1420);
      const wz = cz + (rand() - 0.5) * (trackDef.demTerrain ? 1750 : 1420);
      if (wx > 4 && wx < 78 && wz > -145 && wz < 85) continue;
      if (wx < -4 && wx > -72 && wz > -140 && wz < 70) continue;
      const d = distanceToCenterline(wx, wz);
      if (d < minD || d > maxD) continue;
      const wy = sampleRenderedTerrainY(wx, wz);
      if (trackDef.demTerrain && wy < 2.2) continue;
      bPts.push({
        wx, wz, wy,
        w: isMonaco ? 20 + rand() * 20 : 22 + rand() * 30,
        dep: isMonaco ? 18 + rand() * 18 : 22 + rand() * 30,
        h: isMonaco ? 32 + rand() * 44 : 36 + rand() * 94,
        rotY: rand() * Math.PI * 2,
        sink: trackDef.demTerrain ? 16 : 2,
        kind: rand(),
      });
    }

    const heroApartPts = [];
    const heroSkyPts = [];
    const heroHotelPts = [];
    const pbrTowerPts = [];
    bPts.forEach((bp, i) => {
      if (isMonaco && cc0.apartment && heroApartPts.length < 8 && i % 3 !== 2) heroApartPts.push(bp);
      else if (isMonaco && cc0.hotel && heroHotelPts.length < 2 && i % 6 === 2) heroHotelPts.push(bp);
      else if (!isMonaco && cc0.skyscraper && heroSkyPts.length < 10 && i % 2 === 0) heroSkyPts.push(bp);
      else if (!isMonaco && cc0.hotel && heroHotelPts.length < 2 && i % 7 === 1) heroHotelPts.push(bp);
      else pbrTowerPts.push(bp);
    });

    const placeGLBBuildings = (modelObj, list) => {
      if (!modelObj || list.length === 0) return;
      const bx = Math.max(0.2, modelObj.size.x);
      const by = Math.max(0.2, modelObj.size.y);
      const bz = Math.max(0.2, modelObj.size.z);
      for (const part of (modelObj.parts || [{ geometry: modelObj.geometry, material: modelObj.material }])) {
        const inst = new THREE.InstancedMesh(part.geometry, part.material, list.length);
        list.forEach((bp, idx) => {
          dummy.position.set(bp.wx, bp.wy - bp.sink, bp.wz);
          dummy.rotation.set(0, bp.rotY, 0);
          dummy.scale.set(bp.w / bx, bp.h / by, bp.dep / bz);
          dummy.updateMatrix();
          inst.setMatrixAt(idx, dummy.matrix);
        });
        inst.instanceMatrix.needsUpdate = true;
        inst.frustumCulled = true;
        trackGroup.add(inst);
      }
    };

    placeGLBBuildings(cc0.apartment, heroApartPts);
    placeGLBBuildings(cc0.skyscraper, heroSkyPts);
    placeGLBBuildings(cc0.hotel, heroHotelPts);

    if (pbrTowerPts.length > 0) {
      let bMat;
      if (isMonaco) {
        const facadeTex = getMonacoFacadeTex();
        bMat = isLowGfx
          ? new THREE.MeshLambertMaterial({ map: facadeTex })
          : new THREE.MeshStandardMaterial({ map: facadeTex, roughness: 0.74, metalness: 0.08 });
      } else if (isNight || isStreetNight) {
        const fMap = getCachedTex(texLoader, '/textures/pbr/facade015/color.jpg', 1, 2, true, 2);
        const fEmi = getCachedTex(texLoader, '/textures/pbr/facade015/emission.jpg', 1, 2, true, 2);
        const fNor = getCachedTex(texLoader, '/textures/pbr/facade015/normalgl.jpg', 1, 2, false, 1);
        bMat = isLowGfx
          ? new THREE.MeshBasicMaterial({ map: fMap, color: 0xe8f0ff })
          : new THREE.MeshStandardMaterial({ map: fMap, normalMap: fNor, emissiveMap: fEmi, emissive: 0xffe4b5, emissiveIntensity: 0.85, roughness: 0.35, metalness: 0.45 });
      } else {
        const fMap = getCachedTex(texLoader, '/textures/pbr/facade021a/color.jpg', 1, 2, true, 2);
        const fNor = getCachedTex(texLoader, '/textures/pbr/facade021a/normalgl.jpg', 1, 2, false, 1);
        const fMet = getCachedTex(texLoader, '/textures/pbr/facade021a/metalness.jpg', 1, 2, false, 1);
        const fRgh = getCachedTex(texLoader, '/textures/pbr/facade021a/roughness.jpg', 1, 2, false, 1);
        bMat = isLowGfx
          ? new THREE.MeshLambertMaterial({ map: fMap })
          : new THREE.MeshStandardMaterial({ map: fMap, normalMap: fNor, metalnessMap: fMet, roughnessMap: fRgh, roughness: 0.42, metalness: 0.65, envMapIntensity: 1.15 });
      }
      const bGeo = new THREE.BoxGeometry(1, 1, 1);
      const bInst = new THREE.InstancedMesh(bGeo, bMat, pbrTowerPts.length);
      pbrTowerPts.forEach((bp, idx) => {
        dummy.position.set(bp.wx, bp.wy + bp.h * 0.5 - bp.sink, bp.wz);
        dummy.rotation.set(0, bp.rotY, 0);
        dummy.scale.set(bp.w, bp.h, bp.dep);
        dummy.updateMatrix();
        bInst.setMatrixAt(idx, dummy.matrix);
        const shade = isNight ? 0.85 + rand() * 0.25 : 0.88 + rand() * 0.16;
        tint.setRGB(shade, shade, shade * (isNight ? 1.06 : 1.0));
        bInst.setColorAt(idx, tint);
      });
      bInst.instanceMatrix.needsUpdate = true;
      if (bInst.instanceColor) bInst.instanceColor.needsUpdate = true;
      trackGroup.add(bInst);
    }
  }

  // --- 9. Unique Iconic 3D Hero Landmark per circuit (visible straight ahead from start grid in 2 seconds!) ---
  buildTrackLandmark({
    trackGroup, trackDef, samples, numSamples, cx, cz, barrierOffset,
    distanceToCenterline, sampleRenderedTerrainY,
  });

  // --- 10. Continuous Textured & Warmly Lit Monaco Louis II Tunnel (1-draw-call tube + flush ceiling lights!) ---
  if (isMonaco) {
    const tStart = Math.round(numSamples * (trackDef.isOsmReal ? 0.46 : 0.44));
    const tLen = Math.round(numSamples * (trackDef.isOsmReal ? 0.09 : 0.10));
    const archSegs = 14;
    const halfW = barrierOffset + 1.4; // sits cleanly outside track barriers (zero clipping!)
    const wallH = 9.6;

    // Procedural Monaco Louis II concrete panel + safety stripe + ventilation louver texture
    const tc = document.createElement('canvas');
    tc.width = 512; tc.height = 512;
    const tctx = tc.getContext('2d');
    tctx.fillStyle = '#68707c';
    tctx.fillRect(0, 0, 512, 512);
    // Subtle concrete vertical panel joints & grime gradient
    for (let x = 0; x < 512; x += 64) {
      tctx.fillStyle = x % 128 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
      tctx.fillRect(x, 0, 62, 512);
      tctx.fillStyle = 'rgba(20,24,30,0.35)';
      tctx.fillRect(x + 62, 0, 2, 512);
    }
    // Lower light-tiled reflective sidewall bands (both sides: v near 0 and v near 1)
    for (const bandY of [380, 0]) {
      const hBand = bandY === 0 ? 128 : 132;
      tctx.fillStyle = '#9aa3af';
      tctx.fillRect(0, bandY, 512, hBand);
      tctx.fillStyle = '#d97706'; // classic tunnel amber safety reflector strip
      tctx.fillRect(0, bandY === 0 ? 104 : 396, 512, 16);
      tctx.fillStyle = '#e5e7eb';
      for (let x = 16; x < 512; x += 64) {
        tctx.fillRect(x, bandY === 0 ? 108 : 400, 24, 8);
      }
    }
    // Upper acoustic concrete ribs & recessed ceiling glow band (around v = 0.5!)
    tctx.fillStyle = '#4f5763';
    tctx.fillRect(0, 175, 512, 162);
    for (let x = 0; x < 512; x += 32) {
      tctx.fillStyle = 'rgba(0,0,0,0.16)';
      tctx.fillRect(x, 185, 6, 142);
    }
    const wallTex = new THREE.CanvasTexture(tc);
    wallTex.colorSpace = THREE.SRGBColorSpace;
    wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;

    const tPos = [], tNor = [], tUv = [], tIdx = [];
    for (let k = 0; k <= tLen; k++) {
      const s = samples[(tStart + k) % numSamples];
      const u = (k * ds) / 22.0;
      for (let a = 0; a <= archSegs; a++) {
        const frac = a / archSegs;
        const ang = frac * Math.PI; // 0 = left wall base, PI/2 = crown, PI = right wall base
        const lx = Math.cos(ang) * halfW;
        const ly = Math.sin(ang) * wallH - 0.5;
        tPos.push(s.pos.x + s.left.x * lx, s.pos.y + ly, s.pos.z + s.left.z * lx);
        tNor.push(-s.left.x * Math.cos(ang), -Math.sin(ang), -s.left.z * Math.cos(ang));
        tUv.push(u, frac);
      }
      if (k < tLen) {
        const r0 = k * (archSegs + 1);
        const r1 = (k + 1) * (archSegs + 1);
        for (let a = 0; a < archSegs; a++) {
          tIdx.push(r0 + a, r1 + a, r0 + a + 1);
          tIdx.push(r0 + a + 1, r1 + a, r1 + a + 1);
        }
      }
    }
    const tubeGeo = new THREE.BufferGeometry();
    tubeGeo.setAttribute('position', new THREE.Float32BufferAttribute(tPos, 3));
    tubeGeo.setAttribute('normal', new THREE.Float32BufferAttribute(tNor, 3));
    tubeGeo.setAttribute('uv', new THREE.Float32BufferAttribute(tUv, 2));
    tubeGeo.setIndex(tIdx);
    // Balanced warm sodium-lit emissive bounce keeps tunnel bright & richly textured (not washed out or pitch-black!)
    const tubeMat = isLowGfx
      ? new THREE.MeshBasicMaterial({ map: wallTex, color: 0x9aa4b4, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({
          map: wallTex,
          emissiveMap: wallTex,
          emissive: new THREE.Color(0x98a4b5),
          emissiveIntensity: 0.42,
          roughness: 0.80,
          metalness: 0.12,
          side: THREE.DoubleSide,
        });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    tubeMesh.name = 'monaco_louis_ii_tunnel';
    trackGroup.add(tubeMesh);

    // Flush recessed dual ceiling light fixtures (hugs the roof crown tightly — zero floating strip!)
    const ledMat = new THREE.MeshBasicMaterial({ color: 0xfff8e1, fog: false });
    const ledLen = Math.max(4.0, ds * 1.15);
    const ledGeo = new THREE.BoxGeometry(0.95, 0.08, ledLen);
    const ledCount = Math.ceil(tLen / 2) * 2;
    const ledInst = new THREE.InstancedMesh(ledGeo, ledMat, ledCount);
    let lIdx = 0;
    for (let k = 1; k < tLen; k += 2) {
      const s = samples[(tStart + k) % numSamples];
      const yaw = Math.atan2(s.flatTan.x, s.flatTan.z);
      for (const side of [-1, 1]) {
        const ang = Math.PI * 0.5 + side * 0.34;
        const lx = Math.cos(ang) * halfW;
        const ly = Math.sin(ang) * wallH - 0.54;
        dummy.position.set(s.pos.x + s.left.x * lx, s.pos.y + ly, s.pos.z + s.left.z * lx);
        dummy.rotation.set(0, yaw, side * 0.28);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        ledInst.setMatrixAt(lIdx++, dummy.matrix);
      }
    }
    ledInst.count = lIdx;
    ledInst.instanceMatrix.needsUpdate = true;
    trackGroup.add(ledInst);
  }

  // --- 12. Shimmering Infield Lake (Silverstone, Melbourne, Montreal!) ---
  if (isParkLake || trackDef.hasLake) {
    const lakeMat = new THREE.MeshStandardMaterial({
      color: isNight ? 0x163858 : 0x2279a8, roughness: 0.12, metalness: 0.42, envMapIntensity: 1.4,
    });
    const lake = new THREE.Mesh(new THREE.CircleGeometry(isParkLake ? 130 : 64, 24), lakeMat);
    lake.rotation.x = -Math.PI / 2;
    lake.position.set(cx + (isParkLake ? 22 : 12), -1.15, cz);
    trackGroup.add(lake);
  }

  // --- 13. Suzuka Figure-8 Overpass Bridge Support Columns (strictly OUTSIDE lower road!) ---
  if (trackDef.hasBridge) {
    const pMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
    const bridgeIdx = [Math.round(numSamples * 0.56), Math.round(numSamples * 0.59)];
    const colGeo = new THREE.CylinderGeometry(1.1, 1.3, 1.0, 8);
    for (const bi of bridgeIdx) {
      const s = samples[bi % numSamples];
      const h = Math.max(4, s.pos.y + 1.0);
      for (const side of [-1, 1]) {
        const px = s.pos.x + s.left.x * side * 12.2;
        const pz = s.pos.z + s.left.z * side * 12.2;
        if (distanceToCenterline(px, pz) < 10.5) continue;
        const col = new THREE.Mesh(colGeo, pMat);
        col.scale.set(1, h, 1);
        col.position.set(px, s.pos.y - h * 0.5 - 0.15, pz);
        trackGroup.add(col);
      }
    }
  }
}
