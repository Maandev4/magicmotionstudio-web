# Staging → production runbook

## A. Before building
- [ ] Full WordPress backup (All-in-One WP Migration export + Hostinger backup). Keep it for 90 days.
- [ ] GSC exports saved to `baseline/` (see SEO-AUDIT §6). Ahrefs/Semrush rank + backlink snapshot if available.
- [ ] `npm run seo:baseline` against live → commit `baseline/live.json`.
- [ ] Note the current GSC verification method (DNS TXT recommended; an HTML-tag/Site Kit verification would vanish with WordPress).

## B. Staging
- [ ] Vercel project, `staging` branch → `staging.magicmotionstudio.com` (CNAME in Hostinger DNS).
- [ ] `SITE_ENV=staging`: basic auth on, `X-Robots-Tag: noindex, nofollow`, robots.txt `Disallow: /`. Verify with `curl -I`.
- [ ] Canonicals on staging point to **production** URLs (by design).
- [ ] Content freeze on WordPress begins. If anything is published after import, re-run `npm run import` right before cutover.
- [ ] All Phase 6 gates in CLAUDE.md pass. Save the parity report to `baseline/parity-staging.json`.
- [ ] Owner review on phone + desktop; contact form test; Calendly link; GA4 realtime hit after consent.

## C. Cutover (pick a low-traffic window; Tue–Wed morning is ideal)
1. Final `npm run import` + `npm run seo:baseline` (fresh) → parity on staging one last time.
2. Add `magicmotionstudio.com` + `www` to the Vercel production project with `SITE_ENV=production`.
   Keep the same www/non-www preference as today (**non-www**, `www` → 301 → apex).
3. Lower the DNS TTL to 300 s 24 h ahead. Switch the A/CNAME records to Vercel. Keep the MX/TXT records untouched (email + GSC verification).
4. Keep WordPress reachable on a private hostname (e.g. `old.magicmotionstudio.com`, noindex + basic auth) for 30 days for rollback and reference.
5. Immediately run `npm run seo:parity -- --base=https://magicmotionstudio.com`, expecting 0 diffs.
6. In GSC: submit `/sitemap_index.xml`; use URL Inspection → Request indexing on the home page, the top 20 pages by clicks and the pricing page.
7. Spot-check with `curl -I`: no `noindex` header in production, 301s are single-hop, `/wp-content/uploads/...` images return 200.

## D. Rollback plan
If parity fails or there are 5xx errors after DNS switch: point DNS back to Hostinger (TTL 300 means ~5 min). WordPress is untouched.

## E. After launch: monitoring (daily for 2 weeks, then weekly to week 6)
- GSC: Pages report (watch "Not found (404)", "Page with redirect", "Crawled – not indexed"), Performance clicks/impressions vs the same weekdays before.
- Crawl Stats: response time should drop from ~5 s to < 300 ms.
- Core Web Vitals report (field data updates over 28 days).
- Vercel logs: any 404 with referrers → add a redirect.
- Expect: some ranking jitter in days 1–10, then stable or improved. A drop > 20% on a priority URL after 14 days → diff that URL's HTML against `baseline/live.json`.

## F. Phase 2 (after week 6, one batch at a time, monitor between batches)
1. Re-point legacy redirects that currently go to `/` (see SEO-AUDIT §2) to relevant pages.
2. Shorten the 19 truncated titles.
3. Location-page quality pass: unique local proof (clients, case studies) per city; consolidate any thin duplicates with 301s.
4. Add a `/locations/` hub, `/work/` filtering, and author pages (E-E-A-T) as new URLs.
5. Content refresh of the top 20 posts, plus the internal-linking pass.
6. Optional headless CMS (Sanity/Payload) so the team edits without code.
