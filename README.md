# LUMIERE — Mobile F1 Racing Game (PBR v2 Build)

A mobile F1 racing game built with **Vite**, **Three.js**, **Poly Haven CC0 HDRIs + PBR maps**, **custom panoramic cloud skies**, **ghost AI overtaking**, **fair DRS zones**, **post-processing (`UnrealBloomPass` + `FXAA` + grading + vignette)**, and an offline **Android WebView APK**.

> **Download latest APK directly:** [`releases/lumiere-pbr-v2-debug.apk`](releases/lumiere-pbr-v2-debug.apk) (`12 MB`, `minSdk 26 / Android 8.0+`, landscape fullscreen, 100% offline — all 4 HDRIs, panoramic cloud skies, crowd/pit/kerb/asphalt textures, grass tufts, 3D car LODs, and 3 circuits bundled inside). Previous builds remain intact in `releases/` (including `lumiere-pbr-debug.apk` and the leaner `lumiere-master-debug.apk` for max raw FPS).

---

## What Was Upgraded in PBR v2 (`lumiere-pbr-v2-debug.apk`)
1. **Car Quality & Real F1 Proportions:**
   - Closer, lower heroic chase camera (`5.05 m` back, `54°` FOV) so the car commands the screen.
   - Glossy obsidian-black clearcoat player car (`MeshPhysicalMaterial`, `clearcoat: 1.0`, `envMapIntensity: 1.75`) with red racing lines, white trim pinstripe, sleek dark-carbon front wing endplates with red trim, visible front carbon wishbone suspension arms, driver helmet with crown + tinted visor, animated DRS rear wing flap, and rear rain/brake light glow.
   - **Pirelli-style hollow tyre sidewall rings** (`L-ZERO / SOFT` red ring in dry, `WET` blue ring in rain) with transparent center cutouts so the real metallic spoked gunmetal wheel hubs shine through!
   - **11 authentic-livery AI cars** (Scuderia Rosso crimson/white, Papaya/carbon, Silver Arrow/teal, Navy/yellow, British Racing Green/lime, Alpine blue/white, Midnight Navy/cyan, Championship White/red, Emerald/mint, Gunmetal/gold, and Gulf powder-blue/orange right beside the player — removed plain pink/brown cars and flat sidepod boxes).
2. **Weather & Sky Realism (Zero Flat Colour Skies):**
   - Custom seamless panoramic cloud sky domes rendered in **all 4 weathers** and **both quality modes** while Poly Haven CC0 1K HDRIs drive realistic PBR reflections:
     - **Sunny:** bright blue sky with scattered cumulus clouds + glowing sun disc.
     - **Cloudy:** rich layered overcast silver-grey cloud deck.
     - **Sunset:** golden-orange amber clouds + large glowing low sun disc + warm directional lighting.
     - **Rain:** dark slate storm clouds, mirror-reflective wet tarmac (`roughness: 0.09`, `envMapIntensity: 2.35`), rain streaks, wheel spray plumes, glowing red rear rain light & soft front light halos.
3. **Sharp Ridged Mountains & 3×+ Clustered Foliage:**
   - Ridged multifractal terrain (`96×96` Standard / `52×52` Low) with elevation/slope vertex colouring (grass → ochre canyon rock → dark cliff bands → alpine snow caps on high peaks) + smooth layered distant mountain ring.
   - **520 naturally grove-clustered trees** (`3.25×` previous `160`), **440 hillside/roadside bushes**, and **227 wild meadow grass tufts** (`grass_tuft.png`), all instanced (`3` draw calls total) and lit for crisp natural green daylight readability (strictly `>= 24.1 m` off the road).
4. **Road, Grandstand & Pit Building:**
   - High-contrast aggregate asphalt (`asphalt_rich.jpg` + normal + roughness maps), darker twin-track rubbered racing groove, corner braking tyre skid marks, **weathered scuffed red-white kerbs (`kerb_worn.jpg`)**, crisp white edge lines, **U-shaped FIA starting grid boxes**, green DRS zone road bars & `DRS` boards.
   - **Photorealistic grandstand crowd (`crowd_real.jpg`)** with roof-overhang shadow gradient, structural steel roof columns, clean fascia/balustrade banners, and **modern F1 pit building (`pit_real.jpg`)** with open lit garages, roller shutters, and upper glass hospitality windows.
5. **Ghost AI Cars (Zero Player-vs-AI Collision + Smooth Fade):**
   - Player-vs-AI collision removed completely — drive straight through any AI car to overtake!
   - When overlapping or close to the player, that AI car swaps smoothly into a pooled transparent ghost rig and fades down to **`opacity ≈ 0.35`** (measured `0.364`), then fades smoothly back to solid `1.0` when clear. Track barriers remain solid; AI-vs-AI racing/overtaking stays active.
6. **Fair DRS System (Player + All 11 AI):**
   - **2 straight-line DRS zones per circuit** (highlighted in bright emerald on the exact live minimap + green road lines & trackside `DRS` boards).
   - Shared rules across ALL 12 cars: `4.5 s` active flap opening (`~30°`), `+22 km/h` top speed cap (`315 → 337 km/h`, `0.72×` aero drag), `6.0 s` cooldown, closes automatically under braking.
   - Thumb-accessible **`DRS`** button next to `GAS` (also keyboard `E` / `Shift`), live HUD status badge (`DRS` / `OPEN 4.1s` / cooldown), and distinct DRS open/close audio beeps.
7. **Camera Button Placement, Swipe & Multi-Touch:**
   - **`CAM` button moved right beside `DRS` directly above `GAS`** — tap with right thumb **without releasing `GAS` or steering** (`touchstart` fires independently, zero dropped inputs verified!).
   - **Vertical swipe up/down** on the open screen area cycles camera modes (`Cockpit → Chase → T-Cam`).
8. **Sound + Master Volume Slider:**
   - Upgraded Web Audio engine (`src/audio.js`): 8-speed RPM curve with upshift dip/blip, turbo whine, cornering tyre screech, wet/gravel rumble, aero wind rush, countdown beeps, DRS activate/deactivate tones, and a persisted **Master Volume slider** in Settings.

---

## Verified Test Results (Headless Chromium SwiftShader)
- **Errors:** `0` console errors, `0` page errors.
- **Vegetation Counts (`soleil`, Standard):** `520` trees, `440` bushes, `227` grass tufts (`minTreeDistM: 24.1 m`).
- **Multi-Touch `CAM` + `GAS` + `LEFT`:** `left: true, gas: true` held unbroken while camera switched `cockpit → chase`.
- **Swipe Camera:** `chase → tcam` verified.
- **Ghost AI Overlap:** `ai_11` faded smoothly to `ghostOpacity: 0.364`.
- **Steering (`100 km/h` full left):** `66.7 ms` full lock (`30.5°`), `6.23 m` lateral @ `0.50 s`, `14.77 m` @ `1.00 s`.
- **Full-Lap DRS + Fairness (`sunny`):**
  - `Circuit du Soleil`: `34.38 s`, `2` DRS activations, player `297.2` / AI max `297.3 km/h`, `0` off-track ticks.
  - `Autodromo Verde`: `35.08 s`, `2` DRS activations, player `297.6` / AI max `300.8 km/h`, `0` off-track ticks.
  - `Silvercrest`: `41.72 s`, `2` DRS activations, player `280.6` / AI max `299.0 km/h` (`9` kerb-edge ticks).
- **Honest FPS Note:** Build VM uses CPU-only **SwiftShader WebGL** (`~20–22 FPS` ceiling). Real **Moto G45 (Snapdragon 6s Gen 3 / Adreno 619)** FPS must be measured on-device — if Standard drops below 45 FPS, switch `Settings → Quality: Low` or compare against `releases/lumiere-master-debug.apk`.

---

## Asset Credits & Licences
- **F1 Car Model:** *"2026 Redbull RB22"* by `Tyler_Dave` (Dave Love) — [Sketchfab](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- **Poly Haven HDRIs & PBR Maps (CC0 1.0):** `kloofendal_48d_partly_cloudy_puresky`, `overcast_soil_puresky`, `qwantani_sunset_puresky`, `approaching_storm`, `asphalt_02`, `asphalt_track`, `leafy_grass`, `cliff_side`, `aerial_grass_rock`, `gravel_road`, `concrete`, `corrugated_iron`.
- **Custom-Generated Photorealistic Textures:** seamless cloud sky domes (`sky_dome_*.jpg`), grandstand crowd (`crowd_real.jpg`), pit garage facade (`pit_real.jpg`), weathered kerb (`kerb_worn.jpg`), meadow grass tuft cutout (`grass_tuft.png`).
- **Libraries:** Three.js (MIT), meshoptimizer (MIT). Sound is procedural Web Audio.
