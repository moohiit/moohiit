# Updating the profile README

The root `README.md` and everything in `assets/` are **generated**. Never edit those by hand:
change the inputs in this folder, rebuild, copy the output up, commit, push.

```
_build/
  config.js          <- every personal fact: name, roles, projects, socials, stats
  input/             <- portrait PNGs (id.png, right_pointing.png)
  build.js           <- generator; also holds the ?v= cache-bust version
  gen.js, lib.js     <- SVG layout code (only touch for design changes)
  verify.py          <- static checks + headless renders
  realtime.js        <- real-time frame captures (cycling animations)
  live.js, livegen.js <- live data + the ID card and live card (run by the workflow)
  out-live/          <- live.js output (ignored by git; published to the `output` branch)
  preview.html       <- open in a browser to see all five sections
  out/               <- build output (ignored by git)
  renders/           <- verification screenshots (ignored by git)
```

## 0. One-time setup

```bash
cd ~/Desktop/codespace/moohiit/_build
npm install            # simple-icons + playwright-core
```

Also needed: Node 18+, Python 3 with Pillow (`pip install pillow`), Google Chrome installed
(used headless for renders). The build itself only needs Node.

## 1. Changing the photo

1. Generate the two character images (page 1 of the playbook):
   - **id.png**: stylized portrait, chest up, full head visible, transparent background.
   - **right_pointing.png**: same character, waist up, standing left and pointing to the
     viewer's right, transparent background.
2. Check both on a dark and a light background. Grey checkerboard squares baked into the
   image mean there is no real alpha; run it through a background remover and export PNG.
3. Copy them to `_build/input/id.png` and `_build/input/right_pointing.png`. The names must
   match exactly. While they are missing, the build falls back to
   `input/_avatar_cutout.png` (a background-removed photo, square, bottom edge faded).
4. Continue with step 3 (build and publish).

## 2. Changing text, links, projects or numbers

All of it is in `config.js`:

| Block | What it controls |
|---|---|
| `name`, `firstName`, `lastName`, `username` | Hero name reveal, ID card, README |
| `role`, `company`, `location`, `pitch` | Hero row, ID card, carousel footer |
| `roles` | The four cycling titles under the name (keep to 4) |
| `greeting` | The typed line above the name |
| `statusChip` | Pill on the hero portrait card (keep under ~24 characters) |
| `capabilities` | Four rows on the left of the about section (icon = Simple Icons slug) |
| `interests` | The three carousel slides (kicker, title, text) |
| `stackGroups` | Chips under the orbits, three columns |
| `orbits` | Which icons ride the inner / middle / outer orbit |
| `stackTagline` | Small line under the tool count in the stack header |
| `stats` | ID dashboard numbers and the `checked` date printed on the card |
| `socials` | The six cards in the connect section and the link line in the README |
| `extraLinks` | Extra text links in the README only |
| `writing` | The README "Writing" list (dev.to posts, newest first) |
| `projects` | The README projects table (`tag`, `liveLabel` and `code` are optional) |
| `colors` | Palette (navy, blue, crimson, text) |

Rules of thumb:

- Icon names are Simple Icons slugs in PascalCase without the `si` prefix, e.g. `Nodedotjs`,
  `Postgresql`, `Githubactions`. Two legacy marks exist as lowercase keys: `linkedin`, `amazonaws`.
  Generic glyphs: `globe`, `pin`, `briefcase`, `star`, `users`, `repo`, `calendar`.
  An unknown slug stops the build with `No icon: <name>`.
- Keep titles short: the display font (Syne) is very wide. Carousel titles wrap at 13
  characters, the pitch at 58.
- Only put numbers in `stats` that you verified, and update `checked` at the same time.
  Quick way to refresh them:

  ```bash
  gh api users/moohiit --jq '{public_repos,followers,created_at}'
  gh api --paginate 'users/moohiit/repos?per_page=100&type=owner' \
    --jq '[.[]|select(.fork|not)]|{repos:length,stars:(map(.stargazers_count)|add)}'
  ```

## 3. Build, check, publish

```bash
cd ~/Desktop/codespace/moohiit/_build

# 1. bump the cache-bust version so GitHub refreshes the images
#    build.js:  const V = '?v=1';   ->   '?v=2'  (one higher than last time)

npm run build          # out/assets/*.svg, out/README.md, out/preview.html, out/moohiit-github-profile.zip
npm run verify         # XML, no external requests, duplicate ids, link checks, timed/static/img/phone renders
npm run frames         # real-time frames at 0/2/5/9/13 s -> renders/sheet_<name>_timed.png

# 2. look at it: open preview.html (uses ../assets after the copy below) or renders/sheet_*.png

cp -r out/README.md out/assets ..     # publish into the repo root

cd .. && git add README.md assets _build/config.js _build/build.js _build/input
git commit -m "profile: <what changed>"
git push origin main
```

Then open https://github.com/moohiit and confirm all five images load and the links below
the connect image open. Hard-refresh if an old image shows; the `?v=` bump handles the cache
for everyone else.

## 4. Troubleshooting

- **Image missing on GitHub**: filename case and the relative `./assets/...` path in README.md
  must match; make sure `assets/` was pushed, not just the README.
- **Old image still showing**: you forgot the `?v=` bump, or pushed before rebuilding.
- **Build fails with `No icon`**: wrong Simple Icons slug in config.js.
- **Verify reports a missing portrait**: `input/_avatar_cutout.png` was deleted and no
  `id.png` exists. Regenerate the fallback with
  `python3 -I cutout.py <avatar.png> input/_avatar_cutout.png renders/cutout_check.png`.
- **Animations look frozen in `npm run verify` screenshots**: headless Chrome's virtual
  time does not advance looping CSS animations. Trust `npm run frames` for those.
- **Something sits in the wrong place after a layout edit**: a CSS `transform` animation
  replaces an SVG `transform` attribute on the same element. Wrap the animated group in an
  outer `<g transform="...">`.

## Licences and sources

Fonts Syne and JetBrains Mono are SIL OFL 1.1 (copies in `assets/licenses/`). Icons are
Simple Icons (CC0); LinkedIn and AWS marks come from simple-icons@9.21.0. Full list in
`ASSET-SOURCES.md`.

## Live sections

Four parts of the README are not built here by hand but refreshed every 3 hours by
`.github/workflows/live.yml` (also on every push that touches `_build/`, and from the
Actions tab with "Run workflow"):

| Part | Source | Where it is published |
|---|---|---|
| ID card (`id-dashboard.svg`) | GitHub REST + GraphQL API: repos, stars, followers, contributions in the last year, languages, recently pushed repos | `output` branch |
| Live card (`live.svg`) | Each site in `liveSites` (config.js) is fetched, with a 90 s timeout so sleeping Render sites can wake; latest commits authored by me in my public repos | `output` branch |
| Contribution graph (`github-snake*.svg`) | Platane/snk | `output` branch |
| Writing list | dev.to API | the README on main (a commit only when the list changes) |

The `output` branch is a single commit that the workflow force-pushes each run, so main's
history only changes when the Writing list does. The badges in the README (followers,
stars, last commit per project) are drawn by shields.io on every view.

To try it locally: `GITHUB_TOKEN=$(gh auth token) node live.js` writes `out-live/`;
`node build.js` then uses its Writing list, and `out/preview.html` shows the live cards too.
