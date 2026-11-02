# Content and SEO strategy: dominate "explainer video" and "anime animation" (USA)

The owner has authorized rewriting any text on any page to fix SEO and conversion issues.
The constraint stays the same: **rankings must not drop.** So every rewrite follows the keyword-preservation contract below.

## 1. Keyword-preservation contract (applies to every rewritten page)

Before rewriting a URL, build `content/briefs/{slug}.json` from GSC (`baseline/gsc-pages.csv` + a page-level query export):
- `primary`: the query with the most impressions for that URL, plus its current position
- `secondary`: every query with ≥ 20 impressions for that URL
- `mustKeep`: H1/H2 phrases and sections that contain those queries

Rules:
1. Keep the URL. Keep the primary keyword in `<title>` (front-loaded), the H1, the first 100 words and the meta description.
2. Every secondary query must still be answered on the page, with a heading or paragraph that uses its wording naturally.
3. Never delete a section that ranks. Improve it, merge it or move it, but keep the answer.
4. Word count may shrink only on pages that rank below position 20. Pages in the top 10 keep ≥ 90% of their topical coverage.
5. Pages in GSC's top 20 by clicks: ship rewrites in **batches of 5**, monitor 14 days, then continue. All other pages can ship at launch.
6. Each rewrite records `before/after` title, H1 and meta in `content/changes.md`. Any page that drops > 3 positions for its primary query after 14 days is reviewed and partially reverted.

## 2. Topical map (pillar → cluster). The site already owns most of these URLs.

**Explainer pillar: `/explainer-video-production/`** (target: "explainer video company", "explainer video production", "animated explainer video")
- Money pages: `/explainer-video-pricing/` ("explainer video cost/prices"), `/saas-explainer-video/`, `/startup-explainer-video/`,
  `/healthcare-explainer-video/`, `/fintech-explainer-video/`, `/corporate-explainer-video/`, `/real-estate-explainer-video/`
- New at launch (new URLs, safe to add): `/government-explainer-video/` (public health / public sector, the CDPH case study once approved),
  `/explainer-video-examples/` (gallery of real projects with video and schema), `/explainer-video-script-template/` (lead magnet)
- Supporting posts (existing 87): cost, length, script, storyboard, ROI, funnel, industry posts. Each links up to the pillar
  and across to one money page with descriptive anchors.

**Anime pillar: `/anime-animation-studio/`** (target: "anime animation studio", "anime studio for hire", "custom anime animation")
- Money pages: `/frame-by-frame-anime-animation/`, `/anime-trailer-production/`, `/anime-opening-animation-studio/`,
  `/anime-music-video-production/`, `/anime-pilot-production-studio/`, `/anime-style-marketing-video/`, `/manga-animation-studio/`
- New: `/anime-animation-pricing/` (the posts `/how-much-does-anime-animation-cost/` with 53K impressions and `/vtuber-animation-cost/` prove the
  demand: a priced commercial page with an estimator), `/vtuber-animation-studio/` (already linked internally; currently missing)
- Supporting posts with proven demand: anime cost, how long anime takes, what software anime studios use, frame-by-frame,
  anime vs cartoon, Toon Boom vs Clip Studio, best anime studios USA, how to get your manga animated
- Fix the cannibalization: `/how-much-does-anime-animation-cost/` (informational) must link prominently to `/anime-animation-pricing/` (commercial),
  with distinct intents in their titles.

**City pages:** keep the US cities; give each real local proof (see SEO-AUDIT C6). Australian city pages stay but get no new investment.

## 3. Content upgrades every money page gets

1. An answer-first intro (2–3 sentences that directly answer the query; helps featured snippets and AI Overviews).
2. A real video above the fold (self-hosted, see §5) and 3–6 relevant case-study cards.
3. A price anchor + "what's included" table + timeline.
4. A comparison table (us vs freelancers vs big agencies; or style vs style).
5. 8–12 FAQs drawn from GSC queries and "People also ask" (FAQPage schema only where the FAQ is visible).
6. Named expert byline / reviewer (E-E-A-T): director or lead animator with bio page `/team/{name}/`.
7. Internal links: 3+ from related posts into the page, and the page links to 2 case studies and the pricing page.
8. US English, US examples, USD, and no unverifiable claims.

## 4. Case studies (one per project the owner supplies)

URL: `/work/{project-slug}/` (new URLs; keep existing case-study URLs like `/bitbrawl/` exactly where they are).
Data file `content/work/{slug}.json`:
```jsonc
{ "slug": "", "client": "", "clientUrl": "", "industry": "saas|healthcare|fintech|government|education|entertainment|…",
  "format": "explainer|anime|2d|motion|3d", "location": "City, ST", "year": 2026, "duration": "90s",
  "challenge": "", "approach": "", "result": "", "metrics": [{ "label": "", "value": "", "source": "" }],
  "quote": { "text": "", "name": "", "title": "", "permission": true },
  "video": { "hls": "", "mp4": "", "poster": "", "durationISO": "PT1M30S", "uploadDate": "" },
  "frames": ["…stills…"], "credits": ["Director", "Animation", "Voice"], "services": [], "related": [] }
```
Page: full-bleed video → meta row (client, industry, format, length, year) → challenge / approach / result → frames gallery
(styleframes, storyboard → final, which shows the craft) → metrics → client quote → credits → "Start a similar project" CTA (quote form
preselected with that format/industry) → 3 related projects.
Schema: `VideoObject` (+ `CreativeWork` with `about` the client). `Review` only for a genuine, permissioned quote.
Every case study is linked from its format pillar, its industry page, the matching city page, and `/animation-portfolio/`.
**Only publish client names, logos, footage and metrics the client has approved in writing.**

## 5. Video: hosting and video SEO

- Serve video through a streaming CDN (Mux, Bunny Stream or Cloudflare Stream), not raw MP4s from a single server or from Vercel
  (bandwidth cost, no adaptive bitrate, slow on phones). If the owner insists on their own server, put it behind a CDN and
  generate HLS (ffmpeg) with 360p/720p/1080p renditions plus a 6–8 s muted preview loop per project.
- Every video gets: poster JPG/AVIF (real frame), captions (`.vtt`, also improves accessibility and indexing), transcript on the page.
- **Watch pages:** each case study is the video's canonical "watch page" (the video is the main content). That is the fix for
  GSC's "0 of 40 videos indexed".
- `VideoObject` with name, description, thumbnailUrl, uploadDate, duration, contentUrl (MP4/HLS) and embedUrl; plus `/video-sitemap.xml`.
- Hero showreel: muted autoplay preview loop (≤ 2 MB, AV1/H.264) with a click-to-play full reel with sound. Poster is the LCP image.

## 6. Government / CDPH positioning

- **Do not claim it until it's true and approved.** After the CDPH project is delivered, get **written permission** from CDPH
  (communications office) to name them and show the work. Government agencies usually forbid wording that implies endorsement.
- Safe wording once approved: "Selected by the California Department of Public Health" or "Public health animation for CDPH"
  plus the case study. Avoid "the studio the government trusts" or "endorsed by"; it implies an official endorsement and can breach the contract and FTC rules.
- Never use the CDPH or State of California seal/logo unless explicitly approved in writing.
- Build it into: a homepage logo row, `/government-explainer-video/` (new), `/healthcare-explainer-video/`, and a case study with the
  public-health outcome (reach, languages, accessibility compliance like WCAG/Section 508 captions).
- Add a "Public sector" page section: accessibility (captions, audio description), multilingual voiceover (Spanish first for California),
  procurement-friendly details (W-9, insurance, NDA, invoicing). Mention vendor registrations only if real (e.g. Cal eProcure, SAM.gov).

## 7. Authority building (off-page, after launch)

- Get listed (genuinely) on Clutch, DesignRush, GoodFirms, Google Business Profile reviews flow after each delivery.
- Digital PR: publish original data (e.g. "explainer video length vs completion rate" from your own projects) and pitch it.
- Anime: YouTube/Behance/ArtStation breakdowns of your frame-by-frame process, linking back to the anime pillar.
- Clean the spam backlink profile first (SEO-AUDIT §7).
