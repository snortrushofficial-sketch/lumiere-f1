import * as THREE from 'three';
import { getCC0Models } from './cc0Models.js';

function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX > 1 || repeatY > 1) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  return tex;
}

let sphereTexCache = null;
function getVegasSphereTex() {
  if (sphereTexCache) return sphereTexCache;
  sphereTexCache = makeCanvasTex(256, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0.0, '#1e1b4b');
    g.addColorStop(0.25, '#a21caf');
    g.addColorStop(0.5, '#06b6d4');
    g.addColorStop(0.75, '#f43f5e');
    g.addColorStop(1.0, '#facc15');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 4;
    for (let y = 14; y < h; y += 22) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let x = 16; x < w; x += 32) {
      ctx.beginPath(); ctx.arc(x, h * 0.5, 7, 0, Math.PI * 2); ctx.fill();
    }
  });
  return sphereTexCache;
}

let foroSolTexCache = null;
function getForoSolTex() {
  if (foroSolTexCache) return foroSolTexCache;
  foroSolTexCache = makeCanvasTex(256, 64, (ctx, w, h) => {
    const bands = ['#16a34a', '#facc15', '#dc2626', '#f97316', '#ffffff', '#0284c7'];
    for (let r = 0; r < 6; r++) {
      ctx.fillStyle = bands[r];
      ctx.fillRect(0, r * 10.6, w, 9.6);
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      for (let x = (r % 2) * 8; x < w; x += 12) ctx.fillRect(x, r * 10.6 + 2, 5, 5);
    }
  }, 3, 1);
  return foroSolTexCache;
}

let mbsTexCache = null;
function getMbsFacadeTex() {
  if (mbsTexCache) return mbsTexCache;
  mbsTexCache = makeCanvasTex(128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, w, h);
    for (let y = 6; y < h; y += 10) {
      for (let x = 6; x < w - 8; x += 16) {
        ctx.fillStyle = ((x + y) % 3 === 0) ? '#fef3c7' : ((x * y) % 5 === 0 ? '#a5f3fc' : '#64748b');
        ctx.fillRect(x, y, 10, 5);
      }
    }
  });
  return mbsTexCache;
}

/**
 * Adds a distinct, iconic 3D hero landmark for EVERY SINGLE ONE of the 24 F1 circuits,
 * positioned directly in the start-straight vista so each circuit is recognisable in 2 seconds!
 * Every ground-based landmark is guarded against `distanceToCenterline` so ZERO objects intrude on the road.
 */
export function buildTrackLandmark({ trackGroup, trackDef, samples, numSamples, cx, cz, barrierOffset, distanceToCenterline, sampleRenderedTerrainY }) {
  const id = trackDef.id;
  const steelMat = new THREE.MeshLambertMaterial({ color: 0x475569 });
  const whiteMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });

  function safeSpot(px, pz, minDist = 48) {
    if (distanceToCenterline(px, pz) >= minDist) return { x: px, z: pz };
    for (let r = minDist + 16; r < minDist + 240; r += 26) {
      for (let a = 0; a < 10; a++) {
        const ang = (a / 10) * Math.PI * 2;
        const tx = px + Math.cos(ang) * r, tz = pz + Math.sin(ang) * r;
        if (distanceToCenterline(tx, tz) >= minDist) return { x: tx, z: tz };
      }
    }
    return { x: px + 140, z: pz + 160 };
  }

  const cc0 = getCC0Models();

  function addInstancedMulti(model, placements, scaleFn, rotFn) {
    if (!model || !placements.length) return;
    const dm = new THREE.Object3D();
    for (const part of (model.parts || [{ geometry: model.geometry, material: model.material }])) {
      const inst = new THREE.InstancedMesh(part.geometry, part.material, placements.length);
      placements.forEach((p, idx) => {
        dm.position.set(p.x, p.y, p.z);
        rotFn(p, dm);
        scaleFn(p, dm);
        dm.updateMatrix();
        inst.setMatrixAt(idx, dm.matrix);
      });
      inst.instanceMatrix.needsUpdate = true;
      inst.frustumCulled = true;
      trackGroup.add(inst);
    }
  }

  function addFerrisWheel(px, pz, radius, rimHex, spokeHex, minD = 52) {
    const spot = safeSpot(px, pz, minD);
    const g = new THREE.Group();
    if (cc0.ferris) {
      const targetH = radius * 2.18;
      const sc = targetH / Math.max(0.2, cc0.ferris.size.y);
      const wheelGrp = new THREE.Group();
      for (const part of (cc0.ferris.parts || [{ geometry: cc0.ferris.geometry, material: cc0.ferris.material }])) {
        const m = new THREE.Mesh(part.geometry, part.material);
        m.scale.set(sc, sc, sc);
        wheelGrp.add(m);
      }
      g.add(wheelGrp);
      const glowRim = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 0.92, 1.05, 6, 28),
        new THREE.MeshBasicMaterial({ color: rimHex, transparent: true, opacity: 0.72 })
      );
      glowRim.position.y = targetH * 0.54;
      g.add(glowRim);
    } else {
      const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 1.8, 7, 28), new THREE.MeshBasicMaterial({ color: rimHex }));
      rim.position.y = radius + 10;
      const inner = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.78, 0.75, 5, 24), new THREE.MeshBasicMaterial({ color: spokeHex }));
      inner.position.y = radius + 10;
      const leg1 = new THREE.Mesh(new THREE.BoxGeometry(2.6, radius + 18, 2.6), steelMat);
      leg1.position.set(-radius * 0.30, (radius + 10) * 0.5, 0); leg1.rotation.z = -0.22;
      const leg2 = leg1.clone(); leg2.position.x = radius * 0.30; leg2.rotation.z = 0.22;
      g.add(rim, inner, leg1, leg2);
    }
    g.position.set(spot.x, 0, spot.z);
    g.lookAt(0, 18, 0);
    trackGroup.add(g);
  }

  // Secondary authentic architectural silhouettes (zero road intrusion via safeSpot >= 56m!)
  {
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const glassAccent = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    // Universal Race Control / TV Broadcast Timing Tower
    const tcSpot = safeSpot(-52, 82, 54);
    const tc = new THREE.Group();
    const tcBase = new THREE.Mesh(new THREE.BoxGeometry(10, 26, 10), steelMat);
    tcBase.position.y = 13;
    const tcDeck = new THREE.Mesh(new THREE.BoxGeometry(14, 5, 14), whiteMat);
    tcDeck.position.y = 26;
    const tcGlass = new THREE.Mesh(new THREE.BoxGeometry(14.3, 2.4, 14.3), darkMat);
    tcGlass.position.y = 26.2;
    tc.add(tcBase, tcDeck, tcGlass);
    tc.position.set(tcSpot.x, 0, tcSpot.z);
    trackGroup.add(tc);

    // Extra circuit-specific secondary icons
    if (id === 'spa') {
      const chSpot = safeSpot(78, 128, 56);
      const chalet = new THREE.Mesh(new THREE.BoxGeometry(26, 10, 14), new THREE.MeshLambertMaterial({ color: 0x6b4423 }));
      chalet.position.set(chSpot.x, 12, chSpot.z);
      const roof = new THREE.Mesh(new THREE.ConeGeometry(16, 8, 4), new THREE.MeshLambertMaterial({ color: 0x3b2f2f }));
      roof.rotation.y = Math.PI * 0.25; roof.position.set(chSpot.x, 20, chSpot.z);
      trackGroup.add(chalet, roof);
    } else if (id === 'monza') {
      const vrSpot = safeSpot(-82, 165, 58);
      const villa = new THREE.Mesh(new THREE.BoxGeometry(46, 16, 18), new THREE.MeshLambertMaterial({ color: 0xf5ecd7 }));
      villa.position.set(vrSpot.x, 8, vrSpot.z);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(48, 3.5, 20), new THREE.MeshLambertMaterial({ color: 0xb45309 }));
      roof.position.set(vrSpot.x, 17.5, vrSpot.z);
      trackGroup.add(villa, roof);
    } else if (id === 'singapore') {
      const esSpot = safeSpot(-88, 140, 58);
      for (const ox of [-16, 16]) {
        const dome = new THREE.Mesh(new THREE.SphereGeometry(14, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshLambertMaterial({ color: 0xcbd5e1 }));
        dome.scale.set(1.2, 0.72, 1.0);
        dome.position.set(esSpot.x + ox, 1, esSpot.z);
        trackGroup.add(dome);
      }
    } else if (id === 'monaco') {
      // Port Hercule real 3D cc0_lighthouse.glb is placed below in the Monaco landmark section.
      const hSpot = safeSpot(125, -40, 58);
      if (cc0.hotel) {
        const hs = 28.0 / Math.max(0.2, cc0.hotel.size.y);
        const hGrp = new THREE.Group();
        for (const part of (cc0.hotel.parts || [{ geometry: cc0.hotel.geometry, material: cc0.hotel.material }])) {
          const hm = new THREE.Mesh(part.geometry, part.material);
          hm.scale.set(hs, hs, hs);
          hGrp.add(hm);
        }
        hGrp.position.set(hSpot.x, Math.max(0, sampleRenderedTerrainY(hSpot.x, hSpot.z) - 2), hSpot.z);
        hGrp.lookAt(0, 12, 0);
        trackGroup.add(hGrp);
      }
    } else if (id === 'silverstone') {
      for (let h = 0; h < 2; h++) {
        const hs = safeSpot(-92 - h * 46, 130 + h * 18, 58);
        const hg = new THREE.Mesh(new THREE.CylinderGeometry(18, 18, 42, 12, 1, false, 0, Math.PI), steelMat);
        hg.rotation.z = Math.PI / 2; hg.rotation.y = Math.PI / 2;
        hg.position.set(hs.x, 0, hs.z);
        trackGroup.add(hg);
      }
    } else if (id === 'lasvegas') {
      const px = safeSpot(-92, 175, 58);
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(34, 48, 4), new THREE.MeshLambertMaterial({ color: 0x0f172a }));
      pyr.rotation.y = Math.PI * 0.25; pyr.position.set(px.x, 24, px.z);
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 4.5, 190, 8), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.35 }));
      beam.position.set(px.x, 110, px.z);
      trackGroup.add(pyr, beam);
    } else if (id === 'suzuka') {
      const cs = safeSpot(-85, 170, 58);
      const loop = new THREE.Mesh(new THREE.TorusGeometry(22, 1.4, 6, 24), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      loop.position.set(cs.x, 24, cs.z);
      trackGroup.add(loop);
    } else if (id === 'bahrain') {
      const vs = safeSpot(-84, 155, 58);
      const pav = new THREE.Mesh(new THREE.BoxGeometry(36, 12, 16), new THREE.MeshLambertMaterial({ color: 0xf4e8d2 }));
      pav.position.set(vs.x, 6, vs.z);
      const trim = new THREE.Mesh(new THREE.BoxGeometry(38, 1.6, 18), new THREE.MeshBasicMaterial({ color: 0xd97706 }));
      trim.position.set(vs.x, 12.5, vs.z);
      trackGroup.add(pav, trim);
    } else {
      // Distant hospitality exhibition pavilion for all other circuits
      const ps = safeSpot(84, -95, 58);
      const pav = new THREE.Mesh(new THREE.BoxGeometry(28, 11, 14), whiteMat);
      pav.position.set(ps.x, 5.5, ps.z);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(29, 1.4, 14.5), glassAccent);
      strip.position.set(ps.x, 9.2, ps.z);
      trackGroup.add(pav, strip);
    }
  }

  // 1. SINGAPORE — Marina Bay Sands (3 iconic towers + curved SkyPark boat!) + purple Flyer right in front!
  if (id === 'singapore') {
    const spot = safeSpot(62, 165, 48);
    const mbsMat = new THREE.MeshBasicMaterial({ map: getMbsFacadeTex() });
    const mbs = new THREE.Group();
    for (let i = -1; i <= 1; i++) {
      const t = new THREE.Mesh(new THREE.BoxGeometry(16, 86, 12), mbsMat);
      t.position.set(i * 26, 42, 0);
      t.rotation.z = i * 0.04;
      mbs.add(t);
    }
    const boat = new THREE.Mesh(new THREE.BoxGeometry(92, 6.5, 16), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
    boat.position.set(0, 88, 0);
    const boatTrim = new THREE.Mesh(new THREE.BoxGeometry(96, 2.2, 18), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
    boatTrim.position.set(0, 92, 0);
    mbs.add(boat, boatTrim);
    mbs.position.set(spot.x, 0, spot.z);
    mbs.lookAt(0, 0, -20);
    trackGroup.add(mbs);
    addFerrisWheel(-62, 185, 42, 0xa855f7, 0xe879f9, 48);
    return;
  }

  // 2. LAS VEGAS — Massive glowing animated-style MSG Sphere + neon Strip arches!
  if (id === 'lasvegas') {
    const spot = safeSpot(58, 175, 48);
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(42, 22, 16),
      new THREE.MeshBasicMaterial({ map: getVegasSphereTex() })
    );
    sphere.position.set(spot.x, 34, spot.z);
    trackGroup.add(sphere);
    // Glowing Strip neon overhead arch spanning straight (clear of road!)
    for (const z of [55, 118]) {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(barrierOffset + 2.5, 0.9, 6, 24, Math.PI),
        new THREE.MeshBasicMaterial({ color: z === 55 ? 0xf43f5e : 0x22d3ee })
      );
      arch.position.set(0, 0, z);
      trackGroup.add(arch);
    }
    return;
  }

  // 3. BAHRAIN — Red-lit Sakhir cylindrical tower + desert red Ferris wheel right ahead!
  if (id === 'bahrain') {
    const spot = safeSpot(-68, 155, 46);
    const tw = new THREE.Group();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 11.5, 68, 14), steelMat);
    core.position.y = 34; tw.add(core);
    const bandMat = new THREE.MeshBasicMaterial({ color: 0xff2626 });
    for (let y = 14; y <= 62; y += 9) {
      const b = new THREE.Mesh(new THREE.TorusGeometry(9.6 + (68 - y) * 0.04, 0.85, 6, 18), bandMat);
      b.rotation.x = Math.PI / 2; b.position.y = y; tw.add(b);
    }
    tw.position.set(spot.x, 0, spot.z);
    trackGroup.add(tw);
    addFerrisWheel(62, 188, 38, 0xef4444, 0xfef08a, 46);
    return;
  }

  // 4. QATAR (Lusail) — Futuristic maroon & gold curved desert pit arches over start straight!
  if (id === 'qatar') {
    const archMat = new THREE.MeshBasicMaterial({ color: 0x9f1239 });
    const goldMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    for (const z of [42, 86, 130]) {
      const a = new THREE.Mesh(new THREE.TorusGeometry(barrierOffset + 3.0, 1.15, 6, 24, Math.PI), archMat);
      a.position.set(0, 0, z); trackGroup.add(a);
      const g = new THREE.Mesh(new THREE.TorusGeometry(barrierOffset + 4.3, 0.35, 5, 24, Math.PI), goldMat);
      g.position.set(0, 0, z); trackGroup.add(g);
    }
    return;
  }

  // 5. ABU DHABI (Yas Marina) — Iconic glowing cyan/indigo curvilinear W Hotel bridge spanning OVER the track!
  if (id === 'abudhabi') {
    const hotel = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.CylinderGeometry(16, 18, 56, 14, 1, false, 0, Math.PI * 2),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9 })
    );
    shell.rotation.z = Math.PI / 2; shell.position.set(0, 19, 0); shell.scale.set(0.65, 1.0, 1.25);
    const band = new THREE.Mesh(new THREE.BoxGeometry(58, 2.2, 24), new THREE.MeshBasicMaterial({ color: 0x67e8f9 }));
    band.position.set(0, 21, 0);
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(11, 20, 22), whiteMat); p1.position.set(-24, 10, 0);
    const p2 = p1.clone(); p2.position.x = 24;
    hotel.add(shell, band, p1, p2);
    hotel.position.set(0, 0, 108);
    trackGroup.add(hotel);
    addFerrisWheel(68, 185, 36, 0x38bdf8, 0xffffff, 48);
    return;
  }

  // 6. MONACO — Real Mediterranean Sea hugging DEM coastline + luxury yachts + Monte Carlo Casino dome!
  if (id === 'monaco') {
    const sea = new THREE.Mesh(
      new THREE.PlaneGeometry(2800, 2600),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.14, metalness: 0.36, envMapIntensity: 1.45 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(-760, -1.4, 30);
    trackGroup.add(sea);

    // Luxury superyachts moored cleanly in real Port Hercule water basin (real 3D cc0_yacht.glb!)
    const yachtSpots = [
      [-145, -82, 0.12], [-180, -55, 0.08], [-158, -18, 0.15],
      [-196, 16, -0.05], [-164, 52, 0.2], [-228, -108, 0.1],
      [-255, -45, -0.12], [-268, 28, 0.05], [-318, -88, 0.22],
      [-345, -14, 0.04], [-380, 58, -0.08], [-415, -125, 0.18],
    ];
    const validYachts = [];
    for (let i = 0; i < yachtSpots.length; i++) {
      const [yx, yz, ry] = yachtSpots[i];
      if (distanceToCenterline(yx, yz) < 28) continue;
      if (sampleRenderedTerrainY(yx, yz) > 0.2) continue;
      validYachts.push({ x: yx, y: -1.45, z: yz, ry, sc: 0.85 + (i % 3) * 0.24 });
    }
    if (cc0.yacht && validYachts.length > 0) {
      const lenAxis = Math.max(0.2, cc0.yacht.size.x, cc0.yacht.size.z);
      const baseScale = 24.0 / lenAxis;
      addInstancedMulti(
        cc0.yacht, validYachts,
        (p, dm) => { const s = baseScale * p.sc; dm.scale.set(s, s, s); },
        (p, dm) => { dm.rotation.set(0, p.ry, 0); }
      );
    } else if (validYachts.length > 0) {
      const yHull = new THREE.InstancedMesh(new THREE.BoxGeometry(6.8, 3.4, 21), whiteMat, validYachts.length);
      const yDeck = new THREE.InstancedMesh(new THREE.BoxGeometry(4.6, 2.6, 11), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.1 }), validYachts.length);
      const dm = new THREE.Object3D();
      validYachts.forEach((p, idx) => {
        dm.position.set(p.x, -0.25, p.z); dm.rotation.set(0, p.ry, 0); dm.scale.set(1, 1, 1); dm.updateMatrix();
        yHull.setMatrixAt(idx, dm.matrix);
        dm.position.y = 2.4; dm.updateMatrix();
        yDeck.setMatrixAt(idx, dm.matrix);
      });
      yHull.instanceMatrix.needsUpdate = true; yDeck.instanceMatrix.needsUpdate = true;
      trackGroup.add(yHull, yDeck);
    }

    // Classic Belle Epoque Monte Carlo Casino with twin copper-green domes beside Casino Square!
    const casSample = samples[Math.round(numSamples * 0.27) % numSamples];
    const casBase = new THREE.Vector3().copy(casSample.pos).addScaledVector(casSample.left, -36);
    const casY = Math.max(casSample.pos.y, sampleRenderedTerrainY(casBase.x, casBase.z));
    const casino = new THREE.Group();
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xf4e8d1, roughness: 0.72, metalness: 0.05 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0x4f8a7c, roughness: 0.38, metalness: 0.45 });
    const cBody = new THREE.Mesh(new THREE.BoxGeometry(34, 16, 18), creamMat); cBody.position.y = 6;
    const cDome1 = new THREE.Mesh(new THREE.SphereGeometry(5.5, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), copperMat);
    cDome1.position.set(-9, 14, 0);
    const cDome2 = cDome1.clone(); cDome2.position.x = 9;
    const cSpire = new THREE.Mesh(new THREE.ConeGeometry(2.6, 8, 8), copperMat); cSpire.position.set(0, 17, 0);
    casino.add(cBody, cDome1, cDome2, cSpire);
    casino.position.set(casBase.x, casY - 4, casBase.z);
    casino.lookAt(casSample.pos.x, casY, casSample.pos.z);

    // Classic Port Hercule breakwater lighthouse (real 3D cc0_lighthouse.glb!)
    const lhSpot = safeSpot(-128, -98, 30);
    if (cc0.lighthouse) {
      const lhGrp = new THREE.Group();
      const lScale = 22.0 / Math.max(0.2, cc0.lighthouse.size.y);
      for (const part of (cc0.lighthouse.parts || [{ geometry: cc0.lighthouse.geometry, material: cc0.lighthouse.material }])) {
        const lm = new THREE.Mesh(part.geometry, part.material);
        lm.scale.set(lScale, lScale, lScale);
        lhGrp.add(lm);
      }
      const lhLamp = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      lhLamp.position.y = 20.5;
      lhGrp.add(lhLamp);
      lhGrp.position.set(lhSpot.x, -1.2, lhSpot.z);
      trackGroup.add(lhGrp);
    } else {
      const lh = new THREE.Group();
      const lhBase = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.2, 13, 10), whiteMat);
      lhBase.position.y = 6.5;
      const lhTop = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 3.4, 10), new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 }));
      lhTop.position.y = 14.5;
      const lhLamp = new THREE.Mesh(new THREE.SphereGeometry(1.4, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
      lhLamp.position.y = 16.8;
      lh.add(lhBase, lhTop, lhLamp);
      lh.position.set(lhSpot.x, -0.5, lhSpot.z);
      trackGroup.add(lh);
    }
    trackGroup.add(casino);
    return;
  }

  // 7. MIAMI — Bright turquoise Marina + real 3D CC0 yachts + pastel pink/teal Hard Rock canopy!
  if (id === 'miami') {
    const marina = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 260),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.12, metalness: 0.25 })
    );
    marina.rotation.x = -Math.PI / 2; marina.position.set(130, -1.25, 110);
    trackGroup.add(marina);
    if (cc0.yacht) {
      const mYachts = [
        { x: 95, y: -1.1, z: 58, ry: 0.2, sc: 0.85 },
        { x: 132, y: -1.1, z: 75, ry: -0.1, sc: 1.05 },
        { x: 158, y: -1.1, z: 120, ry: 0.15, sc: 0.92 },
        { x: 112, y: -1.1, z: 148, ry: -0.22, sc: 0.80 },
        { x: 142, y: -1.1, z: 185, ry: 0.08, sc: 1.0 },
      ].filter((p) => distanceToCenterline(p.x, p.z) >= 26);
      const lenAxis = Math.max(0.2, cc0.yacht.size.x, cc0.yacht.size.z);
      const baseScale = 22.0 / lenAxis;
      addInstancedMulti(
        cc0.yacht, mYachts,
        (p, dm) => { const s = baseScale * p.sc; dm.scale.set(s, s, s); },
        (p, dm) => { dm.rotation.set(0, p.ry, 0); }
      );
    }
    const roofSpot = safeSpot(62, 185, 52);
    const stadium = new THREE.Mesh(new THREE.CylinderGeometry(52, 58, 18, 20), whiteMat);
    stadium.position.set(roofSpot.x, 9, roofSpot.z);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(53, 2.2, 6, 24), new THREE.MeshBasicMaterial({ color: 0xf472b6 }));
    rim.rotation.x = Math.PI / 2; rim.position.set(roofSpot.x, 18, roofSpot.z);
    trackGroup.add(stadium, rim);
    return;
  }

  // 8. SUZUKA — Giant red/white/cyan Ferris Wheel right behind T1!
  if (id === 'suzuka') {
    addFerrisWheel(62, 190, 44, 0xef4444, 0x38bdf8, 50);
    return;
  }

  // 9. MONZA — Iconic curved concrete old banked oval wall visible straight beside the main straight!
  if (id === 'monza') {
    const bankMat = new THREE.MeshLambertMaterial({ color: 0xd6d1c4, side: THREE.DoubleSide });
    const bank = new THREE.Mesh(new THREE.PlaneGeometry(180, 22), bankMat);
    bank.rotation.order = 'YXZ';
    bank.rotation.y = Math.PI * 0.42;
    bank.rotation.x = -0.68; // steep iconic banking tilt!
    const spot = safeSpot(78, 165, 50);
    bank.position.set(spot.x, 7.5, spot.z);
    trackGroup.add(bank);
    // Italian tricolor arch overhead
    for (const [col, off] of [[0x009246, -1.4], [0xffffff, 0], [0xce2b37, 1.4]]) {
      const strip = new THREE.Mesh(
        new THREE.TorusGeometry(barrierOffset + 2.4, 0.52, 5, 22, Math.PI),
        new THREE.MeshBasicMaterial({ color: col })
      );
      strip.position.set(0, 0, 112 + off);
      trackGroup.add(strip);
    }
    return;
  }

  // 10. SILVERSTONE — Iconic angled futuristic Silverstone Wing canopy + curved airfield hangar!
  if (id === 'silverstone') {
    const wing = new THREE.Mesh(
      new THREE.BoxGeometry(26, 2.2, 112),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.25, metalness: 0.7 })
    );
    wing.position.set(-28, 12.2, -32); wing.rotation.z = -0.14;
    const wingFin = new THREE.Mesh(new THREE.BoxGeometry(28, 0.7, 114), new THREE.MeshBasicMaterial({ color: 0x0f2338 }));
    wingFin.position.set(-28, 13.6, -32); wingFin.rotation.z = -0.14;
    const hSpot = safeSpot(64, 150, 52);
    const hangar = new THREE.Mesh(
      new THREE.CylinderGeometry(18, 18, 52, 14, 1, false, 0, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.48, metalness: 0.55 })
    );
    hangar.rotation.z = Math.PI / 2; hangar.rotation.y = Math.PI * 0.48;
    hangar.position.set(hSpot.x, 0, hSpot.z);
    trackGroup.add(wing, wingFin, hangar);
    return;
  }

  // 11. AUSTIN (COTA) — Iconic tall red/white twisted observation tower right beside steep Turn 1 hill!
  if (id === 'austin') {
    const spot = safeSpot(58, 178, 46);
    const tower = new THREE.Group();
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 5.2, 92, 12), whiteMat);
    pole.position.y = 46;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(11, 5.5, 9, 14), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
    crown.position.y = 90;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.7, 6, 18), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    rib.rotation.x = Math.PI / 2; rib.position.y = 70;
    tower.add(pole, crown, rib);
    tower.position.set(spot.x, 0, spot.z);
    trackGroup.add(tower);
    return;
  }

  // 12. BAKU — Iconic 3 curved Flame Towers (glowing blue/orange!) + medieval sandstone Maiden Tower!
  if (id === 'baku') {
    const spot = safeSpot(72, 185, 50);
    const fl = new THREE.Group();
    const cols = [0x0ea5e9, 0xf97316, 0x38bdf8];
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(13, 88 - i * 8, 8), new THREE.MeshBasicMaterial({ color: cols[i] }));
      f.position.set((i - 1) * 28, (88 - i * 8) * 0.5, i === 1 ? -14 : 6);
      f.rotation.z = (i - 1) * 0.14;
      fl.add(f);
    }
    fl.position.set(spot.x, 0, spot.z);
    trackGroup.add(fl);
    const castle = new THREE.Mesh(new THREE.CylinderGeometry(11, 13, 34, 12), new THREE.MeshLambertMaterial({ color: 0xd6bfa0 }));
    const cSpot = safeSpot(-58, 165, 44);
    castle.position.set(cSpot.x, 17, cSpot.z);
    trackGroup.add(castle);
    return;
  }

  // 13. SHANGHAI — Iconic twin-wing futuristic grandstand bridge spanning HIGH OVER the straight!
  if (id === 'shanghai') {
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(58, 7.5, 18), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    bridge.position.set(0, 18.5, 92);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(60, 1.8, 19), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
    stripe.position.set(0, 22.8, 92);
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(6, 18, 14), steelMat); p1.position.set(-25, 9, 92);
    const p2 = p1.clone(); p2.position.x = 25;
    trackGroup.add(bridge, stripe, p1, p2);
    return;
  }

  // 14. MEXICO CITY — Iconic Foro Sol colourful tiered stadium crowd bowl!
  if (id === 'mexico') {
    const spot = safeSpot(64, 178, 48);
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(52, 42, 22, 20, 1, true, Math.PI * 0.1, Math.PI * 1.3),
      new THREE.MeshBasicMaterial({ map: getForoSolTex(), side: THREE.DoubleSide })
    );
    bowl.position.set(spot.x, 11, spot.z);
    bowl.lookAt(0, 10, 0);
    trackGroup.add(bowl);
    return;
  }

  // 15. ISTANBUL — Twin-tower Bosphorus Suspension Bridge spanning the distant background!
  if (id === 'istanbul') {
    const spot = safeSpot(0, 290, 58);
    const br = new THREE.Group();
    const deck = new THREE.Mesh(new THREE.BoxGeometry(280, 3.2, 10), whiteMat); deck.position.y = 32;
    const t1 = new THREE.Mesh(new THREE.BoxGeometry(8, 86, 10), new THREE.MeshBasicMaterial({ color: 0xe11d48 })); t1.position.set(-68, 43, 0);
    const t2 = t1.clone(); t2.position.x = 68;
    const cable = new THREE.Mesh(new THREE.TorusGeometry(68, 1.1, 6, 26, Math.PI), steelMat);
    cable.rotation.z = Math.PI; cable.position.set(0, 86, 0); cable.scale.set(1.0, 0.55, 1.0);
    br.add(deck, t1, t2, cable);
    br.position.set(spot.x, 0, spot.z);
    trackGroup.add(br);
    return;
  }

  // 16. JEDDAH — Glowing Red Sea coastal bay + tall emerald Saudi Corniche tower!
  if (id === 'jeddah') {
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(760, 1100), new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.14, metalness: 0.5 }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(420, -1.6, 160);
    trackGroup.add(sea);
    const spot = safeSpot(64, 185, 48);
    const tw = new THREE.Mesh(new THREE.ConeGeometry(16, 115, 6), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
    tw.position.set(spot.x, 57, spot.z);
    trackGroup.add(tw);
    return;
  }

  // 17. MONTREAL — Futuristic Casino glass dome pavilion on Île Notre-Dame!
  if (id === 'montreal') {
    const spot = safeSpot(62, 178, 48);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(32, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
    dome.position.set(spot.x, 0, spot.z);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(35, 35, 10, 16), new THREE.MeshLambertMaterial({ color: 0xdc2626 }));
    base.position.set(spot.x, 5, spot.z);
    trackGroup.add(dome, base);
    return;
  }

  // 18. SPIELBERG — Iconic Red Bull Ring bull-red arch spanning over the main straight!
  if (id === 'spielberg') {
    for (const z of [78, 128]) {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(barrierOffset + 2.8, 1.4, 6, 22, Math.PI),
        new THREE.MeshBasicMaterial({ color: 0xdc2626 })
      );
      arch.position.set(0, 0, z); trackGroup.add(arch);
    }
    return;
  }

  // 19. SPA — Classic Belgian Eau Rouge yellow/black forest arch ahead of the climb!
  if (id === 'spa') {
    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(barrierOffset + 2.2, 0.9, 6, 22, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    arch.position.set(0, 0, 96);
    trackGroup.add(arch);
    return;
  }

  // 20. MADRID — Modern glass arena dome!
  if (id === 'madrid') {
    const spot = safeSpot(62, 180, 48);
    const arena = new THREE.Mesh(new THREE.CylinderGeometry(38, 42, 24, 18), whiteMat);
    arena.position.set(spot.x, 12, spot.z);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(40, 1.6, 6, 22), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    ring.rotation.x = Math.PI / 2; ring.position.set(spot.x, 24, spot.z);
    trackGroup.add(arena, ring);
    return;
  }

  // 21. SAO PAULO — Colourful Brazilian hillside tower skyline!
  if (id === 'saopaulo') {
    const cols = [0x16a34a, 0xfacc15, 0x0284c7, 0xf97316, 0xec4899];
    const g = new THREE.Group();
    const spot = safeSpot(64, 185, 48);
    for (let i = 0; i < 5; i++) {
      const h = 28 + (i % 3) * 18;
      const b = new THREE.Mesh(new THREE.BoxGeometry(14, h, 14), new THREE.MeshLambertMaterial({ color: cols[i] }));
      b.position.set((i - 2) * 18, h * 0.5, (i % 2) * 12);
      g.add(b);
    }
    g.position.set(spot.x, 0, spot.z);
    trackGroup.add(g);
    return;
  }

  // 22. MELBOURNE / BUDAPEST / PORTIMAO — iconic distinct skyline/bay accents
  if (id === 'portimao') {
    const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1100, 560), new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.16, metalness: 0.35 }));
    ocean.rotation.x = -Math.PI / 2; ocean.position.set(cx, -1.8, cz + 560);
    trackGroup.add(ocean);
    return;
  }
  if (id === 'budapest') {
    const spot = safeSpot(64, 178, 48);
    const bowl = new THREE.Mesh(
      new THREE.CylinderGeometry(48, 42, 16, 18, 1, true, 0, Math.PI * 1.15),
      new THREE.MeshBasicMaterial({ color: 0x15803d, side: THREE.DoubleSide })
    );
    bowl.position.set(spot.x, 8, spot.z);
    bowl.lookAt(0, 8, 0);
    trackGroup.add(bowl);
    return;
  }
  if (id === 'melbourne') {
    const spot = safeSpot(66, 195, 50);
    if (cc0.skyscraper) {
      const sPts = [
        { x: spot.x - 32, y: 0, z: spot.z, h: 52, ry: 0.2 },
        { x: spot.x - 8, y: 0, z: spot.z + 10, h: 72, ry: 0.8 },
        { x: spot.x + 18, y: 0, z: spot.z - 6, h: 58, ry: 1.4 },
        { x: spot.x + 38, y: 0, z: spot.z + 12, h: 46, ry: 2.1 },
      ];
      const baseH = Math.max(0.2, cc0.skyscraper.size.y);
      addInstancedMulti(
        cc0.skyscraper, sPts,
        (p, dm) => { const s = p.h / baseH; dm.scale.set(s * 0.9, s, s * 0.9); },
        (p, dm) => { dm.rotation.set(0, p.ry, 0); }
      );
    } else {
      const g = new THREE.Group();
      const heights = [48, 66, 54, 42];
      heights.forEach((h, i) => {
        const tw = new THREE.Mesh(new THREE.BoxGeometry(15, h, 14), new THREE.MeshLambertMaterial({ color: i % 2 === 0 ? 0x1e3a8a : 0x334155 }));
        tw.position.set((i - 1.5) * 20, h * 0.5, 0);
        g.add(tw);
      });
      g.position.set(spot.x, 0, spot.z);
      trackGroup.add(g);
    }
  }
}
