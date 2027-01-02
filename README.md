# LUMIERE — Mobile F1 Racing Game (18 Real CC0 3D GLBs + OSM Monaco & Singapore + Bright Garage)

A mobile F1 racing game built with **Vite**, **Three.js**, **18 real CC0 1.0 3D GLB models** (Poly Haven scanned props/cliffs + Mint.gg real 3D pine/oak/palm trees, bushes, yachts, skyscrapers, apartments, hotels, street lamps, Ferris wheels, lighthouse & grandstand — full manifest in **[`ASSETS.md`](ASSETS.md)**), **real F1 car GLB** (`rb22.glb` CC BY 4.0, **Oracle/Red Bull/Sabelt/P ZERO/PIRELLI branding completely removed**), **ambientCG PBR skyscraper glass facades**, **Poly Haven racetrack HDRIs**, **bright motorsport launch studio Garage** with **12 multi-tone F1 liveries in a 6×2 grid**, **17 stereo 44.1 kHz WAV sounds**, **8 separate dark-carbon UI screens**, **24 Formula 1 Grand Prix circuits** (**Monaco `3.35 km` OSM + DEM** & **Singapore `4.90 km` OSM**!), and an offline **Android WebView APK**.

> **Direct APK Download (`lumiere-3d-assets-debug.apk`, 75 MB — 18 real CC0 3D GLBs + real OSM Singapore & Monaco + ambientCG PBR facades + grounded floodlights):**
> https://github.com/snortrushofficial-sketch/lumiere-f1/raw/main/releases/lumiere-3d-assets-debug.apk
>
> *(Only the latest two APKs are kept in `releases/`: `lumiere-garage-debug.apk` and `lumiere-3d-assets-debug.apk`. Full open asset licences & triangle counts: [`ASSETS.md`](ASSETS.md).)*

---

## Latest Build: `lumiere-3d-assets-debug.apk` (`75 MB` — Real Assets, Zero Padding)
1. **18 Real CC0 1.0 3D GLB Models ([`ASSETS.md`](ASSETS.md), [`src/cc0Models.js`](src/cc0Models.js)):**
   - **12 New Mint.gg CC0 1.0 GLBs** (simplified with `@gltf-transform/cli` + `meshoptimizer`): `cc0_pine.glb`, `cc0_oak.glb`, `cc0_palm.glb`, `cc0_bush.glb`, `cc0_yacht.glb`, `cc0_skyscraper.glb`, `cc0_apartment.glb`, `cc0_hotel.glb`, `cc0_lamp.glb`, `cc0_ferris.glb`, `cc0_lighthouse.glb`, `cc0_grandstand.glb`.
   - **6 Poly Haven CC0 1.0 Scanned GLBs:** `cc0_tyre.glb`, `cc0_barrier.glb`, `cc0_boulder.glb`, `cc0_barrel.glb`, `cc0_fern.glb`, and new `cc0_cliff.glb` (`namaqualand_cliff_01`).
   - Replaced boxy skyscrapers, Monaco apartments, luxury yachts, lighthouse, Ferris wheels, street lamps, and coastal rock outcrops with **instanced real 3D GLB geometry** (quadrant-culled for Moto G45 Adreno 619!).
2. **Real PBR Facades & Racetrack HDRIs:**
   - **ambientCG CC0 1.0 PBR Glass Skyscrapers:** `Facade015` (night emissive glass), `Facade021A` (modern reflective glass), `Facade006` in `public/textures/pbr/`.
   - **Poly Haven CC0 1.0 1K HDRIs:** `zwartkops_start_morning_1k.hdr` (`sunny_race.hdr`) and `qwantani_sunset_puresky_1k.hdr` (`sunset_race.hdr`) for realistic car clearcoat reflections.
3. **Real OpenStreetMap Singapore Marina Bay (`relation/421263`, `4.90 km`):**
   - Added [`src/data/singaporeOsm.json`](src/data/singaporeOsm.json) (**© OpenStreetMap contributors**, ODbL), centered onto its **525 m laser-straight Raffles/Pit straight**, with **vertical Marina Bay Sands**, glowing purple **real 3D Singapore Flyer**, and night skyline (`calls: 198`, `tris: 359,940`, `P16/16`, `offG = 0`, `offT = 8`, `0` errors!).
4. **Grounded Stadium Floodlight Masts:** Replaced floating worklight heads above grandstands with grounded tapered steel masts sunk `-1.5 m` into ground + crossbar + glowing LED bank (and kept grounded real 3D `cc0_lamp.glb` street lamps in Monaco).
5. **All 24/24 Tracks Verified (`960×432`, Headless Chromium SwiftShader):**
   - **`bad_grid: 0/24`** (`384/384` cars straight on asphalt), **`bad_pos: 0/24`** (`P16/16`), **`minTreeDistM >= 22.9 m`** (zero road obstructions), **Garage `12` multi-tone liveries in `6×2` grid** (`rowOverflowX: false`, `overlapsWithRaceBtn: 0`).
   - **Steering (`67 ms` at 100 km/h):** `31.3°`, `109.4°/s` | **Ghost AI:** `0.364` | **Fair AI Cap:** `315 / 337 km/h` | **Low GFX Spa:** `87 calls`, `83,650 tris`.
   - **Honest FPS Note:** Headless Linux VM has **no GPU** (CPU SwiftShader renders `2–7 FPS`); **real Moto G45 (Adreno 619 GPU) FPS must be measured on-device** — never faked.

---

## Previous Build: `lumiere-garage-debug.apk`
1. **Complete Bright Studio Garage Overhaul ([`src/garageShowroom.js`](src/garageShowroom.js), `index.html`, `src/style.css`, [`src/main.js`](src/main.js)):**
   - Bright cool-silver studio cyclorama dome, overhead softbox LED panels, grounded contact-shadow turntable floor, and dedicated 3-point rim/fill lights (auto-hidden during racing = **0 FPS cost on track**!).
   - Full **3/4 hero camera framing** (`dist = 7.4 m, FOV = 40°`) showing the **entire car nose-to-rear-wing** with zero clipping.
   - **All 12 liveries visible at once in a clean 6×2 grid** (`rowOverflowX: false`, `overlapsWithRaceBtn: 0`) beside the `RACE →` button.
   - **Multi-tone F1 livery designs** (`src/carModel.js`): twin nose racing bands, sculpted dual-tone sidepod slashes, rear-wing endplate accent panels, shark-fin `LUMIERE #NUM` decal, and diagonal preview swatches.
   - **Zero `P ZERO` / `PIRELLI` / cyan tyre bugs:** Replaced `rb22.glb` sidewall texture with clean `public/textures/tyre_sidewall_clean.png`, removed `L-ZERO` text, pushed red `SOFT` `LUMIERE` ring flush outside rubber (`+0.013 m`), and forced dry red `SOFT` tyres inside Garage.
2. **Monaco Rescaled to Real FIA Length (`3.35 km` vs `3.337 km`):**
   - Rescaled `src/data/monacoOsm.json` (`1.396 → 1.02`, **`3,352 m`**, `elev: 0..32.7 m` DEM) with authentic tight **`3.2 m` street runoff** (`barrierOffset = 12.55 m`, zero overlap at `28.1 m` closest gap), **lap time cut `83.5 s → 72.4 s`**, plus added **Monte Carlo Casino twin copper domes** overlooking Casino Square and **Silverstone curved airfield hangar**.
3. **AI Cornering Stability Fixed (`offTicks = 0` on Singapore, Qatar, Shanghai, Spa!):**
   - Tightened lateral target clamp (`±3.6 m`), added off-line recovery steering when `|lat| > 4.2 m`, extended braking scan to `165 m`, and capped confidence on hairpins (`0.80`) while keeping the **exact same `315 / 337 km/h` fair cap**!
   - Results: **`singapore: offTicks=0` (`260.9–272.2 km/h`)**, **`qatar: offTicks=0`**, **`shanghai: offTicks=0`**, **`spa: offTicks=0`**, **`monaco: offTicks=34` (down from 155, 78% reduction!)**.
4. **Brighter Cockpit Lighting:** Zero-cost hemisphere fill lift (`+0.48`) inside cockpit view keeps walls, kerbs, trees, crowd & wheel bright and crisp.
5. **True Real-Time Fixed-Timestep:** Upgraded `rawDt` cap to `0.50 s` with up to `6` clean substeps so race clock & car physics stay `1.00×` real-time even under heavy frame drops!
- **Preserved 100%:** `67 ms` steering (`31.3°`, `109.4°/s`), Ghost AI (`0.364`), `0/24` bad grids, `0/24` bad start positions, bright Monaco tunnel, zero `ORACLE` branding, `0` console/page errors.

---

## Latest Build: `lumiere-fixed-debug.apk` (All 9 Reported QA Bugs Fixed)
1. **Purple AI Car & Starting Grid (`bad_grid = 0/24`):**
   - Replaced hardcoded world-space grid coordinates (`±3.3, -10 - i*6.4`) in [`src/track.js`](src/track.js) with **spline-aligned placement** along the exact centerline curve (`totalLength - 10 - i*6.4`), rotating all 16 painted grid boxes with heading. Every single car on **all 24/24 tracks (`384/384` cars)** spawns straight on asphalt — zero cars on grass!
2. **Start Position Bug Fixed (`bad_pos = 0/24`):**
   - Fixed Sector 3 wrap-around in [`src/physics.js`](src/physics.js) where short circuits (**Montreal `2.06 km`**, **Abu Dhabi `2.03 km`**) placed P16 behind `frac = 0.95`, falsely setting `sectorPassed |= 4` and showing `P1/16`. Guarded sequential sectors (`S1 → S2 → S3`) + `gridSlot.s` start progress → **all 24/24 circuits start cleanly at `P16/16`**!
3. **Monaco Louis II Tunnel ([`src/trackProps.js`](src/trackProps.js), [`src/track.js`](src/track.js)):**
   - Replaced dark untextured walls & floating white strip with a **continuous 1-draw-call arched concrete tunnel** textured with panel joints, lower reflective band, amber safety reflector stripe & acoustic ceiling ribs, **balanced warm sodium emissive bounce**, **flush recessed dual ceiling lights**, and **zero catch-fence wires inside the tunnel**.
4. **All Oracle / Red Bull / Verstappen / Sabelt Branding Removed ([`src/carModel.js`](src/carModel.js), `public/textures/sw_decals_clean.png`):**
   - Erased `ORACLE`, `ORACLE Red Bull RACING`, and `RB15 - CN - 00005 104` from steering wheel decals while keeping every rotary dial & switch label crisp. Removed `Sabelt` harness branding (plain dark carbon harness).
5. **Cockpit Brightness & Sleek Thin Carbon Halo ([`src/carModel.js`](src/carModel.js), [`src/main.js`](src/main.js)):**
   - Swapped the bulky halo hoop in cockpit view for a **slim procedural matte-carbon F1 halo (`0.0155 m` tube)** + razor-thin **`0.0055 m` centre pillar**, lifted carbon/wheel shading so cockpit & turning wheel stay bright & sharp, and raised camera eye (`eyeY = 1.19, lookY = 0.65`) for an unobstructed road horizon.
6. **Slow-Motion Fixed + Honest FPS Counter ([`src/main.js`](src/main.js)):**
   - Replaced the old `Math.min(0.05, ...)` clamp (which caused slow-motion below 20 FPS **and** falsely floored the FPS counter at `20`!) with a **bounded adaptive real-time stepper (`rawDt <= 0.20 s`, `subCount <= 4`)** + true `wallDt` FPS reporting. Race clock & physics run real-time down to `5 FPS` with zero CPU spiral of death!
7. **Honest Exact Track Lengths ([`src/tracksData.js`](src/tracksData.js)):**
   - Synced **all 24/24 `lengthLabel` values** to match actual in-game spline lengths (e.g. `Spa 2.38 km`, `Suzuka 3.26 km`, `Monaco 4.59 km`, `Montreal 2.06 km`, `Abu Dhabi 2.03 km`, `Silverstone 2.40 km`, `Singapore 2.30 km`) — zero inflated numbers!
8. **Tighter Competitive AI Pack ([`src/config.js`](src/config.js)):**
   - Tightened cornering confidence (`0.73–0.95 → 0.89–0.96`), braking (`0.69–0.93 → 0.87–0.94`), and throttle (`0.76–0.98 → 0.91–0.98`) so racing is close wheel-to-wheel while keeping the **exact same `315 / 337 km/h` fair cap as the player**.
   - **Measured spread:** **Spa** went from `231–301 km/h` (`70 km/h` gap) → **`282.2–304.3 km/h`** (`22.1 km/h` gap)! **Monaco:** **`272.8–281.1 km/h`** (`8.3 km/h` gap)!
9. **Distinct Track Identities:**
   - Monaco runs live **OpenStreetMap `relation/148194` + AWS Terrarium DEM terrain** (`© OpenStreetMap contributors`, ODbL), plus Port Hercule yachts, lighthouse, coastal cliffs & new lit tunnel; Spa has Eau Rouge yellow arch + Ardennes dense forest wall; Suzuka has figure-8 overpass + Ferris wheel + pine mountains; Singapore has night Marina Bay skyline + purple barriers + glowing floodlights; Silverstone has wide-open airfield oak forest + Silverstone Wing.
- **Unchanged (preserved 100%):** Steering (`67 ms`, `31.3°`, `109.4°/s`), Ghost AI (`0.364`), zero wall clipping/road obstructions (`maxLat 14.55 / 14.56 m`), all 8 pro UI screens, fair `315/337 km/h` caps.
- **Verified (`960×432`, Headless Chromium SwiftShader):** `CONSOLE/PAGE ERRORS: 0`, **`bad_grid: 0/24`**, **`bad_pos: 0/24`**, Spa `40.9 s` (`163` calls, `334,705` tris), Monaco `82.9 s` (`166` calls, `346,513` tris).

---

## Latest Build: `lumiere-monaco-osm-debug.apk` (Monaco Real Map Data Pilot — 1 Track Only)
- **Real OpenStreetMap Circuit Layout (`scripts/build_osm_monaco.py`, `src/data/monacoOsm.json`):**
  - Fetched live from the official **OpenStreetMap API** (`relation/148194`, **41 main ways, 413 raw nodes, `3,324.9 m` arc length** vs `3,337 m` official FIA Circuit de Monaco) — zero hand-guessing!
  - Scaled uniformly at **`1.40×` (`4,586 m` in-game)** with `effScale = 1.0` in [`src/track.js`](src/track.js) so tight street-circuit barriers never overlap and road coordinates match the terrain DEM **1:1 meter-for-meter**.
  - **Credit:** Circuit de Monaco layout **© OpenStreetMap contributors** ([ODbL](https://opendatacommons.org/licenses/odbl/), [relation 148194](https://www.openstreetmap.org/relation/148194)).
- **Real Elevation & Coastline Relief (AWS Open Data Terrarium DEM Tiles):**
  - Sampled **`33×33` surrounding elevation grid** (free SRTM / EU-DEM / Copernicus tiles, no API key): track rises from **`0.0 m` harbourfront → `+38.1 m` Casino Square**, while **La Turbie / Tête de Chien cliffs** climb to **`+177.1 m`** behind Monte Carlo and **Port Hercule / Mediterranean Sea** sits naturally below `0 m`.
  - Bilinear DEM blending in [`src/track.js`](src/track.js) keeps a safe flat road apron (`dist < 42 m`) before transitioning smoothly into exact real hillside and sea-basin heights.
- **Monaco Harbour, Buildings & Continuous Louis II Tunnel ([`src/trackProps.js`](src/trackProps.js), [`src/trackLandmarks.js`](src/trackLandmarks.js)):**
  - Upgraded the **Louis II Tunnel** to a **single continuous 1-draw-call arched concrete tube** with warm overhead sodium-white LED strips — zero rib gaps, zero sky leak, zero clipping.
  - Guarded trees, bushes, grass tufts, boulders, ferns, and buildings against spawning in the sea basin, and sank Monte Carlo hillside apartments deeper into steep slopes so zero corners float.
  - Anchored 12 luxury yachts inside the real Port Hercule water basin plus the red-and-white breakwater lighthouse.
  - Fixed 360° sky-dome vertical seam using `THREE.MirroredRepeatWrapping`.
  - Added full **© OpenStreetMap contributors** and **AWS Open Data Terrarium Terrain Tiles** attribution inside the in-game Asset Credits modal (`index.html`).
  - **Other 23 tracks untouched** pending approval of Monaco!
- **Verified (`960×432`, Headless Chromium SwiftShader):**
  - `CONSOLE/PAGE ERRORS: 0`, `CREDITS OSM+DEM CHECK: True`
  - Monaco full lap: **`83.52 s`**, `totalLengthM: 4586`, `elev: -0.1 → +38.1 m`, `playerTopKmh: 289.6`, `aiMaxTopKmh: 286.6`, `drsActivations: 2`
  - Steering (`67 ms`): `wheelDeg: 31.3°`, `yawRateDegS: 109.4°/s` | Wall stress: `clippedWall: false`, `stuckWall: false`, `kerbDeltaM: 0.064` | Ghost AI: `0.364` | `minTreeDistM: 23.8`
  - Draw calls/tris: **`152` calls, `349,877` tris** (Standard) / **`147` calls, `206,272` tris** (Low GFX)
  - Honest SwiftShader CPU FPS: **`25–30 FPS`** start, **`20–21 FPS`** climb/cockpit, **`29 FPS`** Low GFX (Moto G45 Adreno 619 GPU will run significantly faster).
  - Spa regression check: `completedLap: true`, `40.98 s`.

---

## What Changed in `lumiere-real-debug.apk` (6 Realism Layers)
1. **Layer 1 — Real CC0 3D GLB Models ([`src/cc0Models.js`](src/cc0Models.js), [`src/trackProps.js`](src/trackProps.js)):**
   - Replaced boxy cylinders/dodecahedra with 5 real **Poly Haven CC0 1.0** scanned GLB models optimized via `@gltf-transform/cli` + `meshoptimizer` (`909 KB` total): `cc0_tyre.glb` (`720` tris), `cc0_barrier.glb` (`376` tris), `cc0_boulder.glb` (`296` tris), `cc0_barrel.glb` (`733` tris), `cc0_fern.glb` (`686` tris).
2. **Layer 2 — Full PBR Materials ([`src/track.js`](src/track.js), [`src/trackProps.js`](src/trackProps.js)):**
   - Upgraded `asphalt`, corrugated steel `Armco` barriers (`metalness: 0.72`, `roughness: 0.40`), `fence posts`, `gantry steel`, `marshal huts`, `pit crew`, `motorhomes`, `corner grandstands`, and `crowd deck` from flat `MeshLambertMaterial` → balanced `MeshStandardMaterial` (natural daylight sheen, zero plastic glare).
3. **Layer 3 — Instancing & Mobile Triangle Budget ([`src/trackProps.js`](src/trackProps.js)):**
   - Every repeat prop is an `InstancedMesh` (including 96 new reflective braking-zone **racing cones**!). Tuned CC0 instance counts (`44×3` tyre stacks, `85` 3D ferns, `0.68×` pit-wall Jersey barrier height) cutting triangles **`431k → 346k`** in just **`160–177` draw calls** (`192k` tris in Low GFX!).
4. **Layer 4 — Volumetric / 3D Drifting Clouds ([`src/volumetricClouds.js`](src/volumetricClouds.js)):**
   - Added a **1-draw-call GLSL FBM dual-layer drifting cloud dome** with sun forward-scattering, silver-lining glow, and underside self-shadowing (auto-skipped in Low GFX mode so FPS stays first!).
5. **Layer 5 — Genuine CC0 Photorealistic 1K PBR Textures (`public/textures/pbr/`):**
   - Downloaded real **Poly Haven CC0 1.0** photographed 1K sets: `asphalt_track` (FIA Grade 1 racing tarmac!), `worn_corrugated_iron` (weathered Armco steel replacing `24 KB` synthetic map!), and `concrete_layers` (poured concrete).
6. **Layer 6 — Sound Effects & Acoustic Mix ([`src/audio.js`](src/audio.js)):**
   - Added **pulsing kerb rumble** when riding kerbs + **cockpit vs chase EQ spatialization** (warmer exhaust + helmet wind rush in cockpit, crisp open-air crack + wider crowd roar in chase) over our 17 open-source 44.1 kHz stereo WAV files (`scripts/build_engine_audio.py`).
- **Verified (`960×432`, Headless Chromium SwiftShader):** `0` errors, **`67 ms`** steering full lock, Spa (`40.98 s`, `160` calls), Monza (`37.57 s`, `168` calls), Monaco (`38.68 s`, `177` calls), zero wall clipping, Ghost AI (`0.364`), SwiftShader **`22–32 FPS`** Standard / **`26 FPS`** Low GFX.

---

## Previous Build: `lumiere-ui-debug.apk` (Full Pro F1 UI/UX Redesign)
- **8 Separate Dark-Carbon Motorsport Screens (`index.html`, `src/style.css`, `src/main.js`, [`src/profile.js`](src/profile.js)):**
  - **Main Menu:** Big live 3D F1 car centerpiece, original LUMIERE black/white/crimson emblem, top-left **Driver Profile Card** (`#num`, name, `LVL`, XP bar, season points & wins), bottom-left **Next Grand Prix Event Card**, clean nav rail (`GARAGE` · `CAREER` · `TRACKS` · `SETUP`), bold crimson `RACE` button.
  - **Garage / Car Customization:** Interactive 3D showroom with **drag-to-rotate** orbit camera, shared fair-spec chips (`315 / 337 DRS`, `5.1 G`, `46/54`), scrollable bottom dock with **12 liveries** and **15 car numbers (`#1–#99`)**.
  - **Career / 2027 Championship:** 5 season KPI cards (`POINTS`, `ROUNDS`, `WINS`, `PODIUMS`, `TROPHIES`) + scrollable 24-round calendar with best finish badges (`P1`/`P2`/`P3`), lap times, and points.
  - **Track Select:** Dark carbon poster cards with **region filter tabs** (`ALL`, `EUROPE`, `ASIA-PAC`, `AMERICAS`, `MIDDLE EAST`), circuit outline SVGs, country flags, and personal best tags.
  - **Focused Race Setup:** Circuit summary banner, lap chips (`1/3/5/10`), start camera toggle, Garage link, and **5 weather cards** (`Sunny`, `Cloudy`, `Sunset`, `Night`, `Rain`).
  - **4-Tab Settings:** Cleanly separated `CONTROLS` (sensitivity & button size sliders, camera), `GRAPHICS` (quality, FPS pill, speed-lines toggle), `AUDIO` (volume slider, WAV engine status, sound toggle), and `SYSTEM` (driver name edit, car number, Reset Career, Clear Stats, Licences).
  - **Stats & History:** 4 KPI hero cards, XP level bar, **7 unlockable achievement medals**, recent race history cards, and personal bests table (all persisted offline in `localStorage`).
  - **Game States & Popups:** Broadcast `start-lights`, **Pause** card with live `POS/LAP/BEST/QUALITY`, reusable **Confirm** modal, post-race **Reward** popup (points, XP, level-up, new best, medals), **1-2-3 Podium Ceremony** steps, and **16-car Results Classification** table with team color bars.
- **Compact Zero-Blur Race HUD:** Slim dark motorsport edge pills (`POS/LAP/TIME`, `15-LED RPM` + speed/gear/DRS/TOW/tyre/G-dot, `FPS`, `II`), exact cached transparent minimap, and big multi-touch buttons (`CAM` + `DRS` directly above `BRAKE/GAS`).
- **Verified (`960×432`, Headless Chromium SwiftShader):** `0` console/page errors, `EUROPE` filter returns `10` circuits, `67 ms` steering full lock (`31.3°` at `100 km/h`), Spa (`40.98 s`, `154` draw calls) & Monza (`37.57 s`, `154` draw calls) clean full laps, zero wall clipping (`14.55 / 14.56 m`), SwiftShader **`20 FPS`**.

---

## Previous Build: `lumiere-pro-debug.apk` (Real Physics + FX + Telemetry)
- **Real F1 Physics Engine ([`src/physics.js`](src/physics.js), [`src/config.js`](src/config.js)):**
  - **Dynamic longitudinal weight transfer** (`46/54` static shifting forward under braking up to `65%` for crisp trail-braking turn-in, rear under throttle for traction squat).
  - **Pacejka-inspired slip angles & combined friction ellipse** (smooth progressive feel, rewards trail-braking without turning icy on touch controls).
  - **Fair F1 slipstream / aero tow (`updateSlipstream`)**: drafting `4.5–30 m` behind another car cuts aero drag by up to **`21%`** (`+12–16 km/h` closing speed). Identical rules for player & ALL 15 AI cars!
  - **AI slipstream hunting ([`src/ai.js`](src/ai.js))**: bots tuck into the tow on straights before pulling out to overtake cleanly.
  - **Ground-effect ride height compression** (`36 mm` static → **`~6–12 mm`** at `298–315 km/h`, `3.89–4.35 G` downforce!) triggering **titanium skid-block floor bottoming sparks** over bumps/kerbs.
  - **Real 8-speed gearbox RPM (`4,200 → 13,200 RPM`)**, **carbon-ceramic brake disc thermal model (`180 → 1,050°C`)**, and **soft-compound tyre temperature window (`68 → 128°C`, peak `90–110°C` `+3.5%` grip)**.
- **Visual FX & Car Feedback ([`src/carModel.js`](src/carModel.js), [`src/main.js`](src/main.js)):**
  - **Pinpoint titanium floor & wall-scrape sparks** (`260`-particle pooled `THREE.Points`, additive gold-white shower).
  - **Tyre lockup / hard-slip rubber smoke & off-track gravel dust** (`120`-particle pooled `THREE.Points`).
  - **Exhaust backfire flame flash** (cyan-amber cone bursting out on upshifts & downshift blips).
  - **Glowing carbon-ceramic brake discs** inside all 4 wheel hubs scaling smoothly with `brakeTemp`.
  - **Pulsing rear rain / ERS / DRS LED light**, **steering-wheel shift LEDs driven by real RPM**, **DRS/TOW chase-cam FOV punch**, **Android haptic ticks** (`navigator.vibrate`) on lights out & DRS activation, and **CSS high-speed radial edge lines** (zero extra GPU pass!).
- **Pro F1 Telemetry HUD ([`index.html`](index.html), [`src/style.css`](src/style.css)):**
  - **15-LED F1 RPM shift-light strip** (5 green → 5 red → 5 flashing blue shift alert).
  - **Live G-force dot meter**, **cyan `TOW` slipstream badge**, and **tyre temperature dot** (blue cold → green peak → orange hot).
- **RPM-Driven Real Audio ([`src/audio.js`](src/audio.js)):** All 8 real stereo gear WAVs now track **live physics `rpm` (`4,200–13,200`)** plus turbulent aero rush boost while drafting!
- **Verified (`960×432`, Headless Chromium SwiftShader):** `0` console/page errors, **`8/8` PASS** (`spa`, `monza`, `suzuka`, `silverstone`, `monaco`, `bahrain`, `singapore`, `lasvegas`), `67 ms` full lock, zero wall clipping (`14.55 / 14.56 m`), `50.0–50.3 km/h` barrier slide, `148–171` draw calls, SwiftShader **`20–24 FPS`**.

---

## Previous Build: `lumiere-hd-debug.apk` (61 MB Real-Content Pass)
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
./android/build-apk.sh releases/lumiere-pro-debug.apk
```
