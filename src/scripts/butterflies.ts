/* Yellow butterflies: fly in on home load, perch on container corners,
   flutter their wings for a while, settle, flutter again now and then.
   GSAP + MotionPath. Decorative only: aria-hidden, pointer-events none,
   no CLS (absolute overlay), skipped under prefers-reduced-motion. */
import { gsap } from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = ['.stage', '.mission', '.how > div:first-child', '.how > div:nth-child(3)', '#regiones'];
const spots = targets
  .map((s) => document.querySelector<HTMLElement>(s))
  .filter((el): el is HTMLElement => !!el)
  .slice(0, 5);

if (!reduced && spots.length) {
  gsap.registerPlugin(MotionPathPlugin);
  const svg = `<svg viewBox="0 0 44 36" aria-hidden="true">
    <g class="wing-l"><ellipse cx="13" cy="12" rx="12" ry="9" fill="#F5B301" stroke="#8A5A00" stroke-width="1.4" transform="rotate(-24 13 12)"/>
    <ellipse cx="14" cy="25" rx="9" ry="7" fill="#FFC93C" stroke="#8A5A00" stroke-width="1.4" transform="rotate(20 14 25)"/></g>
    <g class="wing-r"><ellipse cx="31" cy="12" rx="12" ry="9" fill="#F5B301" stroke="#8A5A00" stroke-width="1.4" transform="rotate(24 31 12)"/>
    <ellipse cx="30" cy="25" rx="9" ry="7" fill="#FFC93C" stroke="#8A5A00" stroke-width="1.4" transform="rotate(-20 30 25)"/></g>
    <ellipse cx="22" cy="18" rx="2.6" ry="10" fill="#1C1A17"/>
    <path d="M22 9 Q16 2 12 2 M22 9 Q28 2 32 2" stroke="#1C1A17" fill="none" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`;

  const perchPoint = (el: HTMLElement, i: number) => {
    const r = el.getBoundingClientRect();
    const corners = [
      { x: r.right - 34, y: r.top - 16 },
      { x: r.left - 8, y: r.top - 14 },
      { x: r.right - 40, y: r.top - 18 },
      { x: r.left + 6, y: r.top - 16 },
      { x: r.right - 36, y: r.top - 14 },
    ];
    const c = corners[i % corners.length];
    return { x: c.x + window.scrollX, y: c.y + window.scrollY };
  };

  const start = () => {
    const layer = document.createElement('div');
    layer.className = 'butterfly-layer';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);
    spots.forEach((el, i) => {
      const b = document.createElement('div');
      b.className = 'butterfly';
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = svg;
      layer.appendChild(b);
      const wingsL = b.querySelector('.wing-l');
      const wingsR = b.querySelector('.wing-r');
      const flap = (dur: number, repeat: number) => {
        gsap.to(wingsL, { scaleX: 0.25, transformOrigin: '100% 50%', duration: dur, yoyo: true, repeat, ease: 'sine.inOut' });
        gsap.to(wingsR, { scaleX: 0.25, transformOrigin: '0% 50%', duration: dur, yoyo: true, repeat, ease: 'sine.inOut' });
      };
      const end = perchPoint(el, i);
      const fromLeft = i % 2 === 0;
      const sx = window.scrollX + (fromLeft ? -60 : window.innerWidth + 20);
      const sy = window.scrollY + 80 + i * 60;
      gsap.set(b, { x: sx, y: sy, rotation: fromLeft ? 14 : -14 });
      flap(0.14, -1);
      const mid1 = { x: sx + (end.x - sx) * 0.35, y: Math.min(sy, end.y) - 120 - i * 24 };
      const mid2 = { x: sx + (end.x - sx) * 0.72, y: end.y - 90 + (i % 3) * 30 };
      gsap.to(b, {
        motionPath: { path: [{ x: sx, y: sy }, mid1, mid2, end], curviness: 1.4 },
        duration: 3.4 + i * 0.55,
        delay: 0.35 + i * 0.45,
        ease: 'sine.inOut',
        onComplete: () => {
          gsap.killTweensOf([wingsL, wingsR]);
          gsap.set([wingsL, wingsR], { scaleX: 1 });
          gsap.to(b, { rotation: i % 2 ? -8 : 8, duration: 0.5, ease: 'sine.out' });
          /* Perched: flutter for a bit, settle, occasional small flutter. */
          flap(0.32, 9);
          const occasional = () => {
            flap(0.3, 5);
            gsap.delayedCall(6 + Math.random() * 9, occasional);
          };
          gsap.delayedCall(7 + i * 2.5, occasional);
        },
      });
    });
  };
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
}
