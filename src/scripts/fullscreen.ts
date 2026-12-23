/* Full-screen game mode for every .game section.
   Uses the Fullscreen API where available (desktop, Android, iPad).
   iPhone Safari has no element fullscreen, so there we fall back to an
   immersive fixed overlay that visually takes over the whole screen. */
const es = document.documentElement.lang === 'es';
const L = es
  ? { enter: '⛶ Pantalla completa', exit: '✕ Salir', exitLabel: 'Salir de pantalla completa',
      rotate: '📱 Gira el teléfono para una mejor subida', dismiss: 'Entendido' }
  : { enter: '⛶ Full screen', exit: '✕ Exit', exitLabel: 'Exit full screen',
      rotate: '📱 Rotate your phone for the best ride', dismiss: 'Got it' };

type FsEl = HTMLElement & { webkitRequestFullscreen?: () => Promise<void> | void };
const doc = document as Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };

let active: HTMLElement | null = null;   // section currently full-screen (either mode)
let overlay = false;                     // true when using the iOS fallback overlay
let returnFocus: HTMLElement | null = null;
let userExited = false;                  // don't auto re-enter after a manual exit

const fsElement = () => document.fullscreenElement ?? doc.webkitFullscreenElement ?? null;

function setActive(section: HTMLElement | null, isOverlay: boolean) {
  active = section;
  overlay = isOverlay;
  document.body.classList.toggle('game-fs-lock', !!section);
  document.querySelectorAll<HTMLElement>('.game').forEach((g) => {
    g.classList.toggle('fs-active', g === section);
    g.classList.toggle('fs-overlay', g === section && isOverlay);
  });
  if (section) {
    section.querySelector<HTMLButtonElement>('.fs-exit')?.focus({ preventScroll: true });
  } else if (returnFocus) {
    returnFocus.focus({ preventScroll: true });
    returnFocus = null;
  }
  /* Let canvas/board games re-fit to the new size. */
  requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  document.dispatchEvent(new CustomEvent('game-fs-change', { detail: { section } }));
}

async function enter(section: HTMLElement, trigger: HTMLElement) {
  if (active === section) return;
  returnFocus = trigger;
  const el = section as FsEl;
  const request = el.requestFullscreen?.bind(el) ?? el.webkitRequestFullscreen?.bind(el);
  if (request && document.fullscreenEnabled !== false) {
    try {
      await request();
      setActive(section, false);
      return;
    } catch { /* fall through to overlay */ }
  }
  /* iPhone Safari / denied: immersive overlay takes over the screen. */
  setActive(section, true);
}

function exit() {
  if (!active) return;
  userExited = true;
  if (!overlay && fsElement()) {
    (document.exitFullscreen?.() ?? doc.webkitExitFullscreen?.());
    /* fullscreenchange handler clears state; clear now too for safety. */
    setActive(null, false);
  } else {
    setActive(null, false);
  }
}

/* Native Esc / browser UI exit. */
document.addEventListener('fullscreenchange', () => {
  if (!fsElement() && active && !overlay) { userExited = true; setActive(null, false); }
});
document.addEventListener('webkitfullscreenchange', () => {
  if (!fsElement() && active && !overlay) { userExited = true; setActive(null, false); }
});
/* Overlay Esc. */
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && active && overlay) exit();
});

document.querySelectorAll<HTMLElement>('.game').forEach((section) => {
  const bar = document.createElement('div');
  bar.className = 'fs-bar';
  const enterBtn = document.createElement('button');
  enterBtn.type = 'button';
  enterBtn.className = 'btn fs-enter';
  enterBtn.textContent = L.enter;
  enterBtn.addEventListener('click', () => { userExited = false; void enter(section, enterBtn); });
  bar.appendChild(enterBtn);
  /* Bar sits right after the heading when there is one. */
  const heading = section.querySelector(':scope > h2');
  if (heading) heading.after(bar); else section.prepend(bar);

  const exitBtn = document.createElement('button');
  exitBtn.type = 'button';
  exitBtn.className = 'fs-exit';
  exitBtn.textContent = L.exit;
  exitBtn.setAttribute('aria-label', L.exitLabel);
  exitBtn.addEventListener('click', exit);
  section.appendChild(exitBtn);
});

/* Bike: first Pedal tap is the Play/start gesture — take over the screen.
   Only once; if Juan exits manually we never force it again. */
const pedal = document.getElementById('pedal');
const bike = document.getElementById('bike');
if (pedal && bike) {
  pedal.addEventListener('click', () => {
    if (!active && !userExited) void enter(bike, pedal);
  });
  /* Landscape hint in portrait full-screen, dismissible. */
  const hint = document.createElement('div');
  hint.className = 'rotate-hint';
  hint.innerHTML = `<span>${L.rotate}</span>`;
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.textContent = L.dismiss;
  ok.addEventListener('click', () => { hint.classList.add('dismissed'); });
  hint.appendChild(ok);
  bike.appendChild(hint);
}
