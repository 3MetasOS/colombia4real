/* SmartAd-style selection, static edition: country from Cloudflare trace
   (country only, no cookies/tracking), fallback timezone/language.
   Eligible = active + language + section + country; rotation by day+slot. */
type Ad = { id: string; house?: boolean; active: boolean; lang: string; sections: string[];
  countries: string[]; category: string; headline: string; body: string; cta: string; url: string; image?: string };

async function visitorCountry(): Promise<string> {
  try {
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') throw new Error('local');
    const res = await fetch('/cdn-cgi/trace', { cache: 'no-store' });
    if (res.ok) {
      const text = await res.text();
      const loc = text.match(/^loc=([A-Z]{2})$/m)?.[1];
      if (loc) return loc;
    }
  } catch { /* local dev / offline: fall through */ }
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  if (tz.startsWith('America/Bogota')) return 'CO';
  if (tz.startsWith('Europe/Madrid')) return 'ES';
  if (tz.startsWith('America/')) return 'US';
  return '';
}

export function pickAd(ads: Ad[], lang: string, section: string, country: string, slot: string): Ad | null {
  const eligible = ads.filter((a) => a.active && a.lang === lang
    && (a.sections.length === 0 || a.sections.includes(section))
    && (a.countries.length === 0 || (country !== '' && a.countries.includes(country))));
  const paid = eligible.filter((a) => !a.house);
  const pool = paid.length ? paid : eligible;
  if (!pool.length) return null;
  const day = Math.floor(Date.now() / 86400000);
  let hash = day;
  for (const ch of slot) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return pool[hash % pool.length];
}

async function initAds() {
  const slots = document.querySelectorAll<HTMLElement>('[data-ad-slot]');
  if (!slots.length) return;
  const country = await visitorCountry();
  slots.forEach((el) => {
    const raw = el.querySelector('[data-ad-inventory]')?.textContent;
    if (!raw) return;
    const ad = pickAd(JSON.parse(raw) as Ad[], el.dataset.adLang || 'en',
      el.dataset.adSection || '', country, el.dataset.adSlot || '');
    if (!ad) return;
    const link = el.querySelector<HTMLAnchorElement>('[data-ad-link]');
    const headline = el.querySelector('[data-ad-headline]');
    const body = el.querySelector('[data-ad-body]');
    const cta = el.querySelector('[data-ad-cta]');
    if (!link || !headline || !body || !cta) return;
    headline.textContent = ad.headline;
    body.textContent = ad.body;
    cta.textContent = `${ad.cta} →`;
    const url = new URL(ad.url, location.origin);
    if (!ad.house) {
      url.searchParams.set('utm_source', 'colombia4real');
      url.searchParams.set('utm_medium', 'ad');
      url.searchParams.set('utm_campaign', ad.id);
    }
    link.href = url.toString();
    if (!ad.house) { link.target = '_blank'; link.rel = 'sponsored noopener'; }
    el.dataset.adCountry = country || 'unknown';
    el.dataset.adId = ad.id;
  });
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAds);
  else initAds();
}
