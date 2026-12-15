# Chapter One Coffee: website

Static site for Chapter One Coffee, Mittenwalder Str. 30, 10961 Berlin. Plain HTML/CSS/JS, no build step.

## Run locally

```bash
python3 -m http.server 4173 -d site
```

Then open http://localhost:4173. Add `?review` to the URL to outline every placeholder that still needs real content.

## Layout

- `site/index.html`: one page (background film, Visit, Latest, Stay informed)
- `site/impressum.html`, `site/datenschutz.html`: legal pages (DRAFTS, need owner details + legal check)
- `site/css/style.css`, `site/js/main.js`
- `site/assets/`: film, poster, logo SVGs, self-hosted fonts (OFL), Instagram images
- `wiki/`: working notes and decision log

## Before launch

- Fill all `[bracketed]` placeholders (legal pages, contact email)
- Connect the "Stay informed" form to a newsletter service (it is a stub)
- Confirm the licence for the film's soundtrack
