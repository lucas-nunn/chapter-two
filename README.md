# Chapter One Coffee: website

Static site for Chapter One Coffee, Mittenwalder Str. 30, 10961 Berlin. Plain HTML/CSS/JS, no build step.

## Run locally

```bash
python3 -m http.server 4173 -d docs
```

Then open http://localhost:4173. Add `?review` to the URL to outline every placeholder that still needs real content.

## GitHub Pages

The site lives in `docs/` so Pages can publish it straight from the branch:
Settings → Pages → Source: *Deploy from a branch* → `main` / `/docs`.
`docs/.nojekyll` makes Pages serve the files as-is (no Jekyll build). Only `docs/` is published; `wiki/` and this README are not.

## Layout

- `docs/index.html`: one page (background film, Visit, Latest, Stay caffeinated)
- `docs/impressum.html`, `docs/datenschutz.html`: legal pages (DRAFTS, need owner details + legal check)
- `docs/css/style.css`, `docs/js/main.js` (bump the `?v=` on their links after every change)
- `docs/assets/`: film, poster, logo SVGs, self-hosted fonts (OFL), Instagram images
- `wiki/`: working notes and decision log

## Before launch

- Fill all `[bracketed]` placeholders (legal pages, contact email)
- Connect the "Stay caffeinated" form to a newsletter service (it is a stub)
- Confirm the licence for the film's soundtrack
