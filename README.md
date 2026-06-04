# Wangzhi Yu — Academic Homepage

Personal academic homepage for **Wangzhi Yu (余望之)**, Ph.D. Student at Tongji University.

🔗 **Live site:** https://yuwangzhi.github.io

A single-page, dependency-free static site (plain HTML + CSS + a little vanilla JS) in an
editorial/print style — warm-white paper (#faf9f6), serif headings (Charter/Georgia),
wine-red accent (#8b2332), dark-mode support via `prefers-color-scheme`. Hosted on GitHub Pages.

## Structure

```
.
├── index.html      # all page content
├── styles.css      # design tokens + layout (light/dark via prefers-color-scheme)
├── script.js       # dynamic footer year
├── favicon.svg      # "WY" monogram
├── assets/
│   └── avatar.jpg  # profile photo
└── .nojekyll       # serve files as-is (no Jekyll build)
```

## How to update

- **Photo:** replace `assets/avatar.jpg` (a square image works best).
- **Publications:** edit the `<li class="pub">` entries in `index.html`; each entry contains a
  `<details>` block for the collapsible Abstract.
- **Research interests:** edit the `<span>` elements inside `<p class="interests">` in `index.html`.
- **Colors / spacing:** tweak the CSS variables at the top of `styles.css`.

Push to `main` and GitHub Pages redeploys automatically.

## Local preview

```bash
python -m http.server 8000
# then open http://localhost:8000
```
