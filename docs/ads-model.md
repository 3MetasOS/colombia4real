# Advertising model — Colombia4real

Cloned/adapted from Pasión por el Mundial (3Metas/pasion-por-el-mundial:
`docs/marketing/MEDIA_KIT_ADVERTISERS.md`, `frontend/components/SmartAd.tsx`,
`PricingCalculator.tsx`, backend ads service) and the suesca.com per-spot model.

## What we cloned
- **SmartAd concept**: direct sponsor ads selected by targeting (geo, language,
  section), house-ad fallback ("Advertise here") instead of AdSense.
- **PricingCalculator concept**: instant estimate = base × geo multiplier ×
  exclusivity × term discount, with a contact CTA carrying the selections.
- **Media-kit structure**: audience pitch, formats/placements, packages,
  content restrictions, reporting (UTM), FAQ-style rules.
- **Category exclusivity** premium and founder/early-bird discounting.

## What we adapted (new diaspora site, honest scale)
- Pasión sells CPM/packages ($500 min, $1.5k–$15k/mo) around a World Cup event.
  Colombia4real is new: **flat per-spot monthly USD** instead —
  home spot **$49/mo** (4 spots), content spot **$29/mo** (2 per content page).
  These are proposals until Juan sets final prices.
- Category sponsor exclusivity **+30%** (suesca model; Pasión uses 1.5×).
- Founder offer: first 5 advertisers, half price first 3 months (suesca).
- Geo premium: worldwide base, one country +25%, state/metro +50%
  (Pasión: country = 3× metro unit).
- Term discounts: 3 mo −10%, 6 mo −15%, 12 mo −25%.
- No backend: inventory lives in `data/ads.json`; selection runs client-side.
  Country comes from Cloudflare `/cdn-cgi/trace` (`loc=`), fallback
  timezone/language. No tracking cookies; country only.
- Contact: GitHub issue template `advertiser.yml` until a contact email is
  set in `data/ads.json` (`contact_email`).

## Inventory
Home: `home-1..4`. Content: `recipes-1`, `animals-1`, `kids-1`, `share-1`,
`support-1`. Slots reserve min-height (no CLS), labelled Ad/Publicidad,
outbound links `rel="sponsored noopener"` + UTM
(`utm_source=colombia4real&utm_medium=ad&utm_campaign=<ad-id>`).

## Add an advertiser
1. Approve manually (rules below). Agree spot, geo, language, section, term.
2. Add an entry to `data/ads.json` `ads`: unique `id`, `active:true`,
   `lang`, `sections` ([] = all), `countries` ([] = worldwide, else ISO codes
   like ["US","ES"]), `category`, `headline`, `body`, `cta`, `url`, `image`.
3. Commit + push; Cloudflare redeploys. Rotation is daily per slot among
   eligible paid ads; house ads show only when no paid ad is eligible.
4. Measure with the advertiser's UTM analytics + Cloudflare Web Analytics
   (enable in dashboard if wanted; not enabled by default).

## Rules
Manual approval, maintainers decide. No narco glorification, scams,
get-rich crypto, fake documents. Service must be legal in target country.
Disclosure label always on. See CONTENT_RULES.md.
