# Colombia4real — SEO Action Plan

Prioritised by impact. Items 1–3 are launch blockers owned by Juan;
the rest are growth work in rough order.

## Now (launch)

1. **Confirm the production domain.** Canonicals, hreflang, OG, sitemap
   and llms.txt assume https://colombia4real.com. If the domain differs,
   change `site` in `astro.config.mjs` and the `SITE` constants in
   `src/pages/sitemap.xml.ts`, `robots.txt.ts`, `llms.txt.ts` and page
   JSON-LD before deploying. (5 minutes, high impact if wrong.)
2. **Deploy to Cloudflare Pages**: build command `npm run build`, output
   `dist`, then verify live: hero animation, EN/ES toggle, generator
   share link, sticker + gallery downloads, /sitemap.xml, /robots.txt,
   404, OG preview.
3. **Search Console + Bing Webmaster**: verify domain, submit sitemap,
   watch hreflang pairing (en/es/x-default) and phrase-page impressions.
   Re-run Lighthouse against the live URL; local scores (mobile home 95,
   desktop 100, a11y/BP/SEO 100) are the baseline to beat or match.

## Next (growth, in order)

4. **Region pages** (`/phrases/region/paisa/`, `/es/frases/region/paisa/`)
   once each region has enough phrases — Pacífico, Boyacá, Tolima/Huila
   and Amazonía are still empty. Programmatic pages only with unique
   content per region; no thin duplicates.
5. **Gallery display variants**: WebP/AVIF thumbnails for the grid, keep
   the 1280px JPEG as the download. Expected mobile performance gain;
   measure with Lighthouse before/after.
6. **More ¡No jodas! entries** with receipts (Triple Frontier, Jack Ryan
   S2, Escobar merch/tours angle were researched but not yet documented
   to the standard the section requires). Each new entry is a quotable,
   linkable correction — the most shareable content on the site.
7. **People and facts pages** if search demand shows up in Search
   Console (e.g. "Diana Trujillo", "first airline Americas"). Same
   pattern as phrase pages; don't build ahead of evidence.
8. **French routes** (`/fr/`) — twins already exist per phrase; a full
   French site triples the hreflang surface. Decide after EN/ES traffic
   data exists.
9. **Backlinks the honest way**: the gallery (free images with credit),
   stickers, and corrections are the linkable assets. Pitch Colombian
   student/cultural orgs abroad — the PorColombia campaign against
   Colombiana shows the audience exists and organises.
10. **E-E-A-T**: contributor profiles already credited; add a short
    "who maintains this" line to the manifesto when the team grows
    beyond one maintainer.

## Standing rules (do not regress)

- Every new page: unique title/meta, canonical, hreflang pair, OG image,
  one h1, JSON-LD where a type honestly fits. No FAQPage, no HowTo.
- Content stays in `data/*.json`; sitemap and llms.txt regenerate from it.
- Rights rule applies to SEO assets too: no image without verified
  original source and licence, whatever it would do for rankings.
- Re-run Lighthouse (mobile + desktop, home + one phrase page) after any
  design or asset change; keep reports in `docs/seo/lighthouse/`.
