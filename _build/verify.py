"""Render every SVG at fixed virtual times, static (animation removed), and as an <img>; run static checks."""
import os, re, subprocess, sys, xml.etree.ElementTree as ET
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out'); A = os.path.join(OUT, 'assets'); R = os.path.join(HERE, 'renders')
os.makedirs(R, exist_ok=True)
TIMES = [0, 2, 5, 9, 13]
CHROME = ['google-chrome', '--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1']

def shot(url, png, w, h, t_ms):
    cmd = CHROME + [f'--window-size={w},{h}', f'--virtual-time-budget={max(1, t_ms)}', f'--screenshot={png}', url]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
    return os.path.exists(png)

problems = []
LIVE = os.path.join(HERE, 'out-live')
svgs = sorted((A, f) for f in os.listdir(A) if f.endswith('.svg'))
if os.path.isdir(LIVE): svgs += sorted((LIVE, f) for f in os.listdir(LIVE) if f.endswith('.svg') and not f.startswith('github-snake'))
for d, f in svgs:
    p = os.path.join(d, f); s = open(p, encoding='utf-8').read()
    # 1. well-formed XML
    try: root = ET.fromstring(s)
    except ET.ParseError as e: problems.append(f'{f}: XML parse error {e}'); continue
    w = int(root.get('width')); h = int(root.get('height'))
    # 2. no external requests: every url(...)/href must be data:, #fragment, or namespace
    for m in re.findall(r'(?:href|src)=["\']([^"\']+)', s) + re.findall(r'url\(([^)]+)\)', s):
        v = m.strip('\'" ')
        if v.startswith('#') or v.startswith('data:'): continue
        if 'w3.org' in v: continue
        problems.append(f'{f}: external reference {v[:60]}')
    for bad in ['<script', 'foreignObject', 'javascript:']:
        if bad in s: problems.append(f'{f}: contains {bad}')
    if 'data:font/woff2;base64' not in s: problems.append(f'{f}: fonts not embedded')
    if 'data:image/png;base64' not in s and f in ('hero.svg', 'id-dashboard.svg', 'connect.svg'): problems.append(f'{f}: portrait not embedded')
    # 3. duplicate ids
    ids = re.findall(r' id="([^"]+)"', s)
    dups = {i for i in ids if ids.count(i) > 1}
    if dups: problems.append(f'{f}: duplicate ids {dups}')
    # 4. timed renders
    base = f[:-4]
    for t in TIMES:
        png = os.path.join(R, f'{base}_{t}s.png')
        if not shot('file://' + p, png, w, h, t * 1000): problems.append(f'{f}: render failed at {t}s')
    # 5. static render: strip <style> animations and SMIL
    static = re.sub(r'<animate[^>]*?/>', '', s)
    static = re.sub(r'<animate(Motion|Transform)?\b.*?</animate\1?>', '', static, flags=re.S)
    static = re.sub(r'animation:[^;}"]*;?', '', static)
    static = re.sub(r'animation-[a-z]+:[^;}"]*;?', '', static)
    sp = os.path.join(R, f'{base}_static.svg'); open(sp, 'w', encoding='utf-8').write(static)
    try: ET.fromstring(static)
    except ET.ParseError as e: problems.append(f'{f}: static variant not well-formed {e}')
    shot('file://' + sp, os.path.join(R, f'{base}_static.png'), w, h, 500)
    # 6. as <img> at GitHub width and at phone width
    for label, vw in (('img', 900), ('phone', 390)):
        html = os.path.join(R, f'{base}_{label}.html')
        open(html, 'w').write(f'<!doctype html><html><body style="margin:0;background:#0d1117"><img src="file://{p}" style="display:block;width:100%;height:auto"></body></html>')
        shot('file://' + html, os.path.join(R, f'{base}_{label}.png'), vw, int(h * vw / w) + 2, 6000)

# 7. README checks
readme = open(os.path.join(OUT, 'README.md'), encoding='utf-8').read()
imgs = re.findall(r'!\[[^\]]*\]\(([^)]+)\)', readme)
local = [i for i in imgs if not i.startswith('http')]
for i in local:
    if not re.search(r'\?v=\d+$', i): problems.append(f'README image without a ?v= cache-bust: {i}')
    fp = os.path.join(OUT, i.split('?')[0].lstrip('./'))
    if not os.path.exists(fp): problems.append(f'README image missing on disk: {i}')
if len(local) != 4: problems.append(f'README has {len(local)} static images, expected 4')
for i in imgs:
    if i.startswith('http') and not (i.startswith('https://raw.githubusercontent.com/') or i.startswith('https://img.shields.io/')):
        problems.append(f'README image from an unexpected host: {i}')
links = sorted(set(re.findall(r'\]\((https?://[^)]+)\)', readme)))
print(f'{len(links)} unique http links in README')
for l in links:
    code = subprocess.run(['curl', '-s', '-o', '/dev/null', '-L', '-m', '20', '-A', 'Mozilla/5.0', '-w', '%{http_code}', l], capture_output=True, text=True).stdout
    ok = code.startswith('2') or code.startswith('3') or (code in ('999', '403', '429') and ('linkedin' in l or 'leetcode' in l))
    print(('  ok  ' if ok else '  FAIL') , code, l)
    if not ok: problems.append(f'link {l} -> {code}')

print('\nRENDERS in', R)
print('\nPROBLEMS:' if problems else '\nNo problems found.')
for p in problems: print(' -', p)
sys.exit(1 if problems else 0)
