# Beat the Chill

A Three.js survival game prototype: race the setting sun across a tiny curved world, chop every tree and light a fire before midnight, plus the design system behind its UI.

[![CI](https://github.com/createdbyjerry/beat-the-chill/actions/workflows/ci.yml/badge.svg)](https://github.com/createdbyjerry/beat-the-chill/actions/workflows/ci.yml)
[![Pages](https://github.com/createdbyjerry/beat-the-chill/actions/workflows/pages.yml/badge.svg)](https://createdbyjerry.github.io/beat-the-chill/)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

![Beat the Chill screenshot](docs/screenshot.png)

**Live demo:** https://createdbyjerry.github.io/beat-the-chill/
**Design system:** https://createdbyjerry.github.io/beat-the-chill/design-system/

## Features
- **Race the sunset.** The sky, fog and stars blend from dusk to midnight over 70 seconds while a timer runs. After a grizzly shredded Jack's clothes, the clock is the enemy.
- **Chop and collect.** Walk Jack around a tiny planet, line up with a tree until it glows, and swing: the tree drops as wood and the counter ticks up. Gather all 14 to light the campfire.
- **A finish worth watching.** The last log lights the fire, the camera orbits the campfire, and you can drag to look around before choosing **Chop again**.
- **Keyboard and touch.** `W A S D` or the arrows to walk and turn, `Space` to chop, `P` or `Esc` to pause, `R` to restart. On narrow screens and touch devices an on-screen pad appears.
- **Calm mode.** With *reduce motion* turned on, the camera cuts instead of sweeping and the +1 pickups fade in place.
- **Living design system.** `/design-system/` renders every token straight from `tokens/tokens.json` and shows each component with the game's own classes.

## Quick start
    git clone https://github.com/createdbyjerry/beat-the-chill.git
    cd beat-the-chill
    npm start        # http://localhost:8080

Open `/` for the game and `/design-system/` for the design system. Use a server rather than opening the files directly: browsers block ES modules and the token fetch on `file://`.

## Design tokens
Edit `tokens/tokens.json`, run `npm run tokens:build`, commit both files.
CI fails if `tokens.css` is stale. `npm run tokens:watch` rebuilds on every save.

220 tokens in ten groups: palette (`c-`), semantic colours (`color-`), 3D scene (`scene-`), typography (`font-`, `fs-`, `lh-`, `ls-`), spacing (`space-`), radius (`radius-`), shadow and effects (`shadow-`, `glow-`, `blur-`), layout (`z-`, `bp-`, `size-`), motion (`motion-`) and images (`image-`). `{name}` references compile to `var(--name)`. `space-N` is N pixels. Three media blocks raise the HUD above the touch pad on touch screens, tighten the overlay cards below 520px and zero the UI durations for `prefers-reduced-motion`.

The 3D scene can't use CSS directly, so `assets/js/main.js` reads the `scene-` tokens at start-up with `getComputedStyle`, each with a fallback. That covers the seven-stop dusk and midnight skies, the fog, the lights, the slash and highlight effects and the placeholder models.

## Project structure
```
beat-the-chill/
├── .github/
│   └── workflows/
│       ├── ci.yml                CI: npm run tokens:check on pushes to main and pull requests
│       └── pages.yml             Deploys main to GitHub Pages
├── assets/
│   ├── css/
│   │   ├── tokens.css            Generated from tokens/tokens.json. Don't edit
│   │   ├── base.css              Reset, page defaults, type
│   │   ├── components.css        Panels, buttons, touch pad, overlays, HUD text, feedback
│   │   ├── app.css               Game layout: full-screen canvas, HUD, touch pad, win bar
│   │   └── design-system.css     Design system page layout
│   ├── images/
│   │   ├── corner-button.png     Corner curl on the CTA's hover, focus and press
│   │   ├── corner-panel.png      Root ornament on every panel corner
│   │   └── favicon.svg
│   ├── js/
│   │   ├── main.js               Game entry: Three.js scene, input, game loop
│   │   ├── ornaments.js          Adds the root ornaments to every .panel
│   │   └── design-system.js      Design system entry: renders tokens from tokens/tokens.json
│   └── models/
│       ├── chop.glb              Jack: chop animation
│       ├── fire.glb              Campfire
│       ├── idle.glb              Jack: idle animation
│       ├── jumping.glb           Jack: jump animation
│       ├── running-back.glb      Jack: run backwards animation
│       ├── running.glb           Jack: run animation
│       ├── sitting.glb           Jack: sitting by the fire
│       ├── tree.glb              Tree
│       └── wood.glb              Log
├── design-system/
│   └── index.html                The design system
├── docs/
│   ├── og-image.png              Link preview, 1200×630
│   └── screenshot.png            README screenshot, 1600×900
├── scripts/
│   └── build-tokens.mjs          Token compiler (--check, --watch), zero dependencies
├── tokens/
│   └── tokens.json               Design tokens: the single source of truth
├── .editorconfig
├── .gitignore
├── .nojekyll
├── .nvmrc
├── CHANGELOG.md
├── LICENSE
├── README.md
├── index.html                    The game
└── package.json
```

## Deploy
Pushing to `main` deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Tech stack
Plain HTML, CSS and JavaScript (ES modules, no framework, no bundler). [Three.js](https://threejs.org/) 0.187.0 through an importmap from jsDelivr, with GLTFLoader from `three/addons/`. Characters and props are glTF binaries (`.glb`) with baked animation clips. Node 24 (see `.nvmrc`) only to build tokens and run the local server.

## Credits
- [Three.js](https://threejs.org/) (MIT), served by [jsDelivr](https://www.jsdelivr.com/).
- [Inter](https://fonts.google.com/specimen/Inter) (SIL Open Font License) from Google Fonts.
- Game design, art, 3D models and animation: Jerry Borunda.

## License
Code: [MIT](LICENSE). Art, 3D models and images: © Jerry Borunda, all rights reserved.
