# Wangzhi Yu — Academic homepage

[Wangzhi Yu (余望之)](https://yuwangzhi.github.io/) is a Ph.D. student at Tongji University.

The site pairs a compact profile with a reading column for news, illustrated publications and open-source projects. On small screens, the profile moves above the main content. It runs directly on GitHub Pages with no build step or external dependencies.

## Local preview

From the repository root, run

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [English](http://127.0.0.1:8000/?lang=en) or [中文](http://127.0.0.1:8000/?lang=zh). The page follows the system appearance until the visitor selects a theme. Language and theme selections are saved locally when browser storage is available.

## Editing

- **Content** — Update the matching `.lang-en` and `.lang-zh` text in `index.html`.
- **Publications** — Copy an existing `.pub` entry. Set `data-cat` to `published` or `preprint`. Give each abstract, BibTeX panel and code block a unique ID. Update the corresponding `aria-controls` and `data-copy-target` values.
- **Figures** — Set each figure button’s `data-image` to the full-size WebP, `data-title` to the paper name and the nested image’s `src` to the small preview. The full-size file loads when the visitor opens the figure.
- **Appearance** — Edit the theme variables and responsive rules in `styles.css`. The profile photo is `assets/avatar.jpg` and the tab icon is `favicon.svg`.
- **Interactions** — `script.js` handles navigation, preferences, publication filters, expandable details and copying. The small script in the page head applies preferences before the first paint.

Pushing to `main` deploys the public site through GitHub Pages. Keep `.nojekyll` in the repository root.
