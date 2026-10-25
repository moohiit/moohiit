"""Key the solid backdrop out of the GitHub avatar to make a stand-in alpha portrait."""
import sys
from PIL import Image, ImageFilter

src, dst, check = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB')
w, h = im.size
bg = [im.getpixel(p) for p in ((3, 3), (w - 4, 3), (w // 2, 3), (3, h // 3))]
br = sum(c[0] for c in bg) // 4; bgg = sum(c[1] for c in bg) // 4; bb = sum(c[2] for c in bg) // 4
print('bg', (br, bgg, bb), bg)
px = im.load(); alpha = Image.new('L', (w, h)); ap = alpha.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        d = ((r - br) ** 2 + (g - bgg) ** 2 + (b - bb) ** 2) ** 0.5
        ap[x, y] = int(min(1, max(0, (d - 38) / 70)) * 255)
alpha = alpha.filter(ImageFilter.GaussianBlur(0.7))
out = Image.new('RGBA', (w, h)); op = out.load(); al = alpha.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]; a = al[x, y]
        if 0 < a < 255:
            t = a / 255
            r = int(min(255, max(0, (r - (1 - t) * br) / t)))
            g = int(min(255, max(0, (g - (1 - t) * bgg) / t)))
            b = int(min(255, max(0, (b - (1 - t) * bb) / t)))
        op[x, y] = (r, g, b, a)
out.save(dst)
sheet = Image.new('RGB', (w * 2, h), (7, 11, 22)); sheet.paste((245, 245, 245), (w, 0, w * 2, h))
sheet.paste(out, (0, 0), out); sheet.paste(out, (w, 0), out); sheet.save(check)
print('done', out.size)
