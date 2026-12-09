const fs = require('fs'); const path = require('path'); const { execSync } = require('child_process');
const cfg = require('./config.js'); const gen = require('./gen.js');
const OUT = path.join(__dirname, 'out'); const A = path.join(OUT, 'assets');
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(path.join(A, 'licenses'), { recursive: true });

const files = { 'hero.svg': gen.hero(), 'about-life.svg': gen.aboutLife(), 'stack.svg': gen.stack(), 'id-dashboard.svg': gen.idDashboard(), 'connect.svg': gen.connect() };
for (const [n, s] of Object.entries(files)) { fs.writeFileSync(path.join(A, n), s); console.log(n, (s.length / 1024).toFixed(0) + ' KB'); }
const here = d => fs.existsSync(path.join(__dirname, d)) ? path.join(__dirname, d) : path.join(__dirname, '..', d === 'legacy-icons' ? 'tools/legacy-icons' : d);
for (const l of ['OFL-Syne.txt', 'OFL-JetBrainsMono.txt']) fs.copyFileSync(path.join(here('fonts'), l), path.join(A, 'licenses', l));
fs.copyFileSync(path.join(here('legacy-icons'), 'LICENSE.md'), path.join(A, 'licenses', 'simple-icons-CC0.md'));

const V = '?v=2';
const soc = cfg.socials.map(s => `[${s.name}](${s.url})`).concat(cfg.extraLinks.map(s => `[${s.name}](${s.url})`)).join(' · ');
const links = p => [p.live && `[${p.liveLabel || 'Live'}](${p.live})`, p.code && `[Code](${p.code})`].filter(Boolean).join(' · ');
const rows = cfg.projects.map(p => `| **${p.name}**${p.tag ? `<br><sub>${p.tag}</sub>` : ''} | ${p.desc} | ${p.stack} | ${links(p)} |`).join('\n');
const posts = (cfg.writing || []).map(w => `- [${w.title}](${w.url}) · ${w.date}`).join('\n');
const readme = `<!-- Profile README for github.com/${cfg.username}. Built from the GitHub Profile Playbook; animated SVGs are self-contained (CSS + SMIL, no scripts, no network). -->

![Intro: ${cfg.name}, ${cfg.role} at ${cfg.company}](./assets/hero.svg${V})

![About: capabilities and interests](./assets/about-life.svg${V})

![Stack: tools I reach for](./assets/stack.svg${V})

![ID card and verified GitHub stats](./assets/id-dashboard.svg${V})

![Connect: where to find me](./assets/connect.svg${V})

### Find me

${soc}

### Projects

| Project | What it is | Stack | Links |
|---|---|---|---|
${rows}
${posts ? `
### Writing

${posts}

More on [dev.to/${cfg.username}](https://dev.to/${cfg.username}).
` : ''}
<sub>Stats in the ID card come from the GitHub API, checked ${cfg.stats.checked}. Type: <a href="./assets/licenses/OFL-Syne.txt">Syne</a> and <a href="./assets/licenses/OFL-JetBrainsMono.txt">JetBrains Mono</a> (SIL OFL 1.1). Brand marks: <a href="https://simpleicons.org">Simple Icons</a> (CC0).</sub>
`;
fs.writeFileSync(path.join(OUT, 'README.md'), readme);

const preview = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${cfg.name} profile preview</title>
<style>body{margin:0;background:#0d1117;color:#e6edf3;font:14px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif}main{max-width:900px;margin:0 auto;padding:24px 16px}img{display:block;width:100%;height:auto;margin:0 0 18px}h2{font-size:14px;color:#8b949e;font-weight:500;margin:28px 0 10px}.light{background:#ffffff;color:#1f2328;padding:18px;border-radius:12px}.light h2{color:#656d76}a{color:#58a6ff}</style></head><body><main>
<h2>As rendered on GitHub (dark)</h2>
${Object.keys(files).map(f => `<img src="assets/${f}${V}" alt="${f}">`).join('\n')}
<div class="light"><h2>Light background check (transparency / hairlines)</h2>
<img src="assets/hero.svg${V}" alt="hero on light"><img src="assets/connect.svg${V}" alt="connect on light"></div>
<p>${soc.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')}</p>
</main></body></html>`;
fs.writeFileSync(path.join(OUT, 'preview.html'), preview);

const sources = `# Asset sources

- **Portrait images** — \`input/id.png\` and \`input/right_pointing.png\` if present; otherwise a background-removed photo of ${cfg.name} (\`input/_avatar_cutout.png\`), embedded as base64 PNG.
- **Fonts** — Syne (variable, wght 400-800) and JetBrains Mono (variable), Latin subset, downloaded from Google Fonts; SIL Open Font License 1.1, copies in \`assets/licenses/\`. Embedded as base64 WOFF2 in each SVG.
- **Brand icons** — Simple Icons (npm \`simple-icons\`, CC0 1.0). LinkedIn and AWS marks are no longer shipped by Simple Icons; both were taken from simple-icons@9.21.0 (CC0 1.0, \`assets/licenses/simple-icons-CC0.md\`). Generic glyphs (globe, pin, briefcase, star, users, repo, calendar) were drawn for this build.
- **Stats** — GitHub REST API (\`/users/${cfg.username}\`, \`/users/${cfg.username}/repos\`) on ${cfg.stats.checked}.
`;
fs.writeFileSync(path.join(OUT, 'ASSET-SOURCES.md'), sources);

execSync(`cd "${OUT}" && rm -f ${cfg.username}-github-profile.zip && zip -qr ${cfg.username}-github-profile.zip README.md assets`);
console.log('zip', (fs.statSync(path.join(OUT, `${cfg.username}-github-profile.zip`)).size / 1024).toFixed(0) + ' KB');
