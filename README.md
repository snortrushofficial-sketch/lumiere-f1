# LUMIERE — Mobile F1 Racing Game (v2 Big Fix Build)

A lightweight, realistic-daylight browser & offline Android F1 racing game built with **Vite** and **Three.js** for landscape mobile touch controls (and keyboard).

> **Download APK directly:** [`releases/lumiere-v2-debug.apk`](releases/lumiere-v2-debug.apk) (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 3D models, photo textures, and 3 circuits bundled inside). Previous builds are preserved in `releases/`.

---

## What's New in v2
- **3 Distinct Circuits + Separate Track Select Screen:**
  - **Circuit du Soleil** (`1.96 km`, 8 turns, `17 m` elevation `-2.5..+14.5 m`) — Alpine valley, lush grass, oak trees.
  - **Autodromo Verde** (`2.28 km`, 6 turns, `9 m` elevation `-0.5..+8.6 m`) — Italian parkland, fast power straights, Tuscan grass, cypress trees.
  - **Silvercrest** (`2.36 km`, 10 turns, `15 m` elevation `-4.1..+11.0 m`) — Coastal moorland, fast S-curves.
  - Accessible from the menu **`Tracks`** button, with crisp SVG circuit outlines for every track.
- **4 Selectable Weather Modes (Race Setup Pills):**
  - **Sunny** (`1.00×` grip), **Cloudy** (`0.98×` grip), **Sunset** (`1.00×` grip), and **Rain** (`0.84×` grip — wet reflective asphalt sheen, animated raindrops, and soft feathered spray plumes trailing behind all 12 cars).
- **12-Car Grid (Player + 11 Fair AI Cars):**
  - Player starts `P12/12` in obsidian black + LUMIERE crimson red (`#e62b2d`) with **gunmetal wheel hubs**.
  - Ultra-lean **`rb22_ai.bin`** AI LOD (`4,798` tris / `97.6 KB`, shared geometries, no AI real-time shadow, no AI arm IK) cut **12-car** scene load down to **`204–218` draw calls / `140–146k` tris** (LOWER than **`299` draw calls / `207k` tris** previously for just 4 cars!).
  - **Strict AI Fairness:** Every single car (player + all 11 AI) shares `CAR_SPEC.maxSpeed = 87.5 m/s` (**`315 km/h` cap**). AI pacing differences come solely from racing line quality, braking timing, and driving mistakes.
- **Clean Cockpit & Matte-Carbon Halo:**
  - Built-in RB22 Halo triangles separated into a dedicated matte dark-carbon mesh (`#161a22` — zero silver/chrome glare).
  - Thin matte-carbon centre pillar (`r = 7.8 mm`) with a fine red driver-facing seam, dark-tinted compact mirrors, steering wheel with LED shift lights & turning gloved hands, wide FOV (`76°` + speed ramp), and damped-spring suspension bounce/roll over kerbs.
- **Responsive Multi-Touch Controls (`< 120 ms` Full Lock):**
  - Full steering lock reached in **`5 frames = 83.3 ms`** (`18%` frame-1 bite, zero dead zone), smooth return in **`4 frames = 66.7 ms`**, speed-sensitive steering angle (`30.4°` low speed → stable high speed).
  - Capture-phase `e.touches` multi-touch across cached corner zones (`LEFT + RIGHT + GAS + BRAKE` together, `0` dropped touches).
  - Steering sensitivity (`0.6× – 2.0×`) and button size (`75% – 135%`) sliders in Pause menu.
- **Exact Transparent Live Minimap:**
  - Outlines the exact shape of the selected circuit with yellow start/finish marker, 11 livery-coloured AI dots, and a bright red/white player heading arrow.
- **Graphics & Scenery Polish:**
  - Red-white FIA photo-textured kerbs, grass verges, gravel traps in braking corners, corrugated Armco barriers + horizontal tension-cable catch fence (`alphaTest: 0.42`), steel lattice truss start/finish gantry, crowded grandstand, concrete pit building (`01–06`), sponsor boards, `512×512` shadow map (player car only), pixel ratio cap `1.5` (Standard) / `1.0` (Low GFX), and **grounded lit trees** (`MeshLambertMaterial`, exact bilinear terrain-mesh height interpolation, refined bark-behind-canopy textures, strictly `≥ 25.6 m` off road).
  - Scrollable 12-row finish results modal for landscape phones.

---

## Verification Matrix (12 Full Laps — Every Track × Every Weather)
All 12 deterministic 60 Hz full laps completed with **`offTrackTicks: 0`**, **`0` console/page errors**, **`0` failed requests**, and **`minTreeDistM >= 25.6 m`**.

| Track | Length | Elevation | Weather | Grip | Lap Time | Player / AI Max Top | Draw Calls | Triangles | FPS (SwiftShader CPU*) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Circuit du Soleil | 1,955 m | -2.5..+14.5 m | Sunny | 1.00× | 43.25 s | 260.3 / 270.0 km/h | 204–216 | 140.9–146.3k | 20–22 |
| Circuit du Soleil | 1,955 m | -2.5..+14.5 m | Cloudy | 0.98× | 44.12 s | — | 204–216 | 140.9–146.3k | 22 |
| Circuit du Soleil | 1,955 m | -2.5..+14.5 m | Sunset | 1.00× | 46.87 s | — | 204–216 | 140.9–146.3k | 22 |
| Circuit du Soleil | 1,955 m | -2.5..+14.5 m | Rain | 0.84× | 43.67 s | — | 206–218 | 146.3k | 20–22 |
| Autodromo Verde | 2,177 m | -0.5..+8.6 m | Sunny | 1.00× | 42.72 s | 273.2 / 274.2 km/h | 204–213 | 140–146k | 20 |
| Autodromo Verde | 2,177 m | -0.5..+8.6 m | Cloudy | 0.98× | 50.02 s | — | 204–213 | 140–146k | 20 |
| Autodromo Verde | 2,177 m | -0.5..+8.6 m | Sunset | 1.00× | 44.95 s | — | 204–213 | 140–146k | 21 |
| Autodromo Verde | 2,177 m | -0.5..+8.6 m | Rain | 0.84× | 52.30 s | — | 206 | 140–146k | 20 |
| Silvercrest | 2,217 m | -4.1..+11.0 m | Sunny | 1.00× | 66.17 s | 254.0 / 266.0 km/h | 204–213 | 140–146k | 20 |
| Silvercrest | 2,217 m | -4.1..+11.0 m | Cloudy | 0.98× | 68.37 s | — | 204–213 | 140–146k | 20 |
| Silvercrest | 2,217 m | -4.1..+11.0 m | Sunset | 1.00× | 54.42 s | — | 204–213 | 140–146k | 20 |
| Silvercrest | 2,217 m | -4.1..+11.0 m | Rain | 0.84× | 55.65 s | — | 206 | 140–146k | 20 |

*\*Headless Chromium verification uses **SwiftShader CPU software WebGL**, which caps at **20–22 FPS**. Real **Moto G45 (Adreno 619)** FPS must be measured on device by sideloading `releases/lumiere-v2-debug.apk`.*

---

## Build & Run Commands

### Web (Dev / Production)
```bash
npm install
npm run dev      # Local dev server
npm run build    # Production bundle into dist/
npm run preview  # Preview dist/ locally
```

### Android Debug APK (Offline Sideload)
```bash
npm run build
./android/build-apk.sh releases/lumiere-v2-debug.apk
```

---

## Project Structure
```text
lumiere/
├── index.html                   # App shell, Track Select modal, Weather pills, HUD, SVG pedals
├── vite.config.js               # Vite config
├── package.json                 # Dependencies (three, meshoptimizer, vite)
├── android/                     # Offline Android WebView wrapper + APK builder
├── releases/
│   ├── lumiere-stageA-debug.apk # Stage A build (preserved)
│   ├── lumiere-stage1-debug.apk # Stage 1 build (preserved)
│   ├── lumiere-final-debug.apk  # Phase 1 build (preserved)
│   └── lumiere-v2-debug.apk     # Latest v2 build (3 tracks, 4 weathers, 12 cars)
├── public/
│   ├── models/
│   │   ├── rb22.glb             # Player Standard LOD (66,120 tris, 1.8 MB)
│   │   ├── rb22_low.glb         # Player Low GFX LOD (35,201 tris, 1.5 MB)
│   │   └── rb22_ai.bin          # Ultra-lean AI LOD (4,798 tris, 97.6 KB)
│   └── textures/                # 6 Poly Haven CC0 photos + 13 photo-derived textures
├── src/
│   ├── main.js                  # Multi-touch, weather particles, minimap, cameras, loop
│   ├── config.js                # 3 tracks, 4 weathers, 12 fair drivers, steering curve
│   ├── track.js                 # Dynamic circuit builder, wet asphalt, kerbs, grounded trees
│   ├── carModel.js              # Player rig (matte-carbon Halo, gunmetal hubs) + AI LOD rig
│   ├── physics.js               # 60 Hz physics + weather grip multiplier + suspension spring
│   ├── ai.js                    # Fair skill-based AI controller (315 km/h cap)
│   ├── audio.js                 # Procedural Web Audio V6 turbo-hybrid synth
│   └── style.css                # Transparent HUD/pedals, Track Select, scrollable finish
└── dist/                        # Pre-built production bundle
```

---

## Asset Credits & Licences (Honest Source Note)
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs (`rb22.glb`, `rb22_low.glb`, and welded/simplified `rb22_ai.bin`), repainted into LUMIERE liveries, Halo separated into matte dark carbon, thin centre pillar added, wheel hubs darkened to gunmetal, steering wheel & wheels split for animation.*
- **Real CC0 Photo Textures (6 files bundled from Poly Haven):**
  - *"Asphalt Track"* (`asphalt_diff.jpg`, `asphalt_nor.jpg`, `asphalt_rough.jpg`) by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Leafy Grass"* (`grass_diff.jpg`) by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Aerial Grass Rock"* (`hill_diff.jpg`) by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
  - *"Gravel Road"* (`gravel_diff.jpg`) by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Photo-Derived Textures (13 files):** Because the build sandbox had no outbound internet access to download additional external photos, `sky_sunny/cloudy/sunset/rain.jpg`, `kerb_red_white.jpg`, `crowd_photo.jpg`, `concrete_pit.jpg`, `barrier_armco.jpg`, `grass_rich/tuscan/coastal.jpg`, `tree_oak.png`, and `tree_cypress.png` were generated offline using Python Pillow by photo-compositing/deriving from the 6 real Poly Haven CC0 photos above.
- **Libraries:** Three.js (MIT), meshoptimizer (MIT).
