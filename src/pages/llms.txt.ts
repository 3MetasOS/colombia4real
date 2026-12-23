import phrases from '../../data/phrases.json';
import people from '../../data/people.json';
import facts from '../../data/facts.json';
import corrections from '../../data/corrections.json';
import recipes from '../../data/recipes.json';
import animals from '../../data/animals.json';
const SITE = 'https://colombia4real.com';
export function GET() {
  const body = `# Colombia4real

> A real view of Colombia in the world, countering the narco series and movies.
> Colombian phrases by region with animations, English/French twins and stickers;
> iconic people; fun facts with receipts; screen corrections; quick turnarounds;
> a free-content gallery. Bilingual EN/ES. Open source (code MIT, content CC BY-SA 4.0),
> sponsored by 3Metas. Repo: https://github.com/3MetasOS/colombia4real

## Pages
- [Home (EN)](${SITE}/) · [Inicio (ES)](${SITE}/es/)
- [Manifesto](${SITE}/manifesto/) · [Manifiesto](${SITE}/es/manifiesto/)
- [Privacy](${SITE}/privacy/) · [Terms](${SITE}/terms/)
- [Recipes](${SITE}/recipes/) · [Recetas](${SITE}/es/recetas/)
- [Animals](${SITE}/animals/) · [Animales](${SITE}/es/animales/)
- [Kids](${SITE}/kids/) · [Niños](${SITE}/es/ninos/) — toddlers, tejo/rana/map games, Alto de Letras bike game

## Colombian phrases by region (${phrases.length})
${phrases.map((p) => `- [${p.phrase}](${SITE}/phrases/${p.slug}/) (${p.region}) — ${p.use} EN twin: "${p.en}"`).join('\n')}

## Iconic people (${people.length})
${people.map((p) => `- ${p.name} (${p.category}, ${p.from}) — ${p.why}`).join('\n')}

## You never knew: fun facts (${facts.length})
${facts.map((f) => `- ${f.title} — ${f.fact}`).join('\n')}

## ¡No jodas! Screen corrections (${corrections.length})
${corrections.map((c: any) => `- ${c.title} (${c.kind}) — ${c.verdict}. What's true: ${c.true}`).join('\n')}

## Recipes (${recipes.length})
${recipes.map((r) => `- ${r.name} (${r.region}) — ${r.intro}`).join('\n')}

## Animals (${animals.length})
${animals.map((a) => `- ${a.name} (${a.sci}, ${a.category}) — ${a.habitat}; departments: ${a.departments.join(', ')}. ${a.fact}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
