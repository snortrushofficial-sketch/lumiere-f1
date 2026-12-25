# LUMIERE — Mobile F1 Racing Game (24-Track Identity Build)

A mobile F1 racing game built with **Vite**, **Three.js**, **24 distinct Formula 1 Grand Prix circuits** (unique colours, themes, and 3D hero landmarks), **5 weather conditions (including Night)**, **Poly Haven CC0 HDRIs + PBR maps**, **pro third-person chase camera**, **ghost AI overtaking**, **fair DRS**, and an offline **Android WebView APK**.

> **Direct APK Download (`lumiere-identity-debug.apk`, 13 MB):**
> https://github.com/snortrushofficial-sketch/lumiere-f1/raw/main/releases/lumiere-identity-debug.apk
>
> *(Only the latest two APKs are kept in `releases/`; `dist/` and future `releases/*.apk` are gitignored.)*

---

## What Changed in `lumiere-identity-debug.apk`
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
./android/build-apk.sh releases/lumiere-identity-debug.apk
```
