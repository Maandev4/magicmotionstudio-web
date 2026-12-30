# Magic Motion Studio: WordPress → Next.js migration

## DESIGN LOCK (owner, 2026-12-01)
- **`/explainer-video-production/` is the locked design reference** for the whole site.
- **Every page must match `docs/DESIGN-LOCK.md`** (section order, backgrounds, components, widths, spacing, headings, buttons, 390px behaviour).
- **The reference page and its components must not be changed without explicit owner approval.** `npm run gates` includes `design-lock`, a pixel diff of the reference page at 1440 and 390 against `baseline/design-lock/`; it fails on any change. Re-baseline (`npm run design-lock -- <base> --update`) only after written owner approval.

You are rebuilding https://magicmotionstudio.com (WordPress + Elementor + Rank Math, theme "otaku")
as a Next.js site. The owner's two non-negotiables:

1. **Zero SEO loss.** Every ranking URL keeps its exact path, title, meta description, canonical,
   H1/H2/H3 text, body copy, internal links, images (same paths + alt text) and structured data.
2. **Best-in-class premium, minimal studio design** and top-tier performance (Core Web Vitals green on mobile).
3. **Every page converts.** Primary market is the **USA**. Every template is a sales page: proof, pricing anchor,
   objection handling, and a quote form. See `docs/CONVERSION.md`.

Read these before writing code:
- `docs/SEO-AUDIT.md`: what exists today, what's broken, what must be preserved, and the GSC findings
- `docs/DESIGN.md`: design system and page templates
- `docs/CONVERSION.md`: page anatomy, forms, pricing, trust, tracking (USA-first)
- `docs/SEO-MASTER.md`: the full technical / on-page / E-E-A-T / AEO / GEO / local / off-page checklist with launch gates. Track it in docs/SEO-STATUS.md
- `docs/mockups/`: the approved design files (`Main.dc.html` = homepage spec); read its README
- `docs/DEPLOYMENT.md`: GitHub + Vercel, push-to-deploy, one-file-per-page, CI checks that block SEO-breaking changes (set this up in Phase 1)
- `docs/CONTENT-STRATEGY.md`: keyword-preservation contract, explainer + anime topical map, case studies, video hosting/SEO, CDPH/government positioning
- `docs/LAUNCH-RUNBOOK.md`: staging and cutover procedure

**How "zero SEO loss" and "improve everything" fit together:**
- *At launch (safe):* new design; **added** conversion components around the existing copy (CTA bands, proof strips,
  quote forms, sticky mobile CTA, trust badges, related work); every defect in SEO-AUDIT §3 fixed; speed; schema;
  internal links; `en-US` localization; **copy/title rewrites on pages outside GSC's top 20 by clicks**, all following
  the keyword-preservation contract (`docs/CONTENT-STRATEGY.md` §1); new pages and case studies.
- *After launch (measured, in batches of 5 with 14-day monitoring):* rewrites of the top-20 traffic pages,
  consolidation of weak city pages. Any page that drops > 3 positions for its primary query gets reviewed and partially reverted.

---

## Golden rules (never break these)

1. **URLs are frozen.** Same path, lowercase, **with trailing slash** (`trailingSlash: true`).
   No new slugs for existing content. No "cleanup" renames.
2. **Content may be improved, but never at the cost of rankings.** The owner has authorized rewriting any text on any
   page to fix SEO/conversion issues and to win the "explainer video" and "anime animation" markets. Every rewrite follows the
   **keyword-preservation contract** in `docs/CONTENT-STRATEGY.md` §1. Import everything verbatim first (that is the parity
   baseline), then apply rewrites as tracked, reversible diffs. Top-20 traffic pages are rewritten in batches of 5 with 14-day monitoring.
3. **Head parity.** `<title>`, meta description, canonical, robots and OG/Twitter tags must match the live
   site byte-for-byte unless `docs/SEO-AUDIT.md` lists that item as a defect to fix.
4. **Every old URL resolves.** Each URL in the live sitemaps, each Redirection-plugin source, each
   indexable archive and each `/wp-content/uploads/...` file must return 200 or a single-hop 301 to its final target.
   No redirect chains, no 302s, no soft 404s.
5. **Staging must never be indexed.** Staging sends `X-Robots-Tag: noindex, nofollow`, serves a
   `Disallow: /` robots.txt, and sits behind basic auth. Production must do none of these.
   This is controlled ONLY by `SITE_ENV=production|staging`.
6. **Never write to WordPress.** WordPress stays read-only until cutover. Use the REST API with an
   Application Password from `.env.local`. Never print or commit secrets.
7. **Prove it with tests.** Nothing is "done" until `npm run seo:parity` passes against staging (see below).

---

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js (latest stable, App Router, TypeScript strict), React Server Components, **fully static** (SSG) |
| Styling | Tailwind CSS v4 + CSS variables from `docs/DESIGN.md`. No UI kit. |
| Motion | CSS + `motion` (Framer Motion) only where needed; respect `prefers-reduced-motion` |
| Fonts | `next/font` self-hosted (see DESIGN.md); no Google Fonts network request |
| Images | `next/image` with local files under `public/wp-content/uploads/...` (same paths as WP) |
| Video | YouTube via facade (`lite-youtube` pattern: poster first, iframe on click). Self-hosted reels → Mux or Bunny Stream later |
| Content | Imported JSON/MDX in `content/` (git-tracked). Optional later: Sanity/Payload |
| Forms | Route handler `app/api/contact/route.ts` → Resend email + optional webhook. Honeypot, 3s minimum fill time, 3 submissions per IP per hour (`lib/leadForm.ts`) |
| Analytics | GA4 via `@next/third-parties` (ID `GT-MRMRHF57` today, confirm the GA4 Measurement ID), loaded after consent |
| Consent | Lightweight custom banner (Consent Mode v2), replacing the "Cookie Information" plugin |
| Booking | Calendly link `https://calendly.com/masoodusman04/30min` (link out; popup lazy-loaded on click only) |
| Hosting | Vercel (staging = preview/branch deployment on `staging.magicmotionstudio.com`) |

---

## Project structure

```
app/
  layout.tsx                  # html lang="en", fonts, Header, Footer, global JSON-LD (Organization + WebSite)
  page.tsx                    # Home (bespoke design, copy from content/pages/home.json)
  [...slug]/page.tsx          # All imported pages + posts (resolved via content index)
  blogs/page.tsx              # Blog index (page 1, indexable)
  blogs/page/[n]/page.tsx     # Paginated, robots "follow, noindex" (matches live)
  category/[cat]/page.tsx     # Category archives that exist live (anime, explainer, uncategorized)
  contact/…                   # can be an imported page + form component
  not-found.tsx               # Designed 404 (real 404 status)
  sitemap_index.xml/route.ts  # + post-sitemap.xml, page-sitemap.xml, local-sitemap.xml (same URLs as Rank Math)
  robots.txt/route.ts         # production = copy of live robots.txt (AI bots allowed); staging = Disallow all
  feed/route.ts               # RSS 2.0 (live has /feed/)
  locations.kml/route.ts      # port the live KML (Rank Math Local SEO)
  api/contact/route.ts
components/                   # design system + section blocks (see DESIGN.md)
content/
  pages/*.json  posts/*.json  # one file per URL (see schema below)
  redirects.json              # resolved single-hop map
  site.json                   # nav, footer, socials, contact, org data
lib/ content.ts seo.ts schema.ts
scripts/
  import-wp.ts                # WordPress → content/
  download-media.ts           # uploads → public/wp-content/uploads/
  build-redirects.ts          # Redirection plugin → content/redirects.json (chains flattened)
  seo-baseline.ts             # crawl LIVE → baseline/live.json
  seo-parity.ts               # crawl STAGING → compare with baseline, non-zero exit on any diff
middleware.ts                 # staging basic auth + X-Robots-Tag; legacy redirect lookup
```

---

## Phase 0: Tooling (set up before Phase 1)

1. **Frontend design plugin:** check the Claude Code plugin marketplace for Anthropic's `frontend-design` plugin and install it.
   Use it for every UI task. Our docs/DESIGN.md and docs/mockups/ still take priority over its defaults.
2. **Playwright MCP:** install and configure the Playwright MCP server so you can open pages in a real browser, take screenshots
   at 375px and 1440px, and visually review your own work against docs/mockups/ after every UI change.
3. **shadcn/ui:** use it only for accessible primitives (dialog, dropdown/mega-menu, accordion, tabs, sheet, tooltip, form fields).
   Restyle everything to our tokens; no default shadcn look anywhere.
4. If any of these is unavailable, tell the owner and continue with the closest alternative (plain Playwright scripts, Radix primitives).

## Phase 1: Baseline (do this first, before any design work)

`scripts/seo-baseline.ts` crawls production and saves `baseline/live.json`. For every URL it records:
status, final URL, `<title>`, meta description, canonical, robots meta, `X-Robots-Tag`, OG/Twitter tags,
hreflang, every H1–H3 (text + order), visible word count, every internal link (href + anchor), every image
(src + alt), and every JSON-LD block (raw + `@type` list).

URL sources (union, dedupe):
- `/sitemap_index.xml` → `post-sitemap.xml`, `page-sitemap.xml`, `local-sitemap.xml`
- The 12 `/2d-animation-services-in-{city}/` pages, which are **live, indexable, ~5–6k words, and missing from the sitemap**.
  Find their post type via `/wp-json/wp/v2/types` and import them all
- Every internal link discovered while crawling (one level of discovery)
- `/blogs/page/N/`, `/category/{anime,explainer,uncategorized}/`, `/feed/`, `/locations.kml`
- All Redirection sources (see Phase 3)
- If present: `baseline/gsc-pages.csv` (Search Console export). These URLs are **priority**; parity must be perfect

Crawl politely: Wordfence is active, so use concurrency ≤ 3 with ~300 ms between requests and a real UA.
Retry on network errors. (A fast parallel crawl from the browser hit dozens of "Failed to fetch".)

## Phase 2: Content import

`scripts/import-wp.ts` (env: `WP_URL`, `WP_USER`, `WP_APP_PASSWORD`):

1. List everything via REST (`context=edit`, paginate `per_page=100`): pages, posts, every custom post type
   that is publicly queryable, categories, tags, media. Record id, slug, **full path from `link`**, parent,
   status, date, modified, author, featured_media, categories.
2. For each published URL, fetch the **rendered public HTML** (it is the source of truth for what Google sees).
3. Extract the head: title, description, canonical, robots, OG/Twitter, JSON-LD.
4. Extract the body. The pages are built from Elementor **"HTML" widgets** containing hand-written sections
   (classes like `mms-hero`, `a2d_hero`, `bl-wrap`). Inside `article.post_item_single`:
   - Concatenate the `[data-widget_type="html.default"]` widgets in order.
   - Drop: site header/footer copies (`footer.mms_ft`), `<meta>`, `<title>`, `<style>`, inline `<script>`
     (but **keep** `application/ld+json` and move it to the page's `schema` array), tracking pixels,
     the empty widget fragments, theme nav, OptinMonster/Slider Revolution markup, and "Post navigation".
   - Normalize into a **section model** (see DESIGN.md → "Section blocks"): each `<section>` or H2 group
     becomes `{ kind, heading, eyebrow?, intro?, items?, media?, cta?, faq? }`.
     Detect `kind`: hero (contains H1), card-grid (H2 + ≥3 H3 siblings), steps (ordered process), faq
     (Q/A pairs or FAQPage schema), testimonials, pricing, logos/marquee, gallery/portfolio, form, cta, prose.
     Anything unrecognized → `prose` with sanitized HTML (never lose text).
   - Rewrite absolute links `https://magicmotionstudio.com/...` → relative `/...`.
   - Keep `<strong>`, `<em>`, links, lists, tables. Strip every class/style attribute.
5. Write `content/{pages|posts}/{slug}.json`:
   ```jsonc
   { "path": "/2d-animation-studio/", "type": "page|post|cpt", "template": "service|location|case-study|post|legal|generic",
     "seo": { "title": "...", "description": "...", "canonical": "...", "robots": "...", "og": {...} },
     "schema": [ /* page-level JSON-LD, deduped, see SEO-AUDIT §Schema */ ],
     "h1": "...", "sections": [ ... ], "date": "...", "modified": "...", "categories": [...], "featuredImage": {...} }
   ```
   Template guess by path: `animation-studio-*`, `explainer-video-production-*`, `anime-animation-studio-*`,
   `2d-animation-services-in-*` → `location`. `*-explainer-video` industry pages and service pages → `service`.
   Case studies (`bitbrawl`, `bee-bot-…`, `bitzer-ag-…`, `larry-n-leonard-…`, `dolan-…`, `educational-animation-series`,
   `homes-by-westbay-…`) → `case-study`. Posts → `post`.
6. **Text-parity self-check:** for every URL, compare the normalized visible text of the imported sections
   against the live article text. Report any URL with < 98% token overlap or any missing heading.
   Fix the extractor until this passes. This is the most important check in the whole project.

`scripts/download-media.ts`: collect every `/wp-content/uploads/...` reference (img src, srcset, OG images,
schema logos, CSS backgrounds) and download it to `public/wp-content/uploads/` at the **identical path**.
Also fetch the full media library list via REST so unreferenced but indexed images aren't lost.

## Phase 3: Redirects

The Redirection plugin holds **853 rules (509 unique sources, all 301, no regex)**. Many are duplicated, and ~51 point
to old `/animated-explainer-video-services-in-*` URLs that themselves redirect again (chains).

`scripts/build-redirects.ts`:
1. Fetch `GET /wp-json/redirection/v1/redirect?per_page=200&page=N` (app-password auth), enabled rules only.
2. Normalize sources/targets to relative paths. Drop the junk rule `/Old URL → New URL`.
3. Resolve every target to its **final** destination by following live HTTP redirects. Verify the final target
   is a 200 page in the new site. Write `content/redirects.json` (source → final, 301).
4. Add rules for WordPress-only URLs that will disappear: `/author/*/` → `/about-us/`, `/comments/feed/` → `/feed/`,
   `/?p=ID` & `/?page_id=ID` → permalink, date archives `/2026/…` → `/` (matches live), empty
   category archives and `/tag/*/` (live returns 404 for tags, so keep 404 unless a tag URL appears in GSC), `/wp-login.php` and `/wp-admin/` → 404.
5. Apply the **re-targeting rules in SEO-AUDIT §6.2** (anime city URLs → anime pages, explainer city URLs → matching
   city page, redirect-to-home fixes, WooCommerce/WP junk → 410, new 301s for 404s with impressions). Write a
   `content/redirects-changes.md` table (old target → new target) for the owner to approve before staging.
6. Emit them via `next.config` `redirects()` (≤ 1,000 entries, which is fine) or middleware map lookup. Single hop, 301 (`permanent: true` gives 308. **Use `statusCode: 301`** to match the live behavior).

Also fix the **internal links that hit redirects or missing pages** (see SEO-AUDIT §Internal links): in the new
build, link straight to the final URL.

## Phase 4: Templates and design

Build the design system and templates from `docs/DESIGN.md`. Every template renders the section model,
so all ~165 URLs get the new design automatically. The homepage, the 6 core service pages and pricing
get bespoke layouts, still using the imported copy verbatim.

## Project sources (owner's portfolio)

All projects are on the owner's Desktop in `~/Desktop/port1`, `~/Desktop/port2`, `~/Desktop/port3`.
1. **Read-only.** Never move, rename or delete anything in those folders. Copy what you need into the repo's `projects-src/`
   (git-ignored) or straight to the video CDN.
2. Inventory first: write `projects-src/INVENTORY.md`, one row per project with folder, files (video/stills/docs), duration,
   resolution, detected client/format/industry, and **what's missing** (results, quote, client approval).
3. Show the inventory to the owner and get, per project: client name OK to publish? metrics? quote + permission? category?
   Mark anything with third-party IP (TV shows, memes, other studios' characters) as **do not publish** (SEO-AUDIT C5b/C5c).
4. Only then build case studies (CONTENT-STRATEGY §4) and upload video (§5). Pick the 6 strongest (by quality and by
   relevance to explainer/anime/SaaS/healthcare/government) for the homepage results rows and hero tiles.

## Competitor gap analysis (to beat them, not just match)

Before writing new pages, pull the US SERP top 10 for each primary target ("explainer video company", "explainer video production",
"animated explainer video", "explainer video cost/pricing", "saas explainer video", "healthcare explainer video", "anime animation studio",
"anime studio for hire", "anime animation cost", "2d animation studio", "motion graphics studio", "3d animation studio", plus the top-50 GSC queries).
For each: who ranks (e.g. Yum Yum Videos, Kasra Design, Zelios, Explainify, Demo Duck, Epipheo, Wyzowl, Breadnbeyond), their page type,
word count, headings, schema, media, internal links, offers. Write `content/competitors/{keyword}.md` with the gap list, then make
our page **more useful** than the best result: answer-first intro, real price ranges, real case studies with video, comparison tables,
FAQs, expert byline, faster page. Never copy their text or design.

## Phase 4b: Case studies, video and content upgrades

- The owner will supply every project (videos, stills, client, brief, results). Build one case study per project per
  `docs/CONTENT-STRATEGY.md` §4 (ask for anything missing; never invent metrics, quotes or client names, and confirm permission for each).
- Set up video per §5: transcode to HLS + preview loops, posters, captions, `VideoObject`, `/video-sitemap.xml`.
- Write `content/briefs/*.json` from GSC, then apply the money-page upgrades (§3) and new pages in the topical map (§2),
  following the keyword-preservation contract. Log every change in `content/changes.md`.

## Phase 5: SEO layer

- `generateMetadata` reads `seo` from content → identical title/description/canonical/robots/OG.
  `metadataBase = https://magicmotionstudio.com` (production) so canonicals are absolute and point to production
  **even on staging**.
- One global JSON-LD `@graph` in the layout: `Organization` (+`ProfessionalService`) with **one** `@id`
  `https://magicmotionstudio.com/#organization`, **one** logo URL, sameAs (YouTube, Instagram, Facebook, X,
  LinkedIn), contact email; plus `WebSite` `#website`. Page schema references them by `@id` and never redefines them.
  Keep page-level `Service`, `FAQPage`, `VideoObject`, `BreadcrumbList`, `BlogPosting`/`Article`, `LocalBusiness`
  for location pages only if live has it. Validate every page with schema-dts types and the Rich Results test.
- Breadcrumbs (visual + `BreadcrumbList`) on all non-home pages.
- Sitemaps at the **same URLs as Rank Math** (`/sitemap_index.xml`, `/post-sitemap.xml`, `/page-sitemap.xml`,
  `/local-sitemap.xml`) with accurate `lastmod` from WP `modified`. Add the 12 `2d-animation-services-in-*` pages.
  Exclude `/404-2/` (it is in the live sitemap, returns 404, and must be removed). Also add `/sitemap.xml` → index.
- `robots.txt`: copy the live file (it explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Google-Extended, Applebot-Extended, etc.), update sitemap line. Add `/llms.txt` summarizing services + key URLs.
- `/blogs/page/N/` → `robots: follow, noindex` (matches live). Search results page → noindex.
- Images: explicit width/height, AVIF/WebP, `alt` preserved, LCP image `priority`.
- No client JS for content. Target: < 100 KB JS on content pages.

## Phase 6: Verification gates (all must pass before cutover)

`npm run seo:parity -- --base=https://staging.magicmotionstudio.com` (with basic-auth creds) compares against
`baseline/live.json` and fails on:
- any baseline URL not 200 (or not the expected single-hop 301)
- title / description / canonical / robots / H1 differs (except whitelisted fixes in SEO-AUDIT)
- any H2/H3 text missing, or visible-text overlap < 98%
- an internal link from live missing on the new page
- an image missing or alt text changed
- JSON-LD `@type`s missing (FAQPage, VideoObject, Service, BreadcrumbList, Article…)
- every redirect source not single-hop 301 to the expected target

Plus:
- `npm run build` with zero type errors; `next lint` clean
- Lighthouse CI (mobile) on home, 1 service, 1 location, 1 post, pricing: Performance ≥ 95, SEO = 100,
  Accessibility ≥ 95, Best Practices = 100. LCP < 2.0 s, CLS < 0.05, INP < 200 ms
- Playwright visual smoke test of every template at 375 px and 1440 px
- Contact form delivers a real email on staging

---

## Commands

```
npm run import        # import-wp + download-media + build-redirects
npm run seo:baseline  # crawl live → baseline/live.json (run once now, re-run right before cutover)
npm run seo:parity    # crawl a target and diff against the baseline
npm run dev / build / start
```

## SSH access to the WordPress server (Hostinger)

The owner has SSH configured on this machine. Use it **read-only** for the migration:
- Allowed: `rsync -av --dry-run` first, then pull `wp-content/uploads/` into `wp-export/uploads/` (originals, full quality).
- Allowed: WP-CLI reads: `wp post list`, `wp option get`, `wp redirection export`, `wp rankmath …` (read commands),
  `wp db export` to a file **outside the web root**, downloaded locally, then deleted from the server.
- Allowed: security inspection for SEO-AUDIT §7: `wp core verify-checksums`, `wp plugin verify-checksums --all`,
  grep for "vizebet", `base64_decode`, `eval(` in themes/plugins/mu-plugins, check `.htaccess`. **Report findings to the owner; do not delete or edit anything.**
- **Never** write, edit, delete, update plugins, change options, or run `wp search-replace` on the live server.
  Never restart services. Any change on the server needs the owner's explicit OK in chat.
- `wp-export/`, database dumps and anything with credentials go in `.gitignore`. Never commit them; delete the DB dump once the import is verified.

## Env (`.env.local`, never commit)

```
SITE_ENV=staging            # production on the live deploy only
SITE_URL=https://magicmotionstudio.com
WP_URL=https://magicmotionstudio.com
WP_USER=…  WP_APP_PASSWORD=…              # WP → Users → Profile → Application Passwords
STAGING_BASIC_AUTH=user:pass
RESEND_API_KEY=…  CONTACT_TO=info@magicmotionstudio.com
NEXT_PUBLIC_GA_ID=…  TURNSTILE_SITE_KEY=…  TURNSTILE_SECRET=…
```

## Launch-time fix list (approved parity exceptions)

Everything in SEO-AUDIT §3 (D1–D8), §6.2 (redirects), §6.3 (VideoObject fixes, no self-serving ratings) and §8 rows marked
"Launch" (C1–C5). The `seo:parity` script reads an allow-list `baseline/approved-diffs.json` generated from these items.
Any other diff fails the build. §8 rows marked "Phase 2" are NOT done at launch.

**Before any import:** SEO-AUDIT §7 (vizebet spam) steps 1–2 must be completed by the owner, so we never import injected content.
The importer must also fail loudly if any page contains betting/casino terms or hidden outbound links.

## Questions to ask the owner (don't guess)

- Confirm every testimonial is a real, permissioned client (SEO-AUDIT C4) and that every claim in C5 is accurate.
- Is there a US phone number / US business address we can show? (Never invent one.)

- The **IP2Location Country Blocker** plugin is active. Which countries are blocked, and should we replicate this
  (Vercel firewall / middleware)? Blocking Googlebot's regions would be catastrophic, so verify.
- OptinMonster campaigns, Trustpilot widget, Instagram feed, Events Calendar: keep, replace, or drop?
- Which form does the contact page actually use (Gravity Forms, WPForms, or the custom `mms_*` form)? Where do leads go today?
- Hosting: Vercel OK? (Hostinger currently hosts WP; DNS stays where it is.)

## Standard case studies + permission switch (2026-12-10, branch case-studies)
- Data: `content/work/<slug>.json` with `layout: "standard"`, rendered by `components/case-study/StandardCaseStudy.tsx` (Bitzer design). Facts and sources: `~/Desktop/case-study-facts.md`.
- `"approved": false` (default): page, cards, rows and links exist only in the local preview (`npm run dev:cases`, needs `CASE_STUDY_PREVIEW=1`, never with SITE_ENV=production). Production/staging: 404, not in sitemap, current rows kept.
- Media originals live in git-ignored `private-media/<mediaKey>/` (served only in preview by `app/case-media/`). To publish: set `"approved": true`, then `npm run case-media -- publish <slug>` (copies to `public/work-assets/`). `npm run validate` fails on unapproved media in public/ or missing approved media.
- `"anonymous": true` drops client name, frames/films marked `identifying`, and applies `standard.anonymize` text pairs.
- VideoObject is emitted only when a film has a real `uploadDate`.
- Service pages: `caseRows` in content/services/{healthcare,saas}-explainer-video.json; new page /product-demo-video-production/ uses ServiceTemplate with `labels` overrides.

## Internal linking (2026-12-11, branch internal-linking)
- Post clusters and callout copy: `lib/linkClusters.ts` (unlisted posts get no callout). Targets are linked only if they exist in the build (`linkable`), and case studies only via `allWork()`, so unapproved work is never linked.
- Service pages list case studies whose `services` include the page (`casesForService`). Audit: `npx tsx scripts/link-audit.mts <base>`.

## Deploying (owner rule, 2026-12-11)
- **Vercel is not used (owner 2026-12-26).** `vercel.json` turns off its Git deployments; no Vercel previews. Check PRs with a local production build (`SITE_ENV=production npx next start -p 3100`) and the gates.
- **Always deploy from `main`.** Production on Hostinger builds from GitHub `main`; never upload a zip from another branch. Flow: feature branch → PR into staging → PR staging → main.
- **Always purge the CDN cache after every deploy.** Pages are cached at the edge with `s-maxage=31536000`, so without a purge visitors can see old pages. hPanel → Websites → magicmotionstudio.com → Performance → CDN → Flush cache.
- After the purge, check the changed URLs on the live site with a cache-busting query (`?cb=<timestamp>`).

## Pricing (owner 2026-12-12, branch pricing-page)
- **One price file: `content/pricing.json`.** Never type a price in code or copy; read it via `lib/pricing.ts` (`priceFor`, `upfront`, `usd`) or the `{{standard}}`/`{{pro}}`/`{{premium}}` tokens in service JSON.
- Plans (60 s): Animate Only $3,500 (your script; called "Launch" until 2026-12-12, AU pages still say Launch; no strategy call), Growth $4,000 (script written, "Best value"), Premium $5,500 (about 2 weeks, schedule permitting). +$500 per 30 s, first 10 s free; upfront −10%; 10% off 3+ videos; motion graphics −$500. Anime-style, 2.5D, medical, 3D, over 3 min, series: custom quote. Never "unlimited revisions", no money-back guarantee.
- Wording: where the script is mentioned "from $3,500 with your script, or $4,000 with ours"; otherwise "from $3,500"; motion "from $3,000".
- AU pages keep AU$3,950 / AU$7,900 and their old plan copy until the AU phase (`currencies.AUD` in the price file).
- Pricing page sections: `components/pricing/` + `lib/pricingPage.ts`; /pricing.md and /llms.txt from `lib/pricingText.ts`. Postbuild `check-pro-price.ts` fails on any other plan price in the build.
- Every non-AU page with plans shows the same three cards (`PricingSection` `cards` → `PlanCards`, data from `planViews()`). Hand-written prices in edits/configs use `{{price.launch}}`-style tokens (`fillPrices`). Old two-plan wording is rewritten by `lib/planWording.ts`.
- Postbuild `check-plan-consistency.ts` lists every plan name, price, revision count, delivery time and "source files" mention per URL (`.next/plan-mentions.md`) and fails the build on any mismatch. Fix the copy, never loosen the check to pass.

## Page leak gate (owner 2026-12-22, after the #44 trust-band leak)
- Postbuild `scripts/check-page-text.ts` hashes every built page's visible text and markup and compares them with `baseline/page-text.json` (the last release). Any changed page not listed in `baseline/approved-text-changes.json` (`{path, reason, source}`, `*` suffix = prefix) fails the build.
- Each PR lists the pages it means to change. A shared component or shared JSON (e.g. the explainer page's `trust`/`compare`, reused by LiveServiceTemplate) that changes other pages fails here.
- Release step: after staging → main, run `npm run build && npm run page-text -- --update` on main's code and commit the new snapshot (it also empties the approvals) via a small PR.
- Since 2026-12-26 the gate hashes only `<main>`: header, menu and footer links are shared chrome and no longer change every page. Never approve `/*`; it switches the gate off (that happened between #63 and #69).
- Since 2026-12-27 the markup hash ignores React's empty text separators (`<!-- -->`), which came and went between builds with no change (/anime-animation-studio/ flake). The text hash never saw them. Any real text or markup change still fails.

## Visible HTML gate (owner 2026-12-30)
- Postbuild `scripts/check-visible-html.ts` fails the build when a raw HTML tag shows as visible text (an escaped `&lt;tag` outside scripts, styles and noscript). Cause seen: HTML put in a content field that a template prints as text (e.g. `why.benefits[].body` on the service template). Write such fields as plain text.
- Allowed only on /explainer-video-price-index-2027/ and /explainer-video-pricing/: their read-only embed code textareas. Never widen the allowlist to pass a build; fix the content.

## Price index + careers (owner 2026-12-26)
- /explainer-video-price-index-2027/: every figure comes from `price-index/data.csv` (anonymized: label, status, price, date; no studio names or URLs, repo is public). The full CSV with names stays off the repo. Postbuild `check-price-index.ts` fails on any number on the page, its title/meta or the embed that is not in the CSV or pricing.json. Never name, link or price another studio.
- /embed/price-index-chart/: standalone noindex chart for iframes (route handler, no site chrome).
- /careers/: talent pool, no job listings and no JobPosting schema. Form posts to `/api/talent` (same checks as /api/contact), emails careers@ (CAREERS_TO overrides). Roles/software list: `lib/careers.ts`.
