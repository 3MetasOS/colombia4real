/* Colombia4real home interactions: filters, search, shuffle, generator.
   All content is server-rendered by Astro; this only shows/hides/animates. */
const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s);
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

/* Remember language choice for the root redirect hint (privacy page says so). */
try { localStorage.setItem('c4r-lang', document.documentElement.lang); } catch { /* private mode */ }

/* Hero replay */
$('#replay')?.addEventListener('click', () => {
  const stage = $('#hero-stage');
  if (!stage) return;
  stage.classList.add('paused');
  void stage.offsetWidth;
  stage.classList.remove('paused');
});

/* Generic chip filters (+ phrase search) */
const activeFilter: Record<string, string> = {};
function applyGroup(group: string) {
  const box = document.querySelector<HTMLElement>(`[data-filter-group="${group}"]`);
  const items = $$(`[data-filter-item][data-group="${group}"]`);
  const wanted = activeFilter[group];
  const q = group === 'phrases' ? ($('#search') as HTMLInputElement | null)?.value.trim().toLowerCase() ?? '' : '';
  let shown = 0;
  for (const el of items) {
    const catOk = !wanted || wanted === 'All' || wanted === 'Todas' || el.dataset.category === wanted;
    const qOk = !q || (el.dataset.search ?? '').includes(q);
    el.hidden = !(catOk && qOk);
    if (!el.hidden) shown++;
  }
  if (box?.dataset.countId) {
    const count = document.getElementById(box.dataset.countId);
    if (count) {
      const base = (box.dataset.countTemplate ?? '{n}').replace('{n}', String(shown));
      count.textContent = wanted && wanted !== 'All' && wanted !== 'Todas' ? `${base} · ${wanted}` : base;
    }
  }
  if (group === 'phrases') { const empty = $('#empty'); if (empty) empty.hidden = shown > 0; }
}
for (const box of $$('[data-filter-group]')) {
  const group = box.dataset.filterGroup!;
  activeFilter[group] = box.querySelector<HTMLElement>('[data-filter]')?.dataset.filter ?? 'All';
  box.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-filter]');
    if (!btn) return;
    activeFilter[group] = btn.dataset.filter!;
    box.querySelectorAll('[data-filter]').forEach((c) => c.setAttribute('aria-pressed', 'false'));
    btn.setAttribute('aria-pressed', 'true');
    applyGroup(group);
  });
}
$('#search')?.addEventListener('input', () => applyGroup('phrases'));

/* Fact spotlight shuffle */
const factsEl = $('#facts-data');
if (factsEl) {
  const facts = JSON.parse(factsEl.textContent ?? '[]');
  let spotIdx = 0;
  $('#fact-shuffle')?.addEventListener('click', () => {
    let i: number;
    do { i = Math.floor(Math.random() * facts.length); } while (i === spotIdx && facts.length > 1);
    spotIdx = i;
    const f = facts[i];
    const box = $('#fact-spotlight');
    if (box) box.innerHTML = `<div class="icon" aria-hidden="true">${f.icon}</div><p class="cat"></p><h3></h3><p></p>`;
    if (box) {
      box.querySelector('.cat')!.textContent = f.category;
      box.querySelector('h3')!.textContent = f.title;
      box.querySelectorAll('p')[1].textContent = f.fact;
    }
  });
}

/* Gallery copy-credit */
for (const btn of $$<HTMLButtonElement>('[data-copy-credit]')) {
  btn.addEventListener('click', async () => {
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copyCredit ?? '');
      btn.textContent = btn.dataset.copied ?? 'Copied';
    } catch {
      btn.textContent = btn.dataset.copyCredit ?? original;
    }
    setTimeout(() => { btn.textContent = original; }, 2200);
  });
}

/* Let me Colombia that for you — generator + player */
interface Reply { slug: string; they?: string; funny: string; fact: string }
const dataEl = $('#replies-data');
if (dataEl) {
  const { replies, generic, strings } = JSON.parse(dataEl.textContent ?? '{}') as {
    replies: Reply[]; generic: Reply; strings: Record<string, string>;
  };
  const KEYWORDS: [string, string[]][] = [
    ['escobar-cousin', ['escobar', 'pablo', 'cousin', 'cartel boss', 'primo']],
    ['cartagena-friend', ['cartagena friend', 'friend in cartagena', 'friend there', 'went to cartagena', 'amigo de cartagena', 'amigo en cartagena', 'fui a cartagena', 'amigo de allá', 'amigo de alla']],
    ['know-shakira', ['shakira', 'juanes', 'karol g', 'maluma', 'know him', 'know her', 'colombian friend', 'friend', 'amigo colombiano', 'amigo', 'conoce', 'conoces']],
    ['live-in-trees', ['tree', 'jungle', 'hut', 'árbol', 'arbol', 'selva']],
    ['buildings-highways', ['building', 'highway', 'road', 'city', 'internet', 'wifi', 'edificio', 'autopista']],
    ['get-me-cocaine', ['cocaine', 'coke', 'drugs', 'get me', 'score', 'cocaína', 'cocaina']],
    ['watched-narcos', ['narcos', 'netflix', 'series', 'show', 'serie']],
    ['so-dangerous', ['dangerous', 'scared', 'safe', 'kidnap', 'violent', 'peligroso', 'seguro']],
    ['drugs-and-coffee', ['coffee', 'café', 'cafe']],
    ['speak-mexican', ['mexican', 'language', 'speak spanish', 'mexicano']],
    ['dont-look-colombian', ['look colombian', 'look like', 'white', 'blond', 'pareces']],
    ['english-so-good', ['english', 'inglés', 'ingles']],
  ];
  const matchReply = (q: string): Reply => {
    const s = q.toLowerCase();
    for (const [slug, words] of KEYWORDS)
      if (words.some((w) => s.includes(w))) return replies.find((r) => r.slug === slug) ?? generic;
    return generic;
  };
  const genQ = $('#gen-q') as HTMLInputElement | null;
  const genLinkBox = $('#gen-link');
  const currentQ = () => genQ?.value.trim() || strings.defaultQ;
  const genLink = (q: string) => {
    const url = new URL(location.pathname, location.origin);
    url.searchParams.set('q', q);
    url.searchParams.set('r', matchReply(q).slug);
    return url.toString();
  };
  $('#gen-copy')?.addEventListener('click', async () => {
    const link = genLink(currentQ());
    if (genLinkBox) genLinkBox.textContent = link;
    try {
      await navigator.clipboard.writeText(link);
      if (genLinkBox) genLinkBox.textContent = strings.copied + link;
    } catch { /* link stays visible to copy by hand */ }
  });
  $('#gen-preview')?.addEventListener('click', () => playAnimation(currentQ()));
  for (const btn of $$('[data-make]')) {
    btn.addEventListener('click', () => {
      if (genQ) genQ.value = btn.dataset.they ?? '';
      playAnimation(btn.dataset.they ?? '', btn.dataset.make);
    });
  }

  const player = $('#player')!;
  const typed = $('#typed')!;
  const step = $('#player-step')!;
  const fakeBtn = $('#fake-btn')!;
  const result = $('#player-result')!;
  const cursor = $('#cursor')!;
  let timers: ReturnType<typeof setTimeout>[] = [];
  const later = (fn: () => void, ms: number) => timers.push(setTimeout(fn, ms));
  function moveCursorTo(el: Element) {
    const win = player.querySelector('.player-window')!.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    cursor.style.left = `${r.left - win.left + r.width * 0.7}px`;
    cursor.style.top = `${r.top - win.top + r.height * 0.7}px`;
  }
  function playAnimation(q: string, slug?: string) {
    const reply = (slug && replies.find((r) => r.slug === slug)) || matchReply(q);
    timers.forEach(clearTimeout); timers = [];
    player.hidden = false;
    result.hidden = true;
    fakeBtn.classList.remove('pressed');
    typed.textContent = '';
    step.textContent = strings.step0;
    cursor.style.left = '8%'; cursor.style.top = '78%';
    $('#player-close')?.focus();
    later(() => { step.textContent = strings.step1; moveCursorTo(document.querySelector('.fake-search')!); }, 700);
    const start = 1900, per = Math.max(28, Math.min(70, 2200 / Math.max(q.length, 1)));
    [...q].forEach((ch, i) => later(() => { typed.textContent += ch; }, start + i * per));
    const typedAt = start + q.length * per + 500;
    later(() => { step.textContent = strings.step2; moveCursorTo(fakeBtn); }, typedAt);
    later(() => { fakeBtn.classList.add('pressed'); step.textContent = strings.step3; }, typedAt + 1300);
    later(() => {
      $('#result-funny')!.textContent = reply.funny;
      $('#result-fact')!.textContent = reply.fact;
      result.hidden = false;
      step.textContent = strings.step4;
    }, typedAt + 1900);
  }
  const close = () => { player.hidden = true; timers.forEach(clearTimeout); };
  $('#player-close')?.addEventListener('click', close);
  $('#result-more')?.addEventListener('click', close);
  player.addEventListener('click', (e) => { if (e.target === player) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !player.hidden) close(); });

  const params = new URLSearchParams(location.search);
  if (params.get('q')) later(() => playAnimation(params.get('q')!, params.get('r') ?? undefined), 600);
}
