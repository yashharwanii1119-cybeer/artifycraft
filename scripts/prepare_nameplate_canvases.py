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

    # Crop to central plate region if wide wall mockup
    if w > h * 1.15:
        side = int(min(w, h) * 0.88)
        cx, cy = int(w * 0.52), int(h * 0.50)
        left = max(0, cx - side // 2)
        top = max(0, cy - side // 2)
        img = img.crop((left, top, min(w, left + side), min(h, top + side)))
        w, h = img.size

    px = img.load()

    # Sample plate interior background color
    bg_samples = []
    for y in range(int(h * 0.22), int(h * 0.78), max(1, h // 45)):
        for x in range(int(w * 0.22), int(w * 0.78), max(1, w // 35)):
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

    # Detect text pixels inside the plate interior
    mask = Image.new('L', (w, h), 0)
    mpx = mask.load()
    x0, x1 = int(w * 0.20), int(w * 0.80)
    y0, y1 = int(h * 0.18), int(h * 0.82)

    for y in range(y0, y1):
        for x in range(x0, x1):
            r, g, b, a = px[x, y]
            if a < 128:
                continue
            lum = (r + g + b) / 3.0
            dist = abs(r - bg_r) + abs(g - bg_g) + abs(b - bg_b)
            if lum < bg_lum - 32 and dist > 70:
                mpx[x, y] = 255

    mask = mask.filter(ImageFilter.MaxFilter(5))
    mask = mask.filter(ImageFilter.GaussianBlur(radius=1.5))

    smooth_bg = img.filter(ImageFilter.GaussianBlur(radius=max(6, min(w, h) // 40)))
    out = Image.composite(smooth_bg, img, mask)
    out.save(os.path.join(OUT_DIR, os.path.basename(path)))

print(f'Prepared {len(files)} isolated clean nameplate canvases in {OUT_DIR}')
