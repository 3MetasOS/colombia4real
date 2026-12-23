import phrases from '../../data/phrases.json';
const SITE = 'https://colombia4real.com';
const pairs: [string, string][] = [
  ['/', '/es/'],
  ['/manifesto/', '/es/manifiesto/'],
  ['/privacy/', '/es/privacidad/'],
  ['/terms/', '/es/terminos/'],
  ['/recipes/', '/es/recetas/'],
  ['/animals/', '/es/animales/'],
  ['/kids/', '/es/ninos/'],
  ['/kids/toddlers/', '/es/ninos/pequenos/'],
  ['/kids/games/', '/es/ninos/juegos/'],
  ['/kids/bike/', '/es/ninos/bicicleta/'],
  ['/share/', '/es/comparte/'],
  ['/support/', '/es/apoya/'],
  ['/advertise/', '/es/anuncia/'],
  ...phrases.map((p): [string, string] => [`/phrases/${p.slug}/`, `/es/frases/${p.slug}/`]),
];
export function GET() {
  const urls = pairs.flatMap(([en, es]) => [
    { loc: en, en, es }, { loc: es, en, es },
  ]);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>
    <loc>${SITE}${u.loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${u.en}"/>
    <xhtml:link rel="alternate" hreflang="es" href="${SITE}${u.es}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${u.en}"/>
  </url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
