# LUMIERE — Mobile F1 Racing Game (PBR + HDRI Build)

A photorealism-upgraded mobile F1 racing game built with **Vite**, **Three.js**, **real Poly Haven CC0 HDRIs**, **full PBR (`diff + nor + rough`) materials**, **post-processing (`UnrealBloomPass` + `FXAA` + colour grading + vignette)**, and an offline **Android WebView APK**.

> **Download latest APK directly:** [`releases/lumiere-pbr-debug.apk`](releases/lumiere-pbr-debug.apk) (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 4 HDRIs, 21 PBR maps, 3D car LODs, and 3 circuits bundled inside). Previous builds remain intact in `releases/` (including the leaner `releases/lumiere-master-debug.apk` if you want maximum raw FPS).

---

## What Was Upgraded in the PBR + HDRI Build
1. **Real Poly Haven CC0 HDRI Skies & Car Reflections (`public/hdris/`):**
   - `sunny.hdr` (`kloofendal_48d_partly_cloudy_puresky`)
   - `cloudy.hdr` (`overcast_soil_puresky`)
   - `sunset.hdr` (`qwantani_sunset_puresky`)
   - `rain.hdr` (`approaching_storm`)
   - Loaded via `RGBELoader` + `PMREMGenerator` and used as **both** `scene.background` (real cloudy skies) **and** `scene.environment` (crisp HDRI reflections on clearcoat car paint, glass mirrors, metallic rims, Armco steel, and wet tarmac).
2. **Real Poly Haven CC0 PBR Materials (`diff + nor_gl + rough`, compressed to `512px` normal/roughness for mobile VRAM):**
   - Asphalt (`asphalt_02` — realistic cracks, grain, wet low-roughness `0.16` mirror sheen in Rain)
   - Grass (`leafy_grass`)
   - Canyon/mountain hills (`cliff_side` on Circuit du Soleil + `aerial_grass_rock` on Verde/Silvercrest, taller dramatic hazy peaks)
   - Gravel runoff (`gravel_road`)
   - Concrete pit building & grandstand (`concrete`)
   - Corrugated metallic Armco barriers (`corrugated_iron`)
   - Red-white FIA kerbs (`kerb_red_white` + derived concrete `nor`/`rough`)
3. **Detailed Clearcoat F1 Car & Instanced AI Fleet:**
   - Player car uses `MeshPhysicalMaterial` clearcoat paint (`clearcoat: 1.0`, `clearcoatRoughness: 0.08`, `envMapIntensity: 1.55`), metallic gunmetal hubs, glass mirrors, and grooved tyre-tread normal map (`tyre_nor.jpg`).
   - All 11 AI cars remain instanced in `5` draw calls with glossy `MeshPhysicalMaterial` clearcoat reflections.
   - Thin matte dark-carbon Halo, thin centre pillar, steering wheel + animated hands, exact `state.frontWheelAngle` front-tyre sync.
4. **Post-Processing (`EffectComposer`, Standard mode; bypassed in Low GFX for max speed):**
   - `RenderPass` → `UnrealBloomPass` (subtle `0.14` glint) → `OutputPass` (`ACESFilmicToneMapping` + linear→sRGB) → `FXAAShader` → warm filmic colour grading & soft corner vignette.
5. **Dense Photo-Textured Vegetation (`2` `InstancedMesh` draw calls):**
   - `160` pine/cypress/oak trees (`65` Low) + `220` scattered roadside sage bushes (`80` Low), strictly grounded using bilinear terrain-mesh height interpolation.

*(Also retained from Master: animated black/white/red loading screen, separate Track Select / Race Setup / Settings / Pause / Results screens, FPS toggle, complete Web Audio synth with tyre screech/wind/countdown beeps, `41.3°` / `66.7 ms` steering, fair 12-car `315 km/h` cap, two-sided overtaking & defending AI, exact live minimap.)*

---

## Honest Trade-Offs & Notes
- **KTX2 encoder unavailable:** `toktx`/`basisu` are not installed in this VM, so PBR maps are shipped as mipmapped compressed JPEGs (`1024px` hero diffuse, `512px` normal/roughness — `2.0 MB` total) + `1k .hdr` files (`5.1 MB` total).
- **VM FPS vs Moto G45 FPS:** Headless Chromium uses **SwiftShader CPU WebGL** (`~20–22 FPS` ceiling, zero hardware GPU). Real **Moto G45 (Adreno 619)** FPS with **Standard (PBR + HDRI + Bloom + FXAA + 512 soft shadows)** will be heavier than the leaner [`releases/lumiere-master-debug.apk`](releases/lumiere-master-debug.apk) — if Standard drops below 45 FPS on-device, switch **`Settings → Quality: Low`** or compare against `lumiere-master-debug.apk`.
- **Gap vs AAA PC/Console Reference (Forza Horizon 5):** Mobile WebGL still cannot match photogrammetry cliff meshes, dynamic real-time cubemap reflections, volumetric clouds, TAA + motion blur, SSAO, or multi-million-poly vegetation density.

---

## Asset Credits & Licences
- **F1 Car Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Poly Haven HDRIs (CC0 1.0):**
  - [`kloofendal_48d_partly_cloudy_puresky`](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky) (Sunny)
  - [`overcast_soil_puresky`](https://polyhaven.com/a/overcast_soil_puresky) (Cloudy)
  - [`qwantani_sunset_puresky`](https://polyhaven.com/a/qwantani_sunset_puresky) (Sunset)
  - [`approaching_storm`](https://polyhaven.com/a/approaching_storm) (Rain)
- **Poly Haven PBR Textures (CC0 1.0):**
  - [`asphalt_02`](https://polyhaven.com/a/asphalt_02), [`asphalt_track`](https://polyhaven.com/a/asphalt_track), [`leafy_grass`](https://polyhaven.com/a/leafy_grass), [`cliff_side`](https://polyhaven.com/a/cliff_side), [`aerial_grass_rock`](https://polyhaven.com/a/aerial_grass_rock), [`gravel_road`](https://polyhaven.com/a/gravel_road), [`concrete`](https://polyhaven.com/a/concrete), [`corrugated_iron`](https://polyhaven.com/a/corrugated_iron)
- **Libraries:** Three.js (MIT), meshoptimizer (MIT).
