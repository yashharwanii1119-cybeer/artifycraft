import glob
import os
import statistics
from PIL import Image, ImageFilter

SRC_DIR = os.path.join('public', 'images', 'nameplates')
OUT_DIR = os.path.join(SRC_DIR, 'clean')
os.makedirs(OUT_DIR, exist_ok=True)

files = sorted(glob.glob(os.path.join(SRC_DIR, 'nameplate-*.png')))

for path in files:
    img = Image.open(path).convert('RGBA')
    w, h = img.size
    px = img.load()

    # Estimate plate interior background color from upper-center & lower-center strips
    bg_samples = []
    for y in range(int(h * 0.20), int(h * 0.80), max(1, h // 45)):
        for x in range(int(w * 0.28), int(w * 0.82), max(1, w // 35)):
            r, g, b, a = px[x, y]
            if a > 200:
                max_c, min_c = max(r, g, b), min(r, g, b)
                sat = (max_c - min_c) / max(1, max_c)
                if sat < 0.25 and (r + g + b) / 3 > 140:
                    bg_samples.append((r, g, b))

    if bg_samples:
        bg_r = int(statistics.median(c[0] for c in bg_samples))
        bg_g = int(statistics.median(c[1] for c in bg_samples))
        bg_b = int(statistics.median(c[2] for c in bg_samples))
    else:
        bg_r, bg_g, bg_b = (245, 240, 228)

    bg_lum = (bg_r + bg_g + bg_b) / 3.0

    # Detect text pixels inside the plate interior (0.28..0.82 width, 0.20..0.80 height)
    mask = Image.new('L', (w, h), 0)
    mpx = mask.load()
    x0, x1 = int(w * 0.28), int(w * 0.82)
    y0, y1 = int(h * 0.20), int(h * 0.80)

    for y in range(y0, y1):
        for x in range(x0, x1):
            r, g, b, a = px[x, y]
            if a < 128:
                continue
            lum = (r + g + b) / 3.0
            dist = abs(r - bg_r) + abs(g - bg_g) + abs(b - bg_b)
            # Text is noticeably darker or higher contrast than the light plate background
            if lum < bg_lum - 35 and dist > 75:
                mpx[x, y] = 255

    # Dilate slightly to cover anti-aliased text edges, then feather
    mask = mask.filter(ImageFilter.MaxFilter(5))
    mask = mask.filter(ImageFilter.GaussianBlur(radius=1.5))

    # Build smooth local background by blurring a copy of the image
    smooth_bg = img.filter(ImageFilter.GaussianBlur(radius=max(6, min(w, h) // 45)))
    out = Image.composite(smooth_bg, img, mask)
    out.save(os.path.join(OUT_DIR, os.path.basename(path)))

print(f'Prepared {len(files)} clean nameplate canvases in {OUT_DIR}')
