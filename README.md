# Wangzhi Yu — Academic Homepage

Personal academic homepage for **Wangzhi Yu (余望之)**, Ph.D. Student at Tongji University.

- **Live site:** https://yuwangzhi.github.io

A single-page, dependency-free static site (plain HTML + CSS + vanilla JS) designed in an editorial academic style — warm paper ivory (`#f8f7f3`), refined serif display typography, Tongji/FinPeak burgundy accent (`#8b2332`), instant **EN / 中文** bilingual switching, manual + system Light/Dark theme support, publication filtering, collapsible bilingual abstracts, and one-click BibTeX & email copy. Zero external font or CDN dependencies for fast loading worldwide.

## Structure

```text
.
├── index.html      # Bilingual (EN / 中文) page content & structured sections
├── styles.css      # Editorial design tokens, responsive layout & light/dark themes
├── script.js       # Language toggle, theme toggle, publication filters, BibTeX/email copy & scroll-spy
├── favicon.svg     # "WY" monogram
├── assets/
│   └── avatar.jpg  # Profile photo
└── .nojekyll       # Serve static files directly on GitHub Pages
```

## How to update

- **Photo:** replace `assets/avatar.jpg` (a square image works best; focal crop can be tuned via `.avatar-frame img` in `styles.css`).
- **News & Publications:** edit entries in `index.html` (provide both `.t-en` and `.t-zh` spans for bilingual parity, and set `data-category="published"` or `data-category="preprint"` on publication cards).
- **Colors / typography:** customize the CSS custom properties at the top of `styles.css`.

Push to `main` and GitHub Pages redeploys automatically.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```
