# LUMIERE — F1 Phase 1 (Test Slice)

A lightweight, sunlit browser F1 racing prototype built with **Vite** and **Three.js** for mobile landscape touch controls (and keyboard).

## Features (Phase 1 — Final Controls, Minimap & Track/Graphics Pass)
- **Feel-First Multi-Touch Controls:** Capture-phase `e.touches` snapshot engine across generous corner zones (**zero dead-zone gaps** between `LEFT ↔ RIGHT` and `BRAKE ↔ GAS`, cached bounding rects for zero layout thrash, zero `backdrop-filter: blur()` lag). Sleek **transparent grooved `BRAKE`/`GAS` pedals & `<` `>` chevrons** snap instantly on frame 1 to vivid solid red/green with a white glow ring.
- **Smooth Two-Stage Progressive Steering:** Subtle **`14%` frame-1 bite** (zero dead zone, zero jerk), progressive build to full lock in **`7 frames (117 ms)`**, silky return in **`5 frames (83 ms)`**, non-linear thumb curve (`1.18`), speed-sensitive lock (`28.6°` @ `0 km/h` → `19.5°` @ `100` → `16.2°` @ `160` → `9.2°` @ `315 km/h`).
- **Settings Sliders (Pause Menu, saved in `localStorage`):**
  - **Steering Sensitivity:** `0.6× – 2.0×` (default `1.0×`).
  - **Button Size:** `75% – 135%` (default `100%`).
- **Live Transparent Minimap:** Crisp HiDPI `<canvas>` floating along the left edge (`background: transparent`, `pointer-events: none`) updating every frame with Circuit du Soleil outline, yellow start/finish marker, smaller livery-coloured AI dots, and a bright LUMIERE red/white player heading arrow.
- **Rebuilt Circuit du Soleil & Lighting:** Real elevation changes (`-2.5 m` valley hairpin to `+14.5 m` hilltop esses + smooth car slope pitch), baked **`1024×512` cumulus cloud sky dome** (zero per-pixel fbm cost), atmospheric `FogExp2` haze, close rocky-green hills, lush grass verges, gravel traps in heavy braking corners, bright **FIA red-yellow kerbs**, slate Armco + horizontal tension-cable catch fencing (`alphaTest: 0.42`), open steel lattice truss start/finish gantry, crowded grandstand, charcoal/red pit garages, sponsor boards, `150/100/50 m` braking boards, and **`230` instanced alpha-cutout trees** (`≥ 24.5 m` off road in Standard / `110` in Low GFX).
- **Glossy Black Car & Clean Cockpit:** Satin-gloss obsidian black (`#0c0f14`) with LUMIERE crimson red (`#e62b2d`) nose stripe, `#4` plate, sidepod rails, black sleeves, red gloves, dark carbon Halo + flush red-seamed centre pillar, visible front tyres & suspension wishbones, and damped-spring suspension bounce/roll over kerbs & bumps.
- **Fair AI (3 cars):** Shared [`CAR_SPEC`](src/config.js) (`315 km/h` cap, identical accel/braking/grip). Difficulty (`Pro`, `Club`, `Rookie`) comes strictly from driving quality and mistakes.

## Project Structure
```
lumiere/
├── index.html                   # App shell, HUD, live minimap canvas, SVG pedals, sliders
├── vite.config.js               # Vite config (dev/preview host settings)
├── package.json                 # Dependencies (three, meshoptimizer, vite)
├── android/                     # Offline Android WebView wrapper + APK build script
│   ├── AndroidManifest.xml      # Landscape fullscreen config (minSdk 26, targetSdk 34)
│   ├── build-apk.sh             # Direct aapt2/javac/d8/zipalign/apksigner builder
│   ├── res/mipmap-*/            # LUMIERE obsidian/red launcher icons
│   └── src/com/lumiere/f1/      # MainActivity serving dist/ offline via lumiere.local
├── releases/
│   ├── lumiere-stageA-debug.apk # Stage A build (kept intact)
│   ├── lumiere-stage1-debug.apk # Stage 1 build (kept intact)
│   └── lumiere-final-debug.apk  # Latest complete Phase 1 signed debug APK
├── public/
│   ├── models/
│   │   ├── rb22.glb             # Player Standard LOD (66,120 tris, 1.8 MB)
│   │   └── rb22_low.glb         # AI & Low GFX LOD (35,201 tris, 1.5 MB)
│   └── textures/                # 6 Poly Haven CC0 textures (asphalt, grass, gravel, hill)
├── src/
│   ├── main.js                  # Multi-touch, live minimap, fog, shadows, cameras, loop
│   ├── config.js                # Shared CAR_SPEC (progressive steering), liveries, fair AI
│   ├── track.js                 # Elevation track, clouds, hills, kerbs, fencing, truss, trees
│   ├── carModel.js              # GLB loader, obsidian/red livery, slope pitch, Halo pillar, hands
│   ├── physics.js               # 60 Hz physics, two-stage steering, slope pitch, suspension spring
│   ├── ai.js                    # Fair skill-based AI driver controller
│   ├── audio.js                 # Procedural Web Audio V6 turbo-hybrid synth
│   └── style.css                # Transparent pedals, live minimap, steer meter, compact Pause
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
Download **`releases/lumiere-final-debug.apk`** directly from this repository (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all models and textures bundled inside).

To rebuild from `dist/`:
```bash
npm run build
./android/build-apk.sh releases/lumiere-final-debug.apk
```

## Verification & Performance Notes
- **Multi-touch (`0` errors):** Verified simultaneous `GAS + LEFT`, `GAS + LEFT + BRAKE`, and unscaled gap midpoint slide (`midX - 2px` → `midX + 2px`, zero dead zone).
- **Render Stats (`915×412`):**
  - Standard Cockpit (grid): `100` draw calls / `102,811` tris (`25 FPS` SwiftShader CPU)
  - Standard Chase (gantry/all cars): `299` draw calls / `207,191` tris (`20 FPS` SwiftShader CPU)
  - Low GFX Cockpit: `284` draw calls / `157,073` tris (`20 FPS` SwiftShader CPU)
- **Track clearance:** `1,955 m` total length, minimum tree distance **`24.5 m`** from road centreline.
- **Note on FPS:** Headless Chromium uses **SwiftShader CPU software WebGL** (`20–25 FPS`). Actual Moto G45 Adreno 619 FPS and real thumb feel must be tested on device via the APK.

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs, meshopt-compressed, repainted into LUMIERE liveries, decals hidden, wheels and steering wheel split for animation, slim carbon Halo centre pillar and steering brow cap added.*
- **Asphalt Texture:** *"Asphalt Track"* by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Grass Texture:** *"Leafy Grass"* by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Hillside Rock/Grass Texture:** *"Aerial Grass Rock"* by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Gravel Texture:** *"Gravel Road"* by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sky dome, circuit geometry, grandstand/crowd, pit building, boards, barriers, and driver arms/gloves are procedural.
