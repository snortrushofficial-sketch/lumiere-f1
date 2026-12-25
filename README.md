# LUMIERE — Mobile F1 Racing Game (v3 Performance + Steering Build)

A lightweight, realistic-daylight browser & offline Android F1 racing game built with **Vite** and **Three.js** for landscape mobile touch controls (and keyboard).

> **Download latest APK directly:** [`releases/lumiere-v3-perf-debug.apk`](releases/lumiere-v3-perf-debug.apk) (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 3D models, photo textures, and 3 circuits bundled inside). Previous builds are preserved in `releases/`.

---

## What's New in v3 (Moto G45 Performance + Sharp Steering Fix)
- **Major Mobile GPU / Draw-Call Overhaul (Targeting 45+ FPS on Adreno 619):**
  - **Draw calls:** **`204–218` → `87` (Cockpit) / `97` (Chase) / `99` (Rain Chase)** for all 12 cars.
  - **Instanced 11-Car AI Fleet (`5` draw calls total):** All 11 AI F1 cars (with turning front wheels, spinning tyres, distinct liveries, and soft contact shadow blobs) now render via `InstancedMesh` instead of ~88 individual draw calls.
  - **Instanced Gantry & Grid Bars:** Start/finish truss steel boxes and 12 starting grid bars merged into `2` `InstancedMesh` calls (down from `32`).
  - **Zero `backdrop-filter: blur()`:** Removed all `6` full-screen CSS WebView framebuffer blur passes.
  - **Zero real-time shadow pass & zero PMREM PBR overhead:** Disabled `512×512` shadow map pass (shared baked soft ground contact shadow blobs under all 12 cars) and replaced `RoomEnvironment`/`MeshStandardMaterial` with fast `MeshLambertMaterial` (dry) / `MeshPhongMaterial` (wet + glossy obsidian black car & gunmetal hubs), paired with sunlit [`asphalt_daylight.jpg`](public/textures/asphalt_daylight.jpg) derived from the real Poly Haven CC0 asphalt photo.
  - **Pixel ratio cap `1.25×` (Standard) / `1.0×` (Low GFX), `antialias: false`**, instanced trees trimmed to `105` Std / `55` Low, zero per-frame allocations in physics/camera/arms, and `disposeGroup()` cleanup fixing the track/weather switch GPU memory leak (`173 → 85` geometries, `82 → 26` textures).
- **Sharp Steering Angle & Under-100ms Response:**
  - **Full lock time:** **`4 frames = 66.7 ms`** (`< 100 ms`), `28%` frame-1 bite, **zero dead zone**, **`50.0 ms`** return to centre, input read every frame with zero delay.
  - **Max steering lock & yaw rate (`1.0×` sensitivity):**
    - `0 km/h`: **`41.3°`** (`0.72 rad`), **`3.88 m`** turning radius
    - `40 km/h`: **`35.6°`**, **`134.0°/s`**, **`4.75 m`** turning radius
    - `100 km/h`: **`30.5°`**, **`106.5°/s`**, **`14.95 m`** turning radius
    - `180 km/h`: **`25.1°`**, **`68.5°/s`**
    - `240 km/h`: **`21.5°`**, **`59.2°/s`**
    - `315 km/h`: **`17.3°`**, **`55.0°/s`**
  - **Lateral grip:** `baseLateralGrip = 48.0 m/s²`, `aeroLateralGrip = 36.0 m/s²`, response exponent `1.12`.
  - **Exact tyre sync:** `state.frontWheelAngle` drives both physics and visual front-tyre meshes identically.
  - **`100 km/h` full-left test:** `6.23 m` lateral shift / `50.6°` heading in **`0.50 s`**; `14.77 m` / `68.2°` in **`1.00 s`** (crosses entire 14.5 m track under 1 second).
- **Kept from v2:**
  - **3 distinct circuits + Track Select screen:** Circuit du Soleil (`1.96 km`), Autodromo Verde (`2.28 km`), Silvercrest (`2.36 km`).
  - **4 weather modes:** Sunny (`1.00×`), Cloudy (`0.98×`), Sunset (`1.00×`), Rain (`0.84×`, wet Phong sheen, raindrops, soft feathered spray plumes).
  - **12 fair cars (`315 km/h` cap identical for all 12 cars)**, **exact live minimap**, **matte dark-carbon thin cockpit Halo & pillar**, **black/red player livery with gunmetal hubs**, **grounded lit trees (`≥ 25.6 m` off road)**, scrollable 12-row finish results.

---

## Honest Verification Summary (v3 Build)
- **All 12 deterministic 60 Hz full laps** (3 tracks × 4 weathers) passed with **`offTrackTicks: 0`**, **`console_errors: []`**, **`page_errors: []`**, **`failed_reqs: []`**, player top `263.5–277.0 km/h`, AI max top `270.4–274.7 km/h` (all capped at `315 km/h`).
- **Headless VM FPS note:** Headless Chromium uses **SwiftShader CPU software WebGL** (no hardware GPU in VM, `rAF` ceiling `23.1 FPS`), measuring **`20.9–22.0 FPS`**. Real **Moto G45 (Adreno 619)** FPS must be measured on-device by sideloading [`releases/lumiere-v3-perf-debug.apk`](releases/lumiere-v3-perf-debug.apk).

---

## Build & Run Commands
```bash
# Web dev / production
npm install
npm run dev
npm run build

# Offline Android debug APK
npm run build
./android/build-apk.sh releases/lumiere-v3-perf-debug.apk
```

---

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs (`rb22.glb`, `rb22_low.glb`, `rb22_ai.bin`), repainted into LUMIERE liveries, Halo separated into matte dark carbon, thin centre pillar added, wheel hubs darkened to gunmetal, steering wheel & wheels split for animation.*
- **Real CC0 Photo Textures (Poly Haven):**
  - *"Asphalt Track"* (`asphalt_diff.jpg`, `asphalt_nor.jpg`, `asphalt_rough.jpg`) by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Leafy Grass"* (`grass_diff.jpg`) by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Aerial Grass Rock"* (`hill_diff.jpg`) by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Gravel Road"* (`gravel_diff.jpg`) by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Photo-Derived Textures (offline Pillow compositing from the 6 CC0 photos above):** `asphalt_daylight.jpg`, `sky_sunny/cloudy/sunset/rain.jpg`, `kerb_red_white.jpg`, `crowd_photo.jpg`, `concrete_pit.jpg`, `barrier_armco.jpg`, `grass_rich/tuscan/coastal.jpg`, `tree_oak.png`, `tree_cypress.png`.
- **Libraries:** Three.js (MIT), meshoptimizer (MIT).
