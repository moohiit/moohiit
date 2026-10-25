const fs = require('fs'); const path = require('path');
let si; try { si = require('simple-icons'); } catch { si = require('../tools/node_modules/simple-icons'); }
const C = require('./config.js').colors;
const b64 = f => fs.readFileSync(f).toString('base64');
const here = d => fs.existsSync(path.join(__dirname, d)) ? path.join(__dirname, d) : path.join(__dirname, '..', d === 'legacy-icons' ? 'tools/legacy-icons' : d);
const FONT_DIR = here('fonts'), ICON_DIR = here('legacy-icons');
const FONTS = {
  syne: b64(path.join(FONT_DIR, 'Syne-800.woff2')),
  mono: b64(path.join(FONT_DIR, 'JetBrainsMono-400.woff2')),
};
// Legacy marks (removed from current Simple Icons): sourced from simple-icons@9.21.0 (CC0 1.0). See ASSET-SOURCES.md
const legacy = {};
for (const n of ['linkedin', 'amazonaws']) {
  const s = fs.readFileSync(path.join(ICON_DIR, n + '.svg'), 'utf8');
  legacy[n] = { title: n === 'linkedin' ? 'LinkedIn' : 'AWS', path: s.match(/ d="([^"]+)"/)[1], hex: n === 'linkedin' ? '0A66C2' : 'FF9900' };
}
// Generic glyphs drawn for this build (not brand marks)
const extra = {
  globe: { title: 'Website', hex: '247bff', path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14A8.02 8.02 0 0 1 4 12c0-.69.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.65 15.65 0 0 0 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z' },
  pin: { title: 'Location', hex: 'ff354f', path: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z' },
  briefcase: { title: 'Work', hex: '247bff', path: 'M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z' },
  star: { title: 'Stars', hex: 'ffb224', path: 'M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z' },
  users: { title: 'Followers', hex: '247bff', path: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z' },
  repo: { title: 'Repositories', hex: '9aa6bf', path: 'M4 3a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4v-2H4V5h16v14h-4v2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4zm8 7-5 5h3v6h4v-6h3l-5-5z' },
  calendar: { title: 'Member since', hex: 'ff354f', path: 'M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14v11z' },
};
function icon(key) {
  if (legacy[key]) return legacy[key];
  if (extra[key]) return extra[key];
  const i = si['si' + key]; if (!i) throw new Error('No icon: ' + key);
  return { title: i.title, hex: i.hex, path: i.path };
}
const DARK = ['000000', '0A0A0A', '010101', '181717', '1C2024', '0C2451', '414141', '2B037A', '880000', '362D59'];
// Render an icon at (x,y) with size s; near-black brand colours are lifted to off-white for contrast on navy
function iconSvg(key, x, y, s, opts = {}) {
  const i = icon(key); let fill = '#' + i.hex;
  if (DARK.includes(i.hex.toUpperCase())) fill = '#eef2ff';
  if (opts.fill) fill = opts.fill;
  return `<g transform="translate(${x} ${y}) scale(${(s / 24).toFixed(4)})"><path fill="${fill}" d="${i.path}"/></g>`;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function portraitData(which) {
  const custom = path.join(__dirname, 'input', which === 'id' ? 'id.png' : 'right_pointing.png');
  if (fs.existsSync(custom)) return { data: b64(custom), custom: true };
  return { data: b64(path.join(__dirname, 'input/_avatar_cutout.png')), custom: false };
}
function fontFace(p) {
  return `@font-face{font-family:'${p}Syne';font-weight:400 800;src:url(data:font/woff2;base64,${FONTS.syne}) format('woff2')}
@font-face{font-family:'${p}Mono';font-weight:100 800;src:url(data:font/woff2;base64,${FONTS.mono}) format('woff2')}`;
}
// Shared chrome: dot texture, gradient hairline border, glows. p = id prefix
function frame(p, w, h) {
  return `<defs>
  <pattern id="${p}dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#ffffff" opacity="0.07"/></pattern>
  <linearGradient id="${p}hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.blue}"/><stop offset="0.5" stop-color="#2a3550"/><stop offset="1" stop-color="${C.crimson}"/></linearGradient>
  <linearGradient id="${p}accent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.blue}"/><stop offset="1" stop-color="${C.crimson}"/></linearGradient>
  <radialGradient id="${p}glowb" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${C.blue}" stop-opacity="0.38"/><stop offset="1" stop-color="${C.blue}" stop-opacity="0"/></radialGradient>
  <radialGradient id="${p}glowr" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="${C.crimson}" stop-opacity="0.3"/><stop offset="1" stop-color="${C.crimson}" stop-opacity="0"/></radialGradient>
  <clipPath id="${p}clipFrame"><rect width="${w}" height="${h}" rx="22"/></clipPath>
</defs>
<rect width="${w}" height="${h}" rx="22" fill="${C.navy}"/>
<rect width="${w}" height="${h}" rx="22" fill="url(#${p}dots)"/>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="21.5" fill="none" stroke="url(#${p}hair)" stroke-opacity="0.9"/>`;
}
function baseCss(p) {
  return `${fontFace(p)}
.${p}d{font-family:'${p}Syne',Syne,'Segoe UI',Arial,sans-serif;font-weight:800}
.${p}m{font-family:'${p}Mono','JetBrains Mono',Consolas,monospace;font-weight:400}
.${p}t{fill:${C.text}}.${p}mu{fill:${C.muted}}
@media (prefers-reduced-motion:reduce){.${p}root *{animation:none!important}}`;
}
function svgDoc(p, w, h, css, body, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${p}title">
<title id="${p}title">${esc(title)}</title>
<style>${css}</style>
<g class="${p}root">
${body}
</g>
</svg>`;
}
// Card helper
function card(x, y, w, h, p, extraAttrs = '') {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${C.card}" stroke="${C.line}" ${extraAttrs}/>`;
}
module.exports = { icon, iconSvg, esc, portraitData, frame, baseCss, svgDoc, card, C, b64 };
