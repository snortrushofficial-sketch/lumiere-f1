import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Real CC0 1.0 3D GLB models — Poly Haven (scanned photoreal) & Mint.gg (public domain CC0).
// Full attribution, triangle counts & links live in /ASSETS.md.
const MODEL_FILES = {
  // Existing Poly Haven CC0 1.0 scanned props
  tyre: '/models/cc0_tyre.glb',
  barrier: '/models/cc0_barrier.glb',
  boulder: '/models/cc0_boulder.glb',
  barrel: '/models/cc0_barrel.glb',
  fern: '/models/cc0_fern.glb',
  // New Poly Haven CC0 1.0 cliff scan
  cliff: '/models/cc0_cliff.glb',
  // New Mint.gg CC0 1.0 real 3D architecture, vegetation, marine & trackside models
  pine: '/models/cc0_pine.glb',
  oak: '/models/cc0_oak.glb',
  palm: '/models/cc0_palm.glb',
  bush: '/models/cc0_bush.glb',
  yacht: '/models/cc0_yacht.glb',
  skyscraper: '/models/cc0_skyscraper.glb',
  apartment: '/models/cc0_apartment.glb',
  hotel: '/models/cc0_hotel.glb',
  lamp: '/models/cc0_lamp.glb',
  ferris: '/models/cc0_ferris.glb',
  lighthouse: '/models/cc0_lighthouse.glb',
  grandstand: '/models/cc0_grandstand.glb',
};

const loader = new GLTFLoader();
let cachedModels = null;
let loadPromise = null;

function normalizeGltf(gltfScene, { orientFlat = false, doubleSide = false } = {}) {
  gltfScene.updateMatrixWorld(true);
  const parts = [];
  gltfScene.traverse((obj) => {
    if (obj.isMesh && obj.geometry) {
      const geo = obj.geometry.clone();
      geo.applyMatrix4(obj.matrixWorld);
      const rawMat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      parts.push({ geo, mat: rawMat, name: obj.name });
    }
  });
  if (parts.length === 0) return null;

  // Combined bounding box across all mesh primitives
  const box = new THREE.Box3();
  for (const p of parts) {
    p.geo.computeBoundingBox();
    if (p.geo.boundingBox) box.union(p.geo.boundingBox);
  }
  const size = new THREE.Vector3();
  box.getSize(size);

  // Some scanned tyre meshes stand upright on Z; lay flat on XZ for F1 tyre stacks
  if (orientFlat && size.y > size.z * 1.4 && size.y > size.x * 0.8) {
    box.makeEmpty();
    for (const p of parts) {
      p.geo.rotateX(Math.PI / 2);
      p.geo.computeBoundingBox();
      if (p.geo.boundingBox) box.union(p.geo.boundingBox);
    }
    box.getSize(size);
  }

  const center = new THREE.Vector3();
  box.getCenter(center);
  const dx = -center.x;
  const dy = -box.min.y;
  const dz = -center.z;

  const normalizedParts = parts.map(({ geo, mat, name }) => {
    geo.translate(dx, dy, dz);
    geo.computeBoundingBox();
    geo.computeBoundingSphere();
    if (!geo.attributes.normal) geo.computeVertexNormals();
    geo.userData = { ...(geo.userData || {}), keepGeom: true };

    let finalMat = mat || new THREE.MeshStandardMaterial({ color: 0x808080, roughness: 0.85, metalness: 0.05 });
    if (finalMat.isMeshStandardMaterial) {
      finalMat.envMapIntensity = 0.85;
      if (doubleSide) finalMat.side = THREE.DoubleSide;
      if (finalMat.map) {
        finalMat.map.colorSpace = THREE.SRGBColorSpace;
        finalMat.map.anisotropy = 2;
      }
      finalMat.needsUpdate = true;
    }
    return { geometry: geo, material: finalMat, name };
  });

  return {
    geometry: normalizedParts[0].geometry,
    material: normalizedParts[0].material,
    parts: normalizedParts,
    size,
    rawUrl: normalizedParts[0].name,
  };
}

export async function preloadCC0Models() {
  if (cachedModels) return cachedModels;
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    const out = {};
    const entries = Object.entries(MODEL_FILES);
    // Load in gentle parallel batches so mobile WebView never stalls main thread
    const BATCH = 6;
    for (let i = 0; i < entries.length; i += BATCH) {
      await Promise.all(
        entries.slice(i, i + BATCH).map(async ([key, url]) => {
          try {
            const gltf = await loader.loadAsync(url);
            const item = normalizeGltf(gltf.scene, {
              orientFlat: key === 'tyre',
              doubleSide: key === 'pine' || key === 'oak' || key === 'palm' || key === 'bush' || key === 'fern' || key === 'ferris',
            });
            if (item) out[key] = item;
          } catch (err) {
            console.warn(`CC0 model load skipped (${key}):`, err);
          }
        })
      );
    }
    cachedModels = out;
    return out;
  })();
  return loadPromise;
}

export function getCC0Models() {
  return cachedModels || {};
}
