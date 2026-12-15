# Revamp plan (owner, 2026-11-20)

## DESIGN LOCK (owner, 2026-12-01)
- **`/explainer-video-production/` is the locked design reference** for the whole site.
- **Every page must match `docs/DESIGN-LOCK.md`** (section order, backgrounds, components, widths, spacing, headings, buttons, 390px behaviour).
- **The reference page and its components must not be changed without explicit owner approval.** `npm run gates` includes `design-lock`, a pixel diff of the reference page at 1440 and 390 against `baseline/design-lock/`; it fails on any change. Re-baseline (`npm run design-lock -- <base> --update`) only after written owner approval.

Do not push or merge without the owner's approval.

## How performance is measured (owner, 2026-11-24)
**The gate is Lighthouse with real throttling.** `npm run lh <base> <out-dir> <path>…` runs Lighthouse mobile three
times per URL against a production build (`SITE_ENV=production npm run build`, `npm start`) and reports the median of
each metric. Pass/fail is the **devtools-throttled** figure (`--throttling-method=devtools`), which throttles the
browser for real. Record the **simulated** figure (`--throttling-method=simulate`) in its own column, for reference
only, because that is what PageSpeed Insights reports.

Why: the simulated model replays a fast local load over a modelled network and charges for chains that never delay a
real paint. Every "LCP target not met" in `docs/rollout-review.md` before 2026-11-24 was a simulated number; measured
for real, the same pages were at or under 2.5 s. The evidence is in that sheet under "Batch C".

## Current status (2026-11-24)

**Phase 1 is complete: 155 of 155 URLs are on the new design.** Nothing has been pushed; `main` is untouched and the work sits on the local branch. The last two commits are the navigation fix (`34c77c9`) and "Perf + a11y + SEO fixes from Lighthouse".

**Where things stand**
- Parity: `npm run seo:parity -- --base=http://localhost:3100` against a production build gives 1,148 URLs, 3,884 diffs, all approved, **0 failing**. The allow-list in `baseline/approved-diffs.json` holds 144 rules.
- Lighthouse mobile, production build, 3 runs median: **90+ in every category** on the 18 pages touched in the last batch plus 2 controls. Accessibility, best practices and SEO are 100 on all 20. Table and method: `docs/rollout-review.md`, "Perf + a11y + SEO fixes from Lighthouse (2026-11-24)".
- Accessibility: 0 pages skip a heading level and 0 tap targets are under 24 px, across all 155 URLs (`npm run headings`, `npm run targets`).
- Staging mode verified: a plain `npm run build` (SITE_ENV is `staging` in `.env.local`) serves `robots.txt` as `User-agent: *` / `Disallow: /`, puts `X-Robots-Tag: noindex, nofollow` on every response, and returns 401 without basic auth.

**The one target not met**
LCP is under 2.5 s on most pages but 2.65 to 3.63 s on the 7 case studies. The LCP image is not the cause: it is preloaded, not lazy, and loads in 26 to 65 ms. The remaining time is the shared critical path, 21 KiB of render-blocking CSS and 5 preloaded font files (148 KiB). Fixing it means preloading fewer faces, which is the site-wide font change the brief rules out, so it is waiting on the owner. Same cause as the four 87-89 blog posts in step 5.

**What to pick up next**
1. Owner decisions still open: the font preload trim above, and the questions at the end of each review-sheet section (the Phase 1 list is "Open questions at the end of Phase 1", items 2 and 4 to 10).
2. `STAGING_BASIC_AUTH` is empty in `.env.local`, so staging refuses everyone. It is part of "Vercel staging variables" below.
3. Then Phase 2: push to the password-protected staging site once the owner says, and run the Phase 2 gate list below.

**Commands worth knowing**
```
SITE_ENV=production npm run build && SITE_ENV=production PORT=3100 npm start   # what Lighthouse and parity run against
npm run gates -- http://localhost:3100            # every report: parity + unstyled + headings + targets + uploads + tokens (no "{{", "}}", "undefined", "NaN"), fails if any fails (owner, 2026-12-01)
npm run seo:parity -- --base=http://localhost:3100
npm run headings -- http://localhost:3100       # heading order, all 155 URLs
npm run targets  -- http://localhost:3100       # tap targets at 390px, all 155 URLs
NODE_OPTIONS=--conditions=react-server npx tsx scripts/content-check.ts http://localhost:3100 /path/   # live-content check
npm run build                                   # staging mode: robots.txt Disallow: /
```
On a loaded machine Playwright's bundled Chromium fails its launch handshake; `scripts/check-targets.ts` passes `--single-process` for that reason. Lighthouse must NOT get that flag (it breaks its DevTools socket).

## Goal
Move magicmotionstudio.com from WordPress to the new design without losing rankings, then grow explainer video enquiries through SEO.

## Ground rules
Keep three kinds of change separate, never on the same page at the same time:

1. **New design, same words (the launch).** Every URL, title, meta, H1, heading, body, link, anchor, alt text and structured data as on the live site. The live site is the source of truth: fetch it before building each page and report differences from the stored copy.
2. **Accuracy fixes (at launch, logged):**
   - 3–4 week delivery; up to 3 revision rounds per stage; source files on request for an additional fee; social cuts on Growth.
   - "10+ years"; "1,000+ videos".
   - One Growth price (superseded 2026-12-12: all prices are in content/pricing.json).
   - No refund, guarantee or "rush" wording; no named competitors; no Fiverr, Upwork or Airtasker; no Warner Bros or Disney claim.
   - Hold unsourced stats.
   - Keep "30+ countries" and the confirmed real testimonials (including James M.'s 34% quote).
   - Anything new goes to the owner, unchanged.
3. **SEO improvements:** only after launch, in small batches.

Log every title, meta, H1 and claim change in `content/changes.md` with before and after.

## Decisions in place
- Homepage reviews on every service page, alongside each page's own real reviews.
- Launch only when every page has the new design.
- Top-traffic pages get design only at launch.
- Anime clips without client names.
- Dolan published at /dolan-christmas-animation/ (no redirect), kept off the homepage hero, ads and share images.
- Rating (2026-11-22): one figure site-wide, "4.9 from 100+ Google reviews", held in `content/site.json`. Structured data carries ratingValue 4.9, reviewCount 100, bestRating 5.
- The Woodhaven, Queens studio is a confirmed real location (2026-11-22). Live New York wording stays as written; only /animation-studio-new-york/, which denied it, was corrected.
- Australian prices (2026-11-22): the six /explainer-video-production-{city}/ AU pages publish AU$3,950 Launch and AU$7,900 Growth, held in `content/pricing.json` ("currencies") and opted into per page with `"currency": "AUD"`. Published prices, not a live conversion, so they do not move with the exchange rate.
- Reviewers (2026-11-22): James L., Sarah K., Marcus R., Lauren K. and Daniel P. are confirmed real, along with the eight New York Google reviews. They show on their pages alongside the homepage set.
- Review stats (2026-11-23): confirmed and un-held. "98% On-Time Delivery", "85% Client Return Rate" and the per-review result headlines (Sarah K.'s "Completion rates up from 61% to 94%" and the others) now render: the stat row sits under the review carousel, and each confirmed live review keeps its own headline and project line. "50+ Brands Served" was not part of the confirmation and stays held.
- "50+ Brands Served" (2026-11-23): confirmed true. It is no longer held anywhere. It renders on /explainer-video-production-austin/, and the only place it does not appear is the hero stat row on /healthcare-explainer-video/, /fintech-explainer-video/ and /motion-graphics-services/, which the clean-hero decision of 2026-11-18 removed as a repeat of the trust band. That is a design decision, not a claims hold.
- Anime page stats (2026-11-25): **confirmed true by the owner** and no longer in question: "47+ anime projects", "10+ years in animation", "30+ countries served", "100% client satisfaction" and "Verified Studio". The wording stays exactly as live; the only change is the display fix below.
- Anime page reviews (2026-11-25): **A.B. (Manga Creator, United States)**, **Dr. Myke Merrill (Author, Consultant & Speaker)** and **S.K. (VTuber Debut Client, United Kingdom)** are confirmed real and render alongside the homepage set, verbatim. Their names are in `content/reviews-confirmed.json`.
- Founded in 2016 (2026-11-25): confirmed, along with the Usman Masood founder quote on the anime page. Both stay as written.
- Display fixes approved with those confirmations (2026-11-25): a stat tile shows **one** value, not the live counter badge beside it ("1K" next to "1000+"), and a review shows **one** name, not the avatar initials repeated as the role ("A.BA.B."). Neither touches a stat value or a word of review text.
- Plan names (2026-11-23): Launch and Growth everywhere. The live copy still called them Starter, Pro, Standard and Premium on 14 pages; all renamed. Market tiers that happen to use the same words (a "Premium tier" price band, a software licence tier) are untouched.
- Page titles (2026-11-23): the six explainer city titles that stated a 14-day delivery are reverted to the live wording. Retitling them is a Phase 4 suggestion, not a launch change.
- GST (2026-11-22): Magic Motion Studio is not registered for GST and charges none. AU$3,950 and AU$7,900 are the full prices, with the line "No GST applies" under the Australian price cards. Never write "inc. GST" or "+GST".
- Geo currency switching: **decided against for now** (2026-11-22). No IP detection, no currency toggle; each page keeps its own published currency. To revisit after Step 7 and before staging, with the geo-defaulted toggle as the preferred shape if it goes ahead (the four options and their trade-offs are in docs/rollout-review.md). Google crawls from US IP addresses, so this is a conversion feature, not an SEO one.

- Stats band (2026-12-01): the shared four figures stay site-wide on every page. No per-page `trustStats` override for new pages (the anime page's existing override stays).
- Corporate accordion rows (2026-12-01) start closed.
- Explainer industry pages (2026-12-01) follow /explainer-video-production/'s structure, including the shared "What changes when you work with us" block (`CompareChanges`, tokens filled from the page's pricing).

## Unstyled-sections rollout (owner, 2026-12-01): where it stands
Template: /anime-animation-studio/. Plan, rules and per-batch reports: `docs/rollout-review.md` ("Rollout batch A" onwards). Gate before every report: fresh production build on :3100, then `npm run gates -- http://localhost:3100`.
- **Done:** Batch A (2D, frame-by-frame, about-us, animation video cost) + its follow-ups, the six explainer industry pages, **Batch B** (13 /animation-studio-{city}/ pages + /explainer-video-pricing/) with its step 0b fixes, and **Batch C** (3D, anime music video, 6 anime city pages, awaiting review).
- **Next: Batch D** (11 explainer city pages; AU$3,950 / AU$7,900 and "No GST applies" unchanged; several have "Serving …" area sections that `parseAreaChips` may already fit), E (7 case studies: fix findings only, keep the case-study layout; Dolan stays off homepage, service pages and share images).
- Open owner questions: end of "Rollout batch B", "Step 0b" and "Rollout batch C" in docs/rollout-review.md.
- Helpers (untracked, in scripts/): `_map.ts` (section index → config key → heading), `_where.ts` (which pages each new parser fires on), `_sk.ts` (section tag outline), `_miss.ts` (words missing vs live, run-together tokens filtered), `_slice.ts` / `_shot.ts` (screenshots).

## Phase 1: every page on the new design (batches of 3–5, stop after each batch)
1. Finish batch 1 fixes (fintech, corporate, real estate) if not done.
2. Portfolio and case studies.
3. /3d-animation/ and /motion-graphics-services/ (custom-quote pricing variant).
4. The 7 anime style pages.
5. Blog posts (about 100): same words, new design.
6. City pages (about 40): New York first as a pilot, then the rest.
7. Last, design only: /2d-animation-studio/, /anime-animation-studio/, /frame-by-frame-anime-animation/, /animation-video-cost/, /explainer-video-pricing/.

**Checks per page:**
- `seo:parity` 0 unapproved differences
- 100% live-content parity
- contrast 0 issues
- Lighthouse mobile 90+
- valid structured data
- FAQ schema matching visible questions

**Per page:** one commit, and screenshots at 390 and 1440. **Per batch:** a review sheet.

## Phase 2: staging (about 1 week)
Push to the password-protected, noindex staging site only when the owner says. It must pass all of these:
- every old URL works or redirects in one step
- titles, metas and structured data match live (except logged fixes)
- sitemaps and robots are correct
- Rich Results on key pages
- Lighthouse mobile 90+
- the form delivers a real email

WordPress stays untouched for 14 days after launch for fast rollback.

## Phase 3: launch and monitoring (2–3 weeks)
- Launch on a Monday or Tuesday and submit the sitemaps.
- Track the top 20 pages and top 50 searches daily for 14 days.
- Any page dropping more than 3 places: review and partly revert.
- No SEO changes in this window.

## Phase 4: SEO growth, explainer first (batches of 5 pages, each watched 14 days)
Keyword data (Semrush US, monthly searches, KD):

| Keyword | Searches | KD |
|---|---|---|
| explainer video production | 1,900 | 45 |
| explainer video company | 1,600 | 55 |
| explainer video production company | 1,000 | 53 |
| explainer video services | 1,000 | 43 |
| explainer video cost | 320 | 12 |
| explainer video pricing | 210 | 7 |
| SaaS explainer video | 170 | 3 |
| healthcare explainer video | 110 | 7 |
| startup explainer video | 70 | 13 |

**Order:**
1. Quick wins: /explainer-video-pricing/ owns cost and pricing; SaaS; startup; healthcare; New York.
2. The hub /explainer-video-production/ for the big keywords, with every explainer page and guide linking to it.
3. Fintech, corporate, real estate, Los Angeles.
4. Explainer guides linking to the hub, pricing and industry pages.
5. Fix cannibalisation.

**Per page:**
- a new title and meta
- a 40–60 word direct answer near the top
- FAQs from real searches (Search Console API)
- schema
- internal links

At most 3 new pages, only with search demand. Write the plan to `docs/seo-plan.md` for approval first.

Also in Phase 4: a general /pricing/ page (one-off plans plus monthly plans counted in videos), with monthly plans behind a config flag until the owner confirms the Terms cover them.

## Waiting on the owner
- Search Console API setup
- Vercel staging variables
- Manual actions check
- Bitzer logo
- One B2B case study
- Monthly plan prices and capacity
- Lawyer review of the monthly Terms
