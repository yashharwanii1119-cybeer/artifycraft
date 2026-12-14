import glob
import os
import statistics
from PIL import Image, ImageDraw, ImageFilter

SRC_DIR = os.path.join('public', 'images', 'nameplates')
OUT_DIR = os.path.join(SRC_DIR, 'clean')
os.makedirs(OUT_DIR, exist_ok=True)

files = sorted(glob.glob(os.path.join(SRC_DIR, 'nameplate-*.png')))

for path in files:
    img = Image.open(path).convert('RGBA')
    w, h = img.size

    # Sample median color from a clean band inside the inner plate
    samples = []
    for y in range(int(h * 0.22), int(h * 0.78), max(1, h // 40)):
        for x in (int(w * 0.24), int(w * 0.76)):
            r, g, b, a = img.getpixel((x, y))
            if a > 200:
                samples.append((r, g, b))

    if samples:
        med_r = int(statistics.median(c[0] for c in samples))
        med_g = int(statistics.median(c[1] for c in samples))
        med_b = int(statistics.median(c[2] for c in samples))
    else:
        med_r, med_g, med_b = (250, 246, 235)

    # Create a feathered inner mask to cleanly cover baked-in sample text
    mask = Image.new('L', (w, h), 0)
    draw_mask = ImageDraw.Draw(mask)
    box = [int(w * 0.24), int(h * 0.22), int(w * 0.76), int(h * 0.78)]
    draw_mask.rounded_rectangle(box, radius=max(8, min(w, h) // 25), fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(radius=max(3, min(w, h) // 80)))

    fill_layer = Image.new('RGBA', (w, h), (med_r, med_g, med_b, 255))
    out = Image.composite(fill_layer, img, mask)
    out.save(os.path.join(OUT_DIR, os.path.basename(path)))

print(f'Prepared {len(files)} clean nameplate canvases in {OUT_DIR}')
