# LUMIERE — F1 Phase 1 (Test Slice)

A lightweight, sunlit browser F1 racing prototype built with **Vite** and **Three.js** for mobile landscape touch controls (and keyboard).

## Features (Phase 1)
- **Controls:** Landscape touch controls (`LEFT`, `RIGHT`, `BRAKE`, `GAS`) with multi-touch pointer support and keyboard controls (`W`/`↑`, `S`/`↓`/`Space`, `A`/`D` or `←`/`→`, `C` camera, `R` reset, `P`/`Esc` pause).
- **Steering:** Speed-sensitive F1 steering (`32.1°` at low speed down to `14.1°` at `315 km/h`), snappy turn-in (`18.0/s`) and smooth return-to-centre (`22.0/s`), steering wheel/front tyre/heading yaw all matched in the same right-handed frame, plus a persistent **Steering Sensitivity** slider (`0.6×–1.8×`) in Pause/Settings.
- **Cameras:** Cockpit (with slim matte-carbon Halo centre pillar, steering wheel brow, shift LEDs, and animated gloved hands), Chase, and T-Cam.
- **Track:** One sunlit daylight circuit — **Circuit du Soleil** (`1,954 m`, `14 m` tarmac width, red/white kerbs, pale limestone gravel runoff, rubbered racing groove, textured rolling hills, alpha-cutout trees strictly `≥ 36 m` from the road, crowded main grandstand, pit garages, race control tower, sponsor boards, and `150 / 100 / 50 m` braking boards).
- **Fair AI (3 cars):** All 4 cars share the exact same [`CAR_SPEC`](src/config.js) (`315 km/h` cap, identical acceleration/braking/grip). AI difficulty (`Pro`, `Club`, `Rookie`) comes solely from racing line offset, braking margin, corner confidence, exit throttle pickup, and occasional mistakes.
- **Graphics & HUD:** Live smoothed FPS counter, Speed, Gear, Lap (`1/3`), Position (`P1–P4`), Timer, and a **Low GFX** toggle.

## Project Structure
```
lumiere/
├── index.html                  # App shell, HUD, touch controls, modals
├── vite.config.js              # Vite config (dev/preview host settings)
├── package.json                # Dependencies (three, meshoptimizer, vite)
├── public/
│   ├── models/
│   │   ├── rb22.glb            # Player Standard LOD (66,120 tris, 1.8 MB)
│   │   └── rb22_low.glb        # AI & Low GFX LOD (35,201 tris, 1.5 MB)
│   └── textures/
│       ├── asphalt_diff.jpg    # Poly Haven CC0 Asphalt Track (diffuse)
│       ├── asphalt_nor.jpg     # Poly Haven CC0 Asphalt Track (normal)
│       ├── asphalt_rough.jpg   # Poly Haven CC0 Asphalt Track (roughness)
│       ├── grass_diff.jpg      # Poly Haven CC0 Leafy Grass (diffuse)
│       ├── gravel_diff.jpg     # Poly Haven CC0 Gravel Road (diffuse)
│       └── hill_diff.jpg       # Poly Haven CC0 Aerial Grass Rock (diffuse)
├── src/
│   ├── main.js                 # Scene, lighting, renderer, loop, cameras, HUD, input
│   ├── config.js               # Shared CAR_SPEC, liveries, fair AI skill profiles
│   ├── track.js                # Circuit du Soleil spline, scenery, crowd, boards, trees
│   ├── carModel.js             # GLB loader, dequantizer, wheel/steering split, Halo pillar, hands
│   ├── physics.js              # Fixed 60 Hz vehicle physics, collisions, lap tracking
│   ├── ai.js                   # Fair skill-based AI driver controller
│   ├── audio.js                # Procedural Web Audio V6 turbo-hybrid synth
│   └── style.css               # Daylight responsive glass UI & touch controls
└── dist/                       # Pre-built production bundle
```

## Build & Run Commands

Install dependencies:
```bash
npm install
```

Run local development server:
```bash
npm run dev
```

Build production bundle into `dist/`:
```bash
npm run build
```

Preview the production build locally:
```bash
npm run preview
```

## Steering & Performance Notes
- **Tightest corner (`R = 26.1 m`):** Tested at `158.0 km/h`, `61.9°/s` peak turn rate, `6.12 m` max offset inside the `7.0 m` road edge (`0` off-track ticks).
- **GLB optimization:** Decimated from `281,075` raw triangles into `66,120` / `35,201` tris and compressed with `meshoptimizer`.
- **Headless verification FPS:** `20 FPS` under software **SwiftShader CPU WebGL** (`~262–275` draw calls). Real-device testing on hardware GPUs (e.g., Moto G45 / Adreno 619) is required to measure actual mobile FPS.

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs, meshopt-compressed, repainted into LUMIERE liveries, decals hidden, wheels and steering wheel split for animation, slim carbon Halo centre pillar and steering brow cap added.*
- **Asphalt Texture:** *"Asphalt Track"* by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Grass Texture:** *"Leafy Grass"* by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Hillside Rock/Grass Texture:** *"Aerial Grass Rock"* by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Gravel Texture:** *"Gravel Road"* by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sky dome, circuit geometry, grandstand/crowd, pit building, boards, barriers, and driver arms/gloves are procedural.
