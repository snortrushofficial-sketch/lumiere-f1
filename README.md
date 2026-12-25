# LUMIERE — Mobile F1 Racing Game (HD Content & 24-Track Build)

A mobile F1 racing game built with **Vite**, **Three.js**, **24 distinct Formula 1 Grand Prix circuits**, **2K PBR photo textures & 2.5K sky domes**, **17 real stereo 44.1 kHz per-gear WAV audio assets**, **12 selectable player liveries**, **16-car fair grid**, **14,500+ instanced forest/park vegetation with billboard LODs**, **18 batched tiered crowd grandstands**, **5 weather conditions (including Night)**, **Poly Haven CC0 HDRIs**, **pro chase camera**, **ghost AI overtaking**, **fair DRS**, and an offline **Android WebView APK**.

> **Direct APK Download (`lumiere-hd-debug.apk`, 61 MB — 100% real assets, zero padding):**
> https://github.com/snortrushofficial-sketch/lumiere-f1/raw/main/releases/lumiere-hd-debug.apk
>
> *(Only the latest two APKs are kept in `releases/`: `lumiere-forest-debug.apk` and `lumiere-hd-debug.apk`. `dist/` and future `releases/*.apk` are gitignored.)*

---

## What Changed in `lumiere-hd-debug.apk` (61 MB Real-Content Pass)
- **2K Seamless PBR Photo Textures (`public/textures/` — 46 MB, up from 5.7 MB):**
  - 13 freshly generated photorealistic textures processed with `scripts/process_hd_textures.py` into seamless `2048×2048` albedos + Sobel-derived `1024–1536` normal/roughness maps: `asphalt_rich`, `grass_diff`/`rich`/`coastal`/`tuscan`, `hill_rock_diff`, `sand_desert`, `concrete_diff`, `city_facade`, `crowd_real` (`2048×1152`), `pit_real` (`2048×1152`), bevelled rubber-scuffed `kerb_red_yellow` & `kerb_worn` (`1024×1536`), and `2560×1440` sky domes (`sunny`, `cloudy`, `rain`, `sunset`, `night`).
  - Cleaned & upscaled all 6 alpha-cutout foliage PNGs (`1024×1024` pine/oak/cypress, `768×960` palm, `1024×512` bush, `768×768` grass tuft), stripping border specks and dark mipmap halos.
- **17 Real Stereo 44.1 kHz WAV Audio Assets (`public/audio/` — 9.0 MB, `scripts/build_engine_audio.py`):**
  - `idle.wav` + **8 distinct per-gear V6 turbo-hybrid loops (`gear_1.wav`–`gear_8.wav`)** with crossfaded `playbackRate` RPM tracking in `src/audio.js`.
  - `upshift_pop.wav` (ignition-cut crack), `downshift_blip.wav` (rev-match throttle blip), `drs_open.wav`/`drs_close.wav` (pneumatic actuator), `tyre_screech.wav`, `gravel_rumble.wav`, `wind_rush.wav`, and `crowd_ambience.wav` (heard near start/finish).
  - Clean fallback oscillator synth remains active only while WAV buffers decode on first unlock.
- **12 Selectable Car Liveries & 16-Car Fair Grid (`src/config.js`, `src/carModel.js`, `index.html`):**
  - Compact swatch picker in **Race Setup** (saved to `localStorage`): *LUMIERE Carbon, Scuderia Rosso, Papaya Speed, Silver Arrow, Racing Navy, Emerald Works, Gulf Heritage, Rising Sun, Stealth Gold, Alpine Cobalt, Monza Azzurro, Midnight Amethyst*.
  - Fixed player paint override so every non-black livery renders true-color clearcoat while `LUMIERE Carbon` stays deep non-chrome black in Rain/Night.
  - Expanded grid from 12 → **16 cars** (`1` player + `15` fair AI sharing identical `315 / 337 km/h` caps).
- **More Trees, Crowd & Secondary Landmarks (`src/track.js`, `src/trackProps.js`, `src/trackLandmarks.js`):**
  - **14,534–14,586** instanced vegetation elements on forest/park tracks (`2,800` near cross-card trees, `~5,500` 2-tri far billboards, `~3,500` bushes, `~2,800` wild tufts) with 4-quadrant frustum & distance culling.
  - **18 batched tiered corner grandstands** (2K crowd photo + base + canopy roof, local-space tilt fixed!), **4 big LED race screens**, **16 marshal/TV towers**, **48 pit crew figures**, **6 paddock hospitality motorhomes**, and **24+ flags**.
  - Secondary iconic silhouettes safely off-road (`>= 54 m`): Race Control tower on every track plus Spa chalet, Monza Villa Reale, Singapore Esplanade domes, Monaco lighthouse, Silverstone hangars, Las Vegas Luxor pyramid + beam, Suzuka roller-coaster loop, Bahrain paddock pavilion.
- **Verified (`960×432`, Headless Chromium SwiftShader):** `0` console/page errors, `17/17` WAV audio assets served, clean full laps on Spa (`40.98 s`), Monza (`37.63 s`), Suzuka (`56.12 s`), Silverstone (`44.75 s`), Monaco (`38.82 s`), Bahrain (`46.93 s`), Singapore (`48.47 s`), Las Vegas (`35.0 s`). Mid-lap draw calls stayed **`130–140`** (`195k–217k` tris); SwiftShader CPU FPS **`20–22`**.

---

## Previous Build: `lumiere-forest-debug.apk` (Vegetation Density Pass)
- **11,286–11,338 instanced trees, bushes & wild grass tufts** on forest/park tracks (`spa`, `monza`, `suzuka`, `silverstone`) in Standard mode (`3,740` in Low GFX):
  - **2,200 near multi-species cross-card trees** tightly lining both sides of the barriers (`minDist = 23.5–23.8 m`, zero road intrusions; pine+oak on Spa/Suzuka, oak+cypress on Monza, oak+pine on Silverstone).
  - **4,190–4,208 far canopy LOD billboards** (single-quad **2 triangles each**!) carpeting distant slopes and hills (`54–475 m`).
  - **2,689–2,732 dense undergrowth bushes** sealing the forest wall base (`20.4–280 m`).
  - **2,200 wild meadow grass tufts** along verges strictly outside the barriers (`17.5–50 m`).
- **Spatial quadrant frustum & distance culling** (`addQuadrantInstanced` + zero-allocation `updateVegetationLOD` in `src/track.js` / `src/main.js`) with `alphaTest` + `depthWrite: true` (early-Z opaque discard, zero alpha-blending overdraw on Adreno 619). Mid-lap visible draw calls dropped to **`128–152`**!
- **Mixed imperfect grass texture** (`buildImperfectGrassTex` + multi-tone vertex colors on `verge_left`, `verge_right`, and `terrain`): blends real photo grass grain with irregular dry olive-straw patches, damp dark moss, and subtle bare-soil wear — no uniform clean green.
- **Verified (`960×432`, Headless Chromium SwiftShader):** `0` console/page errors, clean full laps on Spa (`cloudy`, `40.98 s`), Monza (`sunset`, `37.55 s`), Suzuka (`sunny`, `55.90 s`), Silverstone (`cloudy`, `44.40 s`), Monaco (`sunny`, `38.67 s`), Bahrain (`night`, `46.63 s`), and Singapore (`night`, `48.32 s`).
- **Honest FPS note:** CPU SwiftShader measured **`20–31 FPS`** (`128–152` mid-lap draw calls, `174–188k` tris Standard / `120k` Low GFX). Real Moto G45 (Adreno 619) FPS must be measured on-device.

---

## Previous Build: `lumiere-identity-debug.apk`
1. **24 Unmistakable Track Identities (`src/trackLandmarks.js`, `src/tracksData.js`, `src/track.js`):**
   - Every circuit now has its **own unique colour theme** (`asphalt`, `verge`, `kerbTint`, `barrier`, `roof`, `stand`, `pit`, and sponsor boards replacing the old hardcoded `SOLEIL GP` board) **plus** an iconic 3D hero landmark framed directly ahead of the start straight:
     - **Monaco** (`sunny`): turquoise harbour, white yachts, pastel Riviera cliffs, wide zero-clip tunnel, red walls.
     - **Singapore** (`night`): Marina Bay Sands (3 towers + SkyPark), glowing purple Flyer, neon skyline, purple walls.
     - **Bahrain** (`night`): red-lit Sakhir tower, red Ferris wheel, desert dunes, floodlights, maroon/gold walls.
     - **Suzuka** (`cloudy`): giant red/cyan Ferris wheel, figure-8 overpass bridge (`9.5 m` clearance), pine forest hills.
     - **Spa** (`cloudy`): yellow Eau Rouge arch ahead of the climb, deep-green Ardennes pines, red-yellow kerbs.
     - **Silverstone** (`cloudy`): angled futuristic Silverstone Wing roof, infield lake, flat British airfield green.
     - **Monza** (`sunset`): golden afternoon sky, old concrete banked oval, Italian tricolor arch, tall forest park.
     - **Las Vegas** (`night`): glowing MSG Sphere, pink & cyan neon Strip arches, night skyscrapers.
     - **Miami** (`sunny`): bright turquoise marina, pastel pink/teal walls, white/pink Hard Rock stadium canopy.
     - Plus unique landmarks & palettes for **Jeddah** (Red Sea + emerald tower), **Melbourne** (Albert Park lake + skyline), **Montréal** (river + Casino dome), **Baku** (3 Flame Towers + Maiden Tower), **Mexico City** (Foro Sol colourful stadium bowl), **São Paulo** (colourful hillside towers), **Austin** (COTA tower + T1 climb), **Madrid** (arena dome), **Istanbul** (Bosphorus bridge), **Qatar Lusail** (maroon/gold arches), **Abu Dhabi** (cyan W Hotel bridge over track), **Shanghai** (twin-wing grandstand bridge), **Spielberg** (red Bull arches + alpine snow peaks), **Budapest** (amphitheatre bowl), and **Portimão** (rollercoaster coastal hills + ocean).
   - Straightened tail control points on `baku` and `saopaulo` so all 12 staggered grid slots sit cleanly straight on the start/finish straight.
2. **Pro Third-Person Chase Camera (`src/main.js`):**
   - Smooth frame-rate-independent follow (`1 - Math.exp(-k * dt)`), **zero jitter**, slight **high-speed pull-back** (`5.15 → 6.30 m`), higher sightline (`2.18 → 2.42 m`) so the car never hides the road ahead, **gentle corner swing**, dynamic **speed FOV** (`54° → 66°`), and **strict barrier/ground anti-clip clamping**.
3. **2-Pass Post-Processing & Performance (`src/main.js`, `src/trackProps.js`):**
   - Removed the heavy 11-pass `UnrealBloomPass` bottleneck on mobile Standard — now runs just **2 passes** (`RenderPass` + merged `OutputGradeShader` with ACES Filmic, sRGB, grade & vignette).
   - Batched behind-fence corner crowd strips into a single `InstancedMesh` draw call.
   - Kept shader precompile before countdown, cached static minimap canvas, batched floodlight glow `THREE.Points`, and zero-allocation pooled buffers.
4. **Steering Tuned Slightly Sharper (`src/config.js`):**
   - `maxSteerRad`: `0.74 rad` (**`42.4°`** at `0 km/h`) | `steerInitialBite: 0.32` (zero dead zone) | Full lock: `4` frames = **`66.7 ms`**.
   - `50 km/h`: `35.6°` (`167.6 °/s`, `5.2 G`) · `100 km/h`: `31.4°` (`111.9 °/s`, `5.5 G`) · `200 km/h`: `24.5°` (`69.0 °/s`, `6.8 G`) · `315 km/h`: `17.8°` (`60.2 °/s`, `9.4 G`).

---

## Verified Test Results (`960×432`, Headless Chromium SwiftShader)
- **All 24 circuits:** **`24/24 PASS | 0 console/page errors`** (clean lap, zero road intrusions, zero wall clipping, `49.5–49.9 km/h` smooth barrier slide, `+0.07 m` kerb height, `grass → asphalt` return, `passes=2`, `146–160` draw calls in Standard).
- **All 5 weathers (Spa):** `sunny`, `cloudy`, `sunset`, `night`, `rain` — all `completed=True`, black car preserved in rain & night.
- **Honest FPS note:** The build VM runs CPU-only SwiftShader WebGL (`20–29 FPS`). Real Moto G45 (Adreno 619) FPS must be measured on-device; switch `Settings → Quality: Low` if Standard dips below 45 FPS.
- **Honest visuals note:** Landmarks are lightweight geometric 3D silhouettes (2–6 draw calls each) designed for instant 2-second recognition and mobile smoothness rather than high-poly scans.

## Build Commands
```bash
npm install
npm run dev
npm run build
./android/build-apk.sh releases/lumiere-hd-debug.apk
```
