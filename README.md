# LUMIERE — F1 Phase 1 (Test Slice)

A lightweight, sunlit browser F1 racing prototype built with **Vite** and **Three.js** for mobile landscape touch controls (and keyboard).

## Features (Phase 1 — Stage 1 Controls)
- **Authoritative Multi-Touch Engine:** Capture-phase `e.touches` snapshot evaluation across generous corner zones (**zero dead-zone gap** between `LEFT ↔ RIGHT` and `BRAKE ↔ GAS`, extends to screen edges), ignoring `CAM`/Pause/modal taps so 2, 3, or 4 simultaneous touches never drop. Zero `backdrop-filter: blur()` on touch buttons eliminates GPU readback lag.
- **Bigger Buttons & Vivid Pressed Feedback:** Enlarged default buttons (`92×92 px` steer, `92×106 px` brake, `98×134 px` gas at `915×412`) with instant solid colour + white outer glow ring on frame 1 (zero CSS transition delay). Includes a live **steering meter** under the speed readout.
- **Customizable Settings (Pause Menu, persisted in `localStorage`):**
  - **Steering Sensitivity:** `0.6× – 2.0×` (default `1.1×`).
  - **Button Size:** `75% – 135%` (default `100%`).
- **Zero-Lag, Zero-Dead-Zone Steering:** `35.5°` base low-speed lock (`39.1°` at `1.1×`) tapering to `13.5°` (`14.8°`) at `315 km/h` for high-speed stability; `30%` instant frame-1 bite, `3 frames (50 ms)` to full lock, `3 frames (50 ms)` return to centre, `4 frames (67 ms)` left↔right chicane flip.
- **Stage A Player Livery & Cockpit:** Glossy clearcoat obsidian black (`#0f1318`) with LUMIERE crimson red (`#e62b2d`) nose stripe, `#4` plate, sidepod rails, black suit sleeves, red gloves, dark carbon Halo + flush red-seamed centre pillar, and damped-spring suspension bounce.
- **Next Stages (pending approval):** Stage 2 — Live Minimap; Stage 3 — Full Track & Lighting rebuild.

## Project Structure
```
lumiere/
├── index.html                   # App shell, HUD, steer meter, settings sliders
├── vite.config.js               # Vite config (dev/preview host settings)
├── package.json                 # Dependencies (three, meshoptimizer, vite)
├── android/                     # Offline Android WebView wrapper + APK build script
│   ├── AndroidManifest.xml      # Landscape fullscreen config (minSdk 26, targetSdk 34)
│   ├── build-apk.sh             # Direct aapt2/javac/d8/zipalign/apksigner builder
│   ├── res/mipmap-*/            # LUMIERE obsidian/red launcher icons
│   └── src/com/lumiere/f1/      # MainActivity serving dist/ offline via lumiere.local
├── releases/
│   ├── lumiere-stageA-debug.apk # Previous Stage A build (kept intact)
│   └── lumiere-stage1-debug.apk # Latest Stage 1 Controls signed debug APK
├── public/
│   ├── models/
│   │   ├── rb22.glb             # Player Standard LOD (66,120 tris, 1.8 MB)
│   │   └── rb22_low.glb         # AI & Low GFX LOD (35,201 tris, 1.5 MB)
│   └── textures/                # 6 Poly Haven CC0 textures (asphalt, grass, gravel, hill)
├── src/
│   ├── main.js                  # Authoritative e.touches multi-touch, settings, camera, loop
│   ├── config.js                # Shared CAR_SPEC (zero-lag steering), liveries, fair AI
│   ├── track.js                 # Circuit du Soleil spline & scenery
│   ├── carModel.js              # GLB loader, obsidian/red livery, Halo pillar, hands
│   ├── physics.js               # 60 Hz physics, instant-bite steering, suspension spring
│   ├── ai.js                    # Fair skill-based AI driver controller
│   ├── audio.js                 # Procedural Web Audio V6 turbo-hybrid synth
│   └── style.css                # Enlarged zero-blur touch controls, steer meter, compact Pause
└── dist/                        # Pre-built production bundle
```

## Build & Run Commands

### Web (Dev / Production)
```bash
npm install
npm run dev      # Local dev server
npm run build    # Production bundle into dist/
npm run preview  # Preview dist/ locally
```

### Android Debug APK (Offline Sideload)
Download **`releases/lumiere-stage1-debug.apk`** directly from this repository (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all models and textures bundled inside).

To rebuild from `dist/`:
```bash
npm run build
./android/build-apk.sh releases/lumiere-stage1-debug.apk
```

## Stage 1 Touch & Steering Verification
- **Full touch-only lap (`Lap 1 → Lap 2` via DOM `TouchEvent`s):** Completed (`progress: 1.000`), `854` events, `306` state transitions, `218` multi-touch ticks, `23` trail-braking ticks, **`0` dropped touches** (`3,465` total events across stress + lap tests, `0` dropped).
- **Peak telemetry during touch lap:** `243.3 km/h`, `39.1°` max wheel lock (`1.1×`), `83.1°/s` peak yaw rate (`101.8°/s` low-speed check).
- **Headless verification FPS:** `20–22 FPS` under **SwiftShader CPU WebGL** (`40 FPS` briefly in Cockpit after removing button `backdrop-filter: blur()`). Real Moto G45 Adreno 619 FPS must be measured on device via the APK.

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs, meshopt-compressed, repainted into LUMIERE liveries, decals hidden, wheels and steering wheel split for animation, slim carbon Halo centre pillar and steering brow cap added.*
- **Asphalt Texture:** *"Asphalt Track"* by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Grass Texture:** *"Leafy Grass"* by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Hillside Rock/Grass Texture:** *"Aerial Grass Rock"* by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Gravel Texture:** *"Gravel Road"* by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sky dome, circuit geometry, grandstand/crowd, pit building, boards, barriers, and driver arms/gloves are procedural.
