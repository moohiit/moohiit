const cfg = require('./config.js');
const { icon, iconSvg, esc, portraitData, frame, baseCss, svgDoc, card, C } = require('./lib.js');
const W = 900;
const LANG_COLORS = { TypeScript: '#3178C6', JavaScript: '#F7DF1E', HTML: '#E34C26', CSS: '#663399', PHP: '#4F5D95', Python: '#3572A5', Java: '#B07219', Jupyter: '#DA5B0B', Shell: '#89E051' };

function wrap(text, max) {
  const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { if ((cur + ' ' + w).trim().length > max) { lines.push(cur.trim()); cur = w; } else cur += ' ' + w; }
  if (cur.trim()) lines.push(cur.trim()); return lines;
}
const NAME_FIX = { 'JSON Web Tokens': 'JWT', 'Amazon AWS': 'AWS', 'AWS': 'AWS', 'Node.js': 'Node.js', 'NGINX': 'Nginx', 'Google Gemini': 'Gemini' };
const label = k => NAME_FIX[icon(k).title] || icon(k).title;

// ------------------------------------------------------------------ HERO
function hero() {
  const p = 'h', H = 440; const por = portraitData('id');
  const greet = '> ' + cfg.greeting; const greetW = greet.length * 9.6;
  const pitch = wrap(cfg.pitch, 58);
  const css = `${baseCss(p)}
.${p}rise{animation:${p}rise .9s cubic-bezier(.2,.8,.2,1) both}
.${p}r1{animation-delay:1s}.${p}r2{animation-delay:1.15s}
@keyframes ${p}rise{from{transform:translateY(96px)}to{transform:translateY(0)}}
.${p}fade{animation:${p}fade .7s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.${p}role{animation:${p}role 12s linear infinite both}
@keyframes ${p}role{0%{opacity:0;transform:translateY(8px)}3%{opacity:1;transform:translateY(0)}23%{opacity:1;transform:translateY(0)}26%{opacity:0;transform:translateY(-8px)}100%{opacity:0;transform:translateY(-8px)}}
.${p}caret{animation:${p}blink 1s steps(2,start) infinite}
@keyframes ${p}blink{to{opacity:0}}
.${p}pop{animation:${p}pop 1.1s cubic-bezier(.2,.8,.2,1) both;animation-delay:.3s;transform-origin:730px 230px}
@keyframes ${p}pop{from{opacity:0;transform:scale(.92) translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.${p}role:not(.${p}role0){display:none}}`;
  const roles = cfg.roles.map((r, i) => `<text class="${p}d ${p}role ${p}role${i}" style="animation-delay:${1.6 + i * 3}s" opacity="${i ? 0 : 1}" x="56" y="326" font-size="21" fill="${C.blue}">${esc(r)}</text>`).join('\n');
  const body = `${frame(p, W, H)}
<defs>
  <clipPath id="${p}cl1"><rect x="40" y="110" width="540" height="100"/></clipPath>
  <clipPath id="${p}cl2"><rect x="40" y="196" width="540" height="100"/></clipPath>
  <clipPath id="${p}clType"><rect x="56" y="60" width="${greetW}" height="30"><animate attributeName="width" from="0" to="${greetW}" dur="1.1s" begin="0s" fill="freeze"/></rect></clipPath>
  <clipPath id="${p}clPor"><rect x="596" y="36" width="268" height="368" rx="26"/></clipPath>
  <linearGradient id="${p}porbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#132043"/><stop offset="1" stop-color="#0b1020"/></linearGradient>
  <image id="${p}por" href="data:image/png;base64,${por.data}" width="${por.custom ? 320 : 300}" height="${por.custom ? 320 : 300}" preserveAspectRatio="xMidYMax meet"/>
</defs>
<ellipse cx="760" cy="150" rx="260" ry="220" fill="url(#${p}glowb)"/>
<ellipse cx="640" cy="380" rx="220" ry="160" fill="url(#${p}glowr)"/>
<!-- portrait card -->
<g class="${p}pop">
  <rect x="596" y="36" width="268" height="368" rx="26" fill="url(#${p}porbg)" stroke="url(#${p}hair)"/>
  <g clip-path="url(#${p}clPor)">
    <circle cx="730" cy="250" r="118" fill="${C.blue}" opacity="0.18"/>
    <use href="#${p}por" x="${por.custom ? 570 : 580}" y="${por.custom ? 84 : 104}"/>
  </g>
  <rect x="596" y="36" width="268" height="368" rx="26" fill="none" stroke="url(#${p}hair)"/>
  <g transform="translate(612 54)"><rect width="${Math.round((cfg.statusChip || 'open to work').length * 6.4 + 36)}" height="24" rx="12" fill="${C.navy}" stroke="${C.line}"/><circle cx="14" cy="12" r="4" fill="#38d39f"><animate attributeName="opacity" values="1;.35;1" dur="2s" begin="0s" repeatCount="indefinite"/></circle><text class="${p}m" x="26" y="16" font-size="10.5" fill="${C.text}">${esc(cfg.statusChip || 'open to work')}</text></g>
</g>
<!-- typed greeting -->
<g clip-path="url(#${p}clType)"><text class="${p}m" x="56" y="80" font-size="16" fill="${C.muted}"><tspan fill="${C.blue}">&gt;</tspan> ${esc(cfg.greeting)}</text></g>
<rect class="${p}caret" x="${56 + greetW + 4}" y="66" width="9" height="18" fill="${C.crimson}"/>
<!-- name reveal -->
<g clip-path="url(#${p}cl1)"><text class="${p}d ${p}rise ${p}r1 ${p}t" x="52" y="194" font-size="92" letter-spacing="-2">${esc(cfg.firstName)}</text></g>
<g clip-path="url(#${p}cl2)"><text class="${p}d ${p}rise ${p}r2" x="52" y="280" font-size="92" letter-spacing="-2" fill="url(#${p}accent)">${esc(cfg.lastName)}</text></g>
<!-- roles -->
<g class="${p}fade" style="animation-delay:1.5s"><rect x="56" y="300" width="4" height="34" rx="2" fill="url(#${p}accent)"/></g>
<g transform="translate(14 0)">${roles}</g>
<!-- pitch -->
<g class="${p}fade" style="animation-delay:1.8s">
${pitch.map((l, i) => `<text class="${p}m ${p}mu" x="56" y="${364 + i * 22}" font-size="14.5">${esc(l)}</text>`).join('\n')}
</g>
<!-- location / company -->
<g transform="translate(56 ${pitch.length > 1 ? 411 : 398})"><g class="${p}fade" style="animation-delay:2.1s">
  ${iconSvg('pin', 0, -11, 16)}<text class="${p}m" x="22" y="2" font-size="12.5" fill="${C.text}">${esc(cfg.location)}</text>
  <g transform="translate(${cfg.location.length * 7.8 + 44} 0)"><circle cx="-14" cy="-3" r="2" fill="${C.line}"/>${iconSvg('briefcase', 0, -11, 16)}<text class="${p}m" x="22" y="2" font-size="12.5" fill="${C.text}">${esc(cfg.role)} <tspan fill="${C.muted}">@</tspan> ${esc(cfg.company)}</text></g>
</g></g>
<text class="${p}m" x="844" y="424" font-size="10" fill="${C.muted}" text-anchor="end" opacity="0.7">@${cfg.username}</text>`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: ${cfg.role} at ${cfg.company}`);
}

// ------------------------------------------------------------------ ABOUT / LIFE
function aboutLife() {
  const p = 'a', H = 360;
  const css = `${baseCss(p)}
.${p}fade{animation:${p}fade .7s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.${p}slide{animation:${p}slide 12s linear infinite both}
@keyframes ${p}slide{0%{opacity:0;transform:translateX(16px)}4%{opacity:1;transform:translateX(0)}30%{opacity:1;transform:translateX(0)}34%{opacity:0;transform:translateX(-16px)}100%{opacity:0;transform:translateX(-16px)}}
.${p}bar{transform-box:fill-box;transform-origin:left center;animation:12s linear infinite both}
.${p}b0{animation-name:${p}b0}.${p}b1{animation-name:${p}b1}.${p}b2{animation-name:${p}b2}
@keyframes ${p}b0{0%{transform:scaleX(0)}33.33%{transform:scaleX(1)}100%{transform:scaleX(1)}}
@keyframes ${p}b1{0%{transform:scaleX(0)}33.33%{transform:scaleX(0)}66.66%{transform:scaleX(1)}100%{transform:scaleX(1)}}
@keyframes ${p}b2{0%{transform:scaleX(0)}66.66%{transform:scaleX(0)}100%{transform:scaleX(1)}}
@media (prefers-reduced-motion:reduce){.${p}slide:not(.${p}s0){display:none}.${p}b1,.${p}b2{opacity:0}}`;
  const caps = cfg.capabilities.map((c, i) => {
    const y = 112 + i * 58;
    return `<g class="${p}fade" style="animation-delay:${0.3 + i * 0.15}s">
  <rect x="40" y="${y}" width="42" height="42" rx="12" fill="${C.card}" stroke="${C.line}"/>
  ${iconSvg(c.icon, 51, y + 11, 20)}
  <text class="${p}d ${p}t" x="98" y="${y + 18}" font-size="16">${esc(c.title)}</text>
  <text class="${p}m ${p}mu" x="98" y="${y + 36}" font-size="11.5">${esc(c.text)}</text>
</g>`;
  }).join('\n');
  const slides = cfg.interests.map((s, i) => {
    const lines = wrap(s.text, 40); const tl = wrap(s.title, 13);
    return `<g class="${p}slide ${p}s${i}" style="animation-delay:${i * 4}s" opacity="${i ? 0 : 1}">
  <text class="${p}m" x="532" y="92" font-size="11" fill="${C.crimson}" letter-spacing="1.5">${esc(s.kicker)}</text>
  ${tl.map((l, j) => `<text class="${p}d ${p}t" x="532" y="${124 + j * 28}" font-size="24">${esc(l)}</text>`).join('\n')}
  ${lines.map((l, j) => `<text class="${p}m ${p}mu" x="532" y="${186 + j * 20}" font-size="12.5">${esc(l)}</text>`).join('\n')}
</g>`;
  }).join('\n');
  const segs = [0, 1, 2].map(i => `<rect x="${532 + i * 104}" y="276" width="96" height="4" rx="2" fill="${C.line}"/><rect class="${p}bar ${p}b${i}" x="${532 + i * 104}" y="276" width="96" height="4" rx="2" fill="url(#${p}accent)"/>`).join('\n');
  const body = `${frame(p, W, H)}
<ellipse cx="700" cy="60" rx="300" ry="200" fill="url(#${p}glowb)"/>
<ellipse cx="120" cy="340" rx="260" ry="140" fill="url(#${p}glowr)"/>
<g class="${p}fade">
  <text class="${p}m" x="40" y="54" font-size="11" fill="${C.blue}" letter-spacing="2">WHAT I DO</text>
  <text class="${p}d ${p}t" x="40" y="88" font-size="30">Capabilities</text>
</g>
${caps}
<g class="${p}fade" style="animation-delay:.5s">
  ${card(500, 44, 360, 272, p)}
  <rect x="500" y="44" width="360" height="272" rx="18" fill="none" stroke="url(#${p}hair)" stroke-opacity="0.7"/>
  <text class="${p}m" x="532" y="72" font-size="10" fill="${C.muted}" letter-spacing="2">LIFE BEYOND THE EDITOR</text>
  <text class="${p}m" x="828" y="72" font-size="10" fill="${C.muted}" text-anchor="end">3 SLIDES · 4S</text>
  ${slides}
  ${segs}
  <text class="${p}m" x="532" y="302" font-size="10" fill="${C.muted}" opacity="0.8">${esc(cfg.location)} · ${esc(cfg.role)} @ ${esc(cfg.company)}</text>
</g>`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: capabilities and interests`);
}

// ------------------------------------------------------------------ STACK
function stack() {
  const p = 's', H = 580; const cx = 450, cy = 232;
  const rings = [
    { rx: 138, ry: 54, rot: -16, dur: 16 },
    { rx: 228, ry: 90, rot: 12, dur: 24 },
    { rx: 312, ry: 126, rot: -6, dur: 34 },
  ];
  const d2r = d => d * Math.PI / 180;
  const ellipsePath = r => {
    const sx = cx + r.rx * Math.cos(d2r(r.rot)), sy = cy + r.rx * Math.sin(d2r(r.rot));
    const ex = cx - r.rx * Math.cos(d2r(r.rot)), ey = cy - r.rx * Math.sin(d2r(r.rot));
    return `M${sx.toFixed(2)} ${sy.toFixed(2)}A${r.rx} ${r.ry} ${r.rot} 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}A${r.rx} ${r.ry} ${r.rot} 1 1 ${sx.toFixed(2)} ${sy.toFixed(2)}`;
  };
  const css = `${baseCss(p)}
.${p}fade{animation:${p}fade .8s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.${p}core{animation:${p}pulse 3s ease-in-out infinite}
@keyframes ${p}pulse{0%,100%{opacity:.55}50%{opacity:1}}`;
  let orbit = '';
  rings.forEach((r, ri) => {
    orbit += `<path id="${p}orb${ri}" d="${ellipsePath(r)}" fill="none" stroke="url(#${p}hair)" stroke-opacity="0.45" stroke-width="1"/>\n`;
    const items = cfg.orbits[ri]; const n = items.length;
    items.forEach((k, i) => {
      const o = (i / n).toFixed(4); const name = label(k);
      const kp = i === 0 ? `keyPoints="0;1" keyTimes="0;1"` : `keyPoints="${o};1;0;${o}" keyTimes="0;${(1 - o).toFixed(4)};${(1 - o).toFixed(4)};1"`;
      orbit += `<g>
  <circle r="21" fill="${C.card}" stroke="${C.line}"/>
  ${iconSvg(k, -11, -11, 22)}
  <rect x="${-(name.length * 6.4 + 12) / 2}" y="27" width="${name.length * 6.4 + 12}" height="15" rx="7.5" fill="${C.navy}" fill-opacity="0.88" stroke="${C.line}"/>
  <text class="${p}m" y="38" font-size="10.5" fill="${C.text}" text-anchor="middle">${esc(name)}</text>
  <animateMotion dur="${r.dur}s" begin="0s" repeatCount="indefinite" calcMode="linear" ${kp}><mpath href="#${p}orb${ri}"/></animateMotion>
</g>\n`;
    });
  });
  // chips in three columns
  let chips = '';
  cfg.stackGroups.forEach((g, gi) => {
    const x0 = 40 + gi * 280, y0 = 410; let x = x0, y = y0 + 20;
    chips += `<text class="${p}m" x="${x0}" y="${y0}" font-size="10.5" fill="${C.blue}" letter-spacing="2">${esc(g.label.toUpperCase())}</text>`;
    g.items.forEach(k => {
      const name = label(k); const w = Math.round(name.length * 7.1 + 40);
      if (x + w > x0 + 262) { x = x0; y += 36; }
      chips += `<g class="${p}fade" style="animation-delay:${(0.4 + gi * 0.2 + (y - y0) / 300).toFixed(2)}s"><rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="${C.card}" stroke="${C.line}"/>${iconSvg(k, x + 11, y + 8, 14)}<text class="${p}m" x="${x + 31}" y="${y + 19.5}" font-size="11.5" fill="${C.text}">${esc(name)}</text></g>`;
      x += w + 8;
    });
  });
  const body = `${frame(p, W, H)}
<ellipse cx="450" cy="232" rx="380" ry="200" fill="url(#${p}glowb)"/>
<ellipse cx="820" cy="520" rx="220" ry="140" fill="url(#${p}glowr)"/>
<g class="${p}fade">
  <text class="${p}m" x="40" y="54" font-size="11" fill="${C.blue}" letter-spacing="2">TOOLS I REACH FOR</text>
  <text class="${p}d ${p}t" x="40" y="88" font-size="30">The stack</text>
  <text class="${p}m ${p}mu" x="860" y="54" font-size="10.5" text-anchor="end">${cfg.orbits.length} ORBITS · ${cfg.orbits.flat().length} TOOLS</text>
  <text class="${p}m ${p}mu" x="860" y="72" font-size="10.5" text-anchor="end">${esc(cfg.stackTagline || 'node · mongo · react at the core')}</text>
</g>
<circle cx="${cx}" cy="${cy}" r="52" fill="url(#${p}glowb)" class="${p}core"/>
<circle cx="${cx}" cy="${cy}" r="27" fill="${C.card}" stroke="url(#${p}hair)"/>
<text class="${p}d" x="${cx}" y="${cy + 7}" font-size="19" text-anchor="middle" fill="url(#${p}accent)">MP</text>
${orbit}
${chips}`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: tech stack`);
}

// ------------------------------------------------------------------ ID + DASHBOARD
function idDashboard() {
  const p = 'i', H = 600; const por = portraitData('id'); const s = cfg.stats;
  const pivX = 230;
  // barcode from username
  let bars = '', bx = 0; const seed = (cfg.username + cfg.name).split('').map(c => c.charCodeAt(0));
  for (let i = 0; i < 44; i++) { const w = 1 + (seed[i % seed.length] * (i + 3)) % 3; const gap = 1 + (seed[(i * 7) % seed.length] % 3); bars += `<rect x="${bx}" y="0" width="${w}" height="26" fill="${C.text}"/>`; bx += w + gap; }
  const css = `${baseCss(p)}
.${p}drop{animation:${p}drop 1.1s cubic-bezier(.3,.9,.35,1) both}
@keyframes ${p}drop{from{transform:translateY(-640px)}to{transform:translateY(0)}}
.${p}settle{transform-origin:${pivX}px 0px;animation:${p}settle 3.3s cubic-bezier(.45,0,.55,1) .95s both}
@keyframes ${p}settle{0%{transform:rotate(-15deg)}22%{transform:rotate(10.5deg)}44%{transform:rotate(-6.2deg)}66%{transform:rotate(3.4deg)}84%{transform:rotate(-2.3deg)}100%{transform:rotate(-1.7deg)}}
.${p}swing{transform-origin:${pivX}px 0px;animation:${p}swing 3.4s ease-in-out 4.25s infinite alternate both}
@keyframes ${p}swing{from{transform:rotate(0deg)}to{transform:rotate(3.4deg)}}
.${p}foil{animation:${p}foil 5.5s ease-in-out 2.2s infinite}
@keyframes ${p}foil{0%{transform:translateX(-320px)}45%{transform:translateX(320px)}100%{transform:translateX(320px)}}
.${p}fade{animation:${p}fade .7s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.${p}grow{transform-box:fill-box;transform-origin:left center;animation:${p}grow 1.2s cubic-bezier(.2,.8,.2,1) both}
@keyframes ${p}grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}`;
  const tiles = [
    { icon: 'repo', v: String(s.publicRepos), l: 'public repos' },
    { icon: 'star', v: String(s.stars), l: 'stars earned' },
    { icon: 'users', v: String(s.followers), l: 'followers' },
    s.contributions != null
      ? { icon: 'calendar', v: String(s.contributions), l: 'contributions · 1y' }
      : { icon: 'calendar', v: s.memberSince, l: 'on GitHub since' },
  ].map((t, i) => {
    const x = 452 + (i % 2) * 212, y = 104 + Math.floor(i / 2) * 96;
    return `<g class="${p}fade" style="animation-delay:${0.4 + i * 0.12}s">${card(x, y, 198, 82, p)}
  <rect x="${x + 18}" y="${y + 18}" width="34" height="34" rx="10" fill="${C.navy}" stroke="${C.line}"/>${iconSvg(t.icon, x + 26, y + 26, 18)}
  <text class="${p}d ${p}t" x="${x + 64}" y="${y + 40}" font-size="${t.v.length > 4 ? 20 : 26}">${esc(t.v)}</text>
  <text class="${p}m ${p}mu" x="${x + 64}" y="${y + 60}" font-size="11">${esc(t.l)}</text></g>`;
  }).join('\n');
  const repos = s.repos.map((r, i) => {
    const y = 338 + i * 30;
    return `<g class="${p}fade" style="animation-delay:${0.9 + i * 0.1}s"><circle cx="462" cy="${y - 4}" r="3.5" fill="${LANG_COLORS[r.lang] || C.muted}"/><text class="${p}m" x="476" y="${y}" font-size="12.5" fill="${C.text}">${esc(cfg.username)}/<tspan fill="${C.blue}">${esc(r.name)}</tspan></text><text class="${p}m ${p}mu" x="846" y="${y}" font-size="11" text-anchor="end">${esc(r.lang)} · pushed ${esc(r.pushed)}</text></g>`;
  }).join('\n');
  const maxL = s.languages[0][1];
  const langs = s.languages.map(([n, v], i) => {
    const y = 462 + i * 26, w = Math.round(226 * v / maxL);
    return `<g class="${p}fade" style="animation-delay:${1.2 + i * 0.1}s"><text class="${p}m" x="452" y="${y + 4}" font-size="11.5" fill="${C.text}">${esc(n)}</text><rect x="548" y="${y - 5}" width="226" height="10" rx="5" fill="${C.line}"/><rect class="${p}grow" style="animation-delay:${1.3 + i * 0.1}s" x="548" y="${y - 5}" width="${w}" height="10" rx="5" fill="url(#${p}accent)" opacity="${1 - i * 0.18}"/><text class="${p}m ${p}mu" x="846" y="${y + 4}" font-size="11" text-anchor="end">${v} repo${v === 1 ? '' : 's'}</text></g>`;
  }).join('\n');
  const body = `${frame(p, W, H)}
<defs>
  <clipPath id="${p}clCard"><rect x="105" y="150" width="250" height="380" rx="18"/></clipPath>
  <clipPath id="${p}clPhoto"><rect x="117" y="162" width="226" height="186" rx="12"/></clipPath>
  <linearGradient id="${p}cardbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#121c34"/><stop offset="1" stop-color="#0b1122"/></linearGradient>
  <linearGradient id="${p}metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ebf5"/><stop offset="0.5" stop-color="#8d98ad"/><stop offset="1" stop-color="#d4dae6"/></linearGradient>
  <linearGradient id="${p}strap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d1530"/><stop offset="0.5" stop-color="#1a2a55"/><stop offset="1" stop-color="#0d1530"/></linearGradient>
  <linearGradient id="${p}sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="${p}photobg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2a55"/><stop offset="1" stop-color="#0f1a3a"/></linearGradient>
  <image id="${p}por" href="data:image/png;base64,${por.data}" width="232" height="232" preserveAspectRatio="xMidYMax meet"/>
</defs>
<ellipse cx="230" cy="330" rx="260" ry="260" fill="url(#${p}glowb)"/>
<ellipse cx="760" cy="80" rx="240" ry="160" fill="url(#${p}glowr)"/>
<text class="${p}m" x="40" y="48" font-size="11" fill="${C.blue}" letter-spacing="2">ID · ALL ACCESS</text>
<!-- lanyard -->
<g class="${p}drop"><g class="${p}settle"><g class="${p}swing">
  <path d="M${pivX - 42} 0 L${pivX + 42} 0 L${pivX + 13} 96 L${pivX - 13} 96 Z" fill="url(#${p}strap)"/>
  <path d="M${pivX - 36} 0 L${pivX - 10} 96 M${pivX + 36} 0 L${pivX + 10} 96" stroke="${C.blue}" stroke-opacity="0.6" stroke-width="1.2"/>
  <path d="M${pivX} 0 L${pivX} 96" stroke="${C.crimson}" stroke-opacity="0.5" stroke-width="1.2" stroke-dasharray="3 6"/>
  <!-- clasp -->
  <rect x="${pivX - 16}" y="94" width="32" height="14" rx="4" fill="url(#${p}metal)"/>
  <rect x="${pivX - 2.5}" y="106" width="5" height="22" rx="2" fill="url(#${p}metal)"/>
  <circle cx="${pivX}" cy="134" r="11" fill="none" stroke="url(#${p}metal)" stroke-width="4"/>
  <!-- card -->
  <rect x="105" y="150" width="250" height="380" rx="18" fill="url(#${p}cardbg)" stroke="url(#${p}hair)"/>
  <rect x="${pivX - 20}" y="140" width="40" height="10" rx="5" fill="${C.navy}" stroke="${C.line}"/>
  <g clip-path="url(#${p}clCard)">
    <rect x="105" y="150" width="250" height="5" fill="url(#${p}accent)"/>
    <rect x="117" y="162" width="226" height="186" rx="12" fill="url(#${p}photobg)"/>
    <g clip-path="url(#${p}clPhoto)"><circle cx="230" cy="275" r="92" fill="${C.blue}" opacity="0.2"/><use href="#${p}por" x="114" y="128"/></g>
    <text class="${p}m" x="121" y="376" font-size="9.5" fill="${C.muted}" letter-spacing="2">NAME</text>
    <text class="${p}d ${p}t" x="121" y="402" font-size="19" letter-spacing="-0.5">${esc(cfg.name.toUpperCase())}</text>
    <text class="${p}m" x="121" y="424" font-size="10.5" fill="${C.blue}">${esc(cfg.role.toUpperCase())} · ${esc(cfg.company.toUpperCase())}</text>
    <text class="${p}m" x="121" y="452" font-size="9.5" fill="${C.muted}" letter-spacing="2">HANDLE</text>
    <text class="${p}m" x="121" y="470" font-size="12.5" fill="${C.text}">github.com/${esc(cfg.username)}</text>
    <g transform="translate(121 490)">${bars}</g>
    <text class="${p}m" x="121" y="524" font-size="8.5" fill="${C.muted}" letter-spacing="3">${esc(cfg.username.toUpperCase())}·${esc(cfg.location.split(',')[0].toUpperCase())}·EST ${esc(s.memberSince.toUpperCase())}</text>
    <rect class="${p}foil" x="40" y="150" width="200" height="380" fill="url(#${p}sheen)" transform="skewX(-18)"/>
  </g>
</g></g></g>
<!-- dashboard -->
<g class="${p}fade">
  <text class="${p}m" x="452" y="48" font-size="11" fill="${C.blue}" letter-spacing="2">DASHBOARD</text>
  <text class="${p}d ${p}t" x="452" y="82" font-size="24">By the numbers</text>
  <text class="${p}m ${p}mu" x="846" y="48" font-size="10" text-anchor="end">${s.live ? 'LIVE' : 'VERIFIED'} · GITHUB API · ${esc(s.checked.toUpperCase())}</text>
</g>
${tiles}
<g class="${p}fade" style="animation-delay:.8s"><text class="${p}m" x="452" y="312" font-size="10.5" fill="${C.muted}" letter-spacing="2">RECENTLY PUSHED</text><line x1="452" y1="320" x2="846" y2="320" stroke="${C.line}"/></g>
${repos}
<g class="${p}fade" style="animation-delay:1.1s"><text class="${p}m" x="452" y="436" font-size="10.5" fill="${C.muted}" letter-spacing="2">LANGUAGE MIX · ${s.originalRepos} ORIGINAL REPOS</text><line x1="452" y1="444" x2="846" y2="444" stroke="${C.line}"/></g>
${langs}
<text class="${p}m" x="452" y="572" font-size="9.5" fill="${C.muted}" opacity="0.75">${s.live ? 'Live: api.github.com via GitHub Actions, every 3 hours. Forks excluded.' : `Counts from api.github.com on ${esc(s.checked)}; forks excluded from language mix.`}</text>`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: ID card and verified GitHub stats`);
}

// ------------------------------------------------------------------ CONNECT
function connect() {
  const p = 'c', H = 420; const por = portraitData('pointing');
  const css = `${baseCss(p)}
.${p}fade{animation:${p}fade .7s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
.${p}in{animation:${p}in 1s cubic-bezier(.2,.8,.2,1) both}
@keyframes ${p}in{from{opacity:0;transform:translateX(-24px)}to{opacity:1;transform:translateX(0)}}
.${p}nudge{animation:${p}nudge 1.6s ease-in-out infinite}
@keyframes ${p}nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(6px)}}
.${p}chev{animation:${p}chev 1.8s ease-in-out infinite}
@keyframes ${p}chev{0%{opacity:.15;transform:translateX(0)}50%{opacity:1}100%{opacity:.15;transform:translateX(10px)}}
.${p}bob{animation:${p}bob 3.2s ease-in-out 1s infinite}
@keyframes ${p}bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}`;
  const cards = cfg.socials.map((s, i) => {
    const x = 352 + (i % 2) * 262, y = 104 + Math.floor(i / 2) * 94;
    return `<g class="${p}fade" style="animation-delay:${0.5 + i * 0.12}s">
  ${card(x, y, 248, 78, p)}
  <rect x="${x + 16}" y="${y + 19}" width="40" height="40" rx="12" fill="${s.color}" fill-opacity="0.16" stroke="${s.color}" stroke-opacity="0.5"/>
  ${iconSvg(s.icon, x + 26, y + 29, 20, { fill: s.color })}
  <text class="${p}d ${p}t" x="${x + 70}" y="${y + 35}" font-size="16">${esc(s.name)}</text>
  <text class="${p}m ${p}mu" x="${x + 70}" y="${y + 55}" font-size="${s.handle.length > 20 ? 9.5 : 11}">${esc(s.handle)}</text>
  <g class="${p}nudge" style="animation-delay:${i * 0.2}s"><text class="${p}m" x="${x + 222}" y="${y + 45}" font-size="18" fill="${s.color}" text-anchor="middle">→</text></g>
</g>`;
  }).join('\n');
  const chevs = [0, 1, 2].map(i => `<path class="${p}chev" style="animation-delay:${i * 0.3}s" d="M${292 + i * 14} 196 l8 10 -8 10" fill="none" stroke="${C.blue}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const body = `${frame(p, W, H)}
<defs>
  <image id="${p}por" href="data:image/png;base64,${por.data}" width="${por.custom ? 300 : 290}" height="${por.custom ? 360 : 290}" preserveAspectRatio="xMidYMax meet"/>
  <clipPath id="${p}clL"><rect x="0" y="0" width="340" height="${H}" rx="22"/></clipPath>
</defs>
<ellipse cx="150" cy="300" rx="260" ry="220" fill="url(#${p}glowb)"/>
<ellipse cx="760" cy="60" rx="260" ry="160" fill="url(#${p}glowr)"/>
<g class="${p}in" clip-path="url(#${p}clL)">
  <circle cx="165" cy="230" r="130" fill="${C.blue}" opacity="0.14"/>
  <circle cx="165" cy="230" r="130" fill="none" stroke="url(#${p}hair)" stroke-opacity="0.6"/>
  <use href="#${p}por" x="${por.custom ? 16 : 20}" y="${por.custom ? 60 : 130}"/>
</g>
<g class="${p}bob">
  <g transform="translate(190 66)"><g class="${p}fade" style="animation-delay:1s"><rect width="128" height="30" rx="15" fill="${C.card}" stroke="url(#${p}hair)"/><text class="${p}m" x="64" y="19.5" font-size="11.5" fill="${C.text}" text-anchor="middle">say hi, I reply →</text><path d="M16 30 l6 10 6 -10" fill="${C.card}" stroke="url(#${p}hair)"/></g></g>
</g>
${chevs}
<g class="${p}fade">
  <text class="${p}m" x="352" y="54" font-size="11" fill="${C.blue}" letter-spacing="2">LET'S CONNECT</text>
  <text class="${p}d ${p}t" x="352" y="88" font-size="30">Find me here</text>
</g>
${cards}
<text class="${p}m ${p}mu" x="352" y="402" font-size="10" opacity="0.8">Links are clickable below this image · ${esc(cfg.location)}</text>`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: where to connect`);
}

module.exports = { hero, aboutLife, stack, idDashboard, connect };
