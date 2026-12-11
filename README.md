# Equip Global website

The production website is the five-page static HTML/CSS/JavaScript site in [`docs/`](docs/). GitHub Pages deploys that folder automatically on pushes to `main` through `.github/workflows/pages.yml`.

The earlier Next.js App Router source remains in `app/` as historical implementation. It is not the version published by GitHub Pages. To change the live site, edit the HTML pages, `styles.css`, `site.js`, assets, or `plan.md` under `docs/`.

## Local preview

From `docs/`, run a static server, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

GitHub Pages URL: https://keynash.github.io/equip-global-site/
