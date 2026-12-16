# Changelog

All notable changes to this project are documented here.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-16

First tagged release. Brings the repo up to the createdbyjerry house standard. The game looks and plays as before.

### Added
- `.github/workflows/ci.yml` and `.github/workflows/pages.yml`: token check on pushes to `main` and pull requests, and deploys `main` to GitHub Pages through GitHub Actions.
- `.editorconfig`, `.nvmrc` (Node 24), `LICENSE` (MIT) and this changelog.
- `docs/screenshot.png` and `docs/og-image.png`, plus theme-color, Open Graph tags and an SVG favicon on every page.
- Scene tokens (`scene-`): the sky stops, fog, lights, effects and placeholder model colors now come from `tokens.json`, read by `main.js` at start-up.
- Spacing, radius, effects, layout, motion and image token groups, so every stylesheet uses tokens instead of raw values.
- Media overrides in `tokens.json`: the HUD rises above the touch pad on touch screens, overlay cards tighten below 520px, and UI durations drop to 0s for `prefers-reduced-motion`.
- Reduced motion in the game: the camera cuts instead of sweeping in the intro and outro, and the +1 pickup fades in place without sparkles.
- Design system page: scene skies, font sizes, spacing scale, shape and effects, motion, media overrides and an all-tokens table, plus overlay card, HUD and win bar examples.

### Changed
- Restored the dotfiles the web upload stripped: `github/` → `.github/`, `gitignore` → `.gitignore`, `nojekyll` → `.nojekyll`.
- `package.json`: version 1.0.0; adds license, author, repository and homepage; Node `>=22`; standard `start`, `tokens:build`, `tokens:check` and `tokens:watch` scripts. `start` no longer opens a browser.
- `tokens/tokens.json`: from the W3C-style format to the house `groups`/`media` format with standard prefixes (for example `--primary` → `--c-bark-500`, `--text-hi` → `--color-text-hi`, `--root-w` → `--size-root-w`, `--root-img` → `--image-corner-panel`).
- `scripts/build-tokens.mjs`: the house compiler. Writes `tokens.css` under the standard header and fails on duplicate names, unknown references, self references and cycles.
- `design-system.html` → `design-system/index.html`. The page now reads `../tokens/tokens.json` directly.
- `assets/css/styles.css` split into `base.css`, `components.css` and `app.css`.
- `assets/js/game.js` → `assets/js/main.js`, the single module entry; `ornaments.js` became an ES module.
- Three.js: 0.160.0 → 0.187.0 through the importmap. `THREE.Clock` → `THREE.Timer`, and `PCFSoftShadowMap` (removed in 0.187) → `PCFShadowMap` with a soft shadow radius.
- `assets/img/` → `assets/images/`: `beat-the-chill-cornerImg.png` → `corner-panel.png`, `beat-the-chill-cornerImg-bttn.png` → `corner-button.png`.
- `assets/models/runningBack.glb` → `running-back.glb`.
- `index.html`: the three inline `style` attributes became the `.title-sm`, `.title-md` and `.credits-line.spaced` classes; buttons are `type="button"` with hidden icons; the canvas has an accessible label.
- README rewritten to the house template, with the live URLs in place of the placeholders.

### Fixed
- The touch pad showed during play on desktop browsers too. It now appears only on screens 860px wide or less and on touch devices, as documented.

### Removed
- `.github/workflows/tokens-check.yml`, replaced by `ci.yml`.
- Unused tokens: `secondary-50`, `contrast` and `contrast-20`.

[1.0.0]: https://github.com/createdbyjerry/beat-the-chill/releases/tag/v1.0.0
