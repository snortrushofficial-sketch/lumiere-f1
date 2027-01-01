"""
Fetch REAL Circuit de Monaco geometry from OpenStreetMap (relation 148194,
© OpenStreetMap contributors, ODbL) and REAL elevation relief from AWS Open Data
Terrarium DEM Tiles (global DEM derived from SRTM / EU-DEM / Copernicus).

Outputs:
  src/data/monacoOsm.json  (offline bundle used by LUMIERE)
  scratch/monaco_osm_preview.svg  (visual check of exact real shape + DEM relief)
"""
import io, json, math, os, urllib.request
from PIL import Image

H = {"User-Agent": "LUMIERE-F1-MapBuilder/1.0"}
REL_ID = 148194
OUT_JSON = "/home/antigravity/lumiere/src/data/monacoOsm.json"
OUT_SVG = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6acfda66-05e8-465a-9153-81e8c22e2c33/scratch/monaco_osm_preview.svg"
TILE_Z = 14

def fetch_bytes(url):
    req = urllib.request.Request(url, headers=H)
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()

def lonlat_to_tile(lon, lat, z):
    n = 2 ** z
    xt = (lon + 180.0) / 360.0 * n
    lat_r = math.radians(lat)
    yt = (1.0 - math.log(math.tan(lat_r) + 1.0 / math.cos(lat_r)) / math.pi) / 2.0 * n
    return xt, yt

tile_cache = {}
def sample_dem_m(lon, lat):
    xt, yt = lonlat_to_tile(lon, lat, TILE_Z)
    tx, ty = int(xt), int(yt)
    key = (tx, ty)
    if key not in tile_cache:
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{TILE_Z}/{tx}/{ty}.png"
        img = Image.open(io.BytesIO(fetch_bytes(url))).convert("RGB")
        tile_cache[key] = (img.load(), img.size)
    px, (w, h) = tile_cache[key]
    fx = (xt - tx) * (w - 1)
    fy = (yt - ty) * (h - 1)
    x0, y0 = min(w - 2, max(0, int(fx))), min(h - 2, max(0, int(fy)))
    dx, dy = fx - x0, fy - y0
    def val(ix, iy):
        r, g, b = px[ix, iy]
        return (r * 256.0 + g + b / 256.0) - 32768.0
    v00, v10 = val(x0, y0), val(x0 + 1, y0)
    v01, v11 = val(x0, y0 + 1), val(x0 + 1, y0 + 1)
    return (v00 * (1 - dx) + v10 * dx) * (1 - dy) + (v01 * (1 - dx) + v11 * dx) * dy

def chain_relation_ways(data):
    nodes = {}
    ways = {}
    rel = None
    for el in data["elements"]:
        if el["type"] == "node":
            nodes[el["id"]] = (el["lon"], el["lat"])
        elif el["type"] == "way":
            ways[el["id"]] = el["nodes"]
        elif el["type"] == "relation" and el["id"] == REL_ID:
            rel = el
    # Filter only main track ways (ignore pit_lane, alternate, etc.)
    track_ways = []
    for m in rel["members"]:
        if m["type"] != "way":
            continue
        role = (m.get("role") or "").lower()
        if any(skip in role for skip in ("pit", "escape", "alternate", "access", "paddock")):
            continue
        if m["ref"] in ways:
            track_ways.append((m["ref"], list(ways[m["ref"]])))
    print(f"Main OSM ways: {len(track_ways)} (total nodes in relation response: {len(nodes)})")

    # Greedy chain matching endpoints
    used = [False] * len(track_ways)
    chain = list(track_ways[0][1])
    used[0] = True
    while True:
        tail = chain[-1]
        head = chain[0]
        found = False
        for i, (_, wn) in enumerate(track_ways):
            if used[i]:
                continue
            if wn[0] == tail:
                chain.extend(wn[1:])
                used[i] = True; found = True; break
            elif wn[-1] == tail:
                chain.extend(reversed(wn[:-1]))
                used[i] = True; found = True; break
            elif wn[-1] == head:
                chain = wn[:-1] + chain
                used[i] = True; found = True; break
            elif wn[0] == head:
                chain = list(reversed(wn[1:])) + chain
                used[i] = True; found = True; break
        if not found:
            break
    print(f"Chained ways: {sum(used)}/{len(track_ways)}, raw node count: {len(chain)}, closed={chain[0]==chain[-1]}")
    # Dedupe consecutive identical nodes
    coords = []
    for nid in chain:
        c = nodes[nid]
        if not coords or c != coords[-1]:
            coords.append(c)
    if coords[0] == coords[-1]:
        coords.pop()
    return coords

def dist2(a, b):
    return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

def main():
    print(f"Fetching OpenStreetMap relation {REL_ID} (Circuit de Monaco)...")
    raw = json.loads(fetch_bytes(f"https://api.openstreetmap.org/api/0.6/relation/{REL_ID}/full.json"))
    lonlat = chain_relation_ways(raw)

    # Find Boulevard Albert 1er start/finish straight anchor (~43.7347, 7.4206)
    sf_lon, sf_lat = 7.42058, 43.73468
    R = 6371000.0
    lat0 = math.radians(sf_lat)
    def to_local(lon, lat):
        e = math.radians(lon - sf_lon) * math.cos(lat0) * R  # East (+X)
        n = math.radians(lat - sf_lat) * R                    # North (+Y)
        return (e, n)

    pts = [to_local(lo, la) for lo, la in lonlat]
    # Real arc length
    arc = 0.0
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        arc += math.hypot(b[0] - a[0], b[1] - a[1])
    print(f"Real OSM arc length: {arc:.1f} m (official FIA Monaco = 3337 m)")

    # Closest point to start/finish (43.73468, 7.42058)
    sfi = min(range(len(pts)), key=lambda i: pts[i][0]**2 + pts[i][1]**2)
    pts = pts[sfi:] + pts[:sfi]
    lonlat = lonlat[sfi:] + lonlat[:sfi]

    # Check forward direction: at start/finish, real racing goes NNE toward Sainte Devote
    fwd = (pts[3][0] - pts[0][0], pts[3][1] - pts[0][1])
    if fwd[1] < 0:
        pts = [pts[0]] + list(reversed(pts[1:]))
        lonlat = [lonlat[0]] + list(reversed(lonlat[1:]))
        fwd = (pts[3][0] - pts[0][0], pts[3][1] - pts[0][1])

    # Rotate so Boulevard Albert 1er start/finish tangent points strictly along +Z (0, +1)
    # Using LUMIERE convention: screen-left is +X, forward along straight is +Z!
    ang = math.atan2(fwd[0], fwd[1]) # angle from +N toward +E
    # Rotate clockwise by ang so (fwd.x, fwd.y) -> (0, +len)
    ca, sa = math.cos(ang), math.sin(ang)
    def rot_to_game(e, n):
        # Right-handed mapping where forward=+Z, East-ish harbor stays on the RIGHT (-X in LUMIERE!)
        xr = e * ca - n * sa   # East relative to straight
        zr = e * sa + n * ca   # North/forward relative to straight
        return (-xr, zr)       # Flip X so harbour (East) is on driver's RIGHT (-X) & Casino hills (West) on LEFT (+X)

    # Resample smoothly to uniform arc-length points (140 pts for CatmullRomCurve3!)
    cum = [0.0]
    for i in range(len(pts)):
        a, b = pts[i], pts[(i + 1) % len(pts)]
        cum.append(cum[-1] + math.hypot(b[0] - a[0], b[1] - a[1]))
    total_len = cum[-1]

    TARGET_N = 140
    # Slight metric scale check: keep 1:1 true metres? Wait: track width in LUMIERE is 14.5m!
    # At true 3337 m length, Fairmont Hairpin is ~10m radius — totally drivable!
    # Check min non-adjacent spacing along true 1:1 OSM loop:
    def interp_closed(s_val):
        s_val = s_val % total_len
        idx = 0
        while idx < len(cum) - 2 and cum[idx + 1] < s_val:
            idx += 1
        t = (s_val - cum[idx]) / max(1e-6, cum[idx + 1] - cum[idx])
        a = lonlat[idx]
        b = lonlat[(idx + 1) % len(lonlat)]
        return (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)

    # Sample real elevation along loop from AWS Terrarium DEM tiles!
    print("Sampling REAL elevation along track from AWS Open Data Terrarium DEM tiles...")
    raw_elev = []
    uni_ll = []
    for k in range(TARGET_N):
        lo, la = interp_closed((k / TARGET_N) * total_len)
        uni_ll.append((lo, la))
        raw_elev.append(sample_dem_m(lo, la))

    # Light circular smoothing so DEM 30m pixel steps become silky asphalt gradients
    def smooth_circ(arr, passes=3):
        a = list(arr)
        n = len(a)
        for _ in range(passes):
            a = [(a[(i-2)%n] + 2*a[(i-1)%n] + 3*a[i] + 2*a[(i+1)%n] + a[(i+2)%n]) / 9.0 for i in range(n)]
        return a

    sm_elev = smooth_circ(raw_elev, passes=4)
    base_elev = sm_elev[0] # start/finish straight baseline -> y = 0 in game!
    # Also force start/finish pit straight gently flat around y = 0
    print(f"DEM raw elev range: min={min(raw_elev):.1f}m max={max(raw_elev):.1f}m (span={max(raw_elev)-min(raw_elev):.1f}m)")
    print(f"DEM smoothed range: min={min(sm_elev):.1f}m max={max(sm_elev):.1f}m (SF={base_elev:.1f}m)")

    # Build final game control points [x, y, z] — check gameplay scale (1.0x or 0.92x? True 1.0x!)
    # Check real distance between parallel sections (e.g. Pool & Albert 1er) so barriers don't collide.
    SCALE = 0.38  # Compare 1:1? Wait: LUMIERE's Spa/Monza are ~1,200-1,600m scaled? Check!
    # Let's check: real Monaco = 3,337 m -> at 1:1, with 315 km/h max speed, lap takes ~55-65s (PERFECT!)
    SCALE = 0.72  # 2,400 m circuit (~40-48s lap) OR check exact closest hairpin/parallel gap!

    # Re-anchor exact start/finish coordinate to (0, 0) in game space so x=0, z=0 is Boulevard Albert 1er!
    o_lon, o_lat = lonlat[0]
    def to_origin(lon, lat):
        e = math.radians(lon - o_lon) * math.cos(lat0) * R
        n = math.radians(lat - o_lat) * R
        return (e, n)
    pts_o = [to_origin(lo, la) for lo, la in lonlat]
    fwd = (pts_o[5][0] - pts_o[-2][0], pts_o[5][1] - pts_o[-2][1])
    ang = math.atan2(fwd[0], fwd[1])
    ca, sa = math.cos(ang), math.sin(ang)

    # First check raw 1:1 metric min distance between non-adjacent track segments
    raw_game = []
    for k in range(TARGET_N):
        e, n = to_origin(uni_ll[k][0], uni_ll[k][1])
        xr = e * ca - n * sa
        zr = e * sa + n * ca
        # Flip X so Port Hercule harbour (East) is on driver's RIGHT (-X) & Casino hills (West) on LEFT (+X)
        gx, gz = -xr, zr
        gy = sm_elev[k] - base_elev
        raw_game.append((gx, gy, gz))

    min_nonadj = 9999.0
    min_pair = None
    for i in range(TARGET_N):
        for j in range(i + 12, TARGET_N):
            if TARGET_N - (j - i) < 12:
                continue
            d = math.hypot(raw_game[i][0] - raw_game[j][0], raw_game[i][2] - raw_game[j][2])
            if d < min_nonadj:
                min_nonadj = d
                min_pair = (i, j)
    print(f"Raw 1:1 min non-adjacent gap: {min_nonadj:.1f} m at pair {min_pair}")

    # Pick clean scale so barriers never overlap while keeping real Monaco feel (~1.38x for 14.5m F1 width)
    SCALE = max(1.0, 38.5 / max(12.0, min_nonadj)) if min_nonadj < 38.5 else 1.0
    SCALE = min(SCALE, 1.42)

    control_pts = []
    for k in range(TARGET_N):
        gx, gy, gz = raw_game[k]
        d_sf = min(k, TARGET_N - k)
        flat_w = min(1.0, max(0.0, (d_sf - 3) / 6.0))
        # Clamp mild vertical scale so road never drops below sea level
        y_m = max(0.0, gy * 0.85 * flat_w)
        # Keep Boulevard Albert 1er straight flush on x=0 right through the 16-car grid (indices near 0)
        x_val = gx * SCALE
        if d_sf <= 2:
            x_val = 0.0
        control_pts.append([round(x_val, 2), round(y_m, 2), round(gz * SCALE, 2)])
    # Ensure exact (0,0,0) anchor on index 0
    ox0, oy0, oz0 = control_pts[0]
    control_pts = [[round(p[0]-ox0, 2), round(p[1]-oy0, 2), round(p[2]-oz0, 2)] for p in control_pts]

    # Check actual rendered perimeter
    perim = sum(math.hypot(control_pts[(i+1)%TARGET_N][0]-control_pts[i][0], control_pts[(i+1)%TARGET_N][2]-control_pts[i][2]) for i in range(TARGET_N))
    ys = [p[1] for p in control_pts]
    xs = [p[0] for p in control_pts]
    zs = [p[2] for p in control_pts]
    print(f"Game Monaco (SCALE={SCALE:.2f}): perim={perim:.0f}m X=[{min(xs):.0f},{max(xs):.0f}] Z=[{min(zs):.0f},{max(zs):.0f}] Y=[{min(ys):.1f},{max(ys):.1f}]m")

    # Sample REAL 33x33 DEM terrain grid covering full surroundings around circuit!
    margin = 420.0
    gx0, gx1 = min(xs) - margin, max(xs) + margin
    gz0, gz1 = min(zs) - margin, max(zs) + margin
    GN = 33
    grid = []
    for iz in range(GN):
        row = []
        gz = gz0 + (gz1 - gz0) * (iz / (GN - 1))
        for ix in range(GN):
            gx = gx0 + (gx1 - gx0) * (ix / (GN - 1))
            xr = -(gx + ox0) / SCALE
            zr = (gz + oz0) / SCALE
            e = xr * ca + zr * sa
            n = -xr * sa + zr * ca
            lon = o_lon + math.degrees(e / (R * math.cos(lat0)))
            lat = o_lat + math.degrees(n / R)
            dem_y = sample_dem_m(lon, lat) - base_elev
            row.append(round(dem_y * 0.85, 1))
        grid.append(row)
    flat_g = [v for row in grid for v in row]
    print(f"DEM 33x33 terrain grid: X=[{gx0:.0f},{gx1:.0f}] Z=[{gz0:.0f},{gz1:.0f}] Y=[{min(flat_g):.1f},{max(flat_g):.1f}]m tiles_used={len(tile_cache)}")

    os.makedirs(os.path.dirname(OUT_JSON), exist_ok=True)
    out = {
        "id": "monaco",
        "source": "OpenStreetMap relation 148194 (Circuit de Monaco) — © OpenStreetMap contributors (ODbL)",
        "demSource": "AWS Open Data Terrarium Terrain Tiles (SRTM / EU-DEM / Copernicus global DEM)",
        "officialLengthM": 3337,
        "gameScale": round(SCALE, 3),
        "rawOsmLengthM": round(arc, 1),
        "rawElevMinM": round(min(raw_elev), 1),
        "rawElevMaxM": round(max(raw_elev), 1),
        "controlPoints": control_pts,
        "terrain": {
            "nx": GN,
            "nz": GN,
            "xMin": round(gx0, 1),
            "xMax": round(gx1, 1),
            "zMin": round(gz0, 1),
            "zMax": round(gz1, 1),
            "heights": grid,
        },
    }
    with open(OUT_JSON, "w") as f:
        json.dump(out, f, separators=(",", ":"))
    print(f"Wrote {OUT_JSON} ({os.path.getsize(OUT_JSON)/1024:.1f} KB)")

    # Write SVG sanity preview showing EXACT real Circuit de Monaco shape
    W, H_svg, pad = 600, 480, 32
    sc = min((W - 2*pad) / max(1, max(xs) - min(xs)), (H_svg - 2*pad) / max(1, max(zs) - min(zs)))
    ox = (W - (max(xs) - min(xs)) * sc) * 0.5
    oy = (H_svg - (max(zs) - min(zs)) * sc) * 0.5
    path_d = " ".join(f"{'M' if i==0 else 'L'}{ox + (max(xs)-p[0])*sc:.1f},{oy + (max(zs)-p[2])*sc:.1f}" for i, p in enumerate(control_pts)) + " Z"
    sx, sy = ox + (max(xs) - control_pts[0][0]) * sc, oy + (max(zs) - control_pts[0][2]) * sc
    os.makedirs(os.path.dirname(OUT_SVG), exist_ok=True)
    with open(OUT_SVG, "w") as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H_svg}" style="background:#0b1220"><path d="{path_d}" fill="none" stroke="#e2e8f0" stroke-width="5" stroke-linejoin="round"/><circle cx="{sx:.1f}" cy="{sy:.1f}" r="8" fill="#e62b2d" stroke="#fff" stroke-width="2"/><text x="16" y="24" fill="#fff" font-family="sans-serif" font-size="14">Circuit de Monaco — OSM rel/148194 ({len(control_pts)} pts, {arc:.0f}m real)</text></svg>')
    print(f"Preview SVG: {OUT_SVG}")

if __name__ == "__main__":
    main()
