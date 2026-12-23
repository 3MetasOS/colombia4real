/* Toddlers: tap-first GSAP animations. No fail state. */
import { gsap } from 'gsap';

const lang = document.documentElement.lang === 'es' ? 'es-CO' : 'en-US';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let sound = true;
let audio: AudioContext | null = null;

document.getElementById('sound-toggle')?.addEventListener('click', (e) => {
  sound = !sound;
  (e.currentTarget as HTMLElement).setAttribute('aria-pressed', String(sound));
  (e.currentTarget as HTMLElement).textContent = sound
    ? (lang.startsWith('es') ? '🔊 Sonido' : '🔊 Sound')
    : (lang.startsWith('es') ? '🔇 Silencio' : '🔇 Muted');
});

function speak(word: string) {
  if (!sound) return;
  try {
    const u = new SpeechSynthesisUtterance(word);
    u.lang = lang; u.rate = 0.9; u.pitch = 1.15;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  } catch { /* speech optional */ }
  try {
    audio ??= new AudioContext();
    const o = audio.createOscillator(); const g = audio.createGain();
    o.frequency.value = 520 + Math.random() * 240; o.type = 'sine';
    g.gain.setValueAtTime(0.08, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.35);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.36);
  } catch { /* audio optional */ }
}

const word = document.getElementById('toddler-word');
document.querySelectorAll<HTMLButtonElement>('#toddler-animals .toddler-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const big = btn.querySelector('.big');
    if (!reduced && big) {
      gsap.fromTo(big, { scale: 1, y: 0 }, { scale: 1.35, y: -26, rotation: gsap.utils.random(-10, 10), duration: 0.28, yoyo: true, repeat: 1, ease: 'back.out(2)' });
    }
    if (word) word.textContent = btn.dataset.name ?? '';
    speak(btn.dataset.name ?? '');
  });
});

/* Flag balloons */
const field = document.getElementById('balloon-field');
if (field) {
  const colors = ['#F5B301', '#1D4E9E', '#C0392B', '#F5B301', '#1D4E9E', '#C0392B'];
  const spawn = (i: number) => {
    const b = document.createElement('button');
    b.className = 'balloon'; b.type = 'button';
    b.style.background = colors[i % colors.length];
    b.setAttribute('aria-label', lang.startsWith('es') ? 'Globo' : 'Balloon');
    b.textContent = '🎈';
    b.style.left = `${6 + i * 15}%`;
    field.appendChild(b);
    const baseY = field.clientHeight - 130;
    gsap.set(b, { y: baseY });
    if (!reduced) gsap.to(b, { y: baseY - 150 - (i % 3) * 34, x: gsap.utils.random(-18, 18), duration: 2.6 + i * 0.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    b.addEventListener('click', () => {
      speak(lang.startsWith('es') ? '¡Pum!' : 'Pop!');
      for (let s = 0; s < 8; s++) {
        const star = document.createElement('span');
        star.textContent = '⭐'; star.className = 'spark';
        const r = b.getBoundingClientRect(); const fr = field.getBoundingClientRect();
        star.style.left = `${r.left - fr.left + 24}px`; star.style.top = `${r.top - fr.top + 24}px`;
        field.appendChild(star);
        gsap.to(star, { x: gsap.utils.random(-90, 90), y: gsap.utils.random(-90, 60), opacity: 0, rotation: gsap.utils.random(-160, 160), duration: 0.8, ease: 'power2.out', onComplete: () => star.remove() });
      }
      gsap.killTweensOf(b);
      gsap.to(b, { scale: 1.6, opacity: 0, duration: 0.22, onComplete: () => { b.remove(); setTimeout(() => spawn(i), 900); } });
    });
  };
  colors.forEach((_, i) => spawn(i));
}

/* Butterfly follows finger/mouse */
const follow = document.getElementById('follow-field');
const bf = document.getElementById('follow-butterfly');
if (follow && bf) {
  gsap.set(bf, { x: 60, y: 110 });
  const xTo = gsap.quickTo(bf, 'x', { duration: 0.9, ease: 'power3' });
  const yTo = gsap.quickTo(bf, 'y', { duration: 0.9, ease: 'power3' });
  if (!reduced) gsap.to(bf, { rotation: 12, scale: 1.12, duration: 0.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  follow.addEventListener('pointermove', (e) => {
    const r = follow.getBoundingClientRect();
    xTo(e.clientX - r.left - 28); yTo(e.clientY - r.top - 28);
  });
  follow.addEventListener('pointerdown', (e) => {
    const r = follow.getBoundingClientRect();
    xTo(e.clientX - r.left - 28); yTo(e.clientY - r.top - 28);
    speak(lang.startsWith('es') ? 'Mariposa' : 'Butterfly');
  });
}

/* Peekaboo */
const peekWord = document.getElementById('peek-word');
document.querySelectorAll<HTMLButtonElement>('#peek-grid .peek').forEach((btn) => {
  btn.addEventListener('click', () => {
    const open = btn.dataset.open === '1';
    if (open) {
      btn.dataset.open = '0'; btn.innerHTML = '🍃';
    } else {
      btn.dataset.open = '1';
      btn.innerHTML = `${btn.dataset.emoji}<small>${btn.dataset.name}</small>`;
      if (!reduced) gsap.fromTo(btn, { scale: 0.85, rotation: -4 }, { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(2.5)' });
      if (peekWord) peekWord.textContent = btn.dataset.name ?? '';
      speak(btn.dataset.name ?? '');
    }
  });
});
