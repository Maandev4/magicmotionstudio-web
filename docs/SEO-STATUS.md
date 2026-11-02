# SEO status (tracks docs/SEO-MASTER.md)

Updated at the end of every phase. Status: ✅ done + enforced · 🟡 in progress · ⬜ not started · 🔒 blocked on owner.
Launch requires every **L** row ✅ and owner sign-off. Last update: 2026-11-02, end of Phase 2+3.

## 1. Technical (CC)

| # | Item | Gate | Status | Evidence / enforcement |
|---|---|---|---|---|
| T1 | Every baseline URL → 200 / one-hop 301 / approved 410; no chains, 302s; trailing slash; lowercase | L | ✅ | `npm run redirects:check` in CI: 192 served · 502 single-hop 301 · 396 410 · 0 failures. `proxy.ts` 301s slash + case |
| T2 | Real 404 (status 404, links to money pages); 410 for approved junk | L | 🟡 | 410 done (`proxy.ts`). Designed 404 page in Phase 4 |
| T3 | One absolute self-canonical; none to redirected/noindex URLs; pagination noindex,follow | L | 🟡 | Live canonicals imported per page; CI check + `generateMetadata` in Phase 5 |
| T4 | robots.txt per SITE_ENV; staging/previews noindex + auth; prod never noindex | L | ✅ | `app/robots.txt/route.ts`, `proxy.ts`; curl-tested both modes. CI header test in Phase 5 |
| T5 | XML sitemaps (index, pages, posts, case studies, video, images): only 200 + indexable + canonical; lastmod | L | ⬜ | Phase 5. CI check planned: sitemap URLs ⊆ served 200 indexable canonical |
| T6 | Static HTML for all content; real `<a href>` links | L | 🟡 | SSG by design; verified per template in Phase 4 |
| T7 | CWV mobile: LCP < 2.0s, INP < 200ms, CLS < 0.05; TTFB < 200ms; JS < 100KB | L | ⬜ | Lighthouse CI budgets in Phase 4/6 |
| T8 | Structured data valid: one Organization `@id`, WebSite, BreadcrumbList, Service+Offer (no anime/3D prices), FAQPage visible only, BlogPosting+Person, VideoObject, CreativeWork; no self-serving ratings | L | ⬜ | Live JSON-LD imported (`schemaLive`). `schema:check` in Phase 5 |
| T9 | `<html lang="en-US">`, og:locale en_US | L | 🟡 | `lang` done in layout; og:locale in Phase 5 |
| T10 | OG + Twitter cards everywhere (generated OG images) | L | ⬜ | Phase 5 |
| T11 | WCAG 2.2 AA; alt text on all images; captions; labeled forms | L | 🟡 | Content images: 0 missing alt (validator rejects empty alt; 18 YouTube thumbnails fixed). Header/footer images rebuilt in Phase 4. axe in CI Phase 4 |
| T12 | Security headers; no mixed content; no outbound spam | L | 🟡 | Importer + validator fail on betting terms / hidden outbound links (none found). Headers in Phase 5 |
| T13 | Production 404 logging, weekly review | P | ⬜ | Integration step 8.7 |
| T14 | GSC DNS verification survives; Bing WMT; IndexNow | L | 🔒 | OWNER at launch (see OWNER-INPUT) |

## 2. On-page (CC builds, OWNER approves top-20)

| # | Item | Gate | Status | Evidence |
|---|---|---|---|---|
| O1 | Keyword map, one primary per URL, cannibalization resolved | L | 🟡 | `content/keyword-map.csv` (`npm run keywords`). 4 real clusters found; resolutions proposed in the opportunity list, owner approval pending |
| O2 | Titles ≤ 60, metas 140–160, one H1, unique | L/P | 🟡 | Validator: one H1 enforced (error), length/uniqueness warnings (75). Live titles kept until rewrite batches (D6) |
| O3 | Answer-first intro (40–60 words) | P | ⬜ | Rewrite batches after approval |
| O4 | Money-page upgrades (video, price anchor, included, timeline, comparison, 8–12 FAQs, byline) | L/P | ⬜ | Phase 4 templates + 4b content |
| O5 | Content depth ≥ top-3 US competitors | P | ⬜ | `content/competitors/*.md` before each rewrite |
| O6 | Internal links: hub-and-spoke, ≤ 3 clicks, no orphans, no links to redirects | L | 🟡 | ~200 links to redirects/404s: map ready (`content/redirects.json`); rewrite to final URL in Phase 4 render + CI "no links to redirects / no orphans" |
| O7 | Image filenames, alt, captions, image sitemap | L | 🟡 | Alt ✅; image sitemap Phase 5 |
| O8 | CTR rewrites (batch 1 after launch) | P | ⬜ | Starts with `/how-much-does-anime-animation-cost/`, `/how-long-does-anime-animation-take/` |
| O9 | Visible "Updated" date on posts + pricing | L | ⬜ | Phase 4 post/pricing templates (WP `modified`) |
| O10 | US localization (USD, US spelling, ET/PT, US phone) | L | 🟡 | `en-US` done; C3 spelling pass Phase 4; phone 🔒 owner |

## 3. E-E-A-T (OWNER provides, CC builds)

| # | Item | Gate | Status | Evidence |
|---|---|---|---|---|
| E1 | About + team bios/photos; `/team/{name}/` with Person schema | L | 🔒 | OWNER-INPUT #10 |
| E2 | Real logos/testimonials/case studies only, with permission | L | 🔒 | INVENTORY.md; nothing client-named published by default |
| E3 | Contact: US phone, email, hours, real address only; privacy, terms, accessibility statement | L | 🔒 | Phone/hours placeholders; accessibility statement page Phase 4 |
| E4 | Third-party IP removed (C5b/C5c) | L | 🟡 | TV-show stills + meme clip excluded by default; owner confirmation pending |
| E5 | Every statistic sourced; no unverifiable claims | L | 🔒 | C5 claims list in OWNER-INPUT #2 |

## 4. AEO (CC)

| # | Item | Gate | Status |
|---|---|---|---|
| A1 | 40–60 word answer per money page/post | P | ⬜ |
| A2 | Question-shaped H2s from PAA/GSC with direct answers | P | ⬜ |
| A3 | Pricing/comparison tables in real `<table>` | L | ⬜ Phase 4 |
| A4 | Visible FAQ + FAQPage schema; process as `<ol>` | L | 🟡 81 FAQ sections + 23 steps detected in import |
| A5 | Short quotable definitions | P | ⬜ |

## 5. GEO (CC + OWNER)

| # | Item | Gate | Status |
|---|---|---|---|
| G1 | AI crawlers allowed in robots.txt | L | ✅ live file verbatim (`content/robots.production.txt`) |
| G2 | `/llms.txt` + `/llms-full.txt` | L | ⬜ Phase 5 (live `/llms.txt` exists on the server; port + update) |
| G3 | Entity consistency (name, logo, sameAs) | L | ⬜ Phase 5 global `@graph` |
| G4 | Citable "facts" block per money page | P | ⬜ |
| G5 | Mentions on Clutch/G2/Reddit/YouTube | P | 🔒 OWNER |
| G6 | Bing indexation + IndexNow | L | 🔒 OWNER at launch |
| G7 | Monthly 20-prompt AI citation tracking (`docs/geo-tracking.md`) | P | ⬜ |

## 6. Local / US

| # | Item | Gate | Status |
|---|---|---|---|
| U1 | Google Business Profile only with a real US address | P | 🔒 OWNER-INPUT #21 |
| U2 | City pages: unique local proof; local schema only if real location | P | ⬜ |
| U3 | NAP consistent | L | 🔒 depends on phone/address |

## 7. Off-page (OWNER, P)

| # | Item | Status |
|---|---|---|
| X1 | Disavow (Group A + B minus keep list) | 🔒 Draft ready: `baseline/disavow-draft.txt` (429) |
| X2 | Directory/review profiles (Clutch first) | 🔒 |
| X3 | Review-request engine after each delivery | ⬜ Template email to draft |
| X4 | Digital PR, partnerships, link reclamation | ⬜ |

## 8. Measurement + launch gates

| # | Item | Gate | Status |
|---|---|---|---|
| M1 | GA4 + Consent Mode v2, conversions; Clarity; Speed Insights | L | ⬜ Integration 8.4 (GA4 ID 🔒) |
| M2 | GSC + Bing dashboards; weekly US position tracking | P | ⬜ |
| M3 | SEO parity = 0 unapproved diffs | L | 🟡 Import parity 153/153 ≥ 98%; runtime `seo:parity` in Phase 6 |
| M4 | Lighthouse mobile Perf ≥ 95, SEO 100, A11y ≥ 95, BP 100 every template | L | ⬜ |
| M5 | Rich Results valid | L | ⬜ |
| M6 | Owner sign-off | L | 🔒 |

## Security note (from the Phase 2 spam check, 2026-11-02)
Site content is clean (core checksums OK, DB/options clean, no cloaking). Hosting account shows signs of an earlier compromise
(`ALFA_DATA/` on 3 sites, probe file `345461/1.txt`). See the Phase 2 report and OWNER-INPUT #22–24.
