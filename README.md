# Chris Coder

Showcase website for **Chris Coder** — a native Windows AI-assisted programming environment by Christopher Riley.

This repository is a static site. Serve the repository root as-is; no build step is required.

## Local preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages

Publish from the `main` branch, `/ (root)` folder.

Expected URLs:

- `https://cc.genisly.com/`
- `https://cprman.github.io/chris-coder/`

The root `CNAME` file sets the custom domain to `cc.genisly.com`. Relative paths (`./styles.css`, `./script.js`, `./assets/chriscoder-icon-256.png`) keep both hosting modes working. `.nojekyll` disables Jekyll processing on GitHub Pages.

## Contents

- `index.html` — showcase page
- `styles.css` — visual design
- `script.js` — navigation and Architecture & Capability Explorer
- `assets/chriscoder-icon-256.png` — official emblem and favicon
- `assets/og-card.png` — 1200×630 social share card
- `CNAME` — custom domain `cc.genisly.com`
- `.nojekyll` — GitHub Pages static serving
