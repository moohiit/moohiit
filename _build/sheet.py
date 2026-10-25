"""Stack render frames into contact sheets for review."""
import os, sys
from PIL import Image, ImageDraw
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'renders')
names = ['hero', 'about-life', 'stack', 'id-dashboard', 'connect']
groups = {'timed': ['0s', '2s', '5s', '9s', '13s'], 'alt': ['static', 'img', 'phone']}
scale = float(sys.argv[1]) if len(sys.argv) > 1 else 0.75
for n in names:
    for g, tags in groups.items():
        frames = []
        for t in tags:
            p = os.path.join(R, f'{n}_{t}.png')
            if os.path.exists(p):
                im = Image.open(p).convert('RGB')
                if t == 'phone': im = im.resize((int(im.width * 900 / im.width * 0.6), int(im.height * 900 / im.width * 0.6)))
                im = im.resize((int(im.width * scale), int(im.height * scale)))
                frames.append((t, im))
        if not frames: continue
        W = max(f.width for _, f in frames); H = sum(f.height + 22 for _, f in frames)
        sheet = Image.new('RGB', (W, H), (30, 30, 30)); d = ImageDraw.Draw(sheet); y = 0
        for t, im in frames:
            d.text((6, y + 4), f'{n} @ {t}', fill=(255, 200, 0)); y += 22
            sheet.paste(im, (0, y)); y += im.height
        out = os.path.join(R, f'sheet_{n}_{g}.png'); sheet.save(out); print(out, sheet.size)
