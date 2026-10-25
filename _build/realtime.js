// Real-time capture of each SVG (as an <img>, like GitHub) at 0, 2, 5, 9 and 13 s, all SVGs in parallel.
let chromium; try { ({ chromium } = require('playwright-core')); } catch { ({ chromium } = require('../tools/node_modules/playwright-core')); }
const fs = require('fs'); const path = require('path');
const A = path.join(__dirname, 'out/assets'); const R = path.join(__dirname, 'renders'); fs.mkdirSync(R, { recursive: true });
const TIMES = [0, 2, 5, 9, 13];
(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--force-device-scale-factor=1'] });
  const ctx = await browser.newContext({ reducedMotion: 'no-preference', deviceScaleFactor: 1 });
  const svgs = fs.readdirSync(A).filter(f => f.endsWith('.svg'));
  await Promise.all(svgs.map(async f => {
    const s = fs.readFileSync(path.join(A, f), 'utf8');
    const w = +s.match(/width="(\d+)"/)[1], h = +s.match(/height="(\d+)"/)[1];
    const page = await ctx.newPage(); await page.setViewportSize({ width: w, height: h });
    const html = `<!doctype html><body style="margin:0;background:#0d1117"><img id="i" src="file://${path.join(A, f)}" width="${w}" height="${h}" style="display:block"></body>`;
    const hp = path.join(R, `${f.slice(0, -4)}_rt.html`); fs.writeFileSync(hp, html);
    const t0 = Date.now();
    await page.goto('file://' + hp, { waitUntil: 'load' });
    for (const t of TIMES) {
      const wait = t0 + t * 1000 - Date.now(); if (wait > 0) await page.waitForTimeout(wait);
      await page.screenshot({ path: path.join(R, `${f.slice(0, -4)}_${t}s.png`), clip: { x: 0, y: 0, width: w, height: h } });
    }
    await page.close(); console.log('captured', f);
  }));
  await browser.close();
})();
