/* Kids games: department map, animal-department. Tejo/rana live in aim-games.ts. */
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
