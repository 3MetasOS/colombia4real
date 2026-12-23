/* Teenagers: ride Alto de Letras / La Línea / Patios. Canvas + GSAP ticker.
   Real climb numbers; time compressed so a summit takes a few minutes. */
import { gsap } from 'gsap';

const data = JSON.parse(document.getElementById('bike-data')?.textContent ?? '{}');
const S = data.strings ?? {};
const climbs: any[] = data.climbs ?? [];
const $ = (id: string) => document.getElementById(id)!;
const canvas = $('bike-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let climb = climbs[0];
let dist = 0;            // km
let speed = 0;           // km/h displayed
let gear = 2;            // 1..4
let stamina = 100;
let started = 0; let finished = false; let wheel = 0; let pedalPulse = 0;

/* Gradient profile: deterministic waves around the average, steeper ramps. */
const avgGrad = () => ((climb.summit - climb.start) / (climb.km * 1000)) * 100;
const gradientAt = (km: number) => {
  const p = km / climb.km;
  const wave = Math.sin(p * Math.PI * 5 + climb.km) * 1.6 + Math.sin(p * Math.PI * 13) * 0.9;
  const ramp = p > 0.78 ? (p - 0.78) * 9 : 0; // final ramp bites
  return Math.max(1.2, avgGrad() + wave + ramp);
};
const altitudeAt = (km: number) => climb.start + (climb.summit - climb.start) * (km / climb.km);

function reset(c: any) {
  climb = c; dist = 0; speed = 0; gear = 2; stamina = 100; finished = false; started = 0;
  $('climb-blurb').textContent = c.blurb;
  $('bike-total').textContent = String(c.km);
  $('bike-again').hidden = true;
  $('bike-feedback').textContent = S.start;
  draw();
}
document.querySelectorAll<HTMLButtonElement>('[data-climb]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-climb]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    reset(climbs.find((c) => c.id === btn.dataset.climb) ?? climbs[0]);
  });
});
$('bike-again').addEventListener('click', () => reset(climb));
$('gear-up').addEventListener('click', () => { gear = Math.min(4, gear + 1); });
$('gear-down').addEventListener('click', () => { gear = Math.max(1, gear - 1); });

function pedal() {
  if (finished) return;
  if (!started) started = performance.now();
  pedalPulse = 1;
  const grad = gradientAt(dist);
  const power = (0.55 + gear * 0.38) * (stamina > 12 ? 1 : 0.45);
  speed = Math.min(30, speed + power * (11 / (6 + grad)) * 1.5);
  stamina = Math.max(0, stamina - (1.1 + gear * 0.85 + grad * 0.16));
}
$('pedal').addEventListener('click', pedal);
canvas.addEventListener('pointerdown', pedal);
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && (e.target as HTMLElement)?.closest?.('#bike')) { e.preventDefault(); pedal(); }
  if (e.key === 'ArrowUp') gear = Math.min(4, gear + 1);
  if (e.key === 'ArrowDown') gear = Math.max(1, gear - 1);
});

function draw() {
  const W = canvas.width; const H = canvas.height;
  const k = Math.max(0.75, Math.min(1.8, H / 420));
  const alt = altitudeAt(dist);
  const p = dist / climb.km;
  /* Sky shifts with altitude: tropical blue -> páramo pale */
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, alt > 3000 ? '#DCE9F2' : '#8EC9EE');
  sky.addColorStop(1, alt > 3000 ? '#F4EFE2' : '#FDEBC8');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
  /* Sun + distant cordillera layers (parallax by distance) */
  ctx.fillStyle = '#F5B301'; ctx.beginPath(); ctx.arc(W - 110 * k, 70 * k, 34 * k, 0, Math.PI * 2); ctx.fill();
  const layer = (base: number, amp: number, color: string, par: number) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 16) {
      const y = base - Math.abs(Math.sin((x + dist * 900 * par) * 0.008)) * amp - Math.sin((x + dist * 500 * par) * 0.02) * 12;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  };
  layer(H * 0.714, 130 * k, alt > 3000 ? '#9DB3A8' : '#5E8F6E', 0.25);
  layer(H * 0.821, 95 * k, alt > 3000 ? '#7E968A' : '#3E6B4F', 0.55);
  /* Road: slope follows current gradient */
  const grad = gradientAt(dist);
  const slope = Math.min(0.34, grad * 0.026);
  const roadY = (x: number) => H - 66 * k - (x - W * 0.34) * slope;
  ctx.strokeStyle = '#3A362F'; ctx.lineWidth = 30 * k; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-20, roadY(-20)); ctx.lineTo(W + 20, roadY(W + 20)); ctx.stroke();
  ctx.strokeStyle = '#FFF8EC'; ctx.lineWidth = 4 * k; ctx.setLineDash([26 * k, 30 * k]);
  ctx.lineDashOffset = dist * 1400;
  ctx.beginPath(); ctx.moveTo(-20, roadY(-20)); ctx.lineTo(W + 20, roadY(W + 20)); ctx.stroke();
  ctx.setLineDash([]);
  /* Vegetation by altitude: palms -> coffee -> frailejones */
  ctx.font = `${34 * k}px serif`; ctx.textAlign = 'center';
  const veg = alt < 1600 ? '🌴' : alt < 2600 ? '🌿' : '🌾';
  for (let i = 0; i < 6; i++) {
    const x = ((i * 190 - (dist * 1400) % 190) + W) % (W + 80) - 40;
    ctx.fillText(veg, x, roadY(x) - 18 * k);
  }
  /* Km markers + summit sign near the end */
  ctx.font = `bold ${17 * k}px system-ui`; ctx.fillStyle = '#1C1A17';
  const kmMark = Math.floor(dist);
  ctx.fillText(`km ${kmMark}`, 70, roadY(70) - 34);
  if (p > 0.94) {
    const x = W * 0.34 + (climb.km - dist) * 2600;
    ctx.font = `${44 * k}px serif`; ctx.fillText('🏁', Math.min(x, W - 60), roadY(Math.min(x, W - 60)) - 40);
  }
  /* Rider */
  const rx = W * 0.34 + pedalPulse * 12 * k; const ry = roadY(rx) - 8 * k;
  if (speed > 4 && !reduced) {
    ctx.strokeStyle = 'rgba(28,26,23,.35)'; ctx.lineWidth = 3 * k; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const ly = ry - (18 + i * 20) * k;
      const len = (26 + speed * 2.2 + i * 12) * k;
      ctx.beginPath(); ctx.moveTo(rx - 52 * k, ly); ctx.lineTo(rx - 52 * k - len, ly); ctx.stroke();
    }
  }
  ctx.save(); ctx.translate(rx, ry); ctx.rotate(-Math.atan(slope) * 0.7);
  ctx.font = `${64 * k}px serif`;
  const bob = reduced ? 0 : Math.sin(wheel * 2) * 3 * Math.min(1, speed / 14);
  ctx.fillText('🚴', 0, bob);
  ctx.restore();
  /* Yellow butterfly escort */
  if (!reduced) {
    ctx.font = `${26 * k}px serif`;
    ctx.fillText('🦋', rx + 74 + Math.sin(performance.now() / 420) * 16, ry - 84 + Math.cos(performance.now() / 330) * 12);
  }
}

let last = performance.now();
gsap.ticker.add(() => {
  const now = performance.now();
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (started && !finished) {
    const grad = gradientAt(dist);
    /* Gravity + drag slow you; stamina recovers while coasting slowly. */
    speed = Math.max(0, speed - dt * (2.2 + grad * 1.15 + speed * 0.16));
    if (speed < 7) stamina = Math.min(100, stamina + dt * 3.4);
    /* Time compression: ~28x, so Letras is minutes, not a day. */
    dist += (speed / 3600) * dt * 28;
    wheel += speed * dt * 0.6;
    pedalPulse = Math.max(0, pedalPulse - dt * 4);
    if (dist >= climb.km) {
      dist = climb.km; finished = true; speed = 0;
      const mins = Math.floor((now - started) / 60000);
      const secs = Math.floor(((now - started) % 60000) / 1000);
      $('bike-feedback').textContent =
        `${S.finish} ${climb.name} (${climb.summit.toLocaleString()} m ${S.summit}). ${S.time}: ${mins}:${String(secs).padStart(2, '0')}. 🚴🇨🇴`;
      $('bike-again').hidden = false;
      if (!reduced) gsap.fromTo(canvas, { scale: 1 }, { scale: 1.015, duration: 0.35, yoyo: true, repeat: 1 });
    }
  }
  $('bike-km').textContent = dist.toFixed(1);
  $('bike-alt').textContent = String(Math.round(altitudeAt(dist)));
  $('bike-grad').textContent = gradientAt(dist).toFixed(1);
  $('bike-speed').textContent = String(Math.round(speed));
  $('bike-gear').textContent = String(gear);
  ($('stamina-bar') as HTMLElement).style.width = `${stamina}%`;
  ($('stamina-bar') as HTMLElement).style.background = stamina < 25 ? '#C0392B' : '#00755A';
  draw();
});
function fitCanvas() {
  const section = document.getElementById('bike');
  if (section?.classList.contains('fs-active')) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
  } else if (canvas.width !== 960 || canvas.height !== 420) {
    canvas.width = 960; canvas.height = 420;
  }
  draw();
}
window.addEventListener('resize', fitCanvas);
window.addEventListener('orientationchange', () => setTimeout(fitCanvas, 120));
document.addEventListener('game-fs-change', () => requestAnimationFrame(fitCanvas));
reset(climb);
