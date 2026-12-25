# LUMIERE — Mobile F1 Racing Game (Master Build)

A fast, realistic-daylight mobile F1 racing game built with **Vite**, **Three.js**, and an offline **Android WebView APK** wrapper tuned for landscape two-thumb racing on **Moto G45 (Snapdragon 6s Gen 3 / Adreno 619)**.

> **Download latest APK directly:** [`releases/lumiere-master-debug.apk`](releases/lumiere-master-debug.apk) (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 3D models, textures, and 3 circuits bundled inside). All previous APKs remain intact in `releases/`.

---

## Complete Feature Set (Master Build)
- **Dedicated Professional Screens (Zero `backdrop-filter: blur()` overhead):**
  - **Animated Loading Screen:** Obsidian black background (`#07090d`), sleek white F1 car SVG, sweeping crimson red racing line, slim red progress bar.
  - **Main Menu:** Live rotating 3D black/red F1 car backdrop, clean `RACE` / `TRACKS` / `WEATHER` / `SETTINGS` / `LICENCES`.
  - **Track Select:** Separate circuit picker with crisp exact SVG outlines for all 3 tracks.
  - **Race Setup / Weather:** Separate screen with 4 weather cards (**Sunny**, **Cloudy**, **Sunset**, **Rain**), grip/surface info, camera chip, and `START RACE`.
  - **Dedicated Settings Screen** *(reachable from Main Menu & Pause)*: Steering Sensitivity (`0.6×–2.0×`), Touch Button Size (`75%–135%`), Graphics Quality (`Standard` / `Low`), Sound (`On` / `Off`), and **FPS Counter Toggle (`On` / `Off`)**, all saved in `localStorage`.
  - **Pause & Results Screens:** Pause shows current Best Lap, Quality, and Sound; Results shows **Position**, **Best Lap**, **Total Time**, and **Top/Avg km/h** for all 12 cars (scrollable).
- **Complete Procedural Web Audio (`src/audio.js`):**
  - V6 turbo-hybrid engine synth rising with RPM & 8-speed shifts.
  - **Tyre screech** modulated by cornering lateral G + off-track gravel/grass rumble.
  - **Aero wind rush** rising smoothly above ~70 km/h.
  - **Start-light countdown beeps** (`440 Hz` red lights → `880 Hz` `GO!`).
- **3 Distinct Circuits + 4 Weather Modes:**
  - `Circuit du Soleil` (`1.96 km`, `17 m` elev), `Autodromo Verde` (`2.28 km`, `9 m` elev), `Silvercrest` (`2.36 km`, `15 m` elev).
  - **Sunny** (`1.00×`), **Cloudy** (`0.98×`), **Sunset** (`1.00×`, warm light + soft long stretched contact shadows at 0 shadow-map cost!), **Rain** (`0.84×`, wet Phong sheen, raindrops, feathered spray plumes behind all 12 cars).
- **12 Fair Cars (Player + 11 AI):**
  - All 12 cars share `CAR_SPEC.maxSpeed = 87.5 m/s` (**`315 km/h` cap**). AI uses two-sided collision-safe overtaking, fair single-move defending, racing-line precision, braking margin, and occasional mistakes — never extra speed!
  - Instanced 11-AI fleet renders in **`5` draw calls** total (`rb22_ai.bin`, `4,798` tris each).
- **Performance (Targeting 45+ FPS on Moto G45 Adreno 619):**
  - **`87–99` draw calls** (under `100`!), **0** CSS `backdrop-filter: blur()`, **0** real-time shadow-map pass, **0** PMREM PBR shaders, **pixel ratio cap `1.25×` (Std) / `1.0×` (Low)**, `antialias: false`, `disposeGroup()` GPU cleanup.
  - `asphalt_daylight.jpg` (sunlit grey tarmac derived from Poly Haven CC0 asphalt), grounded lit trees (`105` Std / `55` Low), merged gantry & grid bars.
- **Responsive Controls & Sharp Steering Angle:**
  - Full lock in **`4 frames = 66.7 ms`** (`< 100 ms`), `28%` frame-1 bite, **zero dead zone**, **`50.0 ms`** return, multi-touch `GAS + STEER + BRAKE` together.
  - Low-speed lock **`41.3°`** (`3.88 m` turning radius), `100 km/h` lock **`30.5°`** (`106.5°/s`), `315 km/h` lock **`17.3°`** (`55.0°/s`). Exact `state.frontWheelAngle` sync on front tyres.

---

## Honest Notes
- **VM FPS:** Headless Chromium in this Linux VM has **no hardware GPU** and uses **SwiftShader CPU software WebGL** (`rAF` ceiling `~23 FPS`), measuring **`20–22 FPS`**. Real **Moto G45 (Adreno 619)** hardware FPS must be measured on-device using `releases/lumiere-master-debug.apk`.
- **Textures:** Build VM had no outbound internet access, so the app bundles the **4 real Poly Haven CC0 photo sets** already on disk (`asphalt_track`, `leafy_grass`, `aerial_grass_rock`, `gravel_road`) plus **14 textures derived offline** with Pillow from those CC0 photos.

---

## Build Commands
```bash
npm install
npm run dev
npm run build
./android/build-apk.sh releases/lumiere-master-debug.apk
```

---

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified mobile LODs (`rb22.glb`, `rb22_low.glb`, `rb22_ai.bin`), black/red livery, matte-carbon Halo, thin centre pillar, gunmetal hubs, animated wheels & steering wheel.*
- **Asphalt Texture:** *"Asphalt Track"* by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Grass Texture:** *"Leafy Grass"* by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Hillside Rock/Grass:** *"Aerial Grass Rock"* by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Gravel Texture:** *"Gravel Road"* by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Derived Offline Assets & Audio:** Daylight tarmac (`asphalt_daylight.jpg`), sky domes (`sky_*.jpg`), `kerb_red_white.jpg`, `crowd_photo.jpg`, `concrete_pit.jpg`, `barrier_armco.jpg`, `grass_rich/tuscan/coastal.jpg`, `tree_oak.png`, `tree_cypress.png`, procedural Web Audio sound synth, Three.js (MIT), meshoptimizer (MIT).
