import os, glob, math
from PIL import Image, ImageFile, ImageFilter, ImageEnhance, ImageOps
ImageFile.MAXBLOCK = 16 * 1024 * 1024

ART_DIR = "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/6acfda66-05e8-465a-9153-81e8c22e2c33"
TEX_DIR = "/home/antigravity/lumiere/public/textures"
PBR_DIR = os.path.join(TEX_DIR, "pbr")

def find_art(prefix):
    matches = sorted(glob.glob(os.path.join(ART_DIR, f"{prefix}_*.jpg")))
    if not matches:
        matches = sorted(glob.glob(os.path.join(ART_DIR, f"{prefix}_*.png")))
    return matches[-1] if matches else None

def make_seamless(im, margin_frac=0.12):
    """Cross-blend wrapped edges softly so tiled 2K maps show zero hard seams."""
    w, h = im.size
    shifted = Image.new("RGB", (w, h))
    hw, hh = w // 2, h // 2
    shifted.paste(im.crop((hw, hh, w, h)), (0, 0))
    shifted.paste(im.crop((0, hh, hw, h)), (hw, 0))
    shifted.paste(im.crop((hw, 0, w, hh)), (0, hh))
    shifted.paste(im.crop((0, 0, hw, hh)), (hw, hh))

    # Build smooth diamond blend mask
    mask = Image.new("L", (w, h), 0)
    mx = max(8, int(w * margin_frac))
    my = max(8, int(h * margin_frac))
    px = mask.load()
    for y in range(h):
        dy = min(y, h - 1 - y) / float(my)
        if dy > 1.0: dy = 1.0
        for x in range(w):
            dx = min(x, w - 1 - x) / float(mx)
            if dx > 1.0: dx = 1.0
            a = min(dx, dy)
            # Invert: 255 at border (take shifted seamless center), 0 in center (take original)
            px[x, y] = int(255 * (1.0 - a * a * (3.0 - 2.0 * a)))
    return Image.composite(shifted, im, mask)

def save_jpg(im, out_path, size=None, quality=94, sharpen=False):
    rgb = im.convert("RGB")
    if size and rgb.size != size:
        rgb = rgb.resize(size, Image.Resampling.LANCZOS)
    if sharpen:
        rgb = rgb.filter(ImageFilter.UnsharpMask(radius=1.1, percent=65, threshold=2))
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    rgb.save(out_path, "JPEG", quality=quality, subsampling=0, optimize=True)
    kb = os.path.getsize(out_path) / 1024
    print(f"  saved {rgb.size[0]}x{rgb.size[1]} ({kb:7.1f} KB) -> {os.path.relpath(out_path, TEX_DIR)}")

def build_normal_and_rough(src_im, out_nor, out_rough, size=(1024, 1024), strength=2.6, rough_base=185, rough_span=65, invert_rough=False):
    """Derive crisp Sobel normal & roughness maps from luminance height."""
    gray = src_im.convert("L").resize(size, Image.Resampling.LANCZOS)
    # Slight blur removes single-pixel JPEG ringing before derivative
    gray_b = gray.filter(ImageFilter.GaussianBlur(radius=0.55))
    w, h = size
    gp = gray_b.load()
    nor = Image.new("RGB", (w, h))
    npix = nor.load()
    rgh = Image.new("L", (w, h))
    rpix = rgh.load()

    for y in range(h):
        ym = (y - 1) % h
        yp = (y + 1) % h
        for x in range(w):
            xm = (x - 1) % w
            xp = (x + 1) % w
            tl = gp[xm, ym]; tc = gp[x, ym]; tr = gp[xp, ym]
            ml = gp[xm, y];  mc = gp[x, y];  mr = gp[xp, y]
            bl = gp[xm, yp]; bc = gp[x, yp]; br = gp[xp, yp]
            dx = ((tr + 2 * mr + br) - (tl + 2 * ml + bl)) / 255.0 * strength
            dy = ((bl + 2 * bc + br) - (tl + 2 * tc + tr)) / 255.0 * strength
            dz = 1.0
            inv_len = 1.0 / math.sqrt(dx * dx + dy * dy + dz * dz)
            npix[x, y] = (
                int(((-dx * inv_len) * 0.5 + 0.5) * 255),
                int(((-dy * inv_len) * 0.5 + 0.5) * 255),
                int((( dz * inv_len) * 0.5 + 0.5) * 255),
            )
            norm_v = mc / 255.0
            if invert_rough:
                norm_v = 1.0 - norm_v
            rv = int(max(12, min(252, rough_base + (norm_v - 0.5) * rough_span)))
            rpix[x, y] = rv

    os.makedirs(os.path.dirname(out_nor), exist_ok=True)
    nor.save(out_nor, "JPEG", quality=92, subsampling=0, optimize=True)
    rgh.save(out_rough, "JPEG", quality=90, optimize=True)
    print(f"  saved nor {size[0]}x{size[1]} ({os.path.getsize(out_nor)/1024:6.1f} KB) + rough ({os.path.getsize(out_rough)/1024:6.1f} KB)")

def clean_foliage_png(path, out_size=(1024, 1024)):
    """Upscale foliage cutout cleanly and eliminate stray 1-px alpha specks + dark mip bleed."""
    im = Image.open(path).convert("RGBA")
    r, g, b, a = im.split()
    # Hard-clean very faint noise pixels & kill border margin specks
    a_px = a.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            v = a_px[x, y]
            if x < 3 or y < 3 or x >= w - 3 or y >= h - 3:
                a_px[x, y] = 0
            elif v < 42:
                a_px[x, y] = 0
    # Morphological open (erode slightly -> dilate slightly) removes isolated 1px stray dust
    a_clean = a.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MaxFilter(3))
    # Resize smoothly
    rgb_big = Image.merge("RGB", (r, g, b)).resize(out_size, Image.Resampling.LANCZOS)
    rgb_big = rgb_big.filter(ImageFilter.UnsharpMask(radius=0.9, percent=55, threshold=2))
    a_big = a_clean.resize(out_size, Image.Resampling.LANCZOS)
    # Soft dark-halo mitigation: fill transparent pixels with average opaque leaf color
    out = rgb_big.convert("RGBA")
    out.putalpha(a_big)
    rp, gp, bp, ap = out.split()
    r_d, g_d, b_d, a_d = rp.load(), gp.load(), bp.load(), ap.load()
    sr = sg = sb = cnt = 0
    for y in range(0, out_size[1], 4):
        for x in range(0, out_size[0], 4):
            if a_d[x, y] > 180:
                sr += r_d[x, y]; sg += g_d[x, y]; sb += b_d[x, y]; cnt += 1
    avg = (sr // max(1, cnt), sg // max(1, cnt), sb // max(1, cnt))
    for y in range(out_size[1]):
        for x in range(out_size[0]):
            if a_d[x, y] == 0:
                r_d[x, y], g_d[x, y], b_d[x, y] = avg
    final_im = Image.merge("RGBA", (rp, gp, bp, ap))
    final_im.save(path, "PNG", optimize=True)
    print(f"  cleaned foliage {out_size[0]}x{out_size[1]} ({os.path.getsize(path)/1024:6.1f} KB) -> {os.path.relpath(path, TEX_DIR)}")

def main():
    print("Processing generated 2K photo textures...")

    # 1. Asphalt (2K albedo + 1.5K crisp normal/roughness)
    p = find_art("hd_asphalt_tex")
    if p:
        im = make_seamless(Image.open(p).convert("RGB"))
        save_jpg(im, os.path.join(PBR_DIR, "asphalt_rich.jpg"), (2048, 2048), 94, True)
        save_jpg(im, os.path.join(PBR_DIR, "asphalt_diff.jpg"), (2048, 2048), 92, False)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "asphalt_nor.jpg"), os.path.join(PBR_DIR, "asphalt_rough.jpg"), (1536, 1536), strength=3.2, rough_base=195, rough_span=72, invert_rough=True)

    # 2. Imperfect mixed grass (2K albedo + regional variants + 1.5K nor/rough)
    p = find_art("hd_grass_tex")
    if p:
        im = make_seamless(Image.open(p).convert("RGB"))
        save_jpg(im, os.path.join(PBR_DIR, "grass_diff.jpg"), (2048, 2048), 94, True)
        save_jpg(im, os.path.join(TEX_DIR, "grass_rich.jpg"), (2048, 2048), 93, True)
        # Coastal grass: cooler slightly brighter green
        coastal = ImageEnhance.Color(im).enhance(0.92)
        coastal = ImageEnhance.Brightness(coastal).enhance(1.06)
        save_jpg(coastal, os.path.join(TEX_DIR, "grass_coastal.jpg"), (1536, 1536), 92, False)
        # Tuscan/Monza grass: warmer sun-baked olive straw
        r, g, b = im.split()
        tuscan = Image.merge("RGB", (ImageEnhance.Brightness(r).enhance(1.12), ImageEnhance.Brightness(g).enhance(1.02), ImageEnhance.Brightness(b).enhance(0.84)))
        save_jpg(tuscan, os.path.join(TEX_DIR, "grass_tuscan.jpg"), (1536, 1536), 92, False)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "grass_nor.jpg"), os.path.join(PBR_DIR, "grass_rough.jpg"), (1536, 1536), strength=2.8, rough_base=224, rough_span=42)

    # 3. Rocky hillside (2K albedo + 1.5K nor/rough)
    p = find_art("hd_hill_rock_tex")
    if p:
        im = make_seamless(Image.open(p).convert("RGB"))
        save_jpg(im, os.path.join(PBR_DIR, "hill_rock_diff.jpg"), (2048, 2048), 94, True)
        save_jpg(im, os.path.join(TEX_DIR, "hill_diff.jpg"), (2048, 2048), 92, False)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "aerial_rock_nor.jpg"), os.path.join(PBR_DIR, "aerial_rock_rough.jpg"), (1536, 1536), strength=3.4, rough_base=218, rough_span=48)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "hill_rock_nor.jpg"), os.path.join(PBR_DIR, "hill_rock_rough.jpg"), (1024, 1024), strength=3.4, rough_base=218, rough_span=48)

    # 4. Desert sand (2K albedo + crisp rippled normal/rough)
    p = find_art("hd_sand_desert_tex")
    if p:
        im = make_seamless(Image.open(p).convert("RGB"))
        save_jpg(im, os.path.join(TEX_DIR, "sand_desert.jpg"), (2048, 2048), 94, True)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "gravel_nor.jpg"), os.path.join(PBR_DIR, "gravel_rough.jpg"), (1536, 1536), strength=2.7, rough_base=218, rough_span=44)

    # 5. Concrete (2K albedo + 1K nor/rough)
    p = find_art("hd_concrete_tex")
    if p:
        im = make_seamless(Image.open(p).convert("RGB"))
        save_jpg(im, os.path.join(PBR_DIR, "concrete_diff.jpg"), (2048, 2048), 93, True)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "concrete_nor.jpg"), os.path.join(PBR_DIR, "concrete_rough.jpg"), (1024, 1024), strength=2.0, rough_base=206, rough_span=46)

    # 6. Crowd, Pit Building, City Facade (razor-sharp hero facades!)
    p = find_art("hd_crowd_tex")
    if p:
        save_jpg(Image.open(p), os.path.join(TEX_DIR, "crowd_real.jpg"), (2048, 1152), 95, True)
    p = find_art("hd_pit_tex")
    if p:
        save_jpg(Image.open(p), os.path.join(TEX_DIR, "pit_real.jpg"), (2048, 1152), 95, True)
    p = find_art("hd_city_facade_tex")
    if p:
        save_jpg(Image.open(p), os.path.join(TEX_DIR, "city_facade.jpg"), (2048, 2048), 95, True)

    # 7. Weathered Kerbs (1024x1536 vivid bevels + tyre scuffs + crisp normal!)
    p = find_art("hd_kerb_ry_tex")
    if p:
        im = Image.open(p).convert("RGB")
        save_jpg(im, os.path.join(TEX_DIR, "kerb_red_yellow.jpg"), (1024, 1536), 95, True)
        build_normal_and_rough(im, os.path.join(PBR_DIR, "kerb_nor.jpg"), os.path.join(PBR_DIR, "kerb_rough.jpg"), (1024, 1536), strength=3.6, rough_base=188, rough_span=70)
    p = find_art("hd_kerb_worn_tex")
    if p:
        save_jpg(Image.open(p), os.path.join(TEX_DIR, "kerb_worn.jpg"), (1024, 1536), 95, True)

    # 8. Sky domes (crisp 2560x1440!)
    for wid, prefix in [("sunny", "hd_sky_sunny"), ("cloudy", "hd_sky_cloudy"), ("rain", "hd_sky_rain")]:
        p = find_art(prefix)
        if p:
            save_jpg(Image.open(p), os.path.join(TEX_DIR, f"sky_dome_{wid}.jpg"), (2560, 1440), 94, False)
    for wid in ["sunset", "night"]:
        sp = os.path.join(TEX_DIR, f"sky_dome_{wid}.jpg")
        if os.path.exists(sp):
            save_jpg(Image.open(sp), sp, (2560, 1440), 94, True)

    # 9. Clean & upscale alpha-cutout foliage (kills 1-px oak edge specks!)
    print("Cleaning & upscaling foliage PNG cutouts...")
    for fp, sz in [
        (os.path.join(PBR_DIR, "tree_pine.png"), (1024, 1024)),
        (os.path.join(TEX_DIR, "tree_oak.png"), (1024, 1024)),
        (os.path.join(TEX_DIR, "tree_cypress.png"), (1024, 1024)),
        (os.path.join(PBR_DIR, "tree_palm.png"), (768, 960)),
        (os.path.join(PBR_DIR, "bush_sage.png"), (1024, 512)),
        (os.path.join(PBR_DIR, "grass_tuft.png"), (768, 768)),
    ]:
        if os.path.exists(fp):
            clean_foliage_png(fp, sz)

if __name__ == "__main__":
    main()
