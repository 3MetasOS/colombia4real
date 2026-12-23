# Contributing to Colombia4real / Cómo contribuir

Colombia4real promotes a real view of Colombia in the world, countering the
narco series and movies. Content contributions are the whole point — phrases
from your region, iconic people, fun facts, screen corrections, quick
turnarounds. / Colombia4real promueve una visión real de Colombia en el
mundo, contra las series y películas de narcos. Las contribuciones de
contenido son el punto: frases de tu región, gente icónica, datos curiosos,
correcciones de pantalla, respuestas rápidas.

## Two ways in / Dos caminos

**No code needed:** open an issue with one of the templates (phrase, person,
fact, correction, turnaround). Fill what you know; we format it.
**Sin código:** abre un issue con una plantilla. Llena lo que sepas;
nosotros lo formateamos.

**Pull request:** content lives in `data/*.json`. Add your entry following
the existing shape, in English and Spanish (`*_es` fields), then run
`python3 tools/make_stickers.py` to regenerate stickers and site data.
**Pull request:** el contenido vive en `data/*.json`. Agrega tu entrada
siguiendo el formato existente, en inglés y español (campos `*_es`), y corre
`python3 tools/make_stickers.py`.

## Editorial rules / Reglas editoriales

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
