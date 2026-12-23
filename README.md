# Colombia4real

**Main goal: promote a real view of Colombia in the world, countering the bad
influence of the narco series, miniseries and movies.**

For forty years, screens abroad have told one Colombian story. Colombia4real
tells the rest: the country as Colombians live it, region by region, phrase by
phrase — and corrects the screen's version, with receipts.

An open-source project sponsored by [3Metas](https://3metas.com), in the
3MetasOS org. Built with [Astro](https://astro.build) as a fully static
site; content lives in `data/*.json` and is imported at build time.
Fully bilingual with real routes — English at `/`, Spanish at `/es/`
(🌐 toggle in the header links the equivalent page): English is the front
door because many readers will be English speakers, Spanish is home. Every
content entry carries its Spanish fields (`*_es`) next to the English in
the same JSON file. Each phrase also gets its own page
(`/phrases/<slug>/`, `/es/frases/<slug>/`), and the site carries a
[manifesto](src/pages/manifesto.astro), [privacy](src/pages/privacy.astro)
and [terms](src/pages/terms.astro) in both languages.

## Sections

1. **Frases por región** — Colombian sayings grouped by region (Nacional,
   Paisa, Bogotá, Costa Caribe, Valle del Cauca, Santander, Llanos, …). Some
   are very local; that is the point. Each phrase has:
   - a short animation showing the moment you would say it,
   - the literal meaning, when it is used, and an example,
   - the closest English expression and the closest French expression
     (twins, not literal translations),
   - a register note (who it is safe to say it to),
   - a sticker for WhatsApp (512×512 WebP) and iMessage (618×618 PNG).
2. **Stickers** — the whole pack as a zip, plus per-phrase downloads.
3. **Iconic people, by category** — literature, music, science & space,
   sport, art & film, business & tech, courage & society. The Colombia the
   narco series never show, with where each person is from.
4. **You never knew** — fun facts and trivia with receipts: the world's
   second airline (SCADTA, 1919), the Reynolds pacemaker, the Hakim valve,
   the Bogotá Bag, LASIK's Bogotá roots, Metrocable as mass transit, nature
   records. Claims are checked before they go in; exaggerations are corrected
   in the entry itself.
5. **Gallery** — open-licence photos and video of the real Colombia from
   Wikimedia Commons (CC BY / CC BY-SA / public domain), stored at 1280px in
   `public/gallery/` with author, licence and source in `data/gallery.json`, ready
   to download and share with the credit line. Refresh or extend with
   `tools/fetch_gallery.py`.
6. **¡No jodas!** (That's not Colombia — screen corrections) — correcting movies and TV series that talk trash
   about Colombia: what they show, what's wrong, what's true, and a source.
   Twelve entries so far, including "got it right" slots (Encanto, Birds of
   Passage), because the counterexample matters.
7. **Say it back** — quick turnarounds for ignorant or racist comments about
   Colombia ("Are you Pablo Escobar's cousin?", "Do you live in trees?",
   "Do you guys have buildings?"). Each card: what they say, a funny reply, a
   firmer reply for when it should land, the real fact, and the French version
   of the funny reply.
8. **Recipes** (`/recipes/`, `/es/recetas/`) — six Colombian home recipes in
   our own words (`data/recipes.json`): arepas, bandeja paisa, ajiaco,
   empanadas, patacones, agua de panela. Original text only, per
   CONTENT_RULES.md.
9. **Animals** (`/animals/`, `/es/animales/`) — birds, butterflies and frogs
   (`data/animals.json`) with habitat, departments and conservation notes.
10. **Kids** (`/kids/`, `/es/ninos/`) — by age, animated with GSAP: toddlers
    tap animals/balloons and follow the yellow butterfly; kids play tejo,
    rana, put the 32 departments on a schematic tile map
    (`data/departments.json`) and put each animal in its department;
    teenagers ride Alto de Letras, La Línea or Patios by bike.
11. **Share** (`/share/`, `/es/comparte/`) — invite kit: copy-ready texts
    (EN/ES/FR, lead ES line "Parserito, parserita: te invito a conocer
    Colombia de verdad"), invite stickers and social images in
    `public/share/`, regenerable with `tools/make_share_kit.py`.
    Tone: no debate, an invitation to look again.
12. **Yellow butterflies** — on home load, GSAP flies five yellow butterflies
    in to perch on container corners, wings fluttering for a while before
    they settle. Decorative, reduced-motion safe.

## Editorial rules

- No narco glorification, no Escobar merch energy. Victims and everyday
  Colombians first.
- Every correction carries a source link ("receipt"). No receipt, no entry.
- Fairness: if the Colombian involved defends the work (e.g. Sofía Vergara
  and Gloria), the entry says so.
- Phrases keep their region and register. Vulgar-origin slang is labelled
  "friends only", never hidden and never the headline.
- English and French are twins, not translations: the expression a native
  speaker would actually use in the same moment.

## Working on it

- Content lives in `data/*.json` (phrases, people, facts, corrections,
  replies, gallery, contributors, recipes, animals, departments). Astro imports it directly — no generated
  data files.
- Run locally: `npm install`, then `npm run dev`. Production build:
  `npm run build` → `dist/`.
- After editing phrases, regenerate stickers into `public/stickers/`:

  ```sh
  python3 tools/make_stickers.py
  ```

  It verifies every sticker against the WhatsApp (512×512 WebP, ≤100 KB,
  pack of 3–30, 96×96 tray icon) and iMessage (618×618 PNG, ≤500 KB) limits
  and fails if any file is over.
- Deploy (Cloudflare Pages): connect the GitHub repo, build command
  `npm run build`, output directory `dist`. Canonical domain is set as
  `site` in `astro.config.mjs` (currently https://colombia4real.com);
  change it there if the production domain differs and every canonical,
  hreflang, OG and sitemap URL follows.
- SEO + Lighthouse audit reports live in `docs/seo/`.

## Open source / contributions

Public repo: the **whole site** is open source — content, code, design,
translations, new sections. People contribute by issue (templates for
phrases, facts, people, corrections, turnarounds, and site/code/design)
or pull request against any file in the repo.
See `CONTRIBUTING.md` and `CONTENT_RULES.md`: maintainers decide what
publishes, all content must be free of rights problems, and anything whose
original source and rights cannot be checked is not published — no
exceptions. Dual licence: code MIT, content CC BY-SA 4.0.
Contributors are credited on the site and in `CONTRIBUTORS.md`, generated
from GitHub by `tools/update_contributors.py`; we check the repo
periodically for new issues and PRs.

## Roadmap (proposals, not commitments)

- One page per region (`/frases/paisa/`, `/frases/costa-caribe/`, …) as each
  region's collection grows; Pacífico, Tolima/Huila, Boyacá and the Amazonía
  are still empty.
- Animated stickers (animated WebP for WhatsApp, APNG for iMessage) from the
  same scenes that animate on the site.
- A real sticker-pack app/import flow, so the pack installs in one tap
  instead of file by file.
- More corrections, and a "Colombia on screen, done right" shelf.
- French version of the site itself (EN/ES shipped Dec 23, 2026).
- French version of the site routes (EN/ES shipped Dec 23, 2026).
