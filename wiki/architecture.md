# Architecture

## Files
- docs/index.html — single page: fixed film, header bar, hero (h1 name + tagline), #visit, #latest, #shop, footer
- docs/impressum.html, docs/datenschutz.html — legal pages (German), same CSS, solid bar, no film
- docs/css/style.css — tokens in :root, then sections in page order
- docs/js/main.js — film controls only
- docs/assets/video/film.mp4 — web encode (14 MB)
- docs/assets/img/poster.jpg — frame at 8 s of the encode
- docs/assets/img/logo.svg — traced white logo (plant-pot + CHAPTER ONE), fill #ece4d8, viewBox 1720x1560 (hero)
- docs/assets/img/logo-plant.svg — plant+pot only, viewBox 960x1560 (top bar)
- docs/assets/img/src/logo-photo.webp — user-supplied source (611px, logo on coffee surface)
- docs/assets/fonts/ — Cormorant Garamond woff2 (from Fontsource via jsdelivr) + OFL-LICENSE.txt
- video/Chapter One Coffee Berlin Imagefilm.mp4 — original download (42 MB, 720p, 239 s)
- .claude/launch.json — preview server "site": python3 http.server on :4173

## Video pipeline
- Source max on YouTube: 720p25 H.264 + Opus.
- Encode: `ffmpeg -i src -c:v libx264 -preset slower -crf 33 -tune film -profile:v high -pix_fmt yuv420p -c:a aac -b:a 64k -movflags +faststart film.mp4`
  - CRF 30 gave 19 MB; CRF 33 gave 14 MB. Audio kept (64k) for the sound toggle.
  - faststart = moov atom up front so playback starts before full download.
- Not done yet: WebM/AV1 alt source, mobile-specific smaller encode.
- python http.server lacks HTTP Range support → Safari may refuse video locally. Use a real host/server for Safari testing.

## Film behaviour (main.js)
- Muted autoplay (only allowed autoplay mode in browsers).
- Skip autoplay if prefers-reduced-motion or Save-Data → poster shown.
- Pause/Play button (WCAG 2.2.2 Pause, Stop, Hide).
- Pause on tab hidden; resume if user hadn't paused.

## Review aid
- Every placeholder carries `data-todo`. Load `?review` to outline all of them in dashed yellow.

## Verified 2026-12-15
- Desktop + 375px mobile: film plays, no horizontal overflow, sections render.

## Logo trace pipeline
- Source too small (611px) for a clean raster → vectorised.
- `ffmpeg -i logo-photo.webp -vf "crop=430:390:98:92,drawbox=x=0:y=200:w=160:h=30:color=black:t=fill,scale=iw*4:ih*4:flags=bicubic,format=gray,lut=y='if(gt(val,200),0,255)'" mask.pgm`
  - crop excludes bright cup rim; drawbox blanks tiny "COFFEE BERLIN" subtitle (too blurry to trace) — set as live text instead.
  - BUG FIXED round 3: first drawbox (y=200 h=30) clipped bottom of "CHAPTER". Correct box: x=10 y=213 w=145 h=25 (crop coords).
    In crop coords: CHAPTER y≈175–208, subtitle y≈218–235 x≈17–140, stem x≈286–292, pot rim top y≈222.
- Plant-only: same crop, blank wordmark band y=166 h=50 except stem (boxes x0–285 and x295–430), then crop=240:390:190:0.
- `potrace mask.pgm -s --turdsize 500 --alphamax 1.0 --opttolerance 0.4 --flat` → fill swapped to #ece4d8.
- Tools: potrace installed via Homebrew. No PIL/ImageMagick on machine.
- Hero logo uses CSS drop-shadow for legibility on bright film frames.

## Stay-informed form (section#shop)
- STUB: main.js intercepts submit, validates email, shows status; sends nothing.
- Go-live: set form action to provider endpoint, remove preventDefault. Needs double opt-in (DSGVO / UWG §7) + Datenschutz page link.

## Header
- .bar gets .is-solid (opaque bg) via IntersectionObserver once hero leaves viewport (prevents text overlap).

## Beans grid — REMOVED round 3 (markup + CSS deleted). Previous approach if restored: per-card border + -1px margins, auto-fill.

## SEO / structure
- JSON-LD CafeOrCoffeeShop in <head>: address, hours, phone, slogan, Instagram. Keep in sync with Visit section.
- section[id] { scroll-margin-top: 6rem } so anchor jumps clear the fixed bar.

## Verified 2026-12-15 (round 2)
- Fonts load (300/400/italic), logo renders, film plays, form stub validates bad + good email, no x-overflow at 375px.

## Verified 2026-12-15 (round 3)
- Full logo wordmark no longer clipped (zoom-checked). Plant mark in bar. Visit real data. Desktop + 375px: no overflow, no broken images, film plays, heading clears bar after anchor jump.

## Legal pages (round 4)
- Impressum per § 5 DDG (DDG replaced TMG 14 May 2024). § 18 Abs. 2 MStV responsible person. § 36 VSBG statement.
  - No EU ODR-platform link: platform discontinued 20 Jul 2025 (Reg. 524/2013 repealed).
  - No "Haftung für Inhalte/Links" boilerplate: not legally required, conflicts with no-BS brief.
  - Placeholders: legal entity + form, representatives, email, Handelsregister (if any), USt-IdNr (if any), MStV person, film credit.
- Datenschutz: no cookies (§ 25 TDDDG, formerly TTDSG), server logs Art. 6(1)(f), self-hosted fonts/video, link-only Maps/Instagram,
  contact, newsletter (#newsletter anchor; DOI, Art. 6(1)(a), opt-in logging, processor Art. 28), rights Art. 15–21 + 7(3), complaint Art. 77 → BlnBDI (datenschutz-berlin.de), TLS.
  - Placeholders: controller, host name/address, log retention days, newsletter provider.
  - MUST UPDATE if adding: analytics, embeds (map/Instagram), shop/payments, contact form.
- If online shop launches: also needs AGB, Widerrufsbelehrung, payment/shipping info, Datenschutz additions.
- main.js guards: film IIFE returns if no #film; bar observer returns if no .hero; form IIFE returns if no form.

## Verified 2026-12-15 (round 4)
- Home hero shows tagline only; footer links resolve; legal pages render, no console errors; #newsletter anchor lands below bar (top=96px).

## Latest section (round 6)
- Markup: ul.posts > li.post > a[href=instagram] > img (720x720 jpg, loading=lazy). 3 cols desktop, 2 cols <40rem, 4px gaps.
- Update procedure is in an HTML comment above the section: save image as assets/img/latest/post-N.jpg, set href to post URL, alt text.
- Stand-in frames: ffmpeg fps=1/12 crop=720:720 from original film; picks = frames 01,04,06,09,11,17 (siphons, espresso glass,
  plant wall art, iced coffee, grounds, lamp). Avoided frames with people's faces.
- Datenschutz §5 got one sentence: Latest images are self-hosted, no connection to Instagram.

## Verified 2026-12-15 (round 6)
- 6 images load (720px), no x-overflow, 3-col desktop / 2-col mobile, #latest anchor clears bar.

## Latest sync procedure (round 7)
- Profile grid readable logged-out in the browser pane: https://www.instagram.com/chapteronecoffeeberlin/ (≈12 posts load; login dialog can be ignored).
  JS: main a[href*="/p/"], a[href*="/reel/"] → img.alt carries "Photo/Video by <account> on <date>".
- Grid is NOT strictly chronological (pinned + collab posts) → sort by the date in alt text.
- Full-size image without login: curl -sL -A "Mozilla/5.0" "https://www.instagram.com/p/<ID>/media/?size=l" → 1080px JPEG.
  (Avoid copying CDN URLs from the page: long numeric filenames get redacted in tool output.)
- Process: ffmpeg -vf scale=720:-2 -map_metadata -1 -q:v 4 → assets/img/latest/post-1..3.jpg (newest first). Set width/height attrs to real size.
- Alt text must include any words printed on the image (two current posts are text graphics).
- CSS: .post img aspect-ratio 4/5 (was 1/1; square cropped text on the appeal graphics).
