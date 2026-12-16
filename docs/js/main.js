// Chapter One — background film controls.
// Rules:
//  - Plays muted on load (browsers only allow muted autoplay).
//  - Does NOT autoplay if the visitor prefers reduced motion or has Data Saver on; poster shows instead.
//  - Pause button always available (WCAG 2.2.2: moving content > 5 s needs a pause control).
//  - Pauses when the tab is hidden, to save battery.

(() => {
  const film  = document.getElementById('film');
  const play  = document.getElementById('ctl-play');
  const sound = document.getElementById('ctl-sound');

  if (new URLSearchParams(location.search).has('review')) {
    document.documentElement.classList.add('review');
  }
  if (!film) return;   // legal pages have no film

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  let wantPlaying = !(reduceMotion || saveData);

  const render = () => {
    const playing = !film.paused;
    play.setAttribute('aria-pressed', String(playing));
    play.textContent = playing ? 'Pause' : 'Play';
    play.setAttribute('aria-label', playing ? 'Pause background film' : 'Play background film');

    sound.setAttribute('aria-pressed', String(!film.muted));
    sound.textContent = film.muted ? 'Sound off' : 'Sound on';
    sound.setAttribute('aria-label', film.muted ? 'Turn sound on' : 'Turn sound off');
  };

  const start = () => film.play().catch(() => { /* autoplay blocked: poster stays */ }).finally(render);

  play.addEventListener('click', () => {
    wantPlaying = film.paused;
    wantPlaying ? start() : (film.pause(), render());
  });

  sound.addEventListener('click', () => {
    film.muted = !film.muted;
    if (!film.muted && film.paused) { wantPlaying = true; start(); }
    render();
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) film.pause();
    else if (wantPlaying) start();
  });

  film.addEventListener('play', render);
  film.addEventListener('pause', render);

  if (wantPlaying) start(); else render();
})();

// Top bar: solid backing once the hero has scrolled away.
(() => {
  const bar = document.querySelector('.bar');
  const hero = document.querySelector('.hero');
  if (!bar || !hero) return;
  new IntersectionObserver(([e]) => bar.classList.toggle('is-solid', !e.isIntersecting),
    { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
})();

// Nav: mark the section currently in the middle of the screen (aria-current="location").
(() => {
  const links = [...document.querySelectorAll('.bar__nav a[href^="#"]')];
  const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map(id => document.getElementById(id)).filter(Boolean);
  if (!sections.length) return;

  const visible = new Set();
  const render = () => {
    // At the very bottom the last section may be too short to reach the middle band: mark it anyway.
    const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const shown = sections.filter(s => s.getClientRects().length);    // skip sections hidden by a feature flag
    const current = atBottom ? shown[shown.length - 1]
                             : shown.find(s => visible.has(s.id));      // first visible one in page order
    links.forEach(a => a.removeAttribute('aria-current'));
    if (current) byId.get(current.id).setAttribute('aria-current', 'location');
  };
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { ticking = false; render(); });
  }, { passive: true });
  // A section counts as "current" when it crosses a thin band just above the middle of the screen.
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id));
    render();
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => io.observe(s));
})();

// Hero idle fade: hide headline + tagline after IDLE_MS of no movement while the film plays.
// Any pointer move, touch, scroll, wheel or key brings them back and restarts the timer.
(() => {
  const hero = document.querySelector('.hero');
  const film = document.getElementById('film');
  if (!hero || !film) return;

  const IDLE_MS = 5000;
  let timer;
  const sleep = () => {
    // only when the film is actually playing and the hero is still on screen
    if (!film.paused && window.scrollY < window.innerHeight * 0.3) hero.classList.add('is-idle');
  };
  const wake = () => {
    hero.classList.remove('is-idle');
    clearTimeout(timer);
    timer = setTimeout(sleep, IDLE_MS);
  };

  ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown']
    .forEach(type => window.addEventListener(type, wake, { passive: true }));
  film.addEventListener('play', wake);
  film.addEventListener('pause', () => { clearTimeout(timer); hero.classList.remove('is-idle'); });
  wake();
})();

// Shop photos: "Load more" reveals tiles 7+ and moves focus to the first new one
// (keeps keyboard/screen-reader users in place; on phones it also scrolls the swipe row to it).
(() => {
  const btn = document.getElementById('shop-more');
  const list = document.getElementById('shop-photos');
  if (!btn || !list) return;
  if (!list.querySelector('.is-extra')) { btn.closest('.more').hidden = true; return; }
  btn.addEventListener('click', () => {
    list.classList.add('is-expanded');
    btn.setAttribute('aria-expanded', 'true');
    btn.closest('.more').hidden = true;
    const first = list.querySelector('.is-extra a');
    if (first) first.focus();
  });
})();

// Stay-caffeinated form — STUB. Validates the email and shows a message; sends nothing.
// To go live: set the form's action to the newsletter service's endpoint and delete the preventDefault below.
(() => {
  const form   = document.getElementById('notify-form');
  const email  = document.getElementById('notify-email');
  const status = document.getElementById('notify-status');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!email.checkValidity()) {
      status.textContent = 'That email doesn’t look right.';
      email.focus();
      return;
    }
    status.textContent = '[Stub] Not connected yet. Live version: “Check your inbox to confirm.”';
  });
})();
