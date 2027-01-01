import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// Real Poly Haven CC0 1.0 scanned 3D GLB models (optimized mobile meshes + embedded 512px PBR maps)
// Credits:
//   old_tyre                 -> https://polyhaven.com/a/old_tyre (CC0 1.0)
//   concrete_road_barrier_02 -> https://polyhaven.com/a/concrete_road_barrier_02 (CC0 1.0)
//   rock_07                  -> https://polyhaven.com/a/rock_07 (CC0 1.0)
//   Barrel_01                -> https://polyhaven.com/a/Barrel_01 (CC0 1.0)
//   fern_02                  -> https://polyhaven.com/a/fern_02 (CC0 1.0)
const MODEL_FILES = {
  tyre: '/models/cc0_tyre.glb',
  barrier: '/models/cc0_barrier.glb',
  boulder: '/models/cc0_boulder.glb',
  barrel: '/models/cc0_barrel.glb',
  fern: '/models/cc0_fern.glb',
};

const loader = new GLTFLoader();
let cachedModels = null;
let loadPromise = null;

function extractNormalizedMesh(gltfScene, orientFlat = false) {
  let target = null;
  gltfScene.traverse((obj) => {
    if (!target && obj.isMesh && obj.geometry) target = obj;
  });
  if (!target) return null;

  const geo = target.geometry.clone();
  target.updateWorldMatrix(true, false);
  geo.applyMatrix4(target.matrixWorld);
  // Some scanned tyre meshes stand upright on Z; lay tyre flat on XZ for real F1 tyre stacks
  if (orientFlat) {
    geo.computeBoundingBox();
    const s = new THREE.Vector3();
    geo.boundingBox.getSize(s);
    if (s.y > s.z * 1.4 && s.y > s.x * 0.8) {
      geo.rotateX(Math.PI / 2);
    }
  }
  geo.computeBoundingBox();
  const box = geo.boundingBox;
  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);
  // Center X/Z and place bottom cleanly at y = 0
  geo.translate(-center.x, -box.min.y, -center.z);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();

  const mat = Array.isArray(target.material) ? target.material[0] : target.material;
  if (mat && mat.isMeshStandardMaterial) {
    mat.envMapIntensity = 0.82;
    mat.needsUpdate = true;
  }
  return {
    geometry: geo,
    material: mat || new THREE.MeshStandardMaterial({ color: 0x808080, roughness: 0.85, metalness: 0.05 }),
    size,
    rawUrl: target.name,
  };
}

export async function preloadCC0Models() {
  if (cachedModels) return cachedModels;
  if (loadPromise) return loadPromise;
  loadPromise = (async () => {
    const out = {};
    await Promise.all(
      Object.entries(MODEL_FILES).map(async ([key, url]) => {
        try {
          const gltf = await loader.loadAsync(url);
          const item = extractNormalizedMesh(gltf.scene, key === 'tyre');
          if (item) {
            item.geometry.userData = { ...(item.geometry.userData || {}), keepGeom: true };
            out[key] = item;
          }
        } catch (err) {
          console.warn(`CC0 model load skipped (${key}):`, err);
        }
      })
    );
    cachedModels = out;
    return out;
  })();
  return loadPromise;
}

export function getCC0Models() {
  return cachedModels || {};
}
