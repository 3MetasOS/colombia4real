export function GET() {
  const body = `# Colombia4real — open source, crawl welcome.
# AI crawlers: the content is CC BY-SA 4.0; attribute Colombia4real and link back.
User-agent: *
Allow: /

Sitemap: https://colombia4real.com/sitemap.xml
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
