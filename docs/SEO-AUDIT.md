# SEO audit: magicmotionstudio.com (captured 28 Oct 2026)

Captured live through the owner's logged-in browser session (public HTML + WP REST + Redirection plugin).
Re-run `npm run seo:baseline` for the authoritative, complete snapshot.

## 1. Inventory: what must exist on the new site

| Source | Count | Notes |
|---|---|---|
| Pages (`page-sitemap.xml`) | 67 (66 via REST) | Includes `/404-2/`, a junk page that returns 404 but is listed as indexable. **Remove from sitemap.** |
| Posts (`post-sitemap.xml`) | 87 | Root-level permalinks `/%postname%/` |
| `/2d-animation-services-in-{city}/` | 12 | LA, SF, Miami, Chicago, New York, Austin, Canberra, Sydney, Brisbane, Adelaide, Melbourne, Perth. **Live, 200, indexable, 4.5k–6.7k words each, linked from the footer, but NOT in any sitemap.** Migrate them and add them to the sitemap. |
| Local SEO | `/local-sitemap.xml`, `/locations.kml` | Rank Math Local SEO. Port both. |
| Blog index | `/blogs/` (index), `/blogs/page/N/` (follow, noindex) | Keep the same robots behavior. |
| Category archives | `/category/anime/` (20), `/category/explainer/` (68), `/category/uncategorized/` (59) | Indexable today. Keep the 3 with posts. The 10 empty categories (`266`, `adaptation`, `animation`, `blog`, `games`, `manga`, `news`, `popular`, `reviews`, `watch`) get no page; `/category/animation/` already 301s to `/`. |
| Tags | 7 tags, 0 posts each | `/tag/*/` returns 404 live. Keep it that way. |
| Feed | `/feed/` | Keep as RSS. (Disallowed in robots.txt, so it doesn't matter for ranking.) |
| Date archives | `/2026/` etc. | Live 301s to `/`. Replicate. |
| Search | `/?s=` | `follow, noindex`. Replicate or drop (disallowed in robots.txt). |
| Media | `/wp-content/uploads/**` | Keep identical paths (image search + backlinks). |

## 2. Redirects (Redirection plugin)

- 853 rules, **509 unique sources**, all 301, all plain URL matches (no regex).
- Heavy duplication: the same rules exist 2–3× with both relative and absolute targets. Dedupe.
- Highest-traffic legacy URLs (by hits): `/a-beginners-guide-to-2d-animation-with-magic-motion-studio/` (562),
  `/author/usman/` (334), `/shop/` (329), `/pricing/` (328), `/top-animation-services-for-your-business/` (266),
  `/comments/feed/` (226), `/category/animation/` (193), `/portfolio/` (160),
  `/animated-explainer-video-services-in-{city}/` variants (~130 each).
- **Chains:** about 51 rules point to `/animated-explainer-video-services-in-{city}-{st}/`, which redirect again (observed
  final target: `/explainer-video-production/`). Flatten to one hop.
- A placeholder rule `/Old URL → New URL` exists. Delete it.
- Rank Math's own redirection module is empty.

**Opportunity (Phase 2, discuss with owner):** many high-hit legacy URLs 301 to `/` (homepage). Google often treats
redirect-to-home as a soft 404. Pointing them to the closest relevant page recovers that equity, e.g.
`/pricing/` → `/explainer-video-pricing/` and `/a-beginners-guide-to-2d-animation…/` → `/2d-animation-studio/`.
**Do not change these at launch.** Change them after launch, one batch at a time, and monitor.

## 3. Defects to fix during migration (whitelisted parity exceptions)

| # | Issue | Fix |
|---|---|---|
| D1 | **Conflicting Organization schema**: the homepage has ~16 JSON-LD blocks. 105 of the 154 crawled URLs define Organization/LocalBusiness more than once, with different logo URLs (`/wp-content/uploads/mms-logo.png` vs `/2020/06/Magicmotionstudiologo.png`) and duplicate `WebSite` entities. | One global `@graph` with a single `#organization` and `#website`. Page schema references them by `@id`. Keep all page-level Service/FAQPage/VideoObject/Article data. |
| D2 | Posts with no H1 or 2 H1s: `/motion-graphics-vs-animation/`, `/2d-animation-vs-motion-graphics/`, `/explainer-video-cost-usa/`, `/explainer-video-cost-australia/`, `/2d-animation-vs-3d-animation/`, `/2d-animation-cost/` (0 H1); `/saas-onboarding-vs-explainer-video/` (2 H1). | Exactly one H1 = the post title as shown live. |
| D3 | `/404-2/` is in the sitemap and marked `index`. | Drop it. |
| D4 | 12 `2d-animation-services-in-*` pages are missing from the sitemap. | Add them to `page-sitemap.xml`. |
| D5 | Internal links pointing at redirects or non-sitemap URLs: `/pricing/`, `/author/usman/`, `/author/magicmotionstudio-com/`, `/blog/explainer-video-cost-australia/`, `/blog/explainer-video-cost-usa/`, `/explainer-videos-for-pitch-decks/`, `/how-to-use-explainer-video-on-a-landing-page/`, `/animated-real-estate-video-vs-property-walkthrough/`, `/motion-graphics/`, `/explainer-video/`, `/2d-animation/`, `/anime-animation/`, `/vtuber-animation-studio/`. | The importer resolves each one live. If it redirects, rewrite the link to the final URL. If it's a 404, report it to the owner (it may be an unpublished post) and remove the link. |
| D6 | 19 titles > 65 chars (truncated in SERPs). | **Do not change at launch.** List them for Phase 2. |
| D7 | 5.2 s TTFB, 85 scripts, 116 requests, 1.4 MB on the homepage. | Static generation + no plugins = fixed by design. |
| D8 | Location pages embed `<title>Animation Studio chicago - Preview</title>` and `Cache-Control: no-store` meta **inside the body** (pasted HTML preview). | Strip during import. |

## 4. Current tech surface (active plugins → replacement)

| Plugin | Purpose | Next.js replacement |
|---|---|---|
| Elementor + Pro, ThemeREX Addons, theme "otaku", Slider Revolution | Layout | Design system |
| Rank Math SEO + PRO | Meta, schema, sitemaps, Local SEO | `lib/seo.ts`, `lib/schema.ts`, sitemap routes, KML route |
| Redirection | 301s | `content/redirects.json` |
| LiteSpeed Cache, MMS Performance, Hostinger tools | Speed | Static + CDN |
| Gravity Forms, WPForms Lite, custom `mms_*` form, WP Mail SMTP | Leads | `/api/contact` + Resend |
| EMC Calendly | Booking | Calendly link/popup |
| Site Kit by Google | GA/GSC | GA4 via `@next/third-parties`; GSC is DNS-verified (keep the TXT record) |
| Cookie Information | Consent | Custom Consent Mode v2 banner |
| OptinMonster, Trustpilot, Smash Balloon Instagram, The Events Calendar | Marketing widgets | Ask the owner. Default: Trustpilot as a static badge + review schema only if genuine, drop the rest |
| IP2Location Country Blocker | Geo-blocking | **Ask the owner.** Never block Googlebot/Bingbot |
| Wordfence, Code Snippets, Duplicate Page, Search & Replace, All-in-One Migration | Ops | Not needed. **Check Code Snippets for any head/redirect/schema snippets before decommissioning.** |

## 5. What the live site does well (keep)

- Clean root-level slugs, one canonical per page, all self-referencing, no canonical mismatches found.
- Every crawled page has a meta description.
- Strong topical clusters: services × industries × cities, 87 supporting posts with "Quick Answer" blocks (AEO-friendly).
- `robots.txt` explicitly welcomes AI crawlers. Keep this.
- VideoObject + FAQPage schema on key pages.

## 6. Google Search Console findings (16 months to 25 Oct 2026)

**Totals:** 1,977 clicks · 283K impressions · 658 URLs with data · avg position ~15. Clicks are trending up
(last 3 months ≈ 1.17K). 143 pages indexed, 296 not indexed. **No manual actions, no security issues.**

### 6.1 Where the traffic is
- 141 live sitemap URLs carry **91% of clicks** (1,794). Protect these first: `baseline/gsc-pages.csv` = priority list.
- Top pages: `/` (728 clicks), `/how-much-does-anime-animation-cost/` (190 clicks, **53K impr, pos 6.2, CTR 0.4%**),
  `/what-software-do-anime-studios-use/` (110), `/2d-animation-styles/` (96), `/2d-animation-studio/` (51 clicks, **24K impr, pos 29.8**),
  `/anime-animation-studio/` (47), `/animation-video-cost/` (43), `/best-explainer-video-examples-2026/` (41),
  `/how-long-does-anime-animation-take/` (38, 15K impr, CTR 0.3%), `/frame-by-frame-anime-animation/` (37), `/3d-animation/` (30, 9.6K impr, pos 39).
- Queries: mostly brand ("magic motion studio" 207 clicks, pos 1.8). Non-brand opportunities with real demand and weak positions:
  "3d animation studio" (2.7K impr, pos 43), "2d animation studio" (2.6K, pos 27), "explainer video cost" (1K, pos 13),
  "2d animation studios" (859, pos 29), "startup explainer video" (461, pos 8.6), "explainer video prices" (371, pos 18),
  "2d animation styles" cluster (pos ~8). **The money pages rank on page 2–4. That is the #1 growth lever (see §8).**

### 6.2 Legacy URLs still earning traffic (418 URLs → 175 clicks, 17K impressions)
| Pattern | URLs | Today redirects to | Problem | New target (at launch) |
|---|---|---|---|---|
| `/anime-animation-services-in-{city}/` | 96 | `/2d-animation-studio/` | **Intent mismatch** (anime searcher lands on 2D page); 72 clicks | Matching `/anime-animation-studio-{city}/` if it exists (LA, SF, Chicago, NY, Seattle, Texas cities → `-texas/`), else `/anime-animation-studio/` |
| `/animated-explainer-video-services-in-{city}-{st}/`, `/animated-explainer-videos/*` | 258 | `/explainer-video-production/` (some via 2 hops) | Chains; generic target | Matching `/explainer-video-production-{city}/` (LA, SF, Miami, Chicago, NY, Austin), else `/explainer-video-production/`. Single hop. |
| `/explainer-video-services-in-{city}/` | 58 | `/explainer-video-production/` | Same | Same rule |
| `/animation/` | 1 | `/2d-animation-studio/` | 76 clicks, 8K impr, **includes the "vizebet" spam traffic** (see §7) | Keep |
| Redirects to `/` | 11 | `/` | Soft-404 risk | `/anime/` (722 impr) → `/anime-animation-studio/`; `/pricing/` → `/explainer-video-pricing/`; `/a-beginners-guide-to-2d-animation…/` → `/2d-animation-studio/`; `/nft/` → `/anime-animation-studio/`; `/team/*` → `/about-us/`; WooCommerce `/shop/`, `/product/*`, `/product-category/*` → **410 Gone** |

404s with impressions → add 301s: `/how-explainer-videos-improve-customer-education/`, `/ai-explainer-video/` → `/explainer-video-production/`;
`/animation-cost-guide/`, `/animation-cost-per-minute/`, `/animating-cost` → `/animation-video-cost/`; `/service-areas-us/` → `/explainer-video-production/`;
`/anime-v-cartoon-animation/`, `/anime-vs-cartoon-animation-every-key-difference-explained` → `/anime-vs-cartoon-animation/`;
`/how-how-much-does-anime-animation-cost/` → `/how-much-does-anime-animation-cost/`; `/magicmotionstudio.com/*` (malformed relative links) → strip prefix.
WP junk (`/services/*`, `/layouts/*`, `/events/*`, `/wp-content/plugins/*`, `*/feed/` of posts) → 410.
Note: the browser crawl hit false 404s from Wordfence rate-limiting. The importer must re-verify each status slowly.

### 6.3 Indexing problems
- **`/animation-studio-new-york/` is "Crawled – currently not indexed"**, and these sitemap URLs have *zero* GSC data:
  `/animation-studio-san-francisco/`, `/animation-studio-philadelphia/`, `/animation-studio-austin/`, `/explainer-video-company-in-new-york/`,
  `/explainer-video-company-in-san-francisco/`, `/investor-relations-video/`, `/residential-vs-commercial-real-estate-video/`,
  `/homes-by-westbay-real-estate-explainer-video/`, two `2d-animation-services-in-*` pages.
  Google sees ~50 city pages with near-identical structure as low value. → §8 location-page plan.
- 254 "Page with redirect" (fine, legacy), 13 real 404s, 2 redirect errors (loops), 19 crawled-not-indexed (mostly feeds/junk).
- **Core Web Vitals: 75 URLs "Poor" on mobile AND desktop, 0 "Good".** The rebuild fixes this.
- **Videos: 0 indexed out of 40; 68 invalid VideoObject items.** Fix: each VideoObject needs `name`, `description`,
  `thumbnailUrl` (real, crawlable image), `uploadDate` (ISO 8601 with timezone), `embedUrl`/`contentUrl`, `duration`.
  Only mark up videos actually visible on that page. Give the reel/case studies dedicated watch pages where the video is the main content.
- Review snippets: 10 valid. Self-serving `AggregateRating` on the Organization/LocalBusiness is not eligible and risky. Use Review markup only for case-study pages with a genuine, visible review.

## 7. Security / spam alert: "vizebet" (fix before launch)

- **39,656 external links point to the homepage**, almost all from Turkish news/spam domains (top 5: haberala.com.tr 586,
  haberdiken.com 568, haberyer.com.tr 565, haberprogram.com.tr 504, haberevim.com.tr 473). **Top anchor text: "vizebet"** (an illegal betting brand).
- The site ranks for "vizebet", "vizebet giriş" etc. (50 clicks, 6.5K impressions) on `/animation/`.
- No manual action and no security issue are flagged, and the public HTML is clean today. This looks like a spam link network
  pointed at the domain (negative SEO or historic hack), or content cloaked for Googlebot in the past.
- **Actions:**
  1. GSC → URL Inspection → "Test live URL" for `/` and `/animation/`. View the crawled HTML and search it for "vizebet" or hidden links.
  2. Wordfence → full scan (core + plugin/theme file integrity). Check **Code Snippets**, `wp_options` (siteurl/home, autoloaded options), mu-plugins and `.htaccess` for injected redirects/links. Rotate admin + hosting + DB passwords, enable 2FA.
  3. GSC → Links → Top linking sites → **Export** the full list → build `disavow.txt` with `domain:` lines for every spam/betting/Turkish news-farm domain (do NOT disavow genuine directories/clients) → upload at the Disavow Links tool.
  4. Keep the new site free of any outbound betting links. Monitor "vizebet" impressions monthly.

## 8. Content and trust fixes (found on page review)

| # | Issue | Fix | When |
|---|---|---|---|
| C1 | Carousels render every card twice in HTML (stats, differentiators): duplicate text in Google's view | Importer dedupes cloned slides | Launch |
| C2 | Stray text nodes (e.g. a lone "s"), pasted `<title>`/`no-store` meta inside body | Strip | Launch |
| C3 | British spellings on a USA-targeted site (recognise, colouring, visualisation, Help Centre) | Convert to US English in UI + copy | Launch (tiny text diffs, whitelisted) |
| C4 | A second testimonial set (e.g. "James L., Co-Founder and CEO, SaaS Platform (New York)") has no company names and links to "Read full review" | **Owner must confirm each is a real client with permission.** If not verifiable, remove. The FTC's 2024 rule on fake reviews and testimonials carries civil penalties in the US | Launch |
| C5 | Claims like "one of the only US-based studios", "Is Magic Motion Studio based in New York?", "100% client satisfaction", "144% conversion", "68% retention" | Every claim must be literally true and sourced (link the study). Describe the team's real location honestly ("US-time-zone team", "serving US clients since …") | Launch |
| C5c | The "2d-cinematic-animation-fantasy-epic-scene" still contains internet meme characters (e.g. Pepe the Frog), which are copyrighted characters | Remove it from the site and never use it in the new build | Launch |
| C5b | The homepage marquee uses stills named after other studios' shows (`bobs-burgers-…`, `king-of-the-hill-…`, `solar-opposites-hulu-…`, `mulligan-netflix-…`, `royal-crackers-…`, `praise-petey-…`) | **Owner must confirm** the studio actually worked on each production and may show it (credit the studio and network). Otherwise remove: copyright and false-endorsement risk, and the file names/alt text target those brands. Never use them in ads, hero or OG images | Launch |
| C6 | ~50 near-template city pages (several unindexed) | Phase 2: give each city real local proof (US clients there, local case study, local industries, a quote from a local client), or consolidate the weakest into the national page with 301s | Phase 2 |
| C7 | Money pages on page 2–4 (`/2d-animation-studio/` pos 30, `/3d-animation/` pos 39, `/saas-explainer-video/` pos 29, `/explainer-video-pricing/` pos 19) | Phase 2: strengthen with original work samples per page, case studies, comparison tables, internal links from the 87 posts, plus digital PR / genuine US backlinks | Phase 2 |
| C8 | High-impression, low-CTR posts (`/how-much-does-anime-animation-cost/` 53K impr at 0.4%, `/how-long-does-anime-animation-take/` 15K at 0.3%) | Phase 2: test new title + meta description (price/number in title, year), add FAQ + table so the snippet answers the query | Phase 2 batch 1 (fast win) |

## 9. Search Console checklist (owner to export)

Performance → Search results → last 16 months → Export → save as `baseline/gsc-pages.csv` and `baseline/gsc-queries.csv`.
Also export: Pages (indexing) report, Links → Top linked pages (external). Any URL with clicks or external links
that isn't in the inventory above must be added to the redirect map before cutover.
