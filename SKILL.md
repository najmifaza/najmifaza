---
name: najmifaza-profile-cards
description: Build a GitHub profile README like najmifaza's — SVG card pipeline, config, logos, workflow.
version: 2.0.0
author: Hermes Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [github, profile, readme, svg, generator, npm, template]
    category: software-development
    related_skills: [github-profile-readme-cards, editing-source-files]
---

# GitHub profile with generated SVG cards

This repo (`najmifaza/najmifaza`) is a working example of a fully generated GitHub profile
README. The same pipeline was cloned from `CaLeb-Nguy3n/CaLeb-Nguy3n`; you can clone it from
here and swap in your own data. Pipeline: `profile/config.json` → `fetch.mjs` (GitHub GraphQL
+ REST) → `profile/data/github.json` (gitignored) → `render.mjs` → light/dark SVG cards in
`profile/cards/` + generated `README.md`, refreshed by GitHub Actions every 6 hours.

## When to Use

- You want a profile README like this one for another GitHub account.
- You are editing this repo: text, stack, featured projects, logos, card styling.
- A card says "Sample data", or `npm run render` / `npm run check` fails.
- `README.md` and `profile/cards/*.svg` are **generated output** — never edit them by hand;
  change the source and re-render.

## What you get (card by card)

| Card id | Size | Content | Source |
|---|---|---|---|
| `header` | 1280×440 | pixel avatar (40×40 quantized tone grid), pixel-grid name, `@handle`, role, location, OS, portfolio pill | config + avatar |
| `vibe` | 630×320 | neofetch-style night scene + 4 `label/value` rows + colour swatches | config |
| `mindset` | 630×320 | 4 numbered ethos lines (01–04) | config |
| `about` | 1280×(112+82n) | last public commits: short sha, repo/branch, message, local timestamp | API |
| `stack` | 1280×~ | 1–16 simple-icons tiles with names | config |
| `stats` | 630×405 | commits / PRs / issues / stars / repos as pixel bars | API |
| `languages` | 630×405 | 10×10 repo-byte share grid + legend | API |
| `rhythm` | 1280×440 | weekday bars, 12-month momentum, 24-hour commit histogram | API + `timeZone` |
| `spotlight` | 1280×~ | public PR count, upstream repos, latest 4 PRs | API |
| `streak` | 1280×387 | contribution calendar + current / longest streak | API |
| `projects` | 1280×144 | "Current Projects" heading | static |
| `project-N` | 630×336 (odd last one: 1280×214) | logo, name, badge, description, ROLE/STACK/STATUS/REPO rows | config + API |
| `project-N-action-M` | 315×91 (odd: 640×82) | two link buttons per project | config |
| `link-N` | 300×100 | link buttons when `links` has more than 1 entry | config |
| `footer` | 1280×132 | `git push origin main` bar, tagline, location · UTC+7 | config |

Every card exists twice (`-light.svg`, `-dark.svg`) and is embedded in `README.md` as a
`<picture>` pair so GitHub picks the theme. SVGs are standalone: subset JetBrains Mono font
embedded as base64, CSS animations, `prefers-reduced-motion` fallbacks, no external refs.

## Make your own (end to end)

1. **Copy the pipeline** into `D:\Coding\GitHub\<username>\`:
   `profile/`, `package.json`, `package-lock.json`, `.github/`, `.gitignore`.
   Drop `profile/cards/` and `profile/logos/` (other owner's assets) and `profile/data/`
   (gitignored anyway). Keep `profile/JetBrains-Mono-LICENSE.txt` (font licence).
2. **Collect real facts** (unauthenticated REST is enough):
   - `curl -s https://api.github.com/users/<u>` → name, bio, location, blog, followers
   - `curl -s "https://api.github.com/users/<u>/repos?per_page=100&sort=pushed"` → repos,
     languages, stars, `pushed_at`
   - repo README: `curl -sH 'Accept: application/vnd.github.raw' https://api.github.com/repos/<u>/<r>/readme`
   - repo languages: `curl -s https://api.github.com/repos/<u>/<r>/languages`
   Never invent descriptions or stacks — read the README and the language bytes.
3. **Write `profile/config.json`** (see reference below; copy this repo's file and edit).
4. **Add one PNG per project** in `profile/logos/` — render fails on a missing file.
   Placeholder monogram generator (pixel letter on `#0A101C` + accent ring, 256×256):
   save this as `make-logos.mjs` in the project root and run
   `node make-logos.mjs profile/logos talentopsai.png=#38BDF8 spk-lakaprior.png=#F59E0B kilastugas.png=#22C55E`
   (run from inside the project so `sharp` resolves; replace with real logos when you have them):

   ```js
   import { mkdir } from 'node:fs/promises';
   import path from 'node:path';
   import sharp from 'sharp';
   const glyphs = {
     T: ['11111','00100','00100','00100','00100','00100','00100'],
     S: ['01111','10000','10000','01110','00001','00001','11110'],
     K: ['10001','10010','10100','11000','10100','10010','10001'],
   };
   const [outDir, ...entries] = process.argv.slice(2);
   await mkdir(outDir, { recursive: true });
   for (const entry of entries) {
     const [raw, accent = '#38BDF8'] = entry.split('=');
     const file = /\.png$/i.test(raw) ? raw : raw + '.png';
     const rows = glyphs[(raw[0] ?? '?').toUpperCase()];
     if (!rows) throw new Error('No glyph for ' + raw);
     const cell = 22, gw = 5 * cell, gh = 7 * cell;
     const ox = (256 - gw) / 2, oy = (256 - gh) / 2;
     const blocks = rows.flatMap((row, y) => [...row].map((bit, x) =>
       bit === '1' ? `<rect x="${ox + x * cell + 2}" y="${oy + y * cell + 2}" width="${cell - 4}" height="${cell - 4}" rx="3" fill="#F8FAFC"/>` : ''
     ).join('')).join('');
     const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">
       <rect width="256" height="256" fill="#0A101C"/>
       <rect x="14" y="14" width="228" height="228" rx="42" fill="none" stroke="${accent}" stroke-width="10"/>
       ${blocks}
     </svg>`;
     await sharp(Buffer.from(svg)).png().toFile(path.join(outDir, file));
     console.log('wrote', file);
   }
   ```
5. **Install + validate without a token**: `npm install`, `npm run render`, `npm run check`.
   With no `GITHUB_TOKEN`, `fetch` prints "No GITHUB_TOKEN" and skips; `render` falls back to
   `profile/sample.json` when `data.username !== config.username` and labels data-driven cards
   "Sample data". Enough to prove layout and preview.
6. **Preview**: `npm run preview` (HTTP server on 4173, override with `PORT`) → open
   `http://127.0.0.1:4173/` — README rendered twice, light and dark.
7. **Real data locally (optional)**: classic PAT with scope `read:user` is enough for public
   GraphQL. `export GITHUB_TOKEN=...` in your shell (never paste it into chat or commit it),
   then `npm run fetch && npm run render && npm run check`.
8. **Push** to a public repo named `<username>/<username>` (GitHub shows its README on your
   profile only when repo name == username). If the repo already exists with an old README and
   you started from a fresh `git init`, keep history instead of force-pushing:

   ```
   git init -b main && git remote add origin https://github.com/<username>/<username>.git
   git fetch origin main && git reset --mixed FETCH_HEAD
   git add -A && git commit -m "feat: generated SVG profile cards"
   git push -u origin main
   ```
9. **Done gate**: the push triggers `.github/workflows/profile-cards.yml` → `npm ci`,
   `npm run fetch` (with `${{ github.token }}`), `npm run render`, `npm run check`, then
   commits `chore: refresh profile cards`. After that run "Sample data" is gone from every
   card. The workflow also runs on `schedule: '0 */6 * * *'` and needs `permissions: contents: write`.

## Automatic vs manual

| Auto from GitHub API (every 6h) | Manual in `profile/config.json` |
|---|---|
| `about` recent commits, `stats`, `languages`, `rhythm`, `spotlight`, `streak` | header (name, role, location, portfolio, os), `vibe`, `mindset`, `stack` |
| project card `REPO` row (stars, pushed date) | project name, badge, description, role, stack, status, actions |
| pixel avatar (from GitHub avatar) | logo PNG in `profile/logos/`, footer tagline |

Editing manually: change `config.json` (or swap a PNG), commit, push — the workflow re-renders
with live data. Local `npm run render` is only for previewing before pushing.

## config.json reference

| Field | Rule |
|---|---|
| `username` | GitHub login — avatar URL, `@handle`, API queries |
| `name` | pixel grid: `^[A-Z0-9 ]{1,8}$` (nickname, not full name) — here `NAJMI` |
| `role` / `location` | width-fitted; keep role under ~50 chars |
| `portfolio` | `https://…`; `github.com/…` → "Visit GitHub profile", other hosts → hostname |
| `timeZone` | IANA zone (`Asia/Jakarta`) — rhythm hour chart + commit timestamps |
| `os` | optional; header prints `config.os ?? 'macOS · Linux'` |
| `stack` | 1–16 names matching a simple-icons title or slug (e.g. `Next.js`, `Tailwind CSS`, `PHP`); `Java` has a hand-drawn fallback |
| `vibe.items` | max 4 `{label, value}` rows |
| `vibe.tagline` | footer line |
| `mindset` | max 4 lines |
| `projects[]` | `logo` matches `^[\w-]+\.png$` and exists in `profile/logos/`; exactly 2 `actions`; narrow description ≤ 4 wrapped lines of ~37 chars, wide (odd last project) ≤ 3 lines of ~50; detail rows must end above y=359 |
| `actions[]` | `{label, url}`; `url: null` renders a disabled button; put the GitHub repo URL first so `fetch` picks up stars/pushed |
| `links` | ≤ 4; a single link renders no row (header already links `portfolio`) |
| `languageFocus` | optional `{Name: bytes}` override for the languages card; leave unset for API bytes |

Odd project counts render the last project full-width; even counts pair them. Current
projects here: TalentOpsAI (AI agent), spk-lakaprior (TOPSIS/SAW decision support), KilasTugas
(education app) — metadata taken from each repo's README and `/languages`.

## Data flow (`profile/fetch.mjs`)

- GraphQL `user`: followers, `contributionsCollection` (commits/PRs/issues + calendar weeks),
  owned public repos with branches, stars, language bytes (paginated).
- REST: `search/commits` for commit-hour timestamps (skips bots and the profile repo's own
  `chore: refresh profile cards` commits), `repos/<owner>/<name>` for each project's stars and
  `pushed_at`, `search/issues` for public PRs.
- Avatar: `avatars.githubusercontent.com/<user>?s=512`, quantized to a 40×40 tone grid.
- `fetchProfile()` is pure and injectable (`request` param); tests: `fetch.test.mjs`,
  `activity.test.mjs`, `metrics.test.mjs`, `display.test.mjs`, `avatar.test.mjs`.
- `profile/sample.json` is the labelled fallback dataset.

## Customising cards

- Colours live in `profile/svg.mjs` `themes` (light/dark: `bg`, `border`, `ink`, `muted`,
  5-step `cells` ramp, `amber`, `ok`, `surface`, `rain`). `check.mjs` asserts the accent
  (`#2563EB` / `#38BDF8`), amber (`#D97706` / `#F59E0B`) and ink values — keep those.
- Row order, widths and which cards exist: `profile/render.mjs` `rows`. Removing a card needs
  `check.mjs` `expectedCards` adjusted too.
- Hardcoded copy still in `cards.mjs`: `AFTER DARK · GMT+7` (header), the night vibe scene,
  `UTC+7` (rhythm + footer), `GitHub · Last year` (streak), `$ neofetch --mini`,
  `0x04 // ETHOS`, `05 // FEATURED`. Route new per-user values through `config.* ?? 'default'`
  and add the key to `config.json`.
- Adding a card: export `(c, config|data) => ({w,h,alt,body})` in `cards.mjs`, add a row entry
  in `render.mjs`, add its size in `check.mjs` `size`, and add the id to `safeUrls` if it
  introduces a new `url(#…)` reference.
- `preview.mjs` rewrites `(prefers-color-scheme: dark)` in its README copy only — keep that
  exact string in generated README.

## Pitfalls

- **Generated files**: `README.md` and `profile/cards/*.svg` are overwritten by
  `npm run render`. Edit `config.json`, `profile/cards.mjs`, `profile/logos/` instead.
- **Hardcoded owner literals in `profile/cards.mjs`**: grep for `macOS`, `Vietnam`, `GMT+7`,
  `UTC+7` before claiming the profile for a different person. `os` is already config-driven.
- **Tests hardcode project names**: `profile/fetch.test.mjs` mocks `api.github.com/repos/*`
  with `name.endsWith('TalentOpsAI')` and asserts the `featured[]` list verbatim. Rename or add
  projects → update the mock predicate AND the expected featured array, or `npm run check`
  fails in the test before `check.mjs` runs.
- **Sample-data assertion**: without a token exactly the data-driven cards carry "Sample
  data"; leave `config.languageFocus` unset unless a focus estimate is wanted.
- **Logos**: `opengraph.githubassets.com` is a text card, not a logo — don't crop it. Use the
  monogram script or real logos with the same filenames.
- **Auth**: `gh` CLI may not be installed; Hermes' bundled git uses `helper-selector` with no
  stored GitHub credential, so a push can hang silently. Fetch needs a PAT in `GITHUB_TOKEN`;
  Actions needs no secret. Push with your own credentials.
- **MSYS paths**: pass `C:/…`-style paths to native node, and run `sharp` scripts from inside
  the project so `node_modules` resolves.
- **Licence**: the generator code was copied from `CaLeb-Nguy3n/CaLeb-Nguy3n`, which ships no
  LICENSE. Personal use is fine; credit the author or ask permission before publishing it as
  a template. The font licence is in `profile/JetBrains-Mono-LICENSE.txt`.

## Verification

`npm run check` prints
`Verified 42 standalone SVGs, 21 theme pairs and 10 linked cards.` — after a real fetch the
`10 SVGs show Sample data` suffix must be absent. `npm run fetch` prints
`Fetched … calendar days, … commit timestamps, … PRs and … public repos for @<username>`.
README project links must point at `github.com/<username>/…`. After push: Actions run
`Profile cards` green + a `chore: refresh profile cards` bot commit.
