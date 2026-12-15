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

// Stay-informed form — STUB. Validates the email and shows a message; sends nothing.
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
