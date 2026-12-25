# LUMIERE — Mobile F1 Racing Game (24-Track Fix Build)

A mobile F1 racing game built with **Vite**, **Three.js**, **24 Formula 1 Grand Prix circuits**, **5 weather conditions (including Night)**, **Poly Haven CC0 HDRIs + PBR maps**, **custom panoramic skies**, **ghost AI overtaking**, **fair DRS zones**, and an offline **Android WebView APK**.

> **Direct APK Download (`lumiere-fix-debug.apk`, 13 MB):**
> https://github.com/snortrushofficial-sketch/lumiere-f1/releases/download/v0.2.0-fix/lumiere-fix-debug.apk
>
> *(Builds from this release onward are hosted via GitHub Releases; `dist/` and `releases/*.apk` are now gitignored to keep the repository fast and lightweight.)*

---

## Urgent Fixes in `lumiere-fix-debug.apk`
1. **Ground Height, Clipping & Road-Over-Car Fixes (`src/track.js`, `src/physics.js`, `src/tracksData.js`, `src/trackProps.js`):**
   - **Exact chord + lateral kerb/verge height:** `querySurface()` now interpolates directly between the adjacent rendered ribbon vertices (`p0 → p1`), includes the exact raised FIA kerb slope (`+0.022 m → +0.072 m`), and adds slight clearance so asphalt never z-fights or renders over the car.
   - **Post-move grounding & faster road pitch:** `state.y` and `state.roadPitch` now update *after* moving `x, z` and clamping against barriers (zero 1-frame nose dip on climbs).
   - **Scaled all 24 circuits `1.85×` horizontally:** eliminated hairpin barrier self-overlaps, folded inner road ribbons, and extreme grades across all 24 circuits while preserving exact poster shapes.
   - **Suzuka figure-8 bridge clearance:** dropped underpass (`y=0.5..1.5`) below overpass (`y=8..12`) for **`9.5 m` clearance**, added vertical `refY` preference in `findClosestSample()`, and moved bridge columns outside the road.
   - **Terrain apron & prop clearances:** expanded flat road apron to `dist < 52 m` at `minTrackHeightNear - 0.95 m` so terrain triangles never cut through roads/underpasses; widened Monaco tunnel arch radius to `16.8 m` (outside barrier); flushed tyre stacks along outer walls; guarded Bahrain tower / Ferris wheel / yachts against road centerline; kept trees `>= 30 m` from road.
   - **Non-clipping sliding barrier collision:** barrier clamp set to `maxBarrierOffset - 1.30 m` (car half-width `1.15 m` + `0.15 m` margin) with smooth tangential yaw alignment and low scrape friction (`50.5–51.0 km/h` slide speed while steering into a wall at 200 km/h — zero sticking or penetration).
2. **Stutter / Frame-Time Optimization (`src/main.js`, `src/trackProps.js`):**
   - Merged `OutputPass` + `GradeVignetteShader` into a single `OutputGradeShader` (ACES Filmic + sRGB + grade + vignette) and dropped `FXAA` on Standard mobile (`5 → 3` post-processing passes, keeping half-res `UnrealBloomPass`).
   - Added `renderer.compile(scene, camera)` shader precompile before countdown to eliminate frame-1 freezes.
   - Cached static minimap outline/DRS zones/start bar onto an offscreen canvas (`1 drawImage` + 12 dots per frame).
   - Batched night/desert floodlight glow halos into a single `THREE.Points` draw call instead of 30+ sprites.
   - Eliminated per-frame heap allocations in `querySurface()` (`_qsPre`/`_qsPost` pooled buffers) and `getRaceStandings()` (reused `standingsBuf`).
   - Fixed `getRenderStats()` to report true scene draw calls/triangles (`136` on Spa Standard, `144` on Singapore Night — `passes=3`).
3. **Steering Verified Identical to PBR v2 (`src/config.js`, `src/physics.js`):**
   - `maxSteerRad`: `0.72 rad` (`41.3°` at 0 km/h) | `steerInitialBite`: `0.28` (zero dead zone) | Full lock: `4` frames = **`66.7 ms`**.
   - `50 km/h`: `34.7°` lock (`161.7 °/s`, `5.0 G`) · `100 km/h`: `30.5°` (`106.5 °/s`, `5.3 G`) · `200 km/h`: `23.8°` (`64.5 °/s`, `6.4 G`) · `315 km/h`: `17.3°` (`55.0 °/s`, `8.6 G`).
   - Live keyboard/wheel test: holding Left = `steer=-1`, `+134.4 °/s`; holding Right = `steer=1`, `-134.4 °/s` (steering wheel, front tyres & direction match).
4. **Repo Cleanup:**
   - Removed 8 older APKs (`.apk`/`.idsig`) from `releases/`, keeping only the latest two locally (`lumiere-24tracks-debug.apk` and `lumiere-fix-debug.apk`).
   - Added `dist/`, `releases/*.apk`, and `releases/*.idsig` to `.gitignore`.

---

## Verified 24/24 Track Test Results (`960×432`, Headless Chromium SwiftShader)
- **Result:** **`24/24 PASS | 0 console/page errors`**
- Every single circuit passed: completed full lap, `wallMax = 14.55 / 14.56 m` (zero clipping), smooth wall slide (`50.5–51.0 km/h`, zero sticking), exact kerb height (`+0.07 m`), and `grass → asphalt` off-track/return detection.
- **Honest FPS note:** The build VM runs CPU-only SwiftShader WebGL (`20–27 FPS` ceiling). Real Moto G45 (Snapdragon 6s Gen 3 / Adreno 619) FPS and frame pacing must be verified on-device; switch `Settings → Quality: Low` if Standard dips below 45 FPS on dense night circuits or Rain.
- **Draw calls note:** True scene draw calls are `136` (Spa) and `144` (Singapore Night) with 12 cars, PBR terrain, crowd/pit/gantry, 480 trees, 440 bushes, and tufts — down substantially after batching floodlights and cutting post-processing from 5 to 3 passes, though still slightly above 100 in Standard mode.

---

## Build Commands
```bash
npm install
npm run dev
npm run build
./android/build-apk.sh releases/lumiere-fix-debug.apk
```
