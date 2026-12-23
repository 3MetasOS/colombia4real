/* EN/ES — English is the front door, Spanish is home */
let lang = localStorage.getItem('c4r-lang') || 'en';
const I18N = {
en:{navPhrases:'Frases',navRegions:'Regiones',navPeople:'People',navFacts:'You never knew',navGallery:'Gallery',navCorrections:"That's not Colombia",navReplies:'Say it back',
heroKicker:'Colombia, in its own words',heroBrowse:'Browse the phrases',heroReplay:'Replay the horse',heroBubble:'¡La puerta! ¿Salió a caballo o qué?',
heroLede:"Said to anyone who leaves the door wide open — as if they rode out on horseback and couldn't close it behind them. This site exists because the world met Colombia through narco series and movies. Here is the real country instead: its phrases, its regions, its humour — each with a short animation, an English and French twin, and a sticker for your chats.",
missionKicker:'Why Colombia4real',missionTitle:'The world met Colombia through a cartel. Meet the country.',
missionBody:"For forty years, screens abroad have told one Colombian story: cocaine, violence, a kingpin with good lines. It is a small, old slice of a country of fifty million people — and it is the slice the world memorised. Colombia4real counters it the way Colombians actually live: region by region, phrase by phrase, joke by joke. And when a movie or series talks trash about Colombia, we correct it, with receipts.",
how1:'<strong>1 · The phrase</strong><p>As Colombians actually say it, with the region it belongs to.</p>',
how2:'<strong>2 · The animation</strong><p>A few seconds that show the moment you would say it.</p>',
how3:'<strong>3 · The twins</strong><p>The closest English and French expression — not a literal translation.</p>',
how4:'<strong>4 · The sticker</strong><p>WhatsApp and iMessage files, ready to send instead of explaining.</p>',
regionsTitle:'Sayings by region',regionsSub:'Some phrases travel the whole country. Others never leave home — and that is exactly what makes them worth collecting. Each region gets its own section as the collection grows.',
phrasesTitle:'Frases',searchPh:'Search a phrase, a meaning, a region…',empty:'No phrase matches that yet. Colombia is big — try another word.',
stickersTitle:'Take them to your chats',stickersSub:'Every phrase is also a sticker. WhatsApp files are 512×512 WebP, iMessage files are 618×618 PNG with transparent backgrounds — the sizes both apps ask for.',
stickersWa:'<strong>WhatsApp</strong><p>Download the WebP files, or grab the whole pack and import it with a sticker-maker app. A pack holds 3 to 30 stickers; this one starts with <span id="pack-count"></span>.</p>',
stickersIm:'<strong>iMessage</strong><p>Save a PNG to Photos, touch and hold the sticker, then choose <em>Add Sticker</em>. It lives in your sticker drawer from then on.</p>',
stickersPack:'<strong>The whole pack</strong><p><a href="stickers/colombia4real-stickers.zip" download>Download all stickers (.zip)</a> — both formats, plus the pack icon.</p>',
peopleKicker:'The real Colombia',peopleTitle:'Iconic people, by category',peopleSub:"The Colombia the narco series never show: Nobel laureates and NASA engineers, Olympic champions and emoji designers, editors who died for the truth and singers who filled stadiums. Filter by category.",
factsKicker:'You never knew',factsTitle:'Fun facts & trivia',factsSub:"The world's second airline. A pacemaker that rode on a cart. Cable cars as mass transit. Colombia has been quietly inventing and record-breaking for a century — here is the evidence.",factsAnother:'Another one',
galleryKicker:'Free to share',galleryTitle:'Real Colombia, in pictures',
gallerySub:'Open-licence photos and video of the real country, from Wikimedia Commons — download them, share them, put them in your presentation, your article, your group chat. Every item shows its author and licence; keep the credit line and you are good. Submitting your own? Our rules are simple: we decide what publishes, and if the original source and rights cannot be checked, it does not go up.',
galleryDownload:'Download',galleryVideo:'Watch / download video',galleryCredit:'Copy credit',galleryCopied:'Credit copied',galleryItems:'items',
corrKicker:"That's not Colombia",corrTitle:'Correcting the screen',corrSub:'Movies and series keep talking trash about Colombia: wrong accents, wrong geography, one story told forever. Here is what they show, what is wrong with it, and what is actually true.',
repliesKicker:'Say it back',repliesTitle:'Quick turnarounds',repliesSub:'For the uncomfortable moment when someone says the ignorant thing about Colombia — at a party, at work, at passport control. A funny reply to keep it light, a firmer one for when you want it to land, and the real fact if they actually want to learn.',
genTitle:'Let me Colombia that for you',genBody:'Type what they said. We turn it into a little animation that asks the question for them — and answers it like a Colombian. Send them the link.',genPh:"e.g. Are you Pablo Escobar's cousin?",genPreview:'Preview animation',genCopy:'Copy link',
contribKicker:'Open source',contribTitle:'Built by Colombians, corrected by everyone',
contribSub:'Colombia4real is open source. Add a phrase from your region, a fact we missed, a correction with receipts — by issue or pull request on GitHub. Contributors are credited here.',contribBtn:'Contribute on GitHub',
footerMain:'<strong>Colombia4real</strong> — an open-source project. Colombia, in its own words.',
footerFine:'Phrases are collected with love and regional pride. Register notes tell you where a phrase is safe to use; when in doubt, ask a Colombian — we will happily explain for an hour.',
literally:'Literally',waSticker:'WhatsApp sticker',imSticker:'iMessage sticker',ofPhrases:'of',phrasesWord:'phrases',peopleWord:'people',factsWord:'facts',
shows:'What they show',wrong:"What's wrong",trueLabel:"What's true",receipt:'Receipt',
youSay:'You say',land:'If you want it to land',realFact:'The real fact',makeAnim:'Make the animation',
copied:'Copied: ',step0:'Let me Colombia that for you…',step1:'Step 1: type the question',step2:'Step 2: ask a Colombian',step3:'Was that so hard?',step4:'There you go.',askBtn:'Ask a Colombian',resultFoot:'Colombia, in its own words — ',seeReal:'see the real country'},
es:{navPhrases:'Frases',navRegions:'Regiones',navPeople:'Gente',navFacts:'No lo sabías',navGallery:'Galería',navCorrections:'Eso no es Colombia',navReplies:'Respóndeles',
heroKicker:'Colombia, en sus propias palabras',heroBrowse:'Ver las frases',heroReplay:'Repetir el caballo',heroBubble:'¡La puerta! ¿Salió a caballo o qué?',
heroLede:'Se le dice a quien deja la puerta abierta de par en par, como si hubiera salido a caballo y no pudiera cerrarla. Este sitio existe porque el mundo conoció a Colombia por las series y películas de narcos. Aquí está el país de verdad: sus frases, sus regiones, su humor, cada una con una animación corta, su gemelo en inglés y francés, y un sticker para tus chats.',
missionKicker:'Por qué Colombia4real',missionTitle:'El mundo conoció a Colombia por un cartel. Conoce el país.',
missionBody:'Por cuarenta años, las pantallas de afuera han contado una sola historia colombiana: cocaína, violencia, un capo con buenas frases. Es una tajada pequeña y vieja de un país de cincuenta millones de personas, y es la tajada que el mundo memorizó. Colombia4real la contrarresta como viven los colombianos de verdad: región por región, frase por frase, chiste por chiste. Y cuando una película o serie habla basura de Colombia, la corregimos, con recibos.',
how1:'<strong>1 · La frase</strong><p>Como la dicen los colombianos, con la región a la que pertenece.</p>',
how2:'<strong>2 · La animación</strong><p>Unos segundos que muestran el momento en que la dirías.</p>',
how3:'<strong>3 · Los gemelos</strong><p>La expresión más cercana en inglés y francés, no una traducción literal.</p>',
how4:'<strong>4 · El sticker</strong><p>Archivos para WhatsApp e iMessage, listos para enviar en vez de explicar.</p>',
regionsTitle:'Dichos por región',regionsSub:'Algunas frases viajan por todo el país. Otras nunca salen de casa, y eso es exactamente lo que las hace valiosas. Cada región tendrá su sección a medida que crece la colección.',
phrasesTitle:'Frases',searchPh:'Busca una frase, un significado, una región…',empty:'Ninguna frase coincide todavía. Colombia es grande: prueba otra palabra.',
stickersTitle:'Llévalos a tus chats',stickersSub:'Cada frase también es un sticker. Los de WhatsApp son WebP de 512×512 y los de iMessage PNG de 618×618 con fondo transparente: los tamaños que piden ambas apps.',
stickersWa:'<strong>WhatsApp</strong><p>Descarga los archivos WebP, o baja el paquete completo e impórtalo con una app de stickers. Un paquete lleva de 3 a 30; este empieza con <span id="pack-count"></span>.</p>',
stickersIm:'<strong>iMessage</strong><p>Guarda un PNG en Fotos, mantén presionado el sticker y elige <em>Añadir sticker</em>. Desde ahí vive en tu cajón de stickers.</p>',
stickersPack:'<strong>El paquete completo</strong><p><a href="stickers/colombia4real-stickers.zip" download>Descargar todos los stickers (.zip)</a>: ambos formatos, más el ícono del paquete.</p>',
peopleKicker:'La Colombia de verdad',peopleTitle:'Gente icónica, por categoría',peopleSub:'La Colombia que las series de narcos nunca muestran: premios Nobel e ingenieras de la NASA, campeonas olímpicas y diseñadoras de emojis, editores que murieron por la verdad y cantantes que llenaron estadios. Filtra por categoría.',
factsKicker:'No lo sabías',factsTitle:'Datos curiosos y trivia',factsSub:'La segunda aerolínea del mundo. Un marcapasos que iba en un carrito. Cable aéreo como transporte masivo. Colombia lleva un siglo inventando y rompiendo récords en silencio: aquí está la evidencia.',factsAnother:'Otro dato',
galleryKicker:'Libre para compartir',galleryTitle:'La Colombia real, en imágenes',
gallerySub:'Fotos y video del país real con licencias abiertas, de Wikimedia Commons: descárgalos, compártelos, úsalos en tu presentación, tu artículo, tu grupo de chat. Cada pieza muestra su autor y su licencia; conserva el crédito y listo. ¿Quieres aportar la tuya? Reglas simples: nosotros decidimos qué se publica, y si no se puede verificar la fuente original y los derechos, no se publica.',
galleryDownload:'Descargar',galleryVideo:'Ver / descargar video',galleryCredit:'Copiar crédito',galleryCopied:'Crédito copiado',galleryItems:'piezas',
corrKicker:'Eso no es Colombia',corrTitle:'Corrigiendo la pantalla',corrSub:'Las películas y series siguen hablando basura de Colombia: acentos equivocados, geografía equivocada, una sola historia para siempre. Aquí está lo que muestran, lo que está mal y lo que es verdad.',
repliesKicker:'Respóndeles',repliesTitle:'Respuestas rápidas',repliesSub:'Para el momento incómodo en que alguien dice la ignorancia sobre Colombia: en una fiesta, en el trabajo, en migración. Una respuesta graciosa para mantenerlo ligero, una más firme para cuando quieres que cale, y el dato real si de verdad quieren aprender.',
genTitle:'Déjame Colombia eso por ti',genBody:'Escribe lo que dijeron. Lo convertimos en una animación que hace la pregunta por ellos y la responde como un colombiano. Envíales el enlace.',genPh:'ej. ¿Eres primo de Pablo Escobar?',genPreview:'Ver la animación',genCopy:'Copiar enlace',
contribKicker:'Código abierto',contribTitle:'Hecho por colombianos, corregido por todos',
contribSub:'Colombia4real es código abierto. Agrega una frase de tu región, un dato que nos faltó, una corrección con recibos, por issue o pull request en GitHub. Los colaboradores aparecen aquí.',contribBtn:'Contribuir en GitHub',
footerMain:'<strong>Colombia4real</strong>: un proyecto de código abierto. Colombia, en sus propias palabras.',
footerFine:'Las frases se recogen con amor y orgullo regional. Las notas de registro dicen dónde es seguro usar cada una; ante la duda, pregúntale a un colombiano: explicamos felices por una hora.',
literally:'Literalmente',waSticker:'Sticker WhatsApp',imSticker:'Sticker iMessage',ofPhrases:'de',phrasesWord:'frases',peopleWord:'personas',factsWord:'datos',
shows:'Lo que muestran',wrong:'Lo que está mal',trueLabel:'Lo que es verdad',receipt:'Recibo',
youSay:'Tú dices',land:'Si quieres que cale',realFact:'El dato real',makeAnim:'Hacer la animación',
copied:'Copiado: ',step0:'Déjame Colombia eso por ti…',step1:'Paso 1: escribe la pregunta',step2:'Paso 2: pregúntale a un colombiano',step3:'¿Era tan difícil?',step4:'Ahí tienes.',askBtn:'Pregúntale a un colombiano',resultFoot:'Colombia, en sus propias palabras: ',seeReal:'mira el país de verdad'}
};
const T = k => I18N[lang][k] || I18N.en[k] || k;
const pick = (o, f) => (lang === 'es' && o[f + '_es']) ? o[f + '_es'] : o[f];
const CAT_ES = {'Literature':'Literatura','Music':'Música','Science & space':'Ciencia y espacio','Sport':'Deporte','Art & film':'Arte y cine','Business & tech':'Negocios y tecnología','Courage & society':'Valor y sociedad','Inventions & medicine':'Inventos y medicina','Firsts':'Primeros','Nature records':'Récords de naturaleza','Culture & places':'Cultura y lugares','Cities':'Ciudades','Places':'Lugares','Nature':'Naturaleza','Culture':'Cultura','All':'Todo','Todas':'Todas'};
const TONE_ES = {'Family teasing':'Burla familiar','Street wisdom':'Sabiduría callejera','Everyday':'De todos los días','Greeting':'Saludo','Slang':'Jerga','Slang — friends only':'Jerga: solo amigos','Warm and polite':'Cálido y cortés','Exclamation':'Exclamación','Affectionate teasing':'Burla cariñosa'};
const catLabel = c => lang === 'es' ? (CAT_ES[c] || c) : c;
const toneLabel = c => lang === 'es' ? (TONE_ES[c] || c) : c;
function applyStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = T(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = T(el.dataset.i18nPh); });
  const pc = document.getElementById('pack-count'); if (pc) pc.textContent = PHRASES.length;
  document.getElementById('lang-en').style.fontWeight = lang === 'en' ? '900' : '400';
  document.getElementById('lang-es').style.fontWeight = lang === 'es' ? '900' : '400';
  document.querySelectorAll('.chip').forEach(ch => {
    const raw = ch.dataset.raw; if (!raw) return;
    const n = ch.querySelector('.n')?.textContent || '';
    ch.innerHTML = `${catLabel(raw)} <span class="n">${n}</span>`;
  });
}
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
  b.dataset.raw = r; b.innerHTML = `${catLabel(r)} <span class="n">${n}</span>`;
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
      <div class="tags"><span class="tag">${p.region}</span><span class="tag tone">${toneLabel(p.tone)}</span></div>
      <h3>${p.phrase}</h3>
      <p class="literal">${T('literally')}: ${pick(p,'literal')}</p>
      <p class="use">${pick(p,'use')}</p>
      <p class="example">${p.example}</p>
      <p class="twins2">
        <span><strong>EN</strong>${p.en}</span>
        <span><strong>FR</strong>${p.fr}</span>
      </p>
      <p class="note">${pick(p,'note')}</p>
      <div class="sticker-row">
        <img src="stickers/imessage/${p.slug}.png" alt="Sticker: ${p.phrase}" loading="lazy">
        <div class="dl">
          <a href="stickers/whatsapp/${p.slug}.webp" download>${T('waSticker')}</a>
          <a href="stickers/imessage/${p.slug}.png" download>${T('imSticker')}</a>
        </div>
      </div>
    </div>`;
  return el;
}

function render() {
  const q = search.value.trim().toLowerCase();
  const list = PHRASES.filter(p =>
    (region === 'Todas' || p.region === region) &&
    (!q || [p.phrase, p.region, p.use, p.use_es, p.en, p.fr, p.literal].join(' ').toLowerCase().includes(q)));
  grid.replaceChildren(...list.map(card));
  count.textContent = `${list.length} ${T('ofPhrases')} ${PHRASES.length} ${T('phrasesWord')}${region === 'Todas' ? '' : ' · ' + region}`;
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
      <div><dt>${T('shows')}</dt><dd>${pick(c,'shows')}</dd></div>
      <div><dt>${T('wrong')}</dt><dd>${pick(c,'wrong')}</dd></div>
      <div><dt>${T('trueLabel')}</dt><dd>${pick(c,'true')}</dd></div>
    </dl>
    ${c.source ? `<p class="src">${T('receipt')}: <a href="${c.source}" target="_blank" rel="noopener">${c.sourceLabel}</a></p>` : ''}`;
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
    <p class="they">“${pick(r,'they')}”</p>
    <p class="you"><span>${T('youSay')}</span>${pick(r,'funny')}</p>
    <p class="firm"><span>${T('land')}</span>${pick(r,'firm')}</p>
    <p class="fact"><span>${T('realFact')}</span>${pick(r,'fact')}</p>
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
  funny_es: 'Buena pregunta. Respuesta corta: Colombia es un país de cincuenta millones de personas, no un set de película.',
  fact_es: 'Tiene capitales andinas, costas caribe y pacífica, la Amazonía, un Nobel de Literatura y frases para cada ocasión: empieza con ¿qué más?',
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
  try { await navigator.clipboard.writeText(link); genLinkBox.textContent = T('copied') + link; }
  catch { /* link stays visible to copy by hand */ }
};
document.getElementById('gen-preview').onclick = () => playAnimation(currentQ());
document.querySelectorAll('.reply').forEach((el, i) => {
  const b = document.createElement('button');
  b.className = 'make'; b.type = 'button'; b.textContent = T('makeAnim');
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
  step.textContent = T('step0');
  cursor.style.left = '8%'; cursor.style.top = '78%';
  later(() => { step.textContent = T('step1'); moveCursorTo(document.querySelector('.fake-search')); }, 700);
  const start = 1900, per = Math.max(28, Math.min(70, 2200 / q.length));
  [...q].forEach((ch, i) => later(() => { typed.textContent += ch; }, start + i * per));
  const typedAt = start + q.length * per + 500;
  later(() => { step.textContent = T('step2'); moveCursorTo(fakeBtn); }, typedAt);
  later(() => { fakeBtn.classList.add('pressed'); step.textContent = T('step3'); }, typedAt + 1300);
  later(() => {
    document.getElementById('result-funny').textContent = pick(reply,'funny');
    document.getElementById('result-fact').textContent = pick(reply,'fact');
    result.hidden = false;
    step.textContent = T('step4');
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
      <h3>${p.name}</h3><p class="from">${catLabel(p.category)} · ${p.from}</p>
      <p class="why">${pick(p,'why')}</p><p class="fact">${pick(p,'fact')}</p>`;
    return el;
  }));
  peopleCount.textContent = `${list.length} ${T('ofPhrases')} ${PEOPLE.length} ${T('peopleWord')}${category === 'All' ? '' : ' · ' + catLabel(category)}`;
}
for (const c of categories) {
  const n = c === 'All' ? PEOPLE.length : PEOPLE.filter(p => p.category === c).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button';
  b.setAttribute('aria-pressed', c === category ? 'true' : 'false');
  b.dataset.raw = c; b.innerHTML = `${catLabel(c)} <span class="n">${n}</span>`;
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
    <p class="cat">${catLabel(f.category)}</p><h3>${pick(f,'title')}</h3><p>${pick(f,'fact')}</p>`;
}
document.getElementById('fact-shuffle').onclick = showSpotlight;
showSpotlight();
function renderFacts() {
  const list = FACTS.filter(f => factCat === 'All' || f.category === factCat);
  factGrid.replaceChildren(...list.map(f => {
    const el = document.createElement('article');
    el.className = 'person';
    el.innerHTML = `<div class="icon" aria-hidden="true">${f.icon}</div>
      <h3>${pick(f,'title')}</h3><p class="from">${catLabel(f.category)}</p><p class="why">${pick(f,'fact')}</p>
      ${f.source ? `<p class="src">${T('receipt')}: <a href="${f.source}" target="_blank" rel="noopener">${f.sourceLabel}</a></p>` : ''}`;
    return el;
  }));
  factCount.textContent = `${list.length} ${T('ofPhrases')} ${FACTS.length} ${T('factsWord')}${factCat === 'All' ? '' : ' · ' + catLabel(factCat)}`;
}
for (const c of ['All', ...new Set(FACTS.map(f => f.category))]) {
  const n = c === 'All' ? FACTS.length : FACTS.filter(f => f.category === c).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button';
  b.setAttribute('aria-pressed', c === factCat ? 'true' : 'false');
  b.dataset.raw = c; b.innerHTML = `${catLabel(c)} <span class="n">${n}</span>`;
  b.onclick = () => {
    factCat = c;
    factChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    renderFacts();
  };
  factChips.appendChild(b);
}
renderFacts();

/* Language toggle */
function setLang(next) {
  lang = next;
  localStorage.setItem('c4r-lang', lang);
  applyStatic();
  render(); renderPeople(); renderFacts(); renderGallery();
  document.querySelectorAll('.correction').forEach((el,i)=>{const c=CORRECTIONS[i];const dds=el.querySelectorAll('dd');const dts=el.querySelectorAll('dt');
    dts[0].textContent=T('shows');dts[1].textContent=T('wrong');dts[2].textContent=T('trueLabel');
    dds[0].textContent=pick(c,'shows');dds[1].textContent=pick(c,'wrong');dds[2].textContent=pick(c,'true');});
  document.querySelectorAll('.reply').forEach((el,i)=>{const r=REPLIES[i];
    el.querySelector('.they').textContent='“'+pick(r,'they')+'”';
    el.querySelector('.you').innerHTML=`<span>${T('youSay')}</span>${pick(r,'funny')}`;
    el.querySelector('.firm').innerHTML=`<span>${T('land')}</span>${pick(r,'firm')}`;
    el.querySelector('.fact').innerHTML=`<span>${T('realFact')}</span>${pick(r,'fact')}`;});
  document.querySelectorAll('.reply .make').forEach(b => { b.textContent = T('makeAnim'); });
  fakeBtn.textContent = T('askBtn');
  document.querySelector('.result-foot').innerHTML =
    `${T('resultFoot')}<a href="#frases" id="result-more">${T('seeReal')}</a>`;
  document.getElementById('result-more').onclick = () => { player.hidden = true; };
  if (spotIdx >= 0) { const keep = spotIdx; spotIdx = -1; const f = FACTS[keep];
    spotlight.innerHTML = `<div class="icon" aria-hidden="true">${f.icon}</div>
      <p class="cat">${catLabel(f.category)}</p><h3>${pick(f,'title')}</h3><p>${pick(f,'fact')}</p>`;
    spotIdx = keep; }
}
document.getElementById('lang-toggle').onclick = () => setLang(lang === 'en' ? 'es' : 'en');
applyStatic();
if (lang === 'es') setLang('es');


/* Contributors (generated from GitHub) */
document.getElementById('contrib-row').replaceChildren(...CONTRIBUTORS.map(c => {
  const a = document.createElement('a');
  a.className = 'contrib'; a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
  a.innerHTML = `<img src="${c.avatar}" alt="" width="40" height="40" loading="lazy"><span>@${c.login}</span>`;
  return a;
}));

/* Free-content gallery (Wikimedia Commons, open licences) */
const galleryGrid = document.getElementById('gallery-grid');
const galleryChips = document.getElementById('gallery-chips');
const galleryCount = document.getElementById('gallery-count');
let galleryCat = 'All';
function renderGallery() {
  const list = GALLERY.filter(g => galleryCat === 'All' || g.category === galleryCat);
  galleryGrid.replaceChildren(...list.map(g => {
    const el = document.createElement('article');
    el.className = 'gitem';
    const credit = `${pick(g,'title')} — ${g.author}, ${g.license}, via Wikimedia Commons`;
    el.innerHTML = `<figure><img src="${g.file}" alt="${pick(g,'title')}" loading="lazy"></figure>
      <div class="body"><h3>${g.video ? '▶ ' : ''}${pick(g,'title')}</h3>
      <p class="place">${catLabel(g.category)} · ${g.place}</p>
      <p class="credit">${g.author} · <a href="${g.licenseUrl}" target="_blank" rel="noopener">${g.license}</a> · <a href="${g.source}" target="_blank" rel="noopener">Wikimedia Commons</a></p>
      <div class="actions">
        ${g.video ? `<a href="${g.video}" target="_blank" rel="noopener">${T('galleryVideo')}</a>` : `<a href="${g.file}" download>${T('galleryDownload')}</a>`}
        <button type="button">${T('galleryCredit')}</button>
      </div></div>`;
    const btn = el.querySelector('button');
    btn.onclick = async () => {
      try { await navigator.clipboard.writeText(credit); btn.textContent = T('galleryCopied'); }
      catch { btn.textContent = credit; }
      setTimeout(() => { btn.textContent = T('galleryCredit'); }, 2200);
    };
    return el;
  }));
  galleryCount.textContent = `${list.length} ${T('ofPhrases')} ${GALLERY.length} ${T('galleryItems')}${galleryCat === 'All' ? '' : ' · ' + catLabel(galleryCat)}`;
}
for (const c of ['All', ...new Set(GALLERY.map(g => g.category))]) {
  const n = c === 'All' ? GALLERY.length : GALLERY.filter(g => g.category === c).length;
  const b = document.createElement('button');
  b.className = 'chip'; b.type = 'button'; b.dataset.raw = c;
  b.setAttribute('aria-pressed', c === galleryCat ? 'true' : 'false');
  b.innerHTML = `${catLabel(c)} <span class="n">${n}</span>`;
  b.onclick = () => {
    galleryCat = c;
    galleryChips.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    renderGallery();
  };
  galleryChips.appendChild(b);
}
renderGallery();
