---
name: najmifaza-profile-cards
description: Edit and refresh the najmifaza GitHub profile README cards.
version: 1.0.0
author: Hermes Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [github, profile, readme, svg, generator, npm]
    category: software-development
    related_skills: [github-profile-readme-cards, editing-source-files]
---

# najmifaza profile README (SVG card pipeline)

Repo `najmifaza/najmifaza` renders this profile README from `profile/config.json`:
`fetch.mjs` (GitHub GraphQL + REST) → `profile/data/github.json` (gitignored) →
`render.mjs` → light/dark SVG cards in `profile/cards/` + generated `README.md`.
GitHub Actions `.github/workflows/profile-cards.yml` runs `fetch → render → check`
every 6 hours and on pushes touching `profile/**`, then commits
`chore: refresh profile cards` with `github.token` (no repo secret needed).

## When to Use

- Changing profile text: name, role, location, portfolio, vibe, mindset, stack, footer.
- Adding/removing a featured project, its badge, description, links, or logo.
- Card shows "Sample data" or a render/check step fails.
- Anything touching `profile/cards/*.svg` or `README.md` — those are **generated**; edit the
  source, never the output.

## What is automatic vs manual

| Auto from GitHub API (every 6h) | Manual in `profile/config.json` |
|---|---|
| `about` recent commits, `stats`, `languages`, `rhythm`, `spotlight`, `streak` | header (name, role, location, portfolio, os), `vibe`, `mindset`, `stack` |
| project card `REPO` row (stars, pushed date) | project name, badge, description, role, stack, status, actions |
| pixel avatar (from GitHub avatar) | logo PNG in `profile/logos/`, footer tagline |

## Workflow to change something

1. Edit `profile/config.json` (or swap a PNG in `profile/logos/`).
2. Local check: `npm run render && npm run check && npm run preview`
   (preview server on http://127.0.0.1:4173, light + dark panels).
   With no `GITHUB_TOKEN`, `fetch` skips and render falls back to `profile/sample.json`,
   labelling data-driven cards "Sample data" — fine for layout work, never commit that state.
3. Real data locally (optional): `export GITHUB_TOKEN=<classic PAT, scope read:user>` then
   `npm run fetch && npm run render && npm run check`. Never commit the token; never paste it
   into chat.
4. `git add -A && git commit -m "..." && git push` — the push itself triggers the workflow,
   which re-renders with live data. Local render is not required before pushing.

## config.json constraints (render throws otherwise)

| Field | Rule |
|---|---|
| `name` | pixel grid: `^[A-Z0-9 ]{1,8}$` (nickname, not full name) — currently `NAJMI` |
| `role` / `location` | width-fitted; keep role under ~50 chars |
| `timeZone` | IANA zone — `Asia/Jakarta` feeds rhythm hour chart + commit timestamps |
| `os` | read by header card (`config.os ?? 'macOS · Linux'`) — keep `Windows · Linux` |
| `stack` | 1–16 names, each must match a simple-icons title or slug (e.g. `Next.js`, `Tailwind CSS`) |
| `vibe.items` | max 4 `{label, value}` rows |
| `mindset` | max 4 lines |
| `projects[]` | `logo` matches `^[\w-]+\.png$` and file must exist in `profile/logos/`; exactly 2 `actions`; narrow description ≤ 4 wrapped lines of ~37 chars, wide (odd last project) ≤ 3 lines of ~50 |
| `links` | ≤ 4; a single link renders no row (header already links `portfolio`) |

Current projects: TalentOpsAI, spk-lakaprior, KilasTugas (3 = two half cards + one full-width).
Project metadata must come from the repo's README/languages, not guesses.

## Pitfalls

- **Generated files**: `README.md` and `profile/cards/*.svg` are overwritten by
  `npm run render`. Change `config.json` / `profile/cards.mjs` / `profile/logos/` instead.
- **Hardcoded owner literals in `profile/cards.mjs`**: header prints `AFTER DARK · GMT+7`,
  footer appends `UTC+7`, vibe scene is night-themed. `os` was already routed through config;
  grep for `macOS`, `Vietnam`, `GMT+7` before assuming everything is config-driven.
- **Tests hardcode project names**: `profile/fetch.test.mjs` mocks `api.github.com/repos/*`
  with `name.endsWith('TalentOpsAI')` and asserts the `featured[]` list verbatim. Rename or
  add projects → update the mock predicate AND the expected featured array, or `npm run check`
  fails in the test before `check.mjs` runs.
- **Sample-data assertion**: without a token exactly the data-driven cards carry "Sample data";
  leave `config.languageFocus` unset unless a focus estimate is wanted.
- **Logos**: monogram PNGs (pixel T/S/K, 256×256, dark `#0A101C` + accent ring) were generated
  with sharp. Replace with real logos of the same name. `opengraph.githubassets.com` is a text
  card, not a logo source.
- **`gh` CLI is not installed** on this machine; `curl` + PAT works for API reads. Pushing is
  done by the user with their own credentials.
- **License**: generator code was copied from `CaLeb-Nguy3n/CaLeb-Nguy3n`, which ships no
  LICENSE. Personal use only; credit the author or ask permission before making it public as a
  template.

## Verification

`npm run check` must print
`Verified 42 standalone SVGs, 21 theme pairs and 10 linked cards.` — with a real fetch the
`10 SVGs show Sample data` suffix must be absent. Confirm project links point at
`github.com/najmifaza/...` and the Actions run for the push is green.
