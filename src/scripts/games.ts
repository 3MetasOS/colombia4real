/* Kids games: tejo, rana, department map, animal-department. GSAP throws. */
import { gsap } from 'gsap';

const data = JSON.parse(document.getElementById('games-data')?.textContent ?? '{}');
const S = data.strings ?? {};
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (id: string) => document.getElementById(id)!;
const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v);

function sparks(host: HTMLElement, x: number, y: number, glyphs = ['✨', '💥', '⭐']) {
  if (reduced) return;
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span');
    s.className = 'spark'; s.textContent = glyphs[i % glyphs.length];
    s.style.left = `${x}px`; s.style.top = `${y}px`;
    host.appendChild(s);
    gsap.to(s, { x: gsap.utils.random(-110, 110), y: gsap.utils.random(-120, 40), opacity: 0, rotation: gsap.utils.random(-180, 180), duration: 0.9, ease: 'power2.out', onComplete: () => s.remove() });
  }
}

/* ---------- Tejo ---------- */
{
  const field = $('tejo-field'); const fb = $('tejo-feedback');
  let score = 0; let left = 5; let busy = false;
  const reset = () => {
    score = 0; left = 5;
    $('tejo-score').textContent = '0'; $('tejo-left').textContent = '5';
    fb.textContent = ''; $('tejo-again').hidden = true;
    field.querySelectorAll('.disc').forEach((d) => d.remove());
  };
  $('tejo-again').addEventListener('click', reset);
  const throwAt = (cx: number, cy: number) => {
    if (busy || left <= 0) return;
    busy = true; left--; $('tejo-left').textContent = String(left);
    const disc = document.createElement('div'); disc.className = 'disc';
    field.appendChild(disc);
    const fr = field.getBoundingClientRect();
    const tx = cx - fr.left - 17; const ty = cy - fr.top - 17;
    gsap.set(disc, { x: fr.width / 2 - 17, y: fr.height - 44, scale: 1.5 });
    gsap.to(disc, {
      x: tx, y: ty, scale: 0.82, rotation: 320, duration: reduced ? 0.05 : 0.65, ease: 'power2.out',
      onComplete: () => {
        const target = field.querySelector('.tejo-target')!.getBoundingClientRect();
        const dx = cx - (target.left + target.width / 2);
        const dy = cy - (target.top + target.height / 2);
        const dist = Math.hypot(dx, dy);
        let pts = 0;
        if (dist <= 26) { pts = 100; fb.textContent = S.bocin; sparks(field, tx, ty); }
        else if (dist <= 62) { pts = 50; fb.textContent = `${S.ring}50`; }
        else if (dist <= 98) { pts = 25; fb.textContent = `${S.ring}25`; }
        else if (dist <= 140) { pts = 10; fb.textContent = `${S.ring}10`; }
        else fb.textContent = S.miss;
        score += pts; $('tejo-score').textContent = String(score);
        if (left <= 0) { fb.textContent += ` ${S.done} ${score}`; $('tejo-again').hidden = false; }
        busy = false;
      },
    });
  };
  field.addEventListener('pointerdown', (e) => throwAt(e.clientX, e.clientY));
  field.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    const t = field.querySelector('.tejo-bocin')!.getBoundingClientRect();
    throwAt(t.left + t.width / 2 + gsap.utils.random(-70, 70), t.top + t.height / 2 + gsap.utils.random(-70, 70));
  });
}

/* ---------- Rana ---------- */
{
  const board = $('rana-board'); const fb = $('rana-feedback');
  const holes: { x: number; y: number; v: number; el: HTMLElement }[] = [];
  const layout: [number, number, number][] = [
    [50, 30, 100], [28, 42, 60], [72, 42, 60], [14, 60, 40], [38, 60, 80],
    [62, 60, 80], [86, 60, 40], [26, 82, 20], [50, 82, 50], [74, 82, 20],
  ];
  for (const [x, y, v] of layout) {
    const h = document.createElement('div');
    h.className = 'hole'; h.textContent = v === 100 ? '🐸' : String(v);
    h.style.left = `${x}%`; h.style.top = `${y}%`;
    if (v === 100) { h.style.width = '76px'; h.style.height = '76px'; h.style.margin = '-38px'; h.style.background = '#00755A'; }
    board.appendChild(h);
    holes.push({ x, y, v, el: h });
  }
  let score = 0; let left = 6; let busy = false;
  const reset = () => {
    score = 0; left = 6;
    $('rana-score').textContent = '0'; $('rana-left').textContent = '6';
    fb.textContent = ''; $('rana-again').hidden = true;
    board.querySelectorAll('.token').forEach((t) => t.remove());
  };
  $('rana-again').addEventListener('click', reset);
  const tossAt = (cx: number, cy: number) => {
    if (busy || left <= 0) return;
    busy = true; left--; $('rana-left').textContent = String(left);
    const token = document.createElement('div'); token.className = 'token';
    board.appendChild(token);
    const br = board.getBoundingClientRect();
    const tx = cx - br.left - 14; const ty = cy - br.top - 14;
    gsap.set(token, { x: br.width / 2 - 14, y: br.height - 40, scale: 1.5 });
    gsap.to(token, {
      x: tx, y: ty, scale: 0.85, rotation: 300, duration: reduced ? 0.05 : 0.6, ease: 'power2.out',
      onComplete: () => {
        let best: typeof holes[number] | null = null; let bestD = 1e9;
        for (const h of holes) {
          const r = h.el.getBoundingClientRect();
          const d = Math.hypot(cx - (r.left + r.width / 2), cy - (r.top + r.height / 2));
          if (d < bestD) { bestD = d; best = h; }
        }
        if (best && bestD <= 34) {
          score += best.v;
          fb.textContent = best.v === 100 ? S.frog : `${S.hole}${best.v}`;
          sparks(board, tx, ty, ['✨', '⭐', '🐸']);
          if (!reduced) gsap.fromTo(best.el, { scale: 1.25 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
        } else fb.textContent = S.ranaMiss;
        $('rana-score').textContent = String(score);
        if (left <= 0) { fb.textContent += ` ${S.ranaDone} ${score}`; $('rana-again').hidden = false; }
        busy = false;
      },
    });
  };
  board.addEventListener('pointerdown', (e) => tossAt(e.clientX, e.clientY));
  board.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    const h = holes[Math.floor(Math.random() * holes.length)].el.getBoundingClientRect();
    tossAt(h.left + h.width / 2 + gsap.utils.random(-26, 26), h.top + h.height / 2 + gsap.utils.random(-26, 26));
  });
}

/* ---------- Department map ---------- */
{
  const bank = $('dept-bank'); const fb = $('map-feedback');
  const tiles = [...document.querySelectorAll<HTMLButtonElement>('.dept-tile')];
  let selected: string | null = null; let placed = 0;
  for (const name of shuffle<string>(data.deptNames ?? [])) {
    const chip = document.createElement('button');
    chip.className = 'dept-chip'; chip.type = 'button'; chip.textContent = name;
    chip.setAttribute('aria-pressed', 'false');
    chip.addEventListener('click', () => {
      bank.querySelectorAll('.dept-chip').forEach((c) => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      selected = name;
    });
    bank.appendChild(chip);
  }
  for (const tile of tiles) {
    tile.addEventListener('click', () => {
      if (!selected || tile.classList.contains('filled')) return;
      if (tile.dataset.dept === selected) {
        tile.classList.add('filled');
        tile.textContent = selected;
        tile.setAttribute('aria-label', `${selected} — ${tile.dataset.capital}`);
        const chip = [...bank.querySelectorAll<HTMLElement>('.dept-chip')].find((c) => c.textContent === selected);
        chip?.classList.add('done'); chip?.setAttribute('disabled', '');
        placed++; $('map-count').textContent = String(placed);
        fb.textContent = placed === 32 ? S.mapDone : `${S.mapRight} ${tile.dataset.capital} (${selected})`;
        if (!reduced) gsap.fromTo(tile, { scale: 1.25 }, { scale: 1, duration: 0.45, ease: 'back.out(3)' });
        selected = null;
      } else {
        fb.textContent = S.mapWrong;
        if (!reduced) gsap.fromTo(tile, { x: -5 }, { x: 0, duration: 0.4, ease: 'elastic.out(1, 0.3)' });
      }
    });
  }
}

/* ---------- Animal in its department ---------- */
{
  const animals = shuffle<any>(data.animals ?? []);
  const deptNames: string[] = data.deptNames ?? [];
  let round = 0; let score = 0; let answered = false;
  const total = Math.min(8, animals.length);
  const render = () => {
    answered = false;
    const a = animals[round];
    $('animal-round').textContent = String(round + 1);
    $('animal-card').textContent = a.emoji;
    $('animal-name').textContent = a.name;
    $('animal-feedback').textContent = '';
    $('animal-next').hidden = true;
    const correct = a.departments[Math.floor(Math.random() * a.departments.length)];
    const wrongs = shuffle(deptNames.filter((d) => !a.departments.includes(d))).slice(0, 3);
    const opts = shuffle([correct, ...wrongs]);
    const box = $('animal-opts'); box.innerHTML = '';
    for (const opt of opts) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = opt;
      b.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const right = a.departments.includes(opt);
        b.classList.add(right ? 'right' : 'wrong');
        if (right) {
          score++; $('animal-score').textContent = String(score);
          $('animal-feedback').textContent = `${S.animalRight} ${a.fact}`;
          if (!reduced) gsap.fromTo('#animal-card', { scale: 1 }, { scale: 1.3, rotation: 8, duration: 0.3, yoyo: true, repeat: 1 });
        } else {
          box.querySelectorAll('button').forEach((x) => { if (a.departments.includes(x.textContent ?? '')) x.classList.add('right'); });
          $('animal-feedback').textContent = `${S.animalWrong} ${a.departments.join(', ')}. ${a.fact}`;
        }
        if (round + 1 < total) $('animal-next').hidden = false;
        else {
          $('animal-feedback').textContent += ` ${S.animalDone} ${score} ${S.of} ${total}.`;
          $('animal-again').hidden = false;
        }
      });
      box.appendChild(b);
    }
  };
  $('animal-next').addEventListener('click', () => { round++; render(); });
  $('animal-again').addEventListener('click', () => {
    round = 0; score = 0; $('animal-score').textContent = '0';
    $('animal-again').hidden = true; render();
  });
  if (animals.length) render();
}
