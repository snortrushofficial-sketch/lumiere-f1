# LUMIERE — F1 Phase 1 (Test Slice)

A lightweight, sunlit browser F1 racing prototype built with **Vite** and **Three.js** for mobile landscape touch controls (and keyboard).

## Features (Phase 1 — Stage A)
- **Android WebView Multi-Touch Controls:** Enlarged transparent landscape buttons (`LEFT`, `RIGHT`, `BRAKE`, `GAS`; `82–108 px` steer, `84–104 × 92–132 px` brake, `88–112 × 118–168 px` gas) using `touchstart`/`touchmove`/`touchend`/`touchcancel` with `touch.identifier` tracking, `preventDefault()`, no `pointerleave` release, and simultaneous 2–3 finger + thumb-slide support. Keyboard controls also supported (`W`/`↑`, `S`/`↓`/`Space`, `A`/`D` or `←`/`→`, `C` camera, `R` reset, `P`/`Esc` pause).
- **Steering:** Speed-sensitive F1 steering (`32.1°` at low speed down to `14.1°` at `315 km/h`), snappy turn-in (`18.0/s`) and smooth return-to-centre (`22.0/s`), steering wheel/front tyre/heading yaw all matched in the same right-handed frame, plus a persistent **Steering Sensitivity** slider (`0.6×–1.8×`) in Pause/Settings.
- **Stage A Player Livery:** Glossy clearcoat obsidian black (`#0f1318`) with LUMIERE crimson red (`#e62b2d`) nose racing stripe, nose number plate, twin sidepod rails, wing endplates, black suit sleeves, and red gloves. AI cars keep their distinct liveries.
- **Stage A Cockpit & Suspension Camera:** Camera raised/shifted back (`y = 1.07 m`, `z = 0.02 m`, `FOV 74°+`) framing the road, glossy nose, front tyres, suspension wishbones, low steering wheel + shift LEDs, animated gloved hands, dark carbon Halo, and slim red-seamed centre pillar anchored flush inside the Halo hoop. Damped-spring suspension movement bounces and rolls the car body and camera slightly over asphalt undulations, kerbs, and gravel/grass, plus subtle high-speed vibration. Chase and T-Cam views also available.
- **Track:** One sunlit daylight circuit — **Circuit du Soleil** (`1,954 m`, `14 m` tarmac width, red/white kerbs, pale limestone gravel runoff, rubbered racing groove, textured rolling hills, alpha-cutout trees strictly `≥ 36 m` from the road, crowded main grandstand, pit garages, race control tower, sponsor boards, and `150 / 100 / 50 m` braking boards). *(Stage B track rebuild pending approval.)*
- **Fair AI (3 cars):** All 4 cars share the exact same [`CAR_SPEC`](src/config.js) (`315 km/h` cap, identical acceleration/braking/grip). AI difficulty (`Pro`, `Club`, `Rookie`) comes solely from racing line offset, braking margin, corner confidence, exit throttle pickup, and occasional mistakes. *(Stage C HUD + 10+ bots pending approval.)*
- **Graphics & HUD:** Live smoothed FPS counter, Speed, Gear, Lap (`1/3`), Position (`P1–P4`), Timer, and a **Low GFX** toggle.

## Project Structure
```
lumiere/
├── index.html                  # App shell, HUD, touch controls, modals
├── vite.config.js              # Vite config (dev/preview host settings)
├── package.json                # Dependencies (three, meshoptimizer, vite)
├── android/                    # Offline Android WebView wrapper + APK build script
│   ├── AndroidManifest.xml     # Landscape fullscreen config (minSdk 26, targetSdk 34)
│   ├── build-apk.sh            # Direct aapt2/javac/d8/zipalign/apksigner builder
│   ├── res/mipmap-*/           # LUMIERE obsidian/red launcher icons
│   └── src/com/lumiere/f1/     # MainActivity serving dist/ offline via lumiere.local
├── releases/
│   └── lumiere-stageA-debug.apk # Signed debug APK ready to sideload on Android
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
│   ├── main.js                 # Scene, lighting, renderer, loop, cameras, HUD, multi-touch
│   ├── config.js               # Shared CAR_SPEC, liveries, fair AI skill profiles
│   ├── track.js                # Circuit du Soleil spline, scenery, crowd, boards, trees
│   ├── carModel.js             # GLB loader, obsidian/red livery, Halo pillar, hands, suspension visual sync
│   ├── physics.js              # Fixed 60 Hz vehicle physics, visual suspension spring, collisions
│   ├── ai.js                   # Fair skill-based AI driver controller
│   ├── audio.js                # Procedural Web Audio V6 turbo-hybrid synth
│   └── style.css               # Daylight responsive glass UI & enlarged touch controls
└── dist/                       # Pre-built production bundle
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
Download **`releases/lumiere-stageA-debug.apk`** directly from this repository and install it on Android (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all models and textures are bundled inside the APK).

To rebuild the APK from `dist/` (requires Android SDK `build-tools/35.0.0`, `platforms/android-34`, JDK 11+, `zip`, `keytool`):
```bash
npm run build
./android/build-apk.sh releases/lumiere-stageA-debug.apk
```

## Steering & Performance Notes
- **Tightest corner (`R = 26.1 m`):** Tested at `158.0 km/h`, `61.9°/s` peak turn rate, `6.12 m` max offset inside the `7.0 m` road edge (`0` off-track ticks).
- **GLB optimization:** Decimated from `281,075` raw triangles into `66,120` / `35,201` tris and compressed with `meshoptimizer`.
- **Stage A Render Stats (Standard GFX, `915×412`):** Cockpit `266` draw calls / `190,211` tris (baseline before Stage A: `262` calls / `189,979` tris); Chase `92–279` calls depending on visible cars/scenery.
- **Headless verification FPS:** `20 FPS` under software **SwiftShader CPU WebGL**. Real-device testing on hardware GPUs (e.g., Moto G45 / Adreno 619) via the APK is required to measure actual mobile FPS.

## Asset Credits & Licences
- **F1 Car 3D Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). *Modified: simplified into mobile LODs, meshopt-compressed, repainted into LUMIERE liveries, decals hidden, wheels and steering wheel split for animation, slim carbon Halo centre pillar and steering brow cap added.*
- **Asphalt Texture:** *"Asphalt Track"* by Dimitrios Savva — [Poly Haven](https://polyhaven.com/a/asphalt_track) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Grass Texture:** *"Leafy Grass"* by Charlotte Baglioni — [Poly Haven](https://polyhaven.com/a/leafy_grass) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Hillside Rock/Grass Texture:** *"Aerial Grass Rock"* by Rob Tuytel — [Poly Haven](https://polyhaven.com/a/aerial_grass_rock) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Gravel Texture:** *"Gravel Road"* by Amal Kumar — [Poly Haven](https://polyhaven.com/a/gravel_road) — [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sky dome, circuit geometry, grandstand/crowd, pit building, boards, barriers, and driver arms/gloves are procedural.
