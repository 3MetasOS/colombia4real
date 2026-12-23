const grid = document.getElementById('grid');
const chipsBox = document.getElementById('region-chips');
const search = document.getElementById('search');
const count = document.getElementById('count');
const empty = document.getElementById('empty');
let region = 'Todas';

const regions = ['Todas', ...new Set(PHRASES.map(p => p.region))];
for (const r of regions) {
  const n = r === 'Todas' ? PHRASES.length : PHRASES.filter(p => p.region === r).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button';
  b.setAttribute('aria-pressed', r === region ? 'true' : 'false');
  b.innerHTML = `${r} <span class="n">${n}</span>`;
  b.onclick = () => {
    region = r;
    chipsBox.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    render();
  };
  chipsBox.appendChild(b);
}

function tint(hex) { return hex + '2E'; }

function card(p) {
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="scene" style="--tint:${tint(p.color)}" aria-hidden="true">
      <span class="actors anim-${p.anim}">${p.scene}</span>
    </div>
    <div class="body">
      <div class="tags"><span class="tag">${p.region}</span><span class="tag tone">${p.tone}</span></div>
      <h3>${p.phrase}</h3>
      <p class="literal">Literally: ${p.literal}</p>
      <p class="use">${p.use}</p>
      <p class="example">${p.example}</p>
      <p class="twins2">
        <span><strong>EN</strong>${p.en}</span>
        <span><strong>FR</strong>${p.fr}</span>
      </p>
      <p class="note">${p.note}</p>
      <div class="sticker-row">
        <img src="stickers/imessage/${p.slug}.png" alt="Sticker: ${p.phrase}" loading="lazy">
        <div class="dl">
          <a href="stickers/whatsapp/${p.slug}.webp" download>WhatsApp sticker</a>
          <a href="stickers/imessage/${p.slug}.png" download>iMessage sticker</a>
        </div>
      </div>
    </div>`;
  return el;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const list = PHRASES.filter(p =>
    (region === 'Todas' || p.region === region) &&
    (!q || [p.phrase, p.region, p.use, p.en, p.fr, p.literal].join(' ').toLowerCase().includes(q)));
  grid.replaceChildren(...list.map(card));
  count.textContent = `${list.length} of ${PHRASES.length} phrases${region === 'Todas' ? '' : ' · ' + region}`;
  empty.hidden = list.length > 0;
}
search.addEventListener('input', render);
render();
document.getElementById('pack-count').textContent = PHRASES.length;

const list = document.getElementById('correction-list');
for (const c of CORRECTIONS) {
  const el = document.createElement('article');
  el.className = 'correction';
  const meter = c.score ? '●'.repeat(c.score) + '○'.repeat(5 - c.score) : '☆☆☆☆☆';
  el.innerHTML = `
    <span class="verdict${c.score === 0 ? ' good' : ''}">${c.verdict}</span><span class="meter" aria-label="score ${c.score} of 5">${meter}</span>
    <h3>${c.title}</h3>
    <p class="kind">${c.kind}</p>
    <dl>
      <div><dt>What they show</dt><dd>${c.shows}</dd></div>
      <div><dt>What's wrong</dt><dd>${c.wrong}</dd></div>
      <div><dt>What's true</dt><dd>${c.true}</dd></div>
    </dl>
    ${c.source ? `<p class="src">Receipt: <a href="${c.source}" target="_blank" rel="noopener">${c.sourceLabel}</a></p>` : ''}`;
  list.appendChild(el);
}

document.getElementById('replay').onclick = () => {
  const stage = document.getElementById('hero-stage');
  stage.classList.add('paused');
  void stage.offsetWidth;
  stage.classList.remove('paused');
};

const replyGrid = document.getElementById('reply-grid');
for (const r of REPLIES) {
  const el = document.createElement('article');
  el.className = 'reply';
  el.innerHTML = `
    <p class="they">“${r.they}”</p>
    <p class="you"><span>You say</span>${r.funny}</p>
    <p class="firm"><span>If you want it to land</span>${r.firm}</p>
    <p class="fact"><span>The real fact</span>${r.fact}</p>
    <p class="fr"><strong>FR</strong>${r.fr}</p>`;
  replyGrid.appendChild(el);
}

/* Let me Colombia that for you — animation generator */
const KEYWORDS = [
  ['escobar-cousin', ['escobar', 'pablo', 'cousin', 'cartel boss']],
  ['live-in-trees', ['tree', 'jungle', 'hut']],
  ['buildings-highways', ['building', 'highway', 'road', 'city', 'internet', 'wifi']],
  ['get-me-cocaine', ['cocaine', 'coke', 'drugs', 'get me', 'score']],
  ['watched-narcos', ['narcos', 'netflix', 'series', 'show']],
  ['so-dangerous', ['dangerous', 'scared', 'safe', 'kidnap', 'violent']],
  ['drugs-and-coffee', ['coffee']],
  ['speak-mexican', ['mexican', 'language', 'speak spanish']],
  ['dont-look-colombian', ['look colombian', 'look like', 'white', 'blond']],
  ['english-so-good', ['english']],
];
const GENERIC = {
  slug: 'generic',
  funny: 'Great question. Short answer: Colombia is a country of fifty million people, not a movie set.',
  fact: 'It has Andean capitals, Caribbean and Pacific coasts, the Amazon, a Nobel Prize in literature, and phrases for every occasion — start with ¿qué más?',
};
function matchReply(q) {
  const s = q.toLowerCase();
  for (const [slug, words] of KEYWORDS)
    if (words.some(w => s.includes(w))) return REPLIES.find(r => r.slug === slug);
  return GENERIC;
}
function genLink(q) {
  const r = matchReply(q);
  const url = new URL(location.href.split('#')[0].split('?')[0]);
  url.searchParams.set('q', q);
  url.searchParams.set('r', r.slug);
  return url.toString();
}
const genQ = document.getElementById('gen-q');
const genLinkBox = document.getElementById('gen-link');
function currentQ() { return genQ.value.trim() || "Are you Pablo Escobar's cousin?"; }
document.getElementById('gen-copy').onclick = async () => {
  const link = genLink(currentQ());
  genLinkBox.textContent = link;
  try { await navigator.clipboard.writeText(link); genLinkBox.textContent = 'Copied: ' + link; }
  catch { /* link stays visible to copy by hand */ }
};
document.getElementById('gen-preview').onclick = () => playAnimation(currentQ());
document.querySelectorAll('.reply').forEach((el, i) => {
  const b = document.createElement('button');
  b.className = 'make'; b.type = 'button'; b.textContent = 'Make the animation';
  b.onclick = () => { genQ.value = REPLIES[i].they; playAnimation(REPLIES[i].they); };
  el.appendChild(b);
});

const player = document.getElementById('player');
const typed = document.getElementById('typed');
const step = document.getElementById('player-step');
const fakeBtn = document.getElementById('fake-btn');
const result = document.getElementById('player-result');
const cursor = document.getElementById('cursor');
let timers = [];
function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
function moveCursorTo(el) {
  const win = player.querySelector('.player-window').getBoundingClientRect();
  const r = el.getBoundingClientRect();
  cursor.style.left = (r.left - win.left + r.width * 0.7) + 'px';
  cursor.style.top = (r.top - win.top + r.height * 0.7) + 'px';
}
function playAnimation(q, slug) {
  const reply = (slug && REPLIES.find(r => r.slug === slug)) || matchReply(q);
  timers.forEach(clearTimeout); timers = [];
  player.hidden = false;
  result.hidden = true;
  fakeBtn.classList.remove('pressed');
  typed.textContent = '';
  step.textContent = 'Let me Colombia that for you…';
  cursor.style.left = '8%'; cursor.style.top = '78%';
  later(() => { step.textContent = 'Step 1: type the question'; moveCursorTo(document.querySelector('.fake-search')); }, 700);
  const start = 1900, per = Math.max(28, Math.min(70, 2200 / q.length));
  [...q].forEach((ch, i) => later(() => { typed.textContent += ch; }, start + i * per));
  const typedAt = start + q.length * per + 500;
  later(() => { step.textContent = 'Step 2: ask a Colombian'; moveCursorTo(fakeBtn); }, typedAt);
  later(() => { fakeBtn.classList.add('pressed'); step.textContent = 'Was that so hard?'; }, typedAt + 1300);
  later(() => {
    document.getElementById('result-funny').textContent = reply.funny;
    document.getElementById('result-fact').textContent = reply.fact;
    result.hidden = false;
    step.textContent = 'There you go.';
  }, typedAt + 1900);
}
document.getElementById('player-close').onclick = () => {
  player.hidden = true; timers.forEach(clearTimeout);
};
document.getElementById('result-more').onclick = () => { player.hidden = true; };
player.addEventListener('click', e => { if (e.target === player) player.hidden = true; });

const params = new URLSearchParams(location.search);
if (params.get('q')) later(() => playAnimation(params.get('q'), params.get('r')), 600);

/* Iconic people by category */
const peopleGrid = document.getElementById('people-grid');
const peopleChips = document.getElementById('people-chips');
const peopleCount = document.getElementById('people-count');
let category = 'All';
const categories = ['All', ...new Set(PEOPLE.map(p => p.category))];
function renderPeople() {
  const list = PEOPLE.filter(p => category === 'All' || p.category === category);
  peopleGrid.replaceChildren(...list.map(p => {
    const el = document.createElement('article');
    el.className = 'person';
    el.innerHTML = `<div class="icon" aria-hidden="true">${p.icon}</div>
      <h3>${p.name}</h3><p class="from">${p.category} · ${p.from}</p>
      <p class="why">${p.why}</p><p class="fact">${p.fact}</p>`;
    return el;
  }));
  peopleCount.textContent = `${list.length} of ${PEOPLE.length} people${category === 'All' ? '' : ' · ' + category}`;
}
for (const c of categories) {
  const n = c === 'All' ? PEOPLE.length : PEOPLE.filter(p => p.category === c).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button';
  b.setAttribute('aria-pressed', c === category ? 'true' : 'false');
  b.innerHTML = `${c} <span class="n">${n}</span>`;
  b.onclick = () => {
    category = c;
    peopleChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    renderPeople();
  };
  peopleChips.appendChild(b);
}
renderPeople();

/* Fun facts & trivia */
const factGrid = document.getElementById('fact-grid');
const factChips = document.getElementById('fact-chips');
const factCount = document.getElementById('fact-count');
const spotlight = document.getElementById('fact-spotlight');
let factCat = 'All', spotIdx = -1;
function showSpotlight() {
  let i;
  do { i = Math.floor(Math.random() * FACTS.length); } while (i === spotIdx && FACTS.length > 1);
  spotIdx = i;
  const f = FACTS[i];
  spotlight.innerHTML = `<div class="icon" aria-hidden="true">${f.icon}</div>
    <p class="cat">${f.category}</p><h3>${f.title}</h3><p>${f.fact}</p>`;
}
document.getElementById('fact-shuffle').onclick = showSpotlight;
showSpotlight();
function renderFacts() {
  const list = FACTS.filter(f => factCat === 'All' || f.category === factCat);
  factGrid.replaceChildren(...list.map(f => {
    const el = document.createElement('article');
    el.className = 'person';
    el.innerHTML = `<div class="icon" aria-hidden="true">${f.icon}</div>
      <h3>${f.title}</h3><p class="from">${f.category}</p><p class="why">${f.fact}</p>
      ${f.source ? `<p class="src">Receipt: <a href="${f.source}" target="_blank" rel="noopener">${f.sourceLabel}</a></p>` : ''}`;
    return el;
  }));
  factCount.textContent = `${list.length} of ${FACTS.length} facts${factCat === 'All' ? '' : ' · ' + factCat}`;
}
for (const c of ['All', ...new Set(FACTS.map(f => f.category))]) {
  const n = c === 'All' ? FACTS.length : FACTS.filter(f => f.category === c).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button';
  b.setAttribute('aria-pressed', c === factCat ? 'true' : 'false');
  b.innerHTML = `${c} <span class="n">${n}</span>`;
  b.onclick = () => {
    factCat = c;
    factChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    renderFacts();
  };
  factChips.appendChild(b);
}
renderFacts();
