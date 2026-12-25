# LUMIERE — Mobile F1 Racing Game (24-Track Calendar Build)

A mobile F1 racing game built with **Vite**, **Three.js**, **24 Formula 1 Grand Prix circuits**, **5 weather conditions (including Night)**, **Poly Haven CC0 HDRIs + PBR maps**, **custom panoramic skies**, **ghost AI overtaking**, **fair DRS zones**, **post-processing (`UnrealBloomPass` + `FXAA` + grading + vignette)**, and an offline **Android WebView APK**.

> **Download latest APK directly:** [`releases/lumiere-24tracks-debug.apk`](releases/lumiere-24tracks-debug.apk) (`minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 24 circuits, biome textures, HDRIs, skies, crowd/pit/kerb/asphalt PBR sets, 3D car LODs, and audio bundled inside). All previous APKs remain intact in `releases/`.

---

## What Was Added in the 24-Track Build (`lumiere-24tracks-debug.apk`)
1. **All 24 Formula 1 Grand Prix Circuits (`src/tracksData.js`):**
   - **Bahrain** (Sakhir), **Saudi Arabia** (Jeddah), **Australia** (Melbourne), **Japan** (Suzuka), **China** (Shanghai), **Miami**, **Canada** (Montréal), **Monaco** (Monte Carlo), **Portugal** (Portimão), **Great Britain** (Silverstone), **Austria** (Spielberg), **Belgium** (Spa), **Hungary** (Budapest), **Italy** (Monza), **Spain** (Madrid), **Azerbaijan** (Baku), **Türkiye** (Istanbul), **Singapore** (Marina Bay), **USA** (Austin), **Mexico City**, **São Paulo** (Interlagos), **Las Vegas**, **Qatar** (Lusail), and **Abu Dhabi** (Yas Marina).
   - Scrollable dark-poster **Track Select** grid showing crisp circuit outlines with red start markers, offline-safe SVG country flags, city names, length, corner count, and elevation.
   - Tapping any track opens **Race Setup** with its default weather, **5 weather options** (`Sunny`, `Cloudy`, `Sunset`, `Night`, `Rain`), **laps selector** (`1 / 3 / 5 / 10`), and starting camera mode.
2. **Biome-Authentic Environments & Props (`src/track.js`, `src/trackProps.js`):**
   - **Desert (`bahrain`, `qatar`, `abudhabi`):** rippled golden sand (`sand_desert.jpg`), date palms (`tree_palm.png`), flat desert dunes, floodlight masts, glowing red Sakhir tower & Ferris wheel.
   - **Night Street Circuits (`singapore`, `jeddah`, `lasvegas`, `baku`, `miami`):** glowing glass skyscrapers (`city_facade.jpg`), flat urban horizon, dark slate street verges, floodlight glow halos, starry indigo sky (`sky_dome_night.jpg`), Singapore Flyer Ferris wheel.
   - **Monaco:** Mediterranean Riviera hillside apartments, dark slate street verges, coastal harbour with moored yachts, lit tunnel, sunny sky.
   - **Forest / Classic (`spa`, `suzuka`, `silverstone`, `monza`):** lush deep-green grass & forested hills (flat countryside on Silverstone, dramatic Eau Rouge elevation on Spa), red-yellow weathered kerbs (`kerb_red_yellow.jpg`) on Spa/Spielberg/Monza, Suzuka bridge supports.
   - **Park / Lake / Modern / Rolling Hills:** infield lakes (`melbourne`, `montreal`, `silverstone`), alpine snow caps restricted to `spielberg` / `portimao`, big LED race screens, marshal posts, tyre stacks, instanced pit crew, behind-fence corner crowd strips + country flags, and boulders.
3. **Rain Black Car Fix (`src/carModel.js`):**
   - Lowered player chassis `metalness`, `clearcoat`, and `envMapIntensity` (darker obsidian base `0x0a0c10` in both dry and wet) so the car stays black with red accents instead of reflecting overcast storm skies like chrome.
4. **Core Features Preserved:**
   - Instant low-latency speed-sensitive steering (`41.3°` max low-speed lock, `66.7 ms` full lock, zero dead zone) + unbroken multi-touch (`CAM` + `DRS` buttons above `GAS`, plus vertical swipe camera).
   - **Ghost AI Cars:** zero player-vs-AI collision with smooth transparency fade (`~0.35` opacity) when overlapping; track barriers stay solid.
   - **Fair DRS:** `2` zones/circuit, identical `315 → 337 km/h` rule for player and all 11 AI cars.
   - **Exact live minimap** per track with green DRS zones.
   - **Web Audio:** 8-speed RPM engine curve, upshift blips, tyre screech, wind, countdown & DRS beeps, persisted Master Volume slider.

---

## Build & Run Commands
```bash
npm install
npm run dev       # Local Vite dev server
npm run build     # Production build -> dist/
./android/build-apk.sh releases/lumiere-24tracks-debug.apk
```

---

## Verified Test Results (Headless Chromium SwiftShader, `960×432`)
- **Console / Page Errors:** `0` errors across Track Select, 6 live biome captures, and 8 full-lap circuit simulations.
- **Track Select:** `24` circuit cards rendered cleanly with outlines, SVG flags, names, cities, and metadata.
- **Full-Lap Autopilot Simulations (all `completed=True`, `drs=2`):**
  - `bahrain`: `33.17 s` | Player `256.2` / AI `201.1–273.7 km/h` | elev `[-0.1, 10.1] m` | off-track `14` ticks
  - `monaco`: `26.37 s` | Player `249.8` / AI `196.9–245.2 km/h` | elev `[-0.3, 16.1] m` | off-track `0`
  - `suzuka`: `38.88 s` | Player `286.6` / AI `220.4–288.6 km/h` | elev `[-0.3, 12.1] m` | off-track `0`
  - `spa`: `28.62 s` | Player `268.8` / AI `216.9–265.1 km/h` | elev `[-0.2, 42.0] m` | off-track `0`
  - `singapore`: `33.92 s` | Player `235.7` / AI `187.5–248.9 km/h` | elev `[0, 0] m` | off-track `7`
  - `silverstone`: `31.53 s` | Player `257.8` / AI `201.8–251.7 km/h` | elev `[-0.1, 4.0] m` | off-track `3`
  - `lasvegas`: `24.23 s` | Player `273.9` / AI `211.6–281.9 km/h` | elev `[0, 0] m` | off-track `7`
  - `abudhabi`: `24.70 s` | Player `257.2` / AI `203.2–260.5 km/h` | elev `[-0.2, 6.0] m` | off-track `0`
- **Honest FPS Note:** The build VM runs CPU-only **SwiftShader WebGL** (`~20–22 FPS` ceiling, never faked). Real **Moto G45 (Snapdragon 6s Gen 3 / Adreno 619)** FPS must be measured on-device; switch `Settings → Quality: Low` if Standard drops below 45 FPS in dense tracks or Rain.

---

## Asset Credits & Licences
- **F1 Car Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Poly Haven HDRIs & PBR Maps (CC0 1.0):** `kloofendal_48d_partly_cloudy_puresky`, `overcast_soil_puresky`, `qwantani_sunset_puresky`, `approaching_storm`, `asphalt_02`, `asphalt_track`, `leafy_grass`, `cliff_side`, `aerial_grass_rock`, `gravel_road`, `concrete`, `corrugated_iron`.
- **Custom-Generated Biome & Track Textures:** `sky_dome_sunny/cloudy/sunset/rain/night.jpg`, `sand_desert.jpg`, `city_facade.jpg`, `kerb_worn.jpg`, `kerb_red_yellow.jpg`, `crowd_real.jpg`, `pit_real.jpg`, `grass_tuft.png`, `tree_palm.png`.
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sound is procedural Web Audio.
