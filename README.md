# Equip Global website

A five-page static website built with plain HTML, CSS, and JavaScript. The CMS and teaching library are planned for phase two. The site has no build step or runtime package dependencies.

GitHub Pages publishes the `docs/` directory from `main`. Keep the root source and `docs/` deployment copy in sync when publishing updates.

## Preview the site

Open `index.html` in a browser, or serve this folder with a local static server. For the published copy, run the server from `docs/`. For example, if Python is installed:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project map

| File           | Purpose                                                           |
| -------------- | ----------------------------------------------------------------- |
| `index.html`   | Home page and shared site header/footer markup                    |
| `about.html`   | Mission, vision, and leadership                                   |
| `work.html`    | Kenya training details and interactive photo accordion            |
| `give.html`    | Giving and partnership information                                |
| `contact.html` | Contact details and preview form                                  |
| `styles.css`   | Design tokens, shared components, responsive layouts, and effects |
| `site.js`      | Theme, mobile navigation, photo accordion, and pointer effects    |
| `assets/site/` | Supplied ministry photos and labeled illustrative images          |
| `plan.md`      | Approved page content, design decisions, and effect audit         |

## Editing guide

- Change page copy and image order in the relevant HTML file.
- Change colors and typography in the `:root` variables near the top of `styles.css`.
- Shared styles and page components are grouped by section in `styles.css`; responsive rules are near the bottom.
- Interaction behavior lives in `site.js`. The comments mark the theme, accordion, parallax, and magnetic CTA code.
- Use local image paths under `assets/site/`. Keep the AI illustrations labeled as illustrative; replace their small previews with full-resolution exports before launch.
- Mobile layouts are controlled by the `520px`, `680px`, and `1000px` breakpoints. Effects that need a mouse are guarded by fine-pointer and reduced-motion checks.

## Before launch

Confirm Brad's final mission wording and quote, current contact inbox and phone, payment recipient/account/provider, and approved donor instructions. Review supplied videos and select approved recordings before adding them to the on-demand teaching library. The contact form and online giving are placeholders until their destinations and payment details are confirmed.
