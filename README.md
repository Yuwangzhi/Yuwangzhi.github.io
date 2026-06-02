# Wangzhi Yu — Academic Homepage

Personal academic homepage for **Wangzhi Yu (余望之)**, Ph.D. Student at Tongji University.

🔗 **Live site:** https://yuwangzhi.github.io

A single-page, dependency-free static site (plain HTML + CSS + a little vanilla JS) in a
minimal, Apple-inspired style. Hosted on GitHub Pages.

## Structure

```
.
├── index.html      # all page content
├── styles.css      # design tokens + layout (light/dark via prefers-color-scheme)
├── script.js       # scroll-reveal + dynamic footer year
├── favicon.svg      # "WY" monogram
├── assets/
│   └── avatar.jpg  # profile photo
└── .nojekyll       # serve files as-is (no Jekyll build)
```

## How to update

- **Photo:** replace `assets/avatar.jpg` (a square image works best).
- **Publications:** edit the `<ol class="pubs">` list in `index.html`.
- **Research interests:** edit the `<ul class="chips">` list in `index.html`.
- **Metrics:** the citation/h-index numbers are a static snapshot — update them in `index.html`
  (the section links to Google Scholar for live numbers).
- **Colors / spacing:** tweak the CSS variables at the top of `styles.css`.

Push to `main` and GitHub Pages redeploys automatically.

## Local preview

```bash
python -m http.server 8000
# then open http://localhost:8000
```
