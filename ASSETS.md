# LUMIERE — Open Assets & Licences Manifest

Every 3D model, PBR texture, HDRI sky map, circuit dataset, and audio sample shipped in **LUMIERE** is **free / open-source** (`CC0 1.0 Public Domain`, `CC BY 4.0`, or `ODbL`). **Zero paid assets, zero copyrighted brand logos.**

All team/sponsor/tyre branding (`ORACLE`, `Red Bull`, `RB15`, `Sabelt`, `P ZERO`, `PIRELLI`) has been scrubbed from the car textures (`public/textures/sw_decals_clean.png`, `public/textures/tyre_sidewall_clean.png`).

---

## 1. Formula 1 Car 3D Model (`CC BY 4.0`)

| File | Original Asset | Author | Licence | Notes |
| --- | --- | --- | --- | --- |
| `public/models/rb22.glb` (`1.8 MB`) | [2026 Redbull RB22](https://sketchfab.com/3d-models/2026-redbull-rb22-0a3d24a58e0549d591a5a48c22eec383) | Tyler_Dave (Dave Love) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Debranded, matte-carbon cockpit Halo, thin centre pillar, 12 multi-tone player liveries |
| `public/models/rb22_low.glb` (`1.5 MB`) | Simplified LOD of above | Tyler_Dave (Dave Love) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Low GFX player car LOD |
| `public/models/rb22_ai.bin` (`98 KB`) | Ultra-low instanced AI body mesh | Derived from above | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | 15 instanced AI opponents |

---

## 2. Real 3D Environment & Architecture GLB Models (`CC0 1.0` — 18 Models)

All models below are **CC0 1.0 Universal (Public Domain)**, optimized with `@gltf-transform/cli` + `meshoptimizer` (`weld` + `simplify` + `resize` + JPEG texture compression) for mobile WebView (`InstancedMesh` + quadrant distance culling).

### Poly Haven Scanned Photoreal Assets (`CC0 1.0`)

| File | Size | Triangles | Asset & Source Link | Usage |
| --- | --- | ---: | --- | --- |
| `public/models/cc0_tyre.glb` | 190 KB | 720 | [old_tyre](https://polyhaven.com/a/old_tyre) (MP) | Corner tyre barrier stacks (instanced) |
| `public/models/cc0_barrier.glb` | 183 KB | 376 | [concrete_road_barrier_02](https://polyhaven.com/a/concrete_road_barrier_02) (Amal Kumar) | Pit-wall & corner concrete jersey barriers |
| `public/models/cc0_boulder.glb` | 155 KB | 296 | [rock_07](https://polyhaven.com/a/rock_07) | Natural boulders & desert rock outcrops |
| `public/models/cc0_barrel.glb` | 219 KB | 733 | [Barrel_01](https://polyhaven.com/a/Barrel_01) | Pit garage & marshal post safety barrels |
| `public/models/cc0_fern.glb` | 157 KB | 2,007 | [fern_02](https://polyhaven.com/a/fern_02) | Trackside forest ferns outside barriers |
| `public/models/cc0_cliff.glb` | 244 KB | 2,357 | [namaqualand_cliff_01](https://polyhaven.com/a/namaqualand_cliff_01) | Scanned coastal/mountain cliffs (Monaco, Portimao, Spa, Spielberg, desert) |

### Mint.gg Public-Domain 3D Library (`CC0 1.0` — 12 New Real Models)

Source index: [https://mint.gg/free-3d-models](https://mint.gg/free-3d-models) — [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/)

| File | Size | Triangles | Source Slug | Usage |
| --- | --- | ---: | --- | --- |
| `public/models/cc0_pine.glb` | 343 KB | 6,356 | `pine-tree` | Nearest-row 3D pine trees (Spa, Suzuka, Spielberg, Monza) |
| `public/models/cc0_oak.glb` | 301 KB | 5,164 | `oak-tree` | Nearest-row 3D oak trees (Silverstone, Monza, Montreal, Melbourne) |
| `public/models/cc0_palm.glb` | 1,077 KB | 14,798 | `coconut-palm-tree` | Nearest-row 3D palm trees (Bahrain, Qatar, Abu Dhabi, Miami, Jeddah, Monaco) |
| `public/models/cc0_bush.glb` | 638 KB | 10,636 | `bush` | Nearest-row 3D undergrowth bushes outside barriers |
| `public/models/cc0_yacht.glb` | 420 KB | 5,406 | `luxury-motor-yacht` | Monaco Port Hercule & Miami marina superyachts |
| `public/models/cc0_skyscraper.glb` | 363 KB | 4,278 | `futuristic-skyscraper` | Singapore, Las Vegas, Miami, Jeddah, Baku, Shanghai, Melbourne skylines |
| `public/models/cc0_apartment.glb` | 577 KB | 7,868 | `apartment-building` | Monaco Monte Carlo Riviera & street-circuit apartments |
| `public/models/cc0_hotel.glb` | 652 KB | 8,398 | `hotel` | Coastal & city skyline hotel anchors |
| `public/models/cc0_lamp.glb` | 164 KB | 2,504 | `street-light` | Monaco street-circuit lampposts |
| `public/models/cc0_ferris.glb` | 614 KB | 7,826 | `ferris-wheel` | Singapore Flyer, Suzuka, Bahrain & Abu Dhabi Ferris wheels |
| `public/models/cc0_lighthouse.glb` | 485 KB | 5,834 | `lighthouse` | Monaco Port Hercule breakwater lighthouse |
| `public/models/cc0_grandstand.glb` | 9 KB | 128 | `grandstand` | Corner grandstand wing structures flanking crowd tiers |

---

## 3. PBR Photo Textures (`CC0 1.0`)

### Poly Haven (`https://polyhaven.com/textures`)
- [asphalt_track](https://polyhaven.com/a/asphalt_track) (`public/textures/pbr/asphalt_*.jpg`)
- [concrete_layers](https://polyhaven.com/a/concrete_layers) (`public/textures/pbr/concrete_*.jpg`)
- [worn_corrugated_iron](https://polyhaven.com/a/worn_corrugated_iron) (`public/textures/pbr/metal_*.jpg`)
- [leafy_grass](https://polyhaven.com/a/leafy_grass) (`public/textures/pbr/grass_*.jpg`)
- [aerial_grass_rock](https://polyhaven.com/a/aerial_grass_rock) (`public/textures/pbr/aerial_rock_*.jpg`, `hill_rock_*.jpg`)
- [gravel_road](https://polyhaven.com/a/gravel_road) (`public/textures/pbr/gravel_*.jpg`)

### ambientCG (`https://ambientcg.com`) — New Skyscraper Glass & Night PBR Facades
- [Facade015](https://ambientcg.com/a/Facade015) (`public/textures/pbr/facade015/` — Color, Emission, NormalGL, Roughness) — Night city skyscrapers
- [Facade021A](https://ambientcg.com/a/Facade021A) (`public/textures/pbr/facade021a/` — Color, Emission, Metalness, NormalGL, Roughness) — Modern daytime glass skyscrapers
- [Facade006](https://ambientcg.com/a/Facade006) (`public/textures/pbr/facade006/` — Color, Metalness, NormalGL, Roughness) — Secondary architectural facades

### Debranded / Project Textures
- `public/textures/sw_decals_clean.png` — Scrubbed steering-wheel switches (zero `ORACLE` / `Red Bull` / `RB15`)
- `public/textures/tyre_sidewall_clean.png` — Scrubbed tyre sidewall (zero `P ZERO` / `PIRELLI` / barcode)
- `public/textures/sky_dome_*.jpg`, `grass_*.jpg`, `kerb_*.jpg`, `crowd_real.jpg`, `pit_real.jpg`, `tree_*.png`, `bush_sage.png`, `grass_tuft.png` — Seamless environment textures & alpha-cutout far-forest billboard sprites

---

## 4. HDRI Environment Maps (`CC0 1.0`, Poly Haven)

| File | Source | Usage |
| --- | --- | --- |
| `public/hdris/sunny_race.hdr` | [zwartkops_start_morning](https://polyhaven.com/a/zwartkops_start_morning) (1K HDR) | Daytime racetrack clearcoat car reflections |
| `public/hdris/sunset_race.hdr` | [qwantani_sunset_puresky](https://polyhaven.com/a/qwantani_sunset_puresky) (1K HDR) | Sunset golden reflections |
| `public/hdris/cloudy.hdr` | Poly Haven CC0 1K HDR | Overcast soft reflections |
| `public/hdris/rain.hdr` | Poly Haven CC0 1K HDR | Rain & night wet reflections |

---

## 5. Real Map & Terrain Elevation Data (`ODbL` / Open Data)

| Circuit | File | Source | Length | Licence |
| --- | --- | --- | --- | --- |
| **Monaco** (Monte Carlo) | `src/data/monacoOsm.json` | [OpenStreetMap relation 148194](https://www.openstreetmap.org/relation/148194) + [AWS Open Data Terrarium DEM](https://registry.opendata.aws/terrain-tiles/) | `3.35 km` (official `3.337 km`) | **© OpenStreetMap contributors** ([ODbL](https://opendatacommons.org/licenses/odbl/)) |
| **Singapore** (Marina Bay) | `src/data/singaporeOsm.json` | [OpenStreetMap relation 421263](https://www.openstreetmap.org/relation/421263) | `4.97 km` (official `4.940 km`) | **© OpenStreetMap contributors** ([ODbL](https://opendatacommons.org/licenses/odbl/)) |

---

## 6. Audio (`Original Open-Source Synthesis`)

- 17 stereo 44.1 kHz WAV files in `public/audio/` generated programmatically by `scripts/build_engine_audio.py` (engine harmonics per RPM/gear, tyre scrub/screech, aerodynamic wind, crowd ambience, DRS chime, countdown beeps). Free/open-source, zero copyright risk.

---

## 7. Open-Source Libraries

- **Three.js** (`MIT`)
- **Vite** (`MIT`)
- **@gltf-transform/cli** (`MIT`) & **meshoptimizer** (`MIT`)
