# Equip Global website

The five-page static HTML/CSS/JavaScript site in [`docs/`](docs/) is published from the `docs` folder on the `main` branch with GitHub Pages. It has no build step or runtime package dependencies.

The earlier Next.js App Router source remains in `app/` as historical implementation and is not the version published by GitHub Pages. To change the live site, edit the HTML pages, `styles.css`, `site.js`, assets, or `plan.md` under `docs/` and push to `main`.

## Local preview

From `docs/`, run a static server, for example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

GitHub Pages URL: https://keynash.github.io/equip-global-site/
