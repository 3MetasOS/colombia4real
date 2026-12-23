# Contributing to Colombia4real / Cómo contribuir

Colombia4real promotes a real view of Colombia in the world, countering the
narco series and movies. **The whole site is open source** — not just the
sayings. Contribute content (phrases, people, facts, corrections,
turnarounds, gallery images), code, design, accessibility, translations
(French next), or a whole new section. If it helps show the real Colombia,
it belongs here. / Colombia4real promueve una visión real de Colombia en el
mundo, contra las series y películas de narcos. **Todo el sitio es código
abierto**, no solo los dichos. Contribuye contenido (frases, gente, datos,
correcciones, respuestas, imágenes), código, diseño, accesibilidad,
traducciones (francés sigue) o una sección nueva completa.

## Read the rules first / Lee las reglas primero

[CONTENT_RULES.md](CONTENT_RULES.md) governs all content, including images.
The short version: **we decide what publishes, all content must be free of
rights problems, and if we cannot check the original source and the rights
to use it, we will not publish it — no exceptions.**

## Two ways in / Dos caminos

**No code needed:** open an issue with one of the templates (phrase, person,
fact, correction, turnaround). Fill what you know; we format it.
**Sin código:** abre un issue con una plantilla. Llena lo que sepas;
nosotros lo formateamos.

**Pull request:** content lives in `data/*.json` (phrases, people, facts,
corrections, replies, gallery, recipes, animals, departments). Recipes must
be in your own words; animal facts need a checkable source. Add your entry following
the existing shape, in English and Spanish (`*_es` fields), then run
`python3 tools/make_stickers.py` to regenerate stickers. The site is Astro:
`npm install`, `npm run dev` to preview, `npm run build` to verify.
**Pull request:** el contenido vive en `data/*.json`. Agrega tu entrada
siguiendo el formato existente, en inglés y español (campos `*_es`), y corre
`python3 tools/make_stickers.py`. El sitio es Astro: `npm install`,
`npm run dev` para previsualizar, `npm run build` para verificar.

## Editorial rules / Reglas editoriales

Full text in [CONTENT_RULES.md](CONTENT_RULES.md). Summary:

- Real Colombia, no narco glorification. Victims and everyday Colombians first.
- Facts and corrections carry a source. Exaggerations get corrected in the
  entry itself, not repeated.
- Phrases keep their region and register. Vulgar-origin slang is labelled
  "friends only".
- English/French twins are closest expressions, not literal translations.
- Be fair: if a Colombian defends the work being corrected, say so.

## Contributors / Colaboradores

Everyone whose contribution merges is credited on the site and in
`CONTRIBUTORS.md`, generated from GitHub by `tools/update_contributors.py`.
We review the repo periodically; patience is appreciated.
