# Decisions (2026-12-15)

## Brief (user's words, condensed)
- Website for Chapter One Coffee, Berlin. User states they have permission to use the film.
- Vibe: DIY but classy, meticulous detail, no BS, real and raw.
- Colors: black + brown.
- Main feature: the imagefilm (YouTube R5__Hf44ygM) playing as background.

## Chosen via questions
- Stack: plain HTML/CSS/JS, no build step, no deps.
- Video: full 4-min film, muted autoplay loop, dark overlay, sound toggle.
- Sections: Visit (hours + map), Beans/shop. (User did NOT pick Menu or About.)
- Layout: single scrolling page.

## Design choices made by agent (not user-confirmed)
- Fonts: system serif (Iowan/Palatino/Georgia) + system mono. No webfonts yet.
- Single accent color "crema" #a8754a.
- Film fixed behind entire page; sections are near-opaque panels over it.
- Impressum link in footer (German legal requirement, TMG/DDG §5).

## Round 2 (2026-12-15) — user supplied logo photo; asked for more elegant font + "stay informed" for shop
- Typeface: Cormorant Garamond (user picked). Self-hosted woff2, weights 300/400/500 + 400 italic, latin subset. Mono kept for facts.
  - CONFLICT/UPDATE: replaces round-1 agent choice of system serif stack.
- Logo: replaces the hero text title (user picked only this placement; NOT header mark, favicon, or round photo).
  - CONFLICT/UPDATE: hero label "Berlin · Specialty coffee" removed; subtitle "Coffee · Berlin" in italic serif instead.
- Shop: "Stay informed" email SIGNUP FORM (user chose form over mailto link). Stubbed — no newsletter provider yet.

## Round 3 (2026-12-15)
- Beans section REMOVED "for now" (user). Stay-informed signup kept as its own section #shop ("03 · Online shop · Coming soon"). Nav: Visit, Shop.
  - CONFLICT/UPDATE: round-1 section list had Beans; round-2 nested signup inside Beans.
- Tagline: "Good coffee, no BS." (user's exact words) — hero line + meta description + JSON-LD slogan.
- Plant-only mark (no wordmark) added to top bar next to "Chapter One" (user asked).
- Visit filled from user's Google share link (share.google/SMJSe0IwfF0DgL90h → Google place "Chapter One Coffee"):
  - Mittenwalder Str. 30, 10961 Berlin (Kreuzberg · Bergmannkiez)
  - Mon–Fri 08:00–18:00, Sat–Sun 09:00–18:00 (Google table; matches cafe's Instagram bio)
  - Phone +49 30 25922799; Instagram @chapteronecoffeeberlin ("Your local multi-roaster café. Since 2011.")
  - Stale source ignored: mitvergnuegen.com lists Mon–Sat 09–18, Sun 11–18 (older).
- Map: link-out to Google Maps directions, NO embed (avoids third-party cookies / consent banner).
- Cafe's existing site chapter-one-coffee.com shows a PHP fatal error (broken WordPress) — context for why they need a site.

## Round 4 (2026-12-15)
- Hero: big logo REMOVED (user). h1 is now the tagline "Good coffee, no BS." at large size. Plant mark stays in top bar only.
  - CONFLICT/UPDATE: round 2 put logo in hero; round 3 fixed its clipping. assets/img/logo.svg now unused (kept for possible reuse).
- "Generic lines" removed (user: "Coffee · Berlin type"): hero "Coffee · Berlin", "Kreuzberg · Bergmannkiez", footer "Chapter One Coffee · Berlin", section number eyebrows "02"/"03"; shop label now "Online shop coming soon".
  - Interpretation by agent — user named only "Coffee · Berlin"; others judged same type. Easy to restore.
- Impressum + Datenschutz DRAFTED (German, lang="de") as impressum.html / datenschutz.html. Placeholders data-todo; yellow draft banner on both.

## Round 5 (2026-12-15)
- Hero: "Chapter One" added back as text (h1.hero__name) in the top-bar face: bold mono, uppercase, 0.1em tracking. No plant graphic in hero.
  - Interpretation: user said "add back 'Chapter One' in the font that it is in the top bar, but not plant". Top bar still keeps its plant mark.
- Tagline now p.hero__title, smaller: clamp(2.5rem, 7vw, 6rem) (was 3.25rem/10vw/9rem).
  - CONFLICT/UPDATE: round 4 made the tagline the h1; h1 is now the name (better for search: brand as main heading).

## Round 6 (2026-12-15)
- Stay-informed placeholder paragraph REMOVED (user). Block is now: label, h2, form.
- New section #latest "Latest" (between Visit and Shop; nav Visit · Latest · Shop) showing Instagram posts.
  - Approach: HAND-PICKED (user chose over API auto-sync, click-to-load embed, third-party widget).
    Reason it matters: no Meta scripts → Datenschutz promise of no cookies/tracking stays true.
  - Current tiles are STAND-INS: six square frames from the imagefilm, all linking to the profile. Each <li> has data-todo.
- FLAG (not acted on): film credits show licensed music — Karsten Pflum, "Computer Weekend" (Rump Recordings) and
  "Further Down the Rabbits' Hole" (Mindwaves Music). Cafe's permission for the film may not cover web use of the music.
  Site currently keeps the audio track behind the Sound toggle. Options: confirm licence, or strip audio + drop Sound button.
- Film credits also show "special thanks" names and www.chapter-one-coffee.com; no filmmaker credit visible in last 25 s.
- Music decision (user, round 6): KEEP audio + Sound button "for now". Licence still unconfirmed — re-raise before launch.

## Round 7 (2026-12-15) — Latest = 3 real Instagram posts (user: "scrape the latest 3 instagram photos ... link to the respective posts")
- Stand-in film frames REPLACED. Grid now 3 tiles, 4:5 portrait crop, 3 columns at every width.
- Selection rule (agent): newest PHOTO posts authored by @chapteronecoffeeberlin. Excluded reels/videos and collab posts by
  other accounts that show on the profile grid (e.g. @roaoats 14 Dec, @ordinarydrip.coffee 7 Dec).
- Picked: Dg7F6TtjY7I (2026-12-14, GoFundMe appeal), DgxONevjZdo (2026-12-10, "Your local café needs you!"), DeZRGbzjbD4 (2026-10-12, Tanat bag in front of sign).
- CONTEXT: cafe is fundraising to stay open (GoFundMe gofund.me/c8ebabc76 in IG bio, "Help us stay open!"). Not on site yet — possible support link/section.

## Round 8 (2026-12-15) — pushed to GitHub
- Repo: github.com/lucas-nunn/chapter-two (was empty). Branch main. Remote uses SSH (git@github.com:...) — HTTPS has no stored credentials on this machine; SSH key works.
- .gitignore: /video/ (raw 42 MB YouTube download, NOT in repo), .claude/, .DS_Store. Gotcha: plain `video/` also ignored site/assets/video/ — must be anchored.
- README.md added (run locally, layout, before-launch checklist).
- gh CLI not installed.

## Round 9 (2026-12-15) — narrow-screen fix (user: "small padding misalignment in stay informed on narrow screen")
- Cause: .notify grid minmax(18rem,1fr) → 288px column > content width under ~330px viewport; email <input> intrinsic
  ~20ch min width pushed .notify__row past the right padding → sideways scroll, row/fine print misaligned.
- Fix: minmax(min(18rem,100%),1fr) (also on .visit); .notify__form grid-template-columns minmax(0,1fr); input width:100%.
- Also at ≤22.5rem (360px): bar hides "Chapter One" text visually (kept for screen readers), compact buttons → bar 2 rows not 3.
- Placeholder "you@example.com" → "you@mail.de" (fits at 320px).
- Cache-busting: css/js links now ?v=2 on all pages. BUMP ?v= whenever style.css or main.js changes
  (the preview browser served stale CSS during this fix — same would hit returning visitors).
- Verified 320px + 375px: all signup elements at 20px/right-edge, scrollWidth == viewport.

## Round 10 (2026-12-15) — Latest on mobile (user: "latest photo section is not mobile responsive")
- Problem: 3 fixed columns → 109px tiles at 375px; text on the appeal graphics unreadable.
- Fix (≤40rem): one horizontal scroll-snap row. grid-auto-flow column, tiles 80% wide (next tile peeks = swipe cue),
  scroll-snap x mandatory, row bleeds to screen edges via negative margin = --pad, scroll-padding keeps snap aligned to page margin.
  Scrollbar hidden; hover zoom disabled on touch. Desktop unchanged (3-col grid).
- CSS version bumped to ?v=3 (rule: bump on every style.css/main.js change).
- Verified: 375px tiles 268px, last tile ends at right margin when scrolled; 320px no page overflow; desktop 3 cols.

## Round 11 (2026-12-15) — artifact publish declined
- User asked to publish the site as a claude.ai artifact. Declined: artifact rules forbid publishing pages that carry a real
  organization's name/branding and would work as the real thing, regardless of claimed permission. Site stays as files + GitHub repo.

## Round 12 (2026-12-15) — repo restructured for GitHub Pages
- CONFLICT/UPDATE: site/ renamed to docs/ (git mv). All earlier wiki entries saying site/... now mean docs/...
  (architecture.md + todo.md paths rewritten; decisions.md left as historical log).
- docs/.nojekyll added → Pages serves files as-is. Only docs/ is published; wiki/ and README stay unpublished.
- Pages must be switched on once in repo Settings → Pages → main /docs (no gh CLI here to do it).
- Expected URL: https://lucas-nunn.github.io/chapter-two/ (all asset paths are relative, so the /chapter-two/ prefix is fine).
- Preview config (.claude/launch.json) now serves docs/.

## Round 13 (2026-12-15) — mobile nav (user: remove pause/sound on mobile; nicer section navigation)
- ≤40rem: .bar__controls hidden (user decision). Film still muted-autoplays; reduced-motion/Save-Data users still get poster.
  TRADE-OFF: no pause control on phones conflicts with WCAG 2.2.2 (Pause, Stop, Hide). User-accepted; revisit if accessibility audit matters.
- Nav style chosen by user: BOTTOM TAB BAR (over one-row top bar / menu overlay). Thumb-zone reachability.
  - .bar__nav becomes position:fixed bottom grid of 3, 52px tall links (≥44px target), brown dividers, safe-area padding
    (viewport-fit=cover added to all pages' viewport meta).
  - body padding-bottom = bar height; hero min-height reduced by bar; "Visit ↓" cue hidden on phones; scroll-margin 4.5rem.
  - Removed the ≤22.5rem rule that hid the "Chapter One" name (top bar now has room).
- Active section (all widths): IntersectionObserver band rootMargin '-45% 0 -50% 0' sets aria-current="location" on the nav link.
  Phones: copper 2px marker on top edge of the active tab. Desktop: active link in full paper color.
  Legal pages' nav links are index.html#… → script finds no in-page sections → no-op.
- Versions: style.css?v=4, main.js?v=4.
- Verified: 375/320 no overflow, tabs 52px, tap Latest → scrolls + marks Latest, bottom → Shop; 1280 desktop unchanged; legal page no console errors.

## Round 14 (2026-12-15) — signup on mobile (user: separate Notify me from input so input is wider)
- ≤40rem: .notify__row flex-direction column, gap 0.5rem, row border removed; input gets own brown border (copper on focus);
  button full-width, 52px tall. Desktop unchanged (input + button joined in one row).
- style.css?v=5. Verified 375px: input 335px wide (was ~225), button below, no overflow; 1280 desktop still a row.

## Round 15 (2026-12-15) — mobile jank when address bar hides/shows (user report, real phone)
- Likely cause: .film was position:fixed; inset:0 → its height tracked the DYNAMIC viewport, so while the browser toolbar
  animated, the full-screen video re-scaled every frame (object-fit: cover) and the page repainted under the bottom bar.
- Fix: .film height 100lvh (fallback 100vh), top/left 0 → constant size, toolbar just reveals/covers more of it.
  Bottom tab bar gets transform: translateZ(0) (own compositor layer) to keep it steady during toolbar animation.
- Hero already used svh (stable) — unchanged.
- NOT verifiable in the desktop preview (no real toolbar animation). Needs on-device check (iOS Safari + Android Chrome).
- If still janky: next options = move .bar__nav out of the fixed header into its own top-level element (avoid nested fixed),
  or drop translucency on the bar.
- style.css?v=6.

## Round 16 (2026-12-15) — tapped tab stayed lit (user report, real phone)
- Cause: sticky :hover on touch devices — the last tapped element keeps :hover, overriding the scroll-driven aria-current state.
- Fix: ALL :hover rules moved into one @media (hover: hover) block (mouse/trackpad only). Rule going forward: never write a
  bare :hover; add it inside that block. .post focus-visible zoom kept outside (keyboard).
- Verified in touch emulation (hover:none): tap Latest → scroll to Shop → only Shop lit; scroll to Visit → only Visit lit.
- style.css?v=7.

## Round 17 (2026-12-15) — Stay informed alignment (user: dislikes bottom-aligned columns)
- .notify align-items end → start. Wide screens: "Online shop coming soon" and "Email" labels now on the same line (verified 1280px).
  Phones unaffected (single column). style.css?v=8.

## Standing instruction (2026-12-15)
- User: AUTO-PUSH. After each committed change, push to origin/main (git@github.com:lucas-nunn/chapter-two.git) without asking.

## Round 18 (2026-12-15)
- Signup heading "Stay informed" → "Stay caffeinated" (user). Renamed in index.html, CSS/JS comments, README.
- Hero idle fade (user: headline + tagline fade if you watch long enough without moving, return on movement):
  - main.js: IDLE_MS = 5000. Events that wake: pointermove, pointerdown, touchstart, wheel, scroll, keydown (window, passive).
  - Only fades while film is playing AND scrollY < 30% of viewport. Pausing the film cancels/undoes the fade.
  - CSS .hero.is-idle → .hero__name/.hero__title/.hero__cue opacity 0; fade out 2s, back in 0.4s.
  - Text stays in the DOM (screen readers unaffected).
- Versions: style.css?v=9, main.js?v=9.
- Verified 1280px: idle after ~5s → opacity 0; pointermove → opacity 1 within 0.7s; no console errors.

## Round 19 (2026-12-15) — Shop section too short for nav highlight (user)
- Added 2 PLACEHOLDER photos under the signup: Tanat bags held in front of the Chapter One sign, from IG post
  DeZRGbzjbD4 (12 Oct 2026) slides 1–2 (slide 3 is already Latest tile 3). Files docs/assets/img/shop/beans-1.jpg, beans-2.jpg (720×960).
  - Captions (mono): "Ethiopia · Alo Bombe · zero-fermentation washed", "Ethiopia · Alo Bore · washed".
    Source: post caption — three coffees from producer Tamiru Tadesse (@tamiru_tadesse.t), roasted by @tanat.coffee.
  - Markup reuses .posts/.post tiles (ul.posts.posts--shop): 3-col grid with 2 tiles on desktop = same tile size as Latest;
    swipe row on phones. Links to the post with ?img_index=N.
- Nav highlight robustness: main.js render() marks the LAST section when scrolled to the page bottom; scroll listener (rAF-throttled)
  re-renders since IntersectionObserver alone doesn't fire at the bottom.
- Getting carousel slides: /media/?size=l ignores img_index (always slide 1). Instead open /p/<ID>/ in the pane, close the
  sign-up modal, step with the "Weiter" button and read img.currentSrc (3024×4032 Ultra-HDR JPEG); curl it; ffmpeg -map 0:v:0.
- Versions: style.css?v=10, main.js?v=10.
- Verified: 1280 tiles 381px (= Latest), Shop current at signup + bottom; 430×932 phone same, swipe row 310px tiles, no overflow.

## Round 20 (2026-12-15) — Latest tile 3 swapped; Shop gets 6 bean photos
- Latest tile 3 = user-picked: ROA collab post Dg7dgeBjaBv slide 8 (14 Dec 2026; carafe + cups on window sill, "Chapter One" lettering).
  CONFLICT/UPDATE: replaces round-7 rule "only cafe-authored photo posts" for this tile (user choice). Old Tanat tile moved to shop/beans-3.jpg.
- Shop row now 6 tiles (2×3 desktop, swipe row phones), alternating Tanat with others:
  1 Tanat Alo Bombe (DeZRGbzjbD4 s1) · 2 Sandbox, Ethiopia (DcgSL_4DbSz, 26 Aug) · 3 Datura, Kenya (DZsVqp2jXnb, 17 Jun; @daturacoffee_paris)
  4 Tanat Alo Bore (s2) · 5 SEY filter (DYmd719jS95, 21 May) · 6 Tanat Alo Village (s3).
  Captions now "Roaster · origin". .posts--shop row-gap 1.75rem for captions.
- More candidates if needed (all "bag in front of sign"): DdT8f53DfXH (DAK), DdT7tIEtiPw + DcVY3WzjZu8 (Tim Wendelboe),
  DcTISe9jZi1 (Moby Dick), DbvFEtCjQpC (Untitled), DY9sCpaDfpP (Replica). Shelf/retail shots: DYB9y8xDSN2, DVRf3GnDXuM, DTsqyy1jO5n.
- Instagram access: the USER signed in to Instagram in the browser pane (their own account) → full grid (1,192 posts; 142 cafe-authored loaded
  after 14 scrolls). Never act on that account beyond reading. Logged-out = only 12 newest.
- Tooling: zsh doesn't word-split $VAR in for-loops (write lists inline). This ffmpeg has no drawtext (no freetype) → contact sheets unlabelled,
  read by position. Captions via same-origin fetch('/p/<ID>/') + og:description.
- style.css?v=11. Verified 1280 (6 tiles 381px, 2 rows) and 390 phone (swipe, 280px tiles, Shop highlighted, no overflow).

## Round 21 (2026-12-15) — 12 shop photos, 7–12 behind "Load more" (user)
- Added beans-7..12 (all "bag in front of sign", first slide via /media/?size=l), captions read from bag labels:
  7 DAK · Ethiopia, Apricotini (DdT8f53DfXH) · 8 Tim Wendelboe · Kenya, Kapsokisio (DdT7tIEtiPw) · 9 Tim Wendelboe · Ethiopia, Echemo (DcVY3WzjZu8)
  10 Moby Dick · Ethiopia, Alo Safo (DcTISe9jZi1) · 11 Untitled · Colombia, Pink Bourbon (DbvFEtCjQpC) · 12 Replica · Rwanda, Shyira (DY9sCpaDfpP)
- Mechanism (progressive enhancement):
  - inline <script> in <head> adds html.js BEFORE the stylesheet (no flash of hidden tiles).
  - .js .posts--shop:not(.is-expanded) .is-extra { display:none } ; .more button shown only with .js.
  - Click: ul gets .is-expanded, aria-expanded=true, button wrapper hidden, focus moves to first new tile link
    (phones: swipe row scrolls to it). Hidden tiles are loading="lazy" + display:none → not downloaded until revealed.
  - No JS: all 12 show, no button.
- Phones: button full-width, 52px. Desktop hover border copper (inside the hover:hover block).
- Versions: style.css?v=12, main.js?v=12.
- Verified: 1280 → 6 visible, click → 12 visible + all loaded, focus on DAK tile, button gone; 390 phone same, row scrolled to tile 7,
  no page overflow; JS-off simulation → 12 visible, button display none.

## Diagnosis (2026-12-16) — live site chapter-one-coffee.com down
- HTTP 200 but body = PHP fatal: "Call to undefined function get_magic_quotes_gpc() in /www/chapteronetwo/wp-includes/load.php:545".
  Cause: very old WordPress core running on PHP 8+ (get_magic_quotes_gpc was removed in PHP 8.0). Host upgraded PHP; WP never updated.
- HTTPS fails (curl status 000 → no valid TLS certificate). Only plain http answers.
- DNS: A (apex + www) 84.38.79.53; NS dns1/dns2.ispone-business.de; MX mailin/smtp01/smtp02.adminflex.de (cafe EMAIL lives here —
  any DNS change must keep MX).
- Fix options given to user: (A) switch domain to PHP 7.4 in host panel = quick but insecure stopgap; (B) A + update WP/theme/plugins then PHP 8.x;
  (C, recommended) upload docs/ static site to the same webspace (/www/chapteronetwo/) after backup + enable Let's Encrypt SSL — keeps domain,
  email and German hosting (AV-Vertrag with ispOne for Datenschutz §2); (D) point DNS to GitHub Pages, keep MX.
- Claude cannot log in to the host (credentials are the owners'); can prepare an upload package + steps.

## Upload package (2026-12-16)
- chapter-one-site.zip at repo root (gitignored) = contents of docs/ minus .nojekyll. Unzip INTO the webspace docroot, not as a subfolder.
- Docroot on ispOne/adminflex = /www/chapteronetwo/ (from the PHP error path). No public adminflex docs found; menu paths unknown.
- Gotchas to tell owner: WordPress index.php beats index.html (Apache DirectoryIndex) and WP .htaccess rewrites everything to index.php
  → both must be removed (after backup) or the old error keeps showing. Back up files + MySQL DB first.
- Claude must not enter host/FTP passwords; user uploads (FTP client or panel file manager), or signs in to adminflex in the browser
  pane so Claude can read the menus and point.

## adminflex panel walkthrough (2026-12-16, READ-ONLY, user logged in; nothing changed)
- NOTE: repo may be public → no account numbers, usernames or passwords recorded here.
- Menu (left): Allgemein, Domains, SSL-Verwaltung, PHP Versionen, FTP-Benutzer, MySQL Datenbank, WebFTP, Backup, …
- Domains: chapter-one-coffee.com AND chapter-one-berlin.com → folder /chapteronetwo ; norasmahelova.de (another site) → "/" (parent!).
  Folders are relative to the web root; error path shows web root = /www (FTP view: /www/chapteronetwo). There is also an old /chapterone folder.
  Domain target is editable per domain ("ändern") → can point the domain at a NEW folder = zero-downtime switch, instant rollback.
- SSL-Verwaltung: no cert active. Let's Encrypt free (90 days, auto-renew) via "Bestellen". Paid 1-year cert also offered.
- PHP Versionen: "/" and "/chapterone" on 8.2 (EOL 31.12.2026 per panel); 7.4 still selectable (EOL 2022). Static site needs no PHP.
- FTP: server53.adminflex.de, port 21, explicit FTP over TLS (FTPS) REQUIRED. Main account root "/", plus 2 extra accounts (someone else has access).
  WebFTP = webftp.adminflex.de, needs FTP credentials (Claude did not log in).
- MySQL: DB commented "Chapter One" = the WordPress DB (phpMyAdmin link on MySQL page → Export for backup). Two other DBs belong to the other site.
- Backup page: host "Backup-PC" server; shows its access password on screen (not recorded).
- Recommended procedure given to user: back up DB → FTPS upload zip contents into NEW folder /www/chapteronecoffee (sibling of chapteronetwo)
  → Domains: point chapter-one-coffee.com (+ chapter-one-berlin.com) to it → SSL: order Let's Encrypt → later add .htaccess http→https redirect.

## Deployed to ispOne/adminflex (2026-12-16)
- Server layout (FTP, main account): web root = www/. www/ itself = norasmahelova.de (WordPress, its .htaccess forces https to host root).
  www/chapteronetwo/ = broken old Chapter One WordPress; www/chapteronetwo copy/, www/chapterone/ = older copies. NOT touched.
- Uploaded docs/ → www/chapteronecoffee/ with lftp over explicit FTPS (user typed the password in a Terminal tab; Claude never saw it):
  lftp -u <ftp-user> -e "set ftp:ssl-force true; set ftp:ssl-protect-data true; mirror -R --verbose --exclude-glob .nojekyll --exclude-glob .DS_Store '<abs path>/docs/' www/chapteronecoffee/; bye" server53.adminflex.de
  Result: 30 files, 9 dirs, 16,070,377 bytes. mirror -R without --delete = additive only. Re-run same command to deploy updates.
- Verified via https://333860.server53.adminflex.de/chapteronecoffee/ (default domain; plain http redirects to host root because of www/.htaccess):
  all assets 200 with correct types, video Range → 206 (Safari OK), film plays, fonts load, no console errors.
- REMAINING (user, in panel): Domains → chapter-one-coffee.com (+ chapter-one-berlin.com) "ändern" → /chapteronecoffee; then SSL-Verwaltung →
  Let's Encrypt "Bestellen"; then Claude adds .htaccess http→https redirect. Rollback = point domain back to /chapteronetwo.

## Round 22 (2026-12-16) — shop off via feature flag; mobile simplified (user)
- FEATURE FLAG "shop" = OFF: CSS block at top of style.css hides #shop (signup + 12 bean photos + Load more) and the
  .bar__nav "#shop" link on all pages. Turn ON = delete that block + bump ?v=. Markup/JS untouched (dormant).
  User chose to hide the photos too (not keep them as a "Beans" section). Turn on only after newsletter service is connected.
  main.js nav highlight now ignores hidden sections (getClientRects) → Latest is "last" at page bottom.
- Mobile (≤40rem): bottom tab bar REMOVED (.bar__nav display:none) — CONFLICT/UPDATE vs rounds 13/15/16 (tab bar, jank fix, sticky hover).
  Body padding / hero min-height tweaks for the tab bar removed; "Visit ↓" cue visible again on phones.
  Idle fade DISABLED on phones via CSS (is-idle keeps opacity 1); desktop keeps the fade.
- Versions: style.css?v=13, main.js?v=13.
- User asked for local first: committed, NOT pushed, NOT uploaded yet (standing auto-push paused for this change by explicit request).
- Verified: 1280 → menu Visit/Latest, #shop hidden, Latest current at bottom, idle fade works; 390 → no nav/controls, cue shown,
  idle class set but opacity 1, no overflow.
- Round 22 deployed 2026-12-16: pushed to GitHub (4fce80f) and FTPS mirror to www/chapteronecoffee/ (5 changed files: 3 HTML, style.css, main.js).
  Server copies verified byte-identical to local; pages serve v=13. Domain still points at old folder until user switches it in Domains.
- 2026-12-16: user switched Domains → chapter-one-coffee.com AND chapter-one-berlin.com now serve /chapteronecoffee (new site, v=13) over http.
  HTTPS still fails (no certificate) → next: SSL-Verwaltung → Let's Encrypt "Bestellen", then add .htaccess http→https redirect.

## Round 23 (2026-12-16) — footer email placeholder removed (user)
- Footer now: Instagram · Impressum · Datenschutz. Legal pages still have [E-Mail-Adresse] placeholders: KEEP — § 5 DDG requires an
  email address in the Impressum; fill with the real address, don't delete.
- Not yet uploaded to the server: will ride along with the .htaccess https redirect upload (one password prompt).

## HTTPS (2026-12-16)
- Let's Encrypt cert issued ~08:41 (issuer YE2) for chapter-one-coffee.com ONLY (SAN = apex). www.chapter-one-coffee.com and
  chapter-one-berlin.com (+www) still get the server's self-signed default → https fails there.
- Apache terminates TLS itself (HTTP/2, no proxy headers); parent www/.htaccess (other site) already redirects via %{HTTPS} → safe to use.
- docs/.htaccess: any request that is not https OR not host chapter-one-coffee.com → 301 to https://chapter-one-coffee.com%{REQUEST_URI}.
  (https://www… can't be fixed by a redirect — TLS fails first. Fix = order more certs in SSL-Verwaltung for www + chapter-one-berlin.com.)
  HSTS left commented out until www is covered.
- 2026-12-16 deployed .htaccess + footer change (FTPS mirror: .htaccess new, index.html modified). Verified: http on all 4 hostnames → 301 → https://chapter-one-coffee.com (path kept, 1 hop, no loop);
  https apex 200 incl. CSS/video; browser: secure context, film plays, fonts load, no console errors. Site is LIVE at https://chapter-one-coffee.com.
- Open: certs for www.chapter-one-coffee.com / chapter-one-berlin.com (user action in SSL-Verwaltung) → then optionally enable HSTS line in .htaccess.

## Round 24 (2026-12-16) — Impressum owner details (user)
- User gave: firm "Chapter One e.k" (written as "Chapter One e.K."; e.K. = eingetragener Kaufmann, sole trader in Handelsregister A),
  Inhaber Björn Köpke, email bjoern@chapter-one-coffee.com (mailto link on both legal pages).
- Impressum: "Vertreten durch" → "Inhaber"; MStV responsible = Björn Köpke; Registereintrag kept (e.K. ⇒ registered), number [HRA …] still todo.
- Datenschutz controller filled. Draft banner kept until legal check + remaining placeholders.
- HRA 45847 B (user gave "45847"; " B" = AG Charlottenburg suffix, added by Claude — confirm).

## Round 25 (2026-12-16) — Datenschutz newsletter section behind SHOP flag (user)
- Rationale: privacy notice must describe actual processing (Art. 13 DSGVO); signup is off, so its section is hidden.
- #newsletter added to the SHOP feature-flag selector in style.css (css ?v=14). Section moved to the END (now "9.") so visible
  numbering 1–8 has no gap while hidden. "Kurz gesagt" no longer mentions the newsletter ("etwa wenn Sie uns schreiben").
- Turning shop ON = delete flag block → #shop AND #newsletter reappear together; fill newsletter provider first.

## Round 26 (2026-12-16) — search for the OLD Impressum
- FTP read-only scan of www/chapterone + www/chapteronetwo (both WordPress: themes catch-kathmandu, landscape, twenty*; plugins
  akismet, antispam-bee, no-comments, wp-maintenance; no cache plugin, no PDFs/SQL dumps). No Impressum file → text lives only in the
  MySQL DB "Chapter One" (wp_posts) or the Wayback Machine (CDX API rate-limited us 429; browser pane needs user to request archive.org).
- Web search: listings name Nora Šmahelová as co-founder with Björn Köpke (owns norasmahelova.de on same hosting). User says firm is
  "Chapter One e.K." — if Nora is a co-owner, legal form may differ. FLAG: unverified.

## Round 27 (2026-12-16) — Impressum aligned with archived original (user supplied Wayback copy, 2025-04 capture of /impressum-4/)
- Old Impressum CONFIRMS: Chapter One e.K., Inhaber Björn Köpke, HRA 45847 B (Charlottenburg) → resolves Round 26 flag (e.K. is right).
- Added: USt-IdNr (old page labelled it "Steuer ID"; DE+9 digits = VAT ID); "Haftung für Links" disclaimer; copyright note +
  "Fotos, falls nicht anders gekennzeichnet: Nora Šmahelová, Berlin".
- Deliberately NOT copied: the Steuernummer (not required by § 5 DDG; publishing it is discouraged); "§ 10 MDStV" (repealed; we use
  § 18 Abs. 2 MStV). Never record the Steuernummer in repo/wiki.
- Film credit: "Neue Abteilung, Berlin" (from YouTube description; their spelling "Neue-Abteilung"). Still todo: draft banner (user decision); Datenschutz hoster + log retention.

## Round 28 (2026-12-16) — draft banners removed (user: "Both pages")
- Removed .legal__draft banner + DRAFT comments from impressum.html and datenschutz.html (CSS class kept, unused).
- Hoster filled from ispone-business.de/impressum: ispOne business GmbH, Weißdornweg 3, 77955 Ettenheim.
- Log retention: no number known → reworded to "gelöscht, sobald sie für diesen Zweck nicht mehr erforderlich sind" (no visible bracket).
- UNVERIFIED claim still on page: "Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung (Art. 28)". Owner must confirm an AV-Vertrag
  exists with ispOne (usually signable in the panel/by request) or the sentence must go.
- Only remaining placeholder: newsletter provider, inside the flag-hidden #newsletter section.

## Round 29 (2026-12-16) — tagline changed (user)
- CONFLICT with Round 3 ("Good coffee, no BS"): tagline is now "For coffee’s sake." (typographic apostrophe; capitalised + full stop
  to match the hero style). Updated in hero p.hero__title, meta description, JSON-LD slogan. Banner-removal upload confirmed live.

## Round 30 (2026-12-16) — hero text on the right (user)
- .hero: margin-left:auto + align-items:flex-end + text-align:right; .hero__cue align-self:flex-end (cue moved with the text so the
  group stays together). css ?v=15. Verified 1280x800 and 390x844, no horizontal overflow. "For coffee's sake" upload confirmed live.

## Round 31 (2026-12-22) — Latest: holiday opening times added (user supplied the post link)
- New tile 1 = DhIjBvrtHSv (19 Dec 2026, "Holidays Opening Times"): 23.12 8:00–16:30 · 24–27.12 closed · 28–30.12 8:00–18:00 · 31.12 8:00–16:30 · 01.01 closed.
- GoFundMe tile (Dg7F6TtjY7I) moved to tile 2; oldest tile DgxONevjZdo (10 Dec, same appeal) dropped to keep 3. Tile 3 (ROA) unchanged.
- post-1/post-2 image URLs carry ?v=2 because the files were replaced under the same names. BUMP when replacing again.
- Swap tile 1 out after 1 Jan 2027.

## Round 32 (2026-12-22) — holiday hours alert in Visit (user: "just add it to the visit section as a little alert")
- .notice box between the Visit heading and the columns, same hours as Round 31. css ?v=16.
- TEMPORARY: delete the .notice block in index.html after 1 Jan 2027 (keep the CSS for reuse).
- JSON-LD deliberately unchanged (user wanted the Visit section only): still regular hours.
