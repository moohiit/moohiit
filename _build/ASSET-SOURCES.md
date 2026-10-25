# Asset sources

- **Portrait images** — `input/id.png` and `input/right_pointing.png` if present; otherwise the GitHub avatar of @moohiit with its solid backdrop keyed out (`input/_avatar_cutout.png`), embedded as base64 PNG.
- **Fonts** — Syne (variable, wght 400-800) and JetBrains Mono (variable), Latin subset, downloaded from Google Fonts; SIL Open Font License 1.1, copies in `assets/licenses/`. Embedded as base64 WOFF2 in each SVG.
- **Brand icons** — Simple Icons (npm `simple-icons`, CC0 1.0). LinkedIn and AWS marks are no longer shipped by Simple Icons; both were taken from simple-icons@9.21.0 (CC0 1.0, `assets/licenses/simple-icons-CC0.md`). Generic glyphs (globe, pin, briefcase, star, users, repo, calendar) were drawn for this build.
- **Stats** — GitHub REST API (`/users/moohiit`, `/users/moohiit/repos`) on 25 Oct 2026.
