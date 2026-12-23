# Donations setup — for Juan

Two channels, both feeding the same friendly tiers. The site reads URLs from
`data/support.json`; buttons stay in an honest "opening soon" state until a
URL is pasted in. No fake links.

Tiers (framing only — our own buttons, not the Buy Me a Coffee platform):
- One-time: ☕ Tinto (Colombian coffee) $5 · 🫓 Arepa $10 · 🍽️ Bandeja paisa $25 (any amount allowed)
- Monthly: ☕ Tinto $3/mo · 🫓 Arepa $5/mo · 🍽️ Bandeja paisa $10/mo

## 1. GitHub Sponsors (primary, open-source native)
Fees: 0% on sponsorships from personal accounts; up to 6% from organisations.
1. Go to https://github.com/sponsors and start the Sponsors profile for the
   **3MetasOS** organisation (org owner access required).
2. Connect payout through Stripe Connect to the 3Metas bank account
   (tax/banking details are entered on GitHub/Stripe, never in this repo).
3. Create monthly tiers: $3 Tinto, $5 Arepa, $10 Bandeja paisa; enable
   one-time sponsorships with $5/$10/$25 suggested amounts.
4. Publish the profile, then add `.github/FUNDING.yml`:
   ```yaml
   github: [3MetasOS]
   ```
5. Paste the profile URL (https://github.com/sponsors/3MetasOS) into
   `data/support.json` → `github_sponsors_url`, commit, push. Buttons go live.

## 2. Stripe Payment Links (secondary, events/public, Apple/Google Pay)
Fees: 2.9% + $0.30 per successful charge (US cards).
1. Stripe Dashboard (3Metas account) → Payment Links → Create:
   - **One-time:** "Let customers choose what to pay", suggested $5/$10/$25,
     call-to-action **Donate**, product name "Colombia4real — buy the
     maintainers a coffee".
   - **Monthly:** recurring prices $3/$5/$10 with tier names Tinto / Arepa /
     Bandeja paisa (one link per price, or one product with three prices).
2. Branding: Colombia4real name, yellow butterfly logo from `public/share/`.
3. Paste URLs into `data/support.json` → `stripe_one_time_url` /
   `stripe_monthly_url`, commit, push.

## Honesty rules already on the page
Not a charity/nonprofit, not tax-deductible, no goods/services in return,
administered by 3Metas, periodic public summary promised — keep that promise
(e.g. a short note in the repo each quarter).
