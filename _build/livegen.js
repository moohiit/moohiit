// The "live" card: status of my sites and my latest commits, drawn from the
// data that live.js fetches. Same frame, fonts and colours as the other cards.
const cfg = require('./config.js');
const { esc, frame, baseCss, svgDoc, card, C } = require('./lib.js');
const W = 900;
const GREEN = '#3ddc97';

const clip = (s, n) => (s.length > n ? s.slice(0, n - 1).trimEnd() + '…' : s);

function statusText(site) {
  if (site.asleep) return 'sleeping · free plan';
  if (!site.up) return site.code ? `down · HTTP ${site.code}` : 'not reachable';
  if (site.sleeps && site.ms >= 8000) return `online · woke in ${Math.round(site.ms / 1000)} s`;
  return site.ms >= 1000 ? `online · ${(site.ms / 1000).toFixed(1)} s` : `online · ${site.ms} ms`;
}

function liveCard(data) {
  const p = 'l';
  const sites = data.sites || [];
  const commits = (data.commits || []).slice(0, 6);
  const top = 104, tileH = 84, gap = 12;
  const tileW = (W - 80 - gap * (sites.length - 1)) / Math.max(sites.length, 1);
  const listTop = top + tileH + 54;
  const H = listTop + 18 + Math.max(commits.length, 1) * 32 + 44;

  const css = `${baseCss(p)}
.${p}fade{animation:${p}fade .7s ease-out both}
@keyframes ${p}fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.${p}ping{transform-box:fill-box;transform-origin:center;animation:${p}ping 2.4s ease-out infinite}
@keyframes ${p}ping{0%{transform:scale(1);opacity:.55}80%,100%{transform:scale(3.2);opacity:0}}`;

  const tiles = sites.map((s, i) => {
    const x = 40 + i * (tileW + gap);
    // Not checked (a Render site outside its awake hours): grey, no ping.
    const color = s.asleep ? C.muted : s.up ? GREEN : C.crimson;
    const host = s.url.replace(/^https?:\/\//, '').replace(/\/$/, '');
    return `<g class="${p}fade" style="animation-delay:${0.2 + i * 0.08}s">${card(x, top, tileW, tileH, p)}
  <circle cx="${x + 20}" cy="${top + 26}" r="4.5" fill="${color}"/>${s.up ? `<circle class="${p}ping" style="animation-delay:${i * 0.35}s" cx="${x + 20}" cy="${top + 26}" r="4.5" fill="${color}"/>` : ''}
  <text class="${p}d ${p}t" x="${x + 32}" y="${top + 31}" font-size="11.5">${esc(clip(s.name, 14))}</text>
  <text class="${p}m ${p}mu" x="${x + 16}" y="${top + 52}" font-size="9">${esc(clip(host, 25))}</text>
  <text class="${p}m" x="${x + 16}" y="${top + 70}" font-size="10.5" fill="${color}">${esc(statusText(s))}</text></g>`;
  }).join('\n');

  const rows = commits.length
    ? commits.map((c, i) => {
      const y = listTop + 40 + i * 32;
      return `<g class="${p}fade" style="animation-delay:${0.7 + i * 0.08}s"><text class="${p}m" x="40" y="${y}" font-size="12.5" fill="${C.blue}">${esc(clip(c.repo, 16))}</text><text class="${p}m ${p}t" x="186" y="${y}" font-size="12.5">${esc(clip(c.message, 72))}</text><text class="${p}m ${p}mu" x="860" y="${y}" font-size="11" text-anchor="end">${esc(c.date)}</text></g>`;
    }).join('\n')
    : `<text class="${p}m ${p}mu" x="40" y="${listTop + 40}" font-size="12">No public commits in the last few weeks.</text>`;

  const body = `${frame(p, W, H)}
<ellipse cx="120" cy="60" rx="260" ry="150" fill="url(#${p}glowb)"/>
<ellipse cx="820" cy="${H - 40}" rx="240" ry="140" fill="url(#${p}glowr)"/>
<g class="${p}fade">
  <text class="${p}m" x="40" y="48" font-size="11" fill="${C.blue}" letter-spacing="2">LIVE · REFRESHED EVERY 3 HOURS</text>
  <text class="${p}m ${p}mu" x="860" y="48" font-size="10" text-anchor="end">LAST RUN ${esc(data.checked.toUpperCase())}</text>
  <text class="${p}d ${p}t" x="40" y="82" font-size="24">Running right now</text>
</g>
${tiles}
<g class="${p}fade" style="animation-delay:.6s"><text class="${p}m" x="40" y="${listTop}" font-size="10.5" fill="${C.muted}" letter-spacing="2">LATEST COMMITS · PUBLIC REPOS</text><line x1="40" y1="${listTop + 8}" x2="860" y2="${listTop + 8}" stroke="${C.line}"/></g>
${rows}
<text class="${p}m" x="40" y="${H - 22}" font-size="9.5" fill="${C.muted}" opacity="0.75">Checked from GitHub Actions. ShopEase and SastaGram (free plan) are awake 10:00–19:00 IST; at other times a visit wakes them in ~30 s.</text>`;
  return svgDoc(p, W, H, css, body, `${cfg.name}: live status of my sites and latest commits`);
}

module.exports = { liveCard };
