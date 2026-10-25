# Rebuilding the profile assets

Everything in `assets/` and the root `README.md` is generated from this folder.

## One-time setup

```bash
cd _build
npm install            # simple-icons (icons) + playwright-core (frame captures)
```

Python 3 with Pillow is used only by the verification scripts.

## Swap in your character images

Follow pages 1 of the playbook to generate the two PNGs, then drop them here:

```
_build/input/id.png              # stylized portrait, chest up, transparent background
_build/input/right_pointing.png  # same character, waist up, pointing to the viewer's right
```

Until those files exist the build falls back to `_build/input/_avatar_cutout.png`
(your GitHub avatar with the blue backdrop keyed out).

## Build

```bash
npm run build          # writes out/assets/*.svg, out/README.md, out/preview.html, out/<user>-github-profile.zip
npm run verify         # XML, self-containment, duplicate ids, link checks, timed + static + <img> + phone renders
npm run frames         # real-time captures at 0/2/5/9/13 s -> renders/sheet_*_timed.png
cp -r out/README.md out/assets ..   # copy into the repo root
```

After replacing an SVG on GitHub, bump its query string in `README.md` from `?v=1` to `?v=2`
(edit `const V` in `build.js`) so GitHub's image cache refreshes.

## Editing content

All personal facts, projects, socials and verified stats live in `config.js`.
Keep the stats block dated and only put numbers there that you checked.
