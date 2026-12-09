# Service template rollout: review sheet

Branch `feat/service-template-rollout`. Template: docs/TEMPLATE.md. Every change is logged in content/changes.md.
Checks per page: seo:parity (whole site) 0 failing · strict live-content check (every edited live word in the built HTML) · FAQ schema = visible questions · contrast 0 at 390/1440 · no repeated wall frame (390–1920) · comparison header contained in the table · Lighthouse mobile.

| Page | Commit | Parity | Live content | FAQ | Contrast | Wall | Lighthouse (P/A/BP) | Height 1440 / 390 |
|---|---|---|---|---|---|---|---|---|
| /startup-explainer-video/ | 08c14d4 (+ shared fixes in A2) | 0 failing | 3,489/3,489 | 10 = visible | 0 | no repeats | 98/100/100 | 17,093 / 25,850 |
| /healthcare-explainer-video/ | A2 | 0 failing | 2,315/2,315 | 11 = visible | 0 | no repeats | 98/100/100 | 14,202 / 19,935 |
| /fintech-explainer-video/ | B1 | 0 failing | all live words except the replaced reviews | 11 = visible | 0 | no repeats | 97/100/100 | – |
| /corporate-explainer-video/ | B1 | 0 failing | all except replaced/held items (marquee tiles, hero form card, duplicate section once) | 12 = visible | 0 | no repeats | 99/100/100 | – |
| /real-estate-explainer-video/ | B1 | 0 failing | 2,509/2,509 | 8 = visible | 0 | no repeats | 100/100/100 | – |

## Resolved 2026-11-19 (owner)
Startup title → "3–4 Weeks"; startup FAQ $3,500/$7,000 → published Launch $2,500 / Growth $5,000; reviews: the homepage set on
every page (healthcare's 4.9/98%/85% stats and the Lauren K./James M./Daniel P. reviews are gone with it); no Fiverr/Upwork anywhere.
Still open: Warner Bros/Disney claim (keep with proof, or remove); the single Growth amount if it should differ from the
category prices.

## Trust band lines (for approval)
- Fintech: "Explainers for *fintech teams*, from payment apps to neobanks."
- Corporate: "Explainers for *corporate teams*, from onboarding to investor films."
- Real estate: "Explainers for *real estate teams*, from listings to investor briefs."
- Startup: "Explainers for *startup teams*, from idea to Series A."
- Healthcare: "Explainers for *healthcare teams*, from patient education to clinical launches."

## Items for approval (left unchanged)
### Startup
- Eyebrow location claim: "Startup Explainer Video Studio · New York".
- Title tag "Startup Explainer Video Production in 14 Days" and schema WebPage name (head; SEO step).
- "50+ Industries served" (hero stat, closing badge).
- FAQ prices: "Seed-stage packages… start at $3,500 for up to 120 seconds"; "Enterprise packages for Series A companies with source files start at $7,000" (now also the FAQ structured data, which follows the visible answers). Not the Launch/Growth plans.
- "Rush 7-day delivery is available on request."
- "Toon Boom Harmony and After Effects — the same pipeline used by Warner Bros and Disney."
- Sourced third-party stats kept: Wyzowl 97% / 87%, Insivia 95%, Indiegogo 105% (incl. an outbound link to go.indiegogo.com).
- "There are no ongoing licensing fees and all commercial rights are transferred on delivery." (Terms: owned once paid; licences quoted or invoiced).
- Comparison: "Typical cost: $5,000 to $30,000+" for live action (unsourced market range).
### Healthcare
- Ratings: "4.9 / 5 Google Rating", "4.9/5 Average Rating" (site elsewhere: 5.0 on Google).
- Own stats without source: "98% On-Time Delivery", "85% Client Return Rate", "50+ Brands Served".
- Testimonials include the "James M." 34% quote (owner-confirmed real) plus Lauren K. and Daniel P.
- "Rush timelines are available on request."
### Both
- Prices: cards follow each page's pricing.json category (startup $2,500 / $5,000; healthcare $2,950 / $4,450), matching structured data and the pricing page. The brief's "one Growth price everywhere" would need one Growth price for all categories.
- Section order follows the finalised SaaS template (process carousel locked; use cases as a 3-card carousel after pricing), not the brief's "2×2 grid / 5 steps visible" list.

## Screenshots
Scratchpad: rollout-startup-explainer-video-{1440,390}.png, rollout-healthcare-explainer-video-{1440,390}.png

### Fintech (left unchanged)
- "No script … includes financial advice, investment promises, guaranteed returns" (compliance wording, not a guarantee to clients).
### Corporate (left unchanged)
- "100% Animated in house, never brokered to a third party" and "6 Animation disciplines" (own claims).
- "One reply, within a business day" (response-time promise).
### Real estate (left unchanged)
- Sourced third-party stats in "What is a real estate explainer video": 403% (Wistia/NAR), 86% (HubSpot 2025), 20% (NAR 2025), 85% (Google/NAR).
- "Rush timelines can be discussed…" (FAQ + schema).
- "…across 30+ countries"; schema foundingDate "2014".

## Batch 2: portfolio and case studies (2026-11-20)
Screenshots (390 + 1440, full page): `review/batch-2/` (git-ignored). Live check: 9/9 unchanged since import.

| Page | Parity | Live content | Contrast | Lighthouse mobile (P/A/BP) | Structured data |
|---|---|---|---|---|---|
| /animation-portfolio/ | 0 failing | all words except the "Get in touch" ticker and the held hero stat row | 0 | 94/100/100 | CollectionPage, WebPage ✓ |
| /case-studies/ | 0 failing | all except the ticker | 0 | 99/100/100 | ✓ |
| /bitbrawl/ | 0 failing | 1,323/1,323 | 0* | 90/100/100 | VideoObject, CreativeWork ✓ |
| /bee-bot-educational-animation/ | 0 failing | 1,619/1,619 | 0* | 90/100/96 | ✓ |
| /bitzer-ag-animated-explainer-video/ | 0 failing | 2,427/2,427 | 0* | 90/100/100 | ✓ |
| /educational-animation-series/ | 0 failing | 2,588/2,588 | 0* | 90/100/100 | ✓ |
| /larry-n-leonard-adult-animated-comedy-pilot/ | 0 failing | 1,452/1,452 | 0* | 91/100/100 | ✓ |
| /homes-by-westbay-real-estate-explainer-video/ | 0 failing | 1,597/1,597 | 0* | 90/100/100 | ✓ |
| /dolan-christmas-animation/ | 0 failing | 1,697/1,697 | 0 | 90/100/100 | CreativeWork (no VideoObject until a YouTube ID) |
\* The checker flags the ink "▶" on the 95%-white play circle of the shared YouTube facade (it reads through the transparency to the ink hero); real contrast is ~17:1. Left as is: the facade is shared with the explainer page.

### For approval
- Added headings: portfolio "Every project, in one place." (+ "28 films and clips"); case-study footage headings "The series / 8 episodes", "From animatic / to final"; working titles of the 8 anime clips (content/portfolio.json).
- Larry pitch-deck pages (6): add to the gallery? They show the creator's full name and his story text (already visible in the live copy).
- /case-studies/ live card for Larry says "created for director Michael Lovasco"; the review and inventory name Angelo C. as creator. Left unchanged.
- Pricing: 2D character animation ($2,950 / $4,450) and motion graphics ($2,500 / $3,450) kept; the one-price rule was applied to explainer, SaaS and fintech/healthcare/government.
- Lauren K. and Daniel P. (healthcare, fintech): held until confirmed real.
- Owner action: upload rows 15–24 of content/youtube-uploads.md and send the IDs; until then those cards play the 7 s preview.

## Batch 3: 3D animation and motion graphics (2026-11-20)
Screenshots: `review/batch-3/` (390 + 1440). Live check: both unchanged since import. Homepage, explainer, pricing and all rebuilt pages: markup identical.

| Page | Parity | Live content | Contrast | Lighthouse mobile (P/A/BP) | FAQ |
|---|---|---|---|---|---|
| /3d-animation/ | 0 failing | 2,837/2,837 | 0 | 99/100/100 | 11 = visible |
| /motion-graphics-services/ | 0 failing | all except the held reviews/review stats | 0 | 100/100/100 | 7 = visible |

### For approval
- Motion graphics plan wording (pricing card + quiz): explainer plan deliverables with "motion graphics video" ("One 60-second motion graphics video", "One 90-second motion graphics video + 4 ad-ready versions", same inclusions).
- Motion trust line: "Motion graphics for brands and SaaS teams."
- 3D: "full commercial rights" (hero, FAQ) and "No stock assets, no outsourced sequences" / "Nothing is handed to a subcontractor" kept as live.
- Motion FAQ: "A short social motion graphics ad can be produced in 5 to 7 days." (shorter than 3–4 weeks; kept as live). Meta description "…every social format, delivered in 3 to 4 weeks" (social cuts are Growth only; head kept as live).
- Motion: two small group labels ("What we bring to every project", "Animation styles we produce") show as plain lines under the cards.
- Still open from you: Lauren K. / Daniel P. (hidden), Larry card credit (unchanged).

## Batch 4: anime style pages (2026-11-20)
Screenshots: `review/batch-4/` (390 + 1440). Live check: 6/6 unchanged since import. All rebuilt pages: markup identical.

| Page | Parity | Live content (outside decoration) | Contrast | Lighthouse mobile (P/A/BP) | FAQ |
|---|---|---|---|---|---|
| /anime-trailer-production/ | 0 failing | 100% | 0 | 99/100/100 | 6 = visible |
| /anime-pilot-production-studio/ | 0 failing | 100% | 0 | 100/100/100 | 6 = visible |
| /anime-opening-animation-studio/ | 0 failing | 100% | 0 | 99/100/100 | 6 = visible |
| /manga-animation-studio/ | 0 failing | 100% | 0 | 98–99/100/100 (one run 77 under machine load) | 6 = visible |
| /anime-music-video-production/ | 0 failing | 100% | 0 | 99/100/100 | 6 = visible |
| /anime-style-marketing-video/ | 0 failing | 100% | 0 | 99/100/100 (one run 75 under machine load) | 6 = visible |

### For approval
- Named competitors replaced with generic wording (pilot, music video, style marketing): see content/changes.md for each sentence.
- Repeated process call to action ("Ready to start…? Written quote within 24 hours… Get a Free Quote") removed on all six (the process ends with "Get a price in 24h").
- Kept as live: third-party case studies and market figures (Under the Dog, ASOS × D'ART Shtajio, Variety/Billboard/ANN), the Sweden Rock Festival and Patchy films in the video grid, the opening page's mismatched structured-data FAQ is replaced by the visible questions (as on every page).

## Batch 5a: blog pilot, 8 posts (2026-11-21)
Inventory: `docs/blog-inventory.md` (75 blog posts, ordered by Search Console clicks; the 12 /2d-animation-services-in-{city}/ WordPress posts are city pages, step 6). Screenshots: `review/batch-5a/` (390 + 1440).
Template: `components/post/PostTemplate.tsx` (ink hero, live sections one per H2 in the service-page type, service FAQ design, related reading, one closing call to action). Posts not in batch 5a keep the earlier template (`content/blog-rollout.json` lists rolled-out posts).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /what-software-do-anime-studios-use/ | 0 failing | 4,334/4,334 | 6 = 6 | 0 | 99/100/100 |
| /2d-animation-styles/ | 0 failing | 5,947/5,947 | 7 = 7 | 0 | 99/100/100 |
| /how-long-does-2d-animation-take/ | 0 failing | 4,709/4,709 | 7 = 7 | 0 | 99/100/100 |
| /best-explainer-video-examples-2026/ | 0 failing | 2,792/2,792 | no FAQ schema on live (none added) | 0 | 100/100/100 |
| /toon-boom-harmony-vs-clip-studio-paint/ | 0 failing | 3,058/3,058 | 6 = 6 | 0 | 100/100/100 |
| /what-is-frame-by-frame-animation/ | 0 failing | 5,215/5,215 | 6 = 6 | 0 | 100/99/100 |
| /what-is-anime-animation/ | 0 failing | 4,932/4,932 | 6 = 6 | 0 | 99/97/100 |
| /best-anime-animation-studios-usa/ | 0 failing | 3,989/3,989 | 6 = 6 | 0 | 100/99/100 |

Held from 5a: /2d-animation-cost/ and /2d-animation-vs-motion-graphics/ pass every check except Lighthouse performance (87–91 across runs). Their LCP is the infographic under the hero; real LCP is 0.3 s, but the simulated slow connection shares bandwidth with the five site-wide font files (~150 KB). They keep the earlier template (their approved copy fixes already apply there). See open question 6.
Accessibility 97–99 on three posts: Lighthouse's touch-target spacing flag on the FAQ question buttons (the locked FAQ component; in a real 390 px browser the buttons fit with no overlap).
Pages from batches 1–4: markup unchanged (one extra shared stylesheet link from the build only). Other posts outside 5a: unchanged, except /2d-animation-vs-motion-graphics/, which now shows its approved "14 days → 3–4 weeks" copy fixes on its current template.

### Checks that needed a fix
- Em-dash rule was also rewriting image alt text (attribute values): it now changes visible text between tags only. The anime video grid's generated alt text applies the house style itself, so batch 4 output is unchanged.
- An infographic sat in a section rendered with the section components, which do not show inline images: sections with images or video now render as prose.
- FAQ formats in posts (question as button text with an icon "+", paragraph pairs) and call-to-action boxes inside a FAQ section (now shown after the FAQ).
- 2D styles post overflowed at 390 px (a row of brand names with no spaces): rendered as chips.
- Section splitting dropped loose text in one post (explainer company New York, not in 5a): fixed before any post was migrated (all 75 posts split with every word kept).

### Open questions (Batch 5a, not changed)
1. /how-long-does-2d-animation-take/: the "Rush Delivery: When Speed Is Worth the Trade-Off" section (H2 + paragraphs + "When rush delivery makes sense" list) and the FAQ answer "Rush timelines below 10 business days are possible but limit the animation style…". Rush is the subject of that section, so removing it changes the article. Remove, rewrite, or keep?
2. Same post: industry timelines "10–14 business days" (fast-track table, "As few as 10 to 14 business days for a 30-second flat design animation…"). These describe the market, not Magic Motion Studio. Keep?
3. Same post: with Magic Motion Studio now at 3 to 4 weeks, the post still frames the studio as faster than "fast-track" (fast-track is also 3–4 weeks in its own table) and says "Here is how we do it without cutting corners". Keep the framing, or soften it?
4. /best-anime-animation-studios-usa/: a studio comparison list that names other studios. The "no named competitors" rule would empty the article. Keep as an industry list?
5. /best-explainer-video-examples-2026/: market range "Most high-performing explainer videos are produced in the $1,500 to $10,000 range." Kept as industry context. OK?
6. /2d-animation-cost/ and /2d-animation-vs-motion-graphics/ (held): to get them over 90, either (a) accept 87–91 for these two (real LCP 0.3 s), or (b) approve a site-wide font trim (fewer font files/weights preloaded; touches the head of every page, so it needs its own check pass), or (c) keep them on the old template for now.
7. Posts: every "Get a price" button now opens the closing form (one call to action); the price quiz dialog is not loaded on posts. OK?

## Batch 5b: blog, 9 posts (2026-11-21)
Next 10 posts by Search Console clicks (`docs/blog-inventory.md`, batch 5b); 9 on the new template, 1 held. Screenshots: `review/batch-5b/` (390 + 1440). Template and house style as batch 5a. Wording changes: `content/changes.md` (batch 5b).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /how-much-does-an-anime-opening-cost/ | 0 failing | 5,286/5,286 | 6 = 6 | 0 | 97/99/100 |
| /motion-graphics-for-social-media/ | 0 failing | 5,390/5,390 | 5 = 5 | 0 | 99/100/100 |
| /how-to-get-a-vtuber-model-made/ | 0 failing | 4,440/4,440 | 6 = 6 | 0 | 99/97/100 |
| /how-to-get-your-manga-animated/ | 0 failing | 2,405/2,405 | 6 = 6 | 0 | 99/100/100 |
| /how-to-make-an-anime-pilot/ | 0 failing | 5,648/5,648 | 6 = 6 | 0 | 100/99/100 |
| /how-long-should-an-explainer-video-be/ | 0 failing | 2,701/2,701 | 10 = 10 | 0 | 99/100/100 |
| /anime-vs-cartoon-animation/ | 0 failing | 4,704/4,704 | 6 = 6 | 0 | 99/97/100 |
| /anime-vs-2d-animation/ | 0 failing | 4,871/4,871 | 6 = 6 | 0 | 99/96/100 |
| /how-to-write-an-explainer-video-script/ | 0 failing | 2,607/2,607 | no FAQ schema on live (none added; 10 visible questions) | 0 | 99/99/100 |

Held: /motion-graphics-vs-animation/ passes every check except Lighthouse performance (83–87 across 3 runs; LCP is the infographic under the hero, same cause as the two held 5a posts). It keeps the earlier template. See batch 5a open question 6.
Accessibility 96–99: Lighthouse touch-target spacing on links in prose lists/tables, and heading order where the live post goes from H2 to H4 (live heading levels kept for parity).
Pages from batches 1–4 and every other post: markup unchanged, except the "min read" figure on one blog card on the homepage and /explainer-video-production/ (11 → 10 for /how-long-should-an-explainer-video-be/, from its logged rush-sentence removal).

### Checks that needed a fix
- Two posts write FAQ questions as a plain text div followed by the answer paragraph; the FAQ design did not pick them up (schema 5–6, visible 0). The parser now reads that format; FAQ schema = visible on both.
- /motion-graphics-vs-animation/ Lighthouse performance under 90: held (above).

### Open questions (Batch 5b, not changed)
1. /how-to-get-a-vtuber-model-made/: Fiverr is one of the "three main platforms" (a platform card with pros and cons, two body sentences, a FAQ answer and its schema). The no-Fiverr rule would remove a third of the platform advice. Remove, generalise to "general freelance marketplaces", or keep?
2. /how-to-get-your-manga-animated/: price cards that read as Magic Motion Studio's own options ("Motion Manga PV $800 – $3,500", "Anime Trailer $2,500 – $12,000"), repeated in the Quick Answer, a FAQ answer and the FAQ schema. The pricing rule says no anime prices anywhere. Remove the prices, or keep as written?
3. Same post: "7 to 14 days" for a motion manga PV (Quick Answer, price card, FAQ answer + schema). The no-"14 days" rule is absolute, but this is a different service from the explainer. Change (to what?) or keep?
4. /how-long-should-an-explainer-video-be/: a length table ("30 seconds, 7 to 10 days, From $800 / 60 seconds, 10 to 14 days, From $1,500 / 90 seconds, 14 to 18 days, From $2,500 / 2 minutes, 18 to 24 days, From $3,500") and the FAQ answer "A professional 60-second animated explainer video takes 10 to 14 business days" (+ schema). Read as Magic Motion Studio's prices they break the one explainer price (Launch $2,500 for 60 s, Growth $5,000 for 90 s) and 3–4 weeks. Replace with Launch/Growth and 3–4 weeks, relabel as market ranges, or keep?
5. /how-to-write-an-explainer-video-script/: "Total production time from approved script to final delivery is typically 10-18 business days depending on complexity and package tier." Change to 3 to 4 weeks, or keep?

## Batch 5a + 5b follow-ups (2026-11-21)
Owner decisions applied (standing rules R1–R6 in `content/changes.md`; wording table there). Screenshots: `review/batch-5ab-followups/` (390 + 1440).

| Post | Parity | Live words (after edits) | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /how-long-does-2d-animation-take/ | 0 failing (text overlap 0.918 approved: rush section removed) | 4,441/4,441 | 7 = 7 | 0 | 97/100/100 |
| /best-explainer-video-examples-2026/ | 0 failing | 2,795/2,795 | no FAQ schema on live | 0 | 99/100/100 |
| /how-to-get-a-vtuber-model-made/ | 0 failing | 4,435/4,435 | 6 = 6 | 0 | 97/97/100 |
| /how-to-get-your-manga-animated/ | 0 failing | 2,381/2,381 | 6 = 6 | 0 | 90/100/100 |
| /how-long-should-an-explainer-video-be/ | 0 failing | 2,705/2,705 | 10 = 10 | 0 | 92/100/100 |
| /how-to-write-an-explainer-video-script/ | 0 failing | 2,604/2,604 | no FAQ schema on live | 0 | 100/99/100 |
| /2d-animation-cost/ (migrated) | 0 failing | 3,667/3,667 | 6 = 6 | 0 | 91, 88, 88 /100/100 (approved exception) |
| /2d-animation-vs-motion-graphics/ (migrated) | 0 failing | 3,388/3,388 | 7 = 7 | 0 | 89, 91, 89 /100/100 (approved exception) |
| /motion-graphics-vs-animation/ (migrated) | 0 failing | 4,538/4,538 | 6 = 6 | 0 | 88, 88, 91 /100/100 (approved exception) |

Sitemap: /category/uncategorized/ (+ /page/2–5/) 301 → /blogs/; /404-2/ 404 + noindex; /sitemap.xml 155 URLs incl. /category/anime/ and /category/explainer/; page 66, post 87.
Everything else: markup unchanged except blog-card read times (from the edits) and the removed uncategorized archive pages.
Not done (needs the root layout): preloading only above-the-fold fonts on posts.

## Batch 5c: blog, 9 posts (2026-11-21)
Posts 21–30 by Search Console clicks (`docs/blog-inventory.md`); 9 on the new template, 1 held. Rules R1–R6 applied (wording: `content/changes.md`, batch 5c). Screenshots: `review/batch-5c/` (390 + 1440).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /best-explainer-video-companies-in-australia/ | 0 failing | 4,043/4,043 | 7 = 7 | 0 | 99/100/100 |
| /2d-animation-for-marketing/ | 0 failing | 4,605/4,605 | 5 = 5 | 0 | 100/100/100 |
| /how-to-commission-anime-animation/ | 0 failing | 5,398/5,398 | 6 = 6 | 0 | 90/99/100 |
| /healthcare-explainer-video-examples/ | 0 failing | 4,345/4,345 | 6 = 6 | 0 | 91, 92, 100 /100/100 (first run 85) |
| /how-to-brief-an-anime-studio/ | 0 failing | 5,543/5,543 | 6 = 6 | 0 | 99/99/100 |
| /explainer-video-examples-that-convert/ | 0 failing | 6,491/6,491 | 7 = 7 | 0 (after iframe title fix) | 99, 100, 100 /100/100 |
| /explainer-video-cost-australia/ | 0 failing | 2,852/2,852 | no FAQ schema on live (5 visible) | 0 | 89, 90, 89 /100/100 (approved 87–89 exception) |
| /2d-animation-vs-3d-animation/ | 0 failing | 4,755/4,755 | 7 = 7 | 0 | 91/100/100 |
| /how-much-do-motion-graphics-cost/ | 0 failing | 5,365/5,365 | 6 = 6 | 0 | 100/100/100 |

Also re-checked (R1 consistency edits): /how-much-does-an-anime-opening-cost/ 5,287 words, 6 = 6; /2d-animation-vs-motion-graphics/ 3,408 words, 7 = 7.
Earlier batches: markup unchanged except blog-card read times (from the edits).
Held: /anime-animation-studio-pricing-breakdown/ (open question 1 below).

### Open questions (Batch 5c, not changed)
1. Anime pricing and timeline posts: /anime-animation-studio-pricing-breakdown/ (5c), /how-much-does-anime-animation-cost/ and /motion-manga-pv-vs-full-anime-trailer-cost/ (5d), /how-long-does-anime-animation-take/ (5e). Their subject is our own anime prices, delivery days and rush options, including in the meta descriptions. R5/R1/R2 would leave pricing pages with no prices. Options: (a) remove anyway, (b) rewrite as honest market ranges, (c) keep as they are until after launch (recommended). Held on the earlier template, unchanged.

## Batch 5d: blog, 8 posts (2026-11-21)
Posts 31–40 by Search Console clicks; 8 on the new template, 2 held (anime pricing, batch 5c open question 1). Rules R1–R6 applied; "500+ videos" → "1,000+" (owner). Screenshots: `review/batch-5d/` (390 + 1440).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /anime-style-video-for-brands/ | 0 failing | 3,754/3,754 | 6 = 6 | 0 | 99/97/100 |
| /how-to-explain-a-complex-saas-product/ | 0 failing | 6,362/6,362 | 7 = 7 | 0 | 100/100/100 |
| /voiceover-for-explainer-videos/ | 0 failing | 4,598/4,598 | 5 = 5 | 0 | 99/100/100 |
| /animated-real-estate-video/ | 0 failing | 4,366/4,366 | 6 = 6 | 0 | 99/100/100 |
| /how-to-use-explainer-videos-in-a-sales-funnel/ | 0 failing | 4,930/4,930 | 6 = 6 | 0 | 99/100/100 |
| /explainer-videos-for-healthcare/ | 0 failing | 5,086/5,086 | 6 = 6 | 0 | 99/100/100 |
| /explainer-videos-for-startups-and-investors/ | 0 failing | 3,918/3,918 | 6 = 6 | 0 | 98/100/100 |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | 0 failing (text overlap approved: baseline words run together) | 3,206/3,206 | 7 = 7 | 0 | 100, 100, 100 /100/100 (first run 86) |

Also changed: /explainer-video-production-austin/ (city page, still on its current template): "over 500 animated videos" → "over 1,000"; every live word present; nothing else in its markup changed.
Earlier batches: markup unchanged.

## Batch 5e: blog, 9 posts (2026-11-21)
Posts 41–50 by Search Console clicks; 9 on the new template, 1 held (/how-long-does-anime-animation-take/, batch 5c open question 1). The four AU city posts (Brisbane, Melbourne, Sydney, Perth) use the same post design (owner). Rules R1–R6 applied. Screenshots: `review/batch-5e/` (390 + 1440).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /what-is-an-explainer-video/ | 0 failing | 6,155/6,155 | 7 = 7 | 0 | 99/100/100 |
| /explainer-video-company-in-brisbane/ | 0 failing (meta description approved) | 5,769/5,769 | 8 = 8 | 0 | 99, 99, 88 /100/100 (first run 88) |
| /what-are-motion-graphics/ | 0 failing | 5,700/5,700 | 7 = 7 | 0 | 90, 100, 90 /100/100 (first run 89) |
| /explainer-video-company-in-melbourne/ | 0 failing | 4,837/4,837 | 8 = 8 | 0 | 100/100/100 |
| /explainer-videos-for-saas-companies/ | 0 failing | 6,980/6,980 | 6 = 6 | 0 | 90/100/100 |
| /medical-device-explainer-videos/ | 0 failing | 4,900/4,900 | 6 = 6 | 0 | 90/100/100 |
| /explainer-video-company-in-sydney/ | 0 failing | 5,260/5,260 | 8 = 8 | 0 | 99/100/100 |
| /explainer-video-company-in-perth/ | 0 failing | 5,188/5,188 | 8 = 8 (after FAQ fix) | 0 | 99, 100, 99 /100/100 |
| /explainer-videos-for-fintech-and-financial-services/ | 0 failing | 5,368/5,368 | 7 = 7 | 0 | 91/100/100 |

Earlier batches: markup unchanged, except Brisbane's meta description showing as its card excerpt on 12 listing/related pages ("14 business days" → "3 to 4 weeks", the approved edit).

### Checks that needed a fix
- Perth writes FAQ answers as an inline-only div: the FAQ design did not pick them up (schema 8, visible 0). The parser now reads that format; no other page changed.

### Open questions (Batch 5e, not changed)
- None new. Still open: batch 5c question 1 (anime pricing and timeline posts, 4 held).

## Anime pricing posts (2026-11-21)
Owner: prices stay as estimates, delivery times and rush removed. Screenshots: `review/batch-anime-pricing/`.

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /anime-animation-studio-pricing-breakdown/ | 0 failing | 2,871/2,871 | 6 = 6 (after section-split fix) | 0 | 100/100/100 |
| /how-much-does-anime-animation-cost/ | 0 failing (overlap approved: removed timeline column) | 2,290/2,290 | 6 = 6 | 0 | 99/100/100 |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | 0 failing (meta description + overlap approved) | 2,827/2,827 | 6 = 6 | 0 | 99/100/100 |

Earlier batches: unchanged, except the motion manga post's meta description shown as a card excerpt on 3 listing/related pages.
### Open questions
1. /how-long-does-anime-animation-take/ (held): its subject is delivery time. A: label the timelines as estimates and remove only the rush section; B: remove all timelines; C: keep on the earlier template.
2. /how-to-get-your-manga-animated/: its anime prices were removed in the 5a+5b follow-ups (R5). Restore them as estimates (delivery still removed)?

## Timeline post and manga prices (2026-11-22)
Owner answers to the open questions above: 1 = option A (timelines kept, labelled as estimates, rush section removed); 2 = manga prices restored as estimates, delivery still removed. Screenshots: `review/batch-anime-pricing/`.

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /how-long-does-anime-animation-take/ | 0 failing (overlap approved: rush section removed) | 1,977/1,977 | 6 = 6 | 0 | 99/100/100 |
| /how-to-get-your-manga-animated/ | 0 failing | 2,363/2,363 | 6 = 6 | 0 | 90, 99, 99 /100/100 |

Earlier batches: unchanged, except the timeline post's read time on its card on /vtuber-animation-cost/ (9 → 8 min).
### Open questions
- None. Nothing is held: 50 of 75 posts are on the new template; 25 remain for 5f–5h.

## Batch 5f: blog, 9 posts (2026-11-22)
Rules R1–R7. Screenshots: `review/batch-5f/`. Also in this commit: the timeline post's meta description now starts "…Take? Estimated: motion manga PV (7–14 days)…" (approved SEO difference).

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /explainer-video-company-in-miami/ | 0 failing (overlap approved: duration column) | 3,522/3,522 | 8 = 8 | 0 | 100/100/100 |
| /startup-explainer-video-examples/ | 0 failing | 4,922/4,922 | 5 = 5 | 0 | 97/97/100 (after removing empty links) |
| /explainer-video-storyboard/ | 0 failing | 4,847/4,847 | 6 = 6 | 0 | 98/100/100 |
| /explainer-video-company-in-chicago/ | 0 failing | 5,457/5,457 | 5 = 5 (after FAQ fix) | 0 | 99/100/100 |
| /explainer-video-cost-usa/ | 0 failing | 2,835/2,835 | live has none; 0 | 0 | 90/100/100 |
| /explainer-video-company-in-austin/ | 0 failing | 5,134/5,134 | 8 = 8 | 0 | 99/100/100 |
| /explainer-videos-for-employee-onboarding/ | 0 failing | 4,503/4,503 | 6 = 6 | 0 | 100/100/100 |
| /what-is-2d-animation/ | 0 failing (H3 approved) | 4,124/4,124 | 8 = 8 | 0 | 99/100/100 |
| /how-to-measure-explainer-video-roi/ | 0 failing | 4,539/4,539 | 6 = 6 | 0 | 100/100/100 |

Earlier batches: markup unchanged, except the timeline post's new meta description shown as its card excerpt on 8 listing/related pages.

### Checks that needed a fix
- Chicago writes its FAQ as `<details><summary>` accordions: the FAQ design did not pick them up (schema 5, visible 0). The parser now reads that format; no other page changed.
- /startup-explainer-video-examples/ accessibility 94: empty YouTube thumbnail links had no name. Removed (the Play links stay).
- Note: Miami's "96% of people…" sentence does not render; it is a held claim stripped site-wide since 2026-11-03 (lib/render.ts), not a template loss.

### Open questions (Batch 5f, not changed)
- None new.

## Batch 5g: blog, 8 posts (2026-11-22)
Rules R1–R7. Screenshots: `review/batch-5g/`.

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /how-to-use-an-explainer-video-on-a-landing-page/ | 0 failing | 4,871/4,871 | 5 = 5 | 0 | 92/100/100 |
| /explainer-video-company-in-adelaide/ | 0 failing | 4,339/4,339 | 8 = 8 | 0 | 100/100/100 |
| /motion-graphics-for-corporate-communication/ | 0 failing | 5,845/5,845 | 6 = 6 | 0 | 97/100/100 |
| /explainer-video-company-in-canberra/ | 0 failing | 4,616/4,616 (after FAQ fix) | 7 = 7 | 0 | 99/100/100 |
| /patient-education-videos-animated-vs-live-action/ | 0 failing | 4,844/4,844 | 6 = 6 | 0 | 99/100/100 |
| /explainer-videos-for-government-and-education/ | 0 failing | 5,390/5,390 | 7 = 7 | 0 | 100/100/100 |
| /explainer-video-company-in-los-angeles/ | 0 failing | 5,812/5,812 | 5 = 5 | 0 | 99/100/100 |
| /internal-comms-video-animated-vs-talking-head/ | 0 failing | 4,064/4,064 | 6 = 6 | 0 | 99/100/100 |

Earlier batches: markup unchanged except three missed "14 days" spots now fixed under R2 (Chicago FAQ stat, /2d-animation-styles/ H3 card, /how-long-does-2d-animation-take/ stat; H3 change approved in parity).

### Checks that needed a fix
- Canberra: the first FAQ question holds a link, so the parser skipped it and the Q&A was missing (content check caught 60+ missing live words). Fixed in the parser; no other page changed.

### Open questions (Batch 5g, not changed)
1. Canberra FAQ: "Canberra clients regularly tell us that our process is faster and more structured than working with a generalist local studio…" is a client-feedback claim. Keep, or remove unless it can be sourced?

## Batch 5h: blog, 8 posts (2026-11-22)
Rules R1–R7. Screenshots: `review/batch-5h/`.

| Post | Parity | Live words | FAQ schema = visible | Contrast | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|
| /vtuber-animation-studio-usa/ | 0 failing | 2,508/2,508 | 6 = 6 | 0 | 99/100/100 |
| /saas-onboarding-vs-explainer-video/ | 0 failing (H3 approved) | 9,473/9,473 | 7 = 7 | 0 | 100/100/100 |
| /explainer-videos-for-property-developers/ | 0 failing | 4,348/4,348 | 6 = 6 | 0 | 100/100/100 |
| /residential-vs-commercial-real-estate-video/ | 0 failing | 4,430/4,430 | 6 = 6 | 0 | 100/100/100 |
| /investor-relations-video/ | 0 failing | 4,359/4,359 | 6 = 6 | 0 | 99/100/100 |
| /vtuber-animation-cost/ | 0 failing | 2,344/2,344 | 6 = 6 | 0 | 98/100/100 |
| /explainer-video-company-in-new-york/ | 0 failing | 6,219/6,219 | 10 = 10 | 0 | 99/100/100 |
| /explainer-video-company-in-san-francisco/ | 0 failing | 6,005/6,005 | 8 = 8 | 0 | 100/100/100 |

Earlier batches: markup unchanged.

### Open questions (Batch 5h, not changed)
1. R7 applied to VTuber animation (treated as anime work): /vtuber-animation-cost/ prices and timelines kept and labelled as estimates, /vtuber-animation-studio-usa/ timelines labelled. Confirm VTuber counts as anime work for R7.
2. /vtuber-animation-cost/ meta description lists prices without "estimated"; adding it would push it past 160 characters unless live words are cut. Leave, or shorten (which words)?
3. /explainer-video-company-in-new-york/: buyer advice "Ask for a guaranteed delivery date in the contract, not an estimate." and "a guaranteed timeline commitment" (about any studio). Keep, or soften to "confirmed"?

## Step 5 summary: blog (2026-11-22)

### Posts migrated: 75 of 75
All 75 blog posts are on the new post template (`content/blog-rollout.json`): 5a 10, 5b 10, 5c 9, 5d 8, 5e 9, anime pricing + timeline 4, 5f 9, 5g 8, 5h 8. Nothing is held. Commits: 50d3821 (5a), 777017a (5b), 01bb99c (5a+5b follow-ups), abe8832 (5c), 8406e67 (5d), f1bb133 (5e), 1855000 (anime pricing), 9befcc6 (timeline + manga), 9e0e39d (5f), e71d91f (5g), 9c1518f (5h). Not pushed.

Final checks (after 5h): parity 0 failing (1,148 URLs, 3,781 diffs, all approved); every live word present on every post, apart from the approved removals below and the held "96% of people" claim (stripped site-wide since 2026-11-03); FAQPage schema only where live has one, always equal to the visible questions; contrast 0; Lighthouse mobile performance 90+ on every post except the four exceptions below. Screenshots: `review/batch-5a/` … `review/batch-5h/`, `review/batch-5ab-followups/`, `review/batch-anime-pricing/`.

### Exceptions
- Lighthouse mobile performance 87–89, migrated as approved exceptions (owner rule "87–89: migrate and log"): /2d-animation-cost/ (91, 88, 88), /2d-animation-vs-motion-graphics/ (89, 91, 89), /motion-graphics-vs-animation/ (88, 88, 91), /explainer-video-cost-australia/ (89, 90, 89). Cause: font files on long posts; the fix (preloading only above-the-fold fonts) needs the root layout, i.e. a site-wide font change, so it was not done ("NO site-wide font change").
- Template fixes made during step 5, each checked against every earlier page (no other page changed): FAQ parsing for four more live formats (question div + answer paragraph; inline-only answer div; `<details><summary>` accordions; a question div holding a link); splitting a wrapper that holds two H2s; skipping a section emptied by an approved edit.
- Three "14 days" spots missed in earlier batches were found by a sweep of all migrated posts and fixed in 5g (Chicago FAQ stat, /2d-animation-styles/ H3 card, /how-long-does-2d-animation-take/ stat).

### Open questions (all of step 5, not changed)
1. R7 on the four anime price posts done before R7 (/anime-animation-studio-pricing-breakdown/, /how-much-does-anime-animation-cost/, /motion-manga-pv-vs-full-anime-trailer-cost/, /how-to-get-your-manga-animated/): their prices show without the "estimated" label and the "your exact price is confirmed in your quote" line. Add both, as on /vtuber-animation-cost/?
2. R7 and VTuber: I treated VTuber animation as anime work (/vtuber-animation-cost/ prices and timelines labelled as estimates; /vtuber-animation-studio-usa/ timelines labelled). Confirm.
3. /vtuber-animation-cost/ meta description lists prices without "estimated"; adding it takes the description past 160 characters unless live words are cut. Leave, or shorten (which words)?
4. /explainer-video-company-in-new-york/: buyer advice "Ask for a guaranteed delivery date in the contract, not an estimate." and "a guaranteed timeline commitment" (about any studio). Keep, or change to "confirmed"?
5. /explainer-video-company-in-canberra/ FAQ: "Canberra clients regularly tell us that our process is faster and more structured than working with a generalist local studio…" is a client-feedback claim. Keep, or remove unless it can be sourced?

Earlier open questions (5a 1–6, 5b 1–5, 5c 1, timeline post, manga prices) were all answered by the owner and applied.

### Approved SEO differences (full list for step 5)
Head tags
| Page | Live | Now |
|---|---|---|
| /explainer-video-company-in-brisbane/ (meta description) | "…14 business days…" | "…3 to 4 weeks…" (R2) |
| /motion-manga-pv-vs-full-anime-trailer-cost/ (meta and og:description) | "Motion manga PV costs $800–$3,500 and delivers in 7–14 days. Full anime trailer costs $2,500–$12,000 in 4–6 weeks. …" | "Motion manga PV costs $800–$3,500. Full anime trailer costs $2,500–$12,000. …" (delivery removed) |
| /how-long-does-anime-animation-take/ (meta and twitter:description) | "How Long Does Anime Animation Take? motion manga PV (7–14 days)…" | "How Long Does Anime Animation Take? Estimated: motion manga PV (7–14 days)…" (154 characters) |

Titles, H1s and canonicals: unchanged on every post.

Headings
| Page | Live | Now |
|---|---|---|
| /how-long-does-2d-animation-take/ | H3 "Need a 60-second video in 14 business days?"; H2 "14 Business Day Delivery. No Compromise on Quality."; H2 "Rush Delivery: When Speed Is Worth the Trade-Off" + H3s "When rush delivery makes sense", "What you sacrifice on a rush timeline" | "…in 3 to 4 weeks?"; "3 to 4 Week Delivery. No Compromise on Quality."; rush section removed (R1) |
| /how-to-write-an-explainer-video-script/ | H2 "Skip the Script and Get a Video in 14 Days" | "…in 3 to 4 Weeks" |
| /explainer-video-examples-that-convert/ | H3 "14-business-day delivery"; H2 "Animated Explainer Video Examples That Convert, Delivered in 14 Business Days" | "3 to 4 week delivery"; "…Delivered in 3 to 4 Weeks" |
| /how-to-explain-a-complex-saas-product/, /saas-onboarding-vs-explainer-video/ (twice) | H3 "14-business-day delivery" | "3 to 4 week delivery" |
| /what-are-motion-graphics/ | H3 "14 business day delivery" | "3 to 4 week delivery" |
| /what-is-2d-animation/ | H3 "14 Business Days" | "3 to 4 Weeks" |
| /2d-animation-styles/ | H3 "14 Business Days Standard" | "3 to 4 Weeks Standard" |
| /how-long-does-anime-animation-take/ | H2 "Can Anime Animation Be Rushed?" | section removed (R1); the FAQ question of the same wording stays |
| /best-explainer-video-examples-2026/ | H3s "A — B" | "A, B" (house style, punctuation only) |

Body text below 98% overlap (approved; everything else on the page is word-for-word live)
| Page | Why |
|---|---|
| /how-long-does-2d-animation-take/ | rush section removed (R1) |
| /how-much-does-anime-animation-cost/ | timeline column and delivery days removed |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | delivery days, timeline and rush table rows removed |
| /how-long-does-anime-animation-take/ | rush section removed, rush offers replaced, estimate labels |
| /explainer-video-company-in-miami/ | process table duration column removed (R2) |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | none removed: the baseline runs words together across tags |

URLs and sitemaps
| Item | Live | Now |
|---|---|---|
| /category/uncategorized/ and /page/2–5/ | 200, in /sitemap.xml | 301 → /blogs/, out of the sitemap |
| /404-2/ | 404, in the sitemaps | 404 + noindex, out of the sitemaps |
| /sitemap.xml | 157 URLs | 155 URLs (the two above removed; /category/anime/ and /category/explainer/ kept as on live); page-sitemap 66, post-sitemap 87 |

Structured data: FAQPage is built from the visible questions (same questions as live, answer text follows the logged edits); no other schema type added or removed.

All wording changes (R1–R7 and owner decisions) are logged with before/after in `content/changes.md`.

## Step 5 open questions: answered and applied (2026-11-22)
Owner answers: 1 = yes (add the "estimated" label and the quote line), 2 = VTuber counts as anime work for R7 (confirmed),
3 = shorten the VTuber cost meta description, 4 = New York buyer advice changes "guaranteed" to "confirmed", 5 = keep the
Canberra client-feedback claim. All before/after wording is in `content/changes.md` ("Step 5 open questions: owner answers").

Changed: /anime-animation-studio-pricing-breakdown/, /how-much-does-anime-animation-cost/,
/motion-manga-pv-vs-full-anime-trailer-cost/, /how-to-get-your-manga-animated/ (R7 price labels),
/vtuber-animation-cost/ (head only) and /explainer-video-company-in-new-york/ ("confirmed").
No change: /vtuber-animation-studio-usa/ (Q2 confirms the 5h labels), /explainer-video-company-in-canberra/ (Q5 keep).

| Check | Result |
|---|---|
| npm run build (tsc + lint) | passes; 180 pages scanned, 0 unconfirmed content, 0 price mismatches |
| Markup compare against the previous build | 6 pages changed as intended, plus the VTuber cost meta description shown as its card excerpt on 3 related/listing pages (/2d-animation-cost/, /how-to-get-a-vtuber-model-made/, /vtuber-animation-studio-usa/). Every other page byte-identical after normalising build hashes. Text-only: no element added, removed or changed on any page |
| scripts/content-check.ts | every live word present on all 7 pages touched or reviewed (2,883 / 2,318 / 2,852 / 2,385 / 2,344 / 6,219 / 4,616) |
| seo:parity (1,148 URLs) | 3,782 diffs, 3,782 approved, 0 failing (one new approved diff: the VTuber cost meta description) |
| FAQ schema = visible | 6 / 6 / 6 / 6 / 6 / 10 / 7, each question and answer present in the visible copy |
| Contrast, Lighthouse mobile | not re-run: the edits change text inside existing elements only (no element, class or style change anywhere, verified in the markup compare), so the 5h and anime-pricing results stand |
| Screenshots | none (owner: no screenshots for review; Cowork checks visuals) |

Note: `scripts/content-check.ts` needs `npx tsx --conditions react-server` under Next 16, otherwise `lib/content.ts` fails on
its `server-only` import. A leftover untracked `scripts/tmp-show.ts` was failing lint (prefer-const) and was removed from the
repo (kept in the session scratchpad).

## Batch 6 New York pilot: 4 city pages (2026-11-22)
One page from each city family. Screenshots: `review/batch-6-ny/` (390 + 1440, git-ignored). All wording changes with before/after: `content/changes.md` ("Batch 6 New York pilot"). Rules R8-R11 added to the standing rules.

### City page inventory (checked against the sitemaps)
43 pages carry `template: "location"`, and every one of them is in exactly one sitemap. None is missing from both.

| Family | Pages | Sitemap | Template |
|---|---|---|---|
| /animation-studio-{city}/ | 13 | page-sitemap | LiveServiceTemplate |
| /anime-animation-studio-{city}/ | 6 (incl. texas) | page-sitemap | LiveServiceTemplate |
| /explainer-video-production-{city}/ | 12 (6 US, 6 AU) | page-sitemap | LiveServiceTemplate |
| /2d-animation-services-in-{city}/ | 12 (6 US, 6 AU) | post-sitemap | PostTemplate |

13 + 6 + 12 = 31 on the service template and 12 on the post template, which matches the approved split. One correction to the brief: the 12 `/explainer-video-company-in-{city}/` pages are listed there as part of the 31, but they are blog posts that were already migrated to the post template in step 5 (batches 5e, 5f, 5g, 5h). Counting them would make 55 pages, not 43, so step 6 leaves them alone.

### Pages

| Page | Parity | Live words | FAQ schema = visible | Contrast | 390 px page h-scroll | Lighthouse mobile (P/A/BP) |
|---|---|---|---|---|---|---|
| /animation-studio-new-york/ | 0 failing | 4,113/4,113 | live has none; none added | 0 | none | 86/100/100 (see the note below) |
| /anime-animation-studio-new-york/ | 0 failing | all but the removed rush sentence (R1) | 6 = 6 | 0 | none | 85/100/100 |
| /explainer-video-production-new-york/ | 0 failing (3 approved diffs) | all but the held Google review cards | 10 = 10 | 0 | none | 91/100/100 |
| /2d-animation-services-in-new-york/ | 0 failing | 4,142/4,142 | 5 = 5 | 0 | none | 84/100/100 |

Whole site: parity 1,148 URLs, 3,787 diffs, 3,787 approved, 0 failing. Markup compare against the previous build: only these 4 pages changed (plus the 9 from the step 5 open-questions commit); every other page is byte-identical once the asset hashes are normalised.

**Lighthouse is not a pass or fail in this run.** The machine was at load average 4.8-6.4 (Word, VS Code and Chrome open), and two pages that scored 99 in their own batches measured 89 (/anime-trailer-production/, batch 4) and 84 (/explainer-video-company-in-new-york/, batch 5h) in the same session. The pilot pages measure level with or above those controls, so there is no sign of a regression, but the 90+ gate is unverified. Worth one quiet re-run before the batch is called done. Accessibility and best practices are 100 on all four.

### Template changes (each checked against every earlier page: no other page's markup changed)
- FAQPage schema is now added on live-content service pages only where the live page has one, as it already worked for blog posts. /animation-studio-new-york/ has no live FAQPage, so it gets none. Every page rolled out before this had one, so none of them changed.
- `sections.process: -1` for pages whose live copy has no process section. All 31 city pages are in that position.
- New block option `layout: "raw"`: renders a live section as its own markup. Used for the tabbed buyer's guide on /animation-studio-new-york/ (six questions, each with "Red flag" and "Where we stand" panels), which the FAQ and block parsers both strip words from.
- New block option `scrollX`: a live row wider than a phone scrolls inside its block instead of scrolling the page. Used for the two neighbourhood marquees on /animation-studio-new-york/, which otherwise gave the page a horizontal scrollbar at 390 px.
- Links inside dark live-markup sections are now underlined (`.svc-raw-dark a`). Without it, a lemon link inside grey text failed the Lighthouse "links rely on colour" check (accessibility 97 on /anime-animation-studio-new-york/). Only that one page has such a link, so no other page changed.

### Duplicate content on live, by family
Share of each page's body text (5-word sequences) that also appears on another page in the same family. Report only, nothing rewritten.

| Family | Mean | New York | Range |
|---|---|---|---|
| /anime-animation-studio-{city}/ | 60.6% | 69.1% | 39.6% (texas) to 69.1% (new york) |
| /animation-studio-{city}/ | 52.8% | 55.1% | 33.0% (washington-dc) to 65.9% (boston) |
| /explainer-video-production-{city}/ | 28.1% | 27.0% | 2.8% (austin) to 62.1% (chicago) |
| /explainer-video-company-in-{city}/ (step 5, for comparison) | 17.9% | 4.0% | 3.7% (san-francisco) to 35.8% (melbourne) |
| /2d-animation-services-in-{city}/ | 15.9% | 13.2% | 3.5% (adelaide) to 35.9% (sydney) |

The two anime and animation-studio families are the templated ones: around half to two thirds of the body text of a typical page in them also sits on a sibling page. The explainer and 2D families are mostly distinct. Word counts: animation-studio about 4,000, anime about 2,600, explainer-production 1,700-3,300, 2D services 4,100-6,300.

### R11: same-city sibling links on live (suggestion only, nothing added)
| Page | Already links to | Missing sibling links |
|---|---|---|
| /animation-studio-new-york/ | all three siblings, plus /explainer-video-company-in-new-york/ | none |
| /2d-animation-services-in-new-york/ | /explainer-video-production-new-york/, /explainer-video-company-in-new-york/ | /animation-studio-new-york/, /anime-animation-studio-new-york/ |
| /anime-animation-studio-new-york/ | none | all three |
| /explainer-video-production-new-york/ | none | all three |

So the links run one way: the animation-studio page feeds the other three and gets nothing back. Suggestion for a later SEO batch (Phase 4, not now): a same-city line on each page pointing at its siblings.

### Open questions (Batch 6, nothing changed)
1. **R8, the New York address.** /explainer-video-production-new-york/ claims a physical studio in eight places, including a street address, a postcode and opening hours ("Studio Location / Jamaica Ave, Woodhaven, New York, NY 11421 … Mon to Fri, 9:00 AM to 6:00 PM EST", "Woodhaven is 30 minutes from Midtown Manhattan by subway", "in-person briefing sessions … at our Queens studio"). /animation-studio-new-york/ says the opposite on the same site: "We are not based in New York and we do not pretend to be." Both are live wording and both stay until you decide. Which one is right, and should the other change at launch or later?
2. **R10, the rating in the schema.** /explainer-video-production-new-york/ carries `aggregateRating` 4.9 from 87 reviews in its live structured data, while the visible copy on that page and the rest of the site says 5.0. Keep as live, or align?
3. **Live Google reviews.** The eight review cards on /explainer-video-production-new-york/ (Luis S., Founder and Creative Director at Coat Studio, Bronx NY; Kole S.; Angelo C., creator of Larry N' Leonard; and five more, each with a date and a project title) are held until you confirm them, as on earlier batches. They are presented as Google reviews, so they should be quick to confirm. Confirm them and I will add the names to content/reviews-confirmed.json so they show alongside the homepage set.
4. **No price card on /animation-studio-new-york/.** The live page states no prices at all, so I did not add the published Launch/Growth card. But it links to /explainer-video-pricing/ six times and its buyer's guide says "Both plans published in full" and "Source files on the Pro plan". Add the approved $2,500 / $5,000 card, or leave the page price-free? The same question will apply to the other 12 pages in that family.
5. **Trust band on /explainer-video-production-new-york/.** The shared band needs one line; I used "Explainers for *New York teams*, from startups to enterprise.", following the approved pattern for the industry pages. Approve or reword.
6. **The shared work rows.** I left them off all four pages (`workRows: []`), so each page shows only its own live work. The explainer industry pages do show them. Add our five verified project rows to city pages, or keep city pages to their own content?
7. **Trust band timeline stat on /animation-studio-new-york/.** The shared band shows "3–4 weeks, brief to final" on every non-custom-quote page. This page sells 2D, motion graphics, 3D and anime, and anime and 3D are custom quote. Keep the shared band as is, or drop the timeline stat on the multi-format city pages?

## Batch 6-2d: the 11 remaining 2D city posts (2026-11-22)
All 12 `/2d-animation-services-in-{city}/` posts are now on the post template. Screenshots: `review/batch-6-2d/` (390 + 1440). Wording changes: `content/changes.md` ("Batch 6-2d").

| Post | Parity | Live words | FAQ schema = visible | a11y (contrast, links, alt, names) | 390 px h-scroll |
|---|---|---|---|---|---|
| /2d-animation-services-in-adelaide/ | 0 failing | 4,581/4,581 | 8 = 8 | 0 | none |
| /2d-animation-services-in-austin/ | 0 failing | 5,380/5,380 | 8 = 8 | 0 | none |
| /2d-animation-services-in-brisbane/ | 0 failing | 5,812/5,812 | 8 = 8 | 0 | none |
| /2d-animation-services-in-canberra/ | 0 failing | 5,387/5,387 | 7 = 7 | 0 | none |
| /2d-animation-services-in-chicago/ | 0 failing | 6,246/6,246 | 5 = 5 | 0 | none |
| /2d-animation-services-in-los-angeles/ | 0 failing | 5,824/5,824 | 5 = 5 | 0 | none |
| /2d-animation-services-in-melbourne/ | 0 failing | 4,364/4,364 | 8 = 8 | 0 | none |
| /2d-animation-services-in-miami/ | 0 failing | 4,574/4,574 | 8 = 8 | 0 | none |
| /2d-animation-services-in-perth/ | 0 failing | 4,627/4,627 | 8 = 8 | 0 | none |
| /2d-animation-services-in-san-francisco/ | 0 failing | 5,573/5,573 | 8 = 8 | 0 | none |
| /2d-animation-services-in-sydney/ | 0 failing | 5,551/5,551 | 8 = 8 | 0 | none |

Whole site: parity 1,148 URLs, 3,805 diffs, 3,805 approved, 0 failing (no new approved diff was needed). Markup compare: only these 11 pages changed; the single other difference is the position of Next's own `next-size-adjust` meta tag on /3d-animation/, which the build emits in a different order between runs. The earlier two 2D posts (Adelaide and Canberra) turned out not to be truncated after all: they carry 4,581 and 5,387 words in two section wrappers instead of nine to thirteen.

Not re-run: Lighthouse, for the reason in the New York pilot section (the machine is loaded and the controls measure 10 to 15 points below their batch-time scores). The post template is unchanged in this batch, so the pilot's numbers stand.

### Open questions (Batch 6-2d)
- None new.

## Batch 6-explainer: the 11 remaining explainer city pages (2026-11-22)
All 12 `/explainer-video-production-{city}/` pages are now on the service template, live-content variant. Screenshots: `review/batch-6-explainer/` (390 + 1440). Wording changes: `content/changes.md` ("Batch 6-explainer").

| Page | Parity | Live words | FAQ schema = visible | a11y | 390 px h-scroll |
|---|---|---|---|---|---|
| /explainer-video-production-adelaide/ | 0 failing (4 approved diffs) | all but the R1, R2 and R5 removals | 7 = 7 | 0 | none |
| /explainer-video-production-austin/ | 0 failing (4) | all but the removals and the held reviews | 7 = 7 | 0 | none |
| /explainer-video-production-brisbane/ | 0 failing (4) | all but the removals | 7 = 7 | 0 | none |
| /explainer-video-production-canberra/ | 0 failing (4) | all but the removals | 7 = 7 | 0 | none |
| /explainer-video-production-chicago/ | 0 failing (4) | all but the removals and the held reviews | 10 = 10 | 0 | none |
| /explainer-video-production-los-angeles/ | 0 failing (4) | all but the removals and the held reviews | 10 = 10 | 0 | none |
| /explainer-video-production-melbourne/ | 0 failing (4) | all but the removals | 7 = 7 | 0 | none |
| /explainer-video-production-miami/ | 0 failing (4) | all but the removals and the held reviews | 10 = 10 | 0 | none |
| /explainer-video-production-perth/ | 0 failing (3) | all but the removals | 7 = 7 | 0 | none |
| /explainer-video-production-san-francisco/ | 0 failing (3) | all but the removals | 10 = 10 | 0 | none |
| /explainer-video-production-sydney/ | 0 failing (4) | all but the removals | 10 = 10 | 0 | none |

Whole site: parity 1,148 URLs, 3,842 diffs, 3,842 approved, 0 failing (35 new approved diffs: 6 titles, 10 meta descriptions, 10 heading sets, 9 text-overlap). Markup compare: these 11 pages, plus the new meta descriptions showing as card excerpts on /explainer-video-pricing/ and /saas-explainer-video/, plus the `next-size-adjust` meta reordering on /2d-animation-studio/ that the build emits differently between runs. a11y here is the contrast, link-in-text, image-alt, link-name and button-name checks at both widths.

**A content loss the checks caught.** The generated configs placed every live block but not the live process section, which is `sections.process` rather than a block, so the four-phase process section silently disappeared on Austin, Canberra, Melbourne and Perth (the content check showed 60 to 80 missing words each, and parity showed 6 missing headings on Canberra). Fixed by placing "process" in those four orders, and `lib/service.ts` now throws when a page has a live process section that the order does not place, so it cannot happen again on the remaining families.

Not re-run: Lighthouse, as in the pilot (loaded machine, controls 10 to 15 points low).

### Open questions (Batch 6-explainer)
1. **Currency on the two AU pages.** Adelaide and Brisbane published unapproved prices: "3 to 4 week delivery from $1,500", a schema priceRange of "AU$1,500 to AU$15,000" and "starts at AU$1,500 for a 60-second custom 2D animated video". R5 allows only the approved prices, so I replaced them with the published $2,500 (Launch) and $5,000 (Growth), which are USD. That means two AU pages now quote USD without saying so. Options: leave as is, add "USD", or publish an AU price pair for these pages.
2. **Six page titles changed** (Adelaide, Austin, Brisbane, Melbourne, Miami, Sydney) because each one stated a 14-day delivery. R2 required it, and the titles otherwise keep their wording and length, but these are ranking pages, so flagging it: "Explainer Video Production Austin | 14 Days | Magic Motion Studio" now reads "… | 3 to 4 Weeks | …". If you would rather keep the titles untouched until launch, I can revert just the titles and keep the body fixes.
3. **Austin's held reviews: resolved 2026-11-22.** Lauren K. and Daniel P. are confirmed real and now show on this page (and on /fintech-explainer-video/, /healthcare-explainer-video/ and /motion-graphics-services/, where they were held in batches 1 and 3). The review stats (98% on-time delivery, 85% client return rate) stay held as unsourced.

## Batch 6-studio: the 12 remaining animation studio city pages (2026-11-22)
All 13 `/animation-studio-{city}/` pages are now on the service template, live-content variant. Screenshots: `review/batch-6-studio/` (390 + 1440). Wording: `content/changes.md` ("Batch 6-studio").

| Page | Parity | Live words | FAQ schema = visible | a11y | 390 px h-scroll |
|---|---|---|---|---|---|
| /animation-studio-atlanta/ | 0 failing (1 approved diff) | all but the held review block | live has none; none added | 0 | none |
| /animation-studio-austin/ | 0 failing | 4,275/4,275 | live has none; none added | 0 | none |
| /animation-studio-boston/ | 0 failing (1) | all but the held review block | live has none; none added | 0 | none |
| /animation-studio-chicago/ | 0 failing | 3,939/3,939 | live has none; none added | 0 | none |
| /animation-studio-dallas/ | 0 failing (1) | all but the held review block | live has none; none added | 0 | none |
| /animation-studio-houston/ | 0 failing | 3,553/3,553 | 8 = 8 | 0 | none |
| /animation-studio-los-angeles/ | 0 failing | 4,443/4,443 | live has none; none added | 0 | none |
| /animation-studio-philadelphia/ | 0 failing | 4,358/4,358 | live has none; none added | 0 | none |
| /animation-studio-portland/ | 0 failing (1) | all but the held review block | live has none; none added | 0 | none |
| /animation-studio-san-francisco/ | 0 failing | 4,444/4,444 | live has none; none added | 0 | none |
| /animation-studio-seattle/ | 0 failing (1) | all but the held review block | live has none; none added | 0 | none |
| /animation-studio-washington-dc/ | 0 failing | 4,336/4,336 | live has none; none added | 0 | none |

Whole site: parity 1,148 URLs, 3,843 diffs, 3,843 approved, 0 failing (5 new approved diffs, all text-overlap on the pages whose review block is held). Markup compare: this batch touches no shared file, only the 12 new per-page configs, 5 per-page edits and these notes, so no other page can change; the whole-site parity run confirms every other page still matches its baseline. (The automated compare for this batch was inconclusive: `git stash` leaves new untracked config files in place, so the "before" build was identical to the "after" one. Worth using `git stash -u` for the next family.) Seven of the 12 are word-for-word complete; the other five are missing only the held review block. No title, meta description or heading changed on any of the 12.

### Open questions (Batch 6-studio)
1. **The three reviewers: resolved 2026-11-22.** James L., Sarah K. and Marcus R. are confirmed real and now show on Atlanta, Boston, Dallas, Portland and Seattle (and on /2d-animation-studio/, which reaches them in step 7) with their quotes, names, roles and project lines. Four parts of each live card still do not appear, because the review design has no slot for them: the card headline above the quote (a sentence the quote itself repeats), the "Read full review" link, the avatar initials, and the per-review result figures, which stay held with the other unsourced stats. The five pages now pass text-overlap outright, so their approved diffs were removed.
2. **Still no price card on this family**, for the reason in the pilot: none of the 13 pages states a price. Pilot open question 4 covers all of them.

## Batch 6-anime: the 5 remaining anime city pages (2026-11-22)
All 6 `/anime-animation-studio-{city}/` pages are now on the service template, live-content variant. Screenshots: `review/batch-6-anime/` (390 + 1440). Wording: `content/changes.md` ("Batch 6-anime").

| Page | Parity | Live words | FAQ schema = visible | a11y | 390 px h-scroll |
|---|---|---|---|---|---|
| /anime-animation-studio-chicago/ | 0 failing | 2,591/2,591 | 6 = 6 | 0 | none |
| /anime-animation-studio-los-angeles/ | 0 failing | 2,465/2,465 | 6 = 6 | 0 | none |
| /anime-animation-studio-san-francisco/ | 0 failing | 2,818/2,818 | 6 = 6 | 0 | none |
| /anime-animation-studio-seattle/ | 0 failing | 2,640/2,640 | 6 = 6 | 0 | none |
| /anime-animation-studio-texas/ | 0 failing | 2,566/2,566 | 6 = 6 | 0 | none |

Whole site: parity 1,148 URLs, 3,848 diffs, 3,848 approved, 0 failing, and no new approved diff was needed: every page is word-for-word complete apart from the rush sentences, which the overlap already tolerates. No title, meta description or heading changed.

**A second content loss the guard did not cover.** Chicago, Seattle and Texas each have two sections the classifier reads as a process, and only one can be `sections.process`; the other had no block and no place in the order, so it would have disappeared (the services list on Chicago and Seattle, the real six-stage process on Texas). Caught before the batch ran by reading the generated configs, and fixed by making the services list a use-case block and pointing `sections.process` at the real process section. Worth a follow-up: `lib/service.ts` should refuse a config that leaves any live section unplaced, not just the process one.

### Open questions (Batch 6-anime)
- None new.

## Step 6 summary: city pages (2026-11-22)
All 43 city pages are migrated: 31 on the service template (13 `/animation-studio-{city}/`, 6 `/anime-animation-studio-{city}/`, 12 `/explainer-video-production-{city}/`) and 12 `/2d-animation-services-in-{city}/` on the post template. Commits: 9e38a27 (New York pilot), e4cde30 (2D city posts), 4a742d8 (explainer city pages), dcc77bc (animation studio city pages) and this one. Nothing is pushed.

Final checks: build (tsc + lint) passes; parity 1,148 URLs, 3,848 diffs, all approved, 0 failing; every live word present on every city page apart from the logged R1, R2, R5 and R6 removals and the review blocks held since batch 1; FAQ schema only where the live page has one and always equal to the visible questions; contrast, link-in-text, image-alt, link-name and button-name checks 0 at 390 and 1440, and no horizontal page scroll anywhere. Screenshots: `review/batch-6-ny/`, `review/batch-6-2d/`, `review/batch-6-explainer/`, `review/batch-6-studio/`, `review/batch-6-anime/`.

Lighthouse is the one gate still unverified for step 6: the machine has been at load average 4.8 to 6.4 throughout, and two control pages that scored 99 in their own batches measured 89 and 84 in the same session. One quiet run across the 43 pages would settle it.

Open questions carried forward: the pilot's seven (the New York trust line, the price card on the animation studio family, the shared work rows, the trust band timeline stat, and the one-way sibling links), the explainer family's three (USD prices on the two AU pages, the six changed titles, Austin's held reviews and stats), and the studio family's three held reviewers.

Next: Step 7, design only, on /2d-animation-studio/, /anime-animation-studio/, /frame-by-frame-anime-animation/, /animation-video-cost/ and /explainer-video-pricing/.

## Published Australian prices on the AU city pages (2026-11-22)
Owner decision: AU$3,950 Launch and AU$7,900 Growth on /explainer-video-production-{adelaide,brisbane,canberra,melbourne,perth,sydney}/. Reasoning and the before/after are in `content/changes.md` ("Published Australian prices").

How it works: `content/pricing.json` gains a "currencies" block holding the published AU amounts, and a page opts in with `"currency": "AUD"`. `servicePricing`, `quizPricingFor` and `toPanelPlans` take that currency, and `localiseMoney` swaps the amounts in shared copy (the trust band summary). Nothing converts at render time, so the published price never drifts with the exchange rate.

| Check | Result |
|---|---|
| Price card, quiz and trust band on all 6 AU pages | AU$3,950 / AU$7,900 |
| US pages unchanged | /explainer-video-production-chicago/ and the rest still read $2,500 / $5,000 |
| parity (1,148 URLs) | 3,848 diffs, all approved, 0 failing, no new approved diff needed |
| build (tsc + lint) | passes |
| a11y and 390 px h-scroll on the 6 pages | 0 violations, no horizontal scroll |
| Screenshots | `review/batch-6-explainer/` re-taken at 390 and 1440 |

### Follow-ups on the AU prices
1. **GST: resolved 2026-11-22.** Magic Motion Studio is not registered for GST and charges none, so AU$3,950 and AU$7,900 are the full prices. The line "No GST applies" now sits under the price card on all six AU pages (held with the amounts in `content/pricing.json`, so it travels with any page that opts into AUD). "inc. GST" and "+GST" are never to be written.
2. **/explainer-video-pricing/ is still USD-only**, and all six AU pages link to it, so an Australian buyer sees AU$3,950 on the city page and $2,500 on the pricing page. The page has no Australian line at all today, so there was nothing to put the GST note on: when step 7 adds an Australian line there, it carries "No GST applies" with it.
3. **The quote form's budget brackets** ("$2,500–5k", "$5k–10k", "$10k–20k") are shared site-wide and still read as USD on the AU pages.
4. **The AU 2D posts** quote AU market ranges in their own copy and show no price card, so they are consistent as they stand.

## Geo currency switching: decided against for now (2026-11-22)
Owner decision: no IP detection and no currency toggle. Each page keeps its own published currency, so the six AU explainer city pages show AUD and everything else shows USD. To revisit after Step 7 and before staging.

The options, for when it comes back:

| Approach | How | Cost |
|---|---|---|
| Geo-defaulted toggle (preferred) | Middleware reads `x-vercel-ip-country`, sets a cookie, a small USD/AUD control next to the price defaults from it and remembers the choice | Keeps static caching, no cloaking question, visitors can correct a wrong guess |
| Silent geo swap | Same cookie, no visible control | The price changes after hydration (visible flicker and a layout-shift risk, since "$2,500" and "AU$3,950" differ in width) and a wrong guess cannot be corrected |
| Prerendered /au/ variants | Middleware rewrites AU visitors to Australian copies of the price pages | No flicker, schema correct per country, but it doubles every price page and needs canonical and hreflang work |
| Dynamic rendering | Price pages render per request | Cleanest output, but gives up the static cache on the pages that convert |

Two constraints to carry forward. Google crawls from US IP addresses, so geo-switching changes what visitors see, not what gets indexed: it is a conversion feature. And the JSON-LD price has to match the visible one, so structured data should stay in each page's own published currency rather than being swapped client-side.

Scope when it happens: the middleware country read, a client currency provider, the toggle, and price formatting in the price card, the estimate quiz, the trust band summary and the quote form's budget brackets, plus the homepage hero's "Explainers from $2,500" and /explainer-video-pricing/.

## Phase 1 completion summary (2026-11-23)

Every URL in the three sitemaps, with its design status. The sitemaps now hold 155, 66 and 87 URLs; live had 157, 67 and 87, and the difference is the two URLs removed in step 5 and logged there (/category/uncategorized/ and /page/2-5/ now 301 to /blogs/ and are out of the sitemap, /404-2/ is out with a noindex).

| Design | URLs | Count |
|---|---|---|
| service template, live-content variant | `/2d-animation-studio/`, `/3d-animation/`, `/about-us/`, `/animation-studio-atlanta/`, `/animation-studio-austin/`, `/animation-studio-boston/`, `/animation-studio-chicago/`, `/animation-studio-dallas/`, `/animation-studio-houston/`, `/animation-studio-los-angeles/`, `/animation-studio-new-york/`, `/animation-studio-philadelphia/`, `/animation-studio-portland/`, `/animation-studio-san-francisco/`, `/animation-studio-seattle/`, `/animation-studio-washington-dc/`, `/animation-video-cost/`, `/anime-animation-studio-chicago/`, `/anime-animation-studio-los-angeles/`, `/anime-animation-studio-new-york/`, `/anime-animation-studio-san-francisco/`, `/anime-animation-studio-seattle/`, `/anime-animation-studio-texas/`, `/anime-animation-studio/`, `/anime-music-video-production/`, `/anime-opening-animation-studio/`, `/anime-pilot-production-studio/`, `/anime-style-marketing-video/`, `/anime-trailer-production/`, `/corporate-explainer-video/`, `/explainer-video-pricing/`, `/explainer-video-production-adelaide/`, `/explainer-video-production-austin/`, `/explainer-video-production-brisbane/`, `/explainer-video-production-canberra/`, `/explainer-video-production-chicago/`, `/explainer-video-production-los-angeles/`, `/explainer-video-production-melbourne/`, `/explainer-video-production-miami/`, `/explainer-video-production-new-york/`, `/explainer-video-production-perth/`, `/explainer-video-production-san-francisco/`, `/explainer-video-production-sydney/`, `/fintech-explainer-video/`, `/frame-by-frame-anime-animation/`, `/healthcare-explainer-video/`, `/manga-animation-studio/`, `/motion-graphics-services/`, `/real-estate-explainer-video/`, `/saas-explainer-video/`, `/startup-explainer-video/` | 51 |
| post template | `/2d-animation-cost/`, `/2d-animation-for-marketing/`, `/2d-animation-services-in-adelaide/`, `/2d-animation-services-in-austin/`, `/2d-animation-services-in-brisbane/`, `/2d-animation-services-in-canberra/`, `/2d-animation-services-in-chicago/`, `/2d-animation-services-in-los-angeles/`, `/2d-animation-services-in-melbourne/`, `/2d-animation-services-in-miami/`, `/2d-animation-services-in-new-york/`, `/2d-animation-services-in-perth/`, `/2d-animation-services-in-san-francisco/`, `/2d-animation-services-in-sydney/`, `/2d-animation-styles/`, `/2d-animation-vs-3d-animation/`, `/2d-animation-vs-motion-graphics/`, `/animated-real-estate-video/`, `/anime-animation-studio-pricing-breakdown/`, `/anime-style-video-for-brands/`, `/anime-vs-2d-animation/`, `/anime-vs-cartoon-animation/`, `/best-anime-animation-studios-usa/`, `/best-explainer-video-companies-in-australia/`, `/best-explainer-video-examples-2026/`, `/explainer-video-company-in-adelaide/`, `/explainer-video-company-in-austin/`, `/explainer-video-company-in-brisbane/`, `/explainer-video-company-in-canberra/`, `/explainer-video-company-in-chicago/`, `/explainer-video-company-in-los-angeles/`, `/explainer-video-company-in-melbourne/`, `/explainer-video-company-in-miami/`, `/explainer-video-company-in-new-york/`, `/explainer-video-company-in-perth/`, `/explainer-video-company-in-san-francisco/`, `/explainer-video-company-in-sydney/`, `/explainer-video-cost-australia/`, `/explainer-video-cost-usa/`, `/explainer-video-examples-that-convert/`, `/explainer-video-storyboard/`, `/explainer-videos-for-employee-onboarding/`, `/explainer-videos-for-fintech-and-financial-services/`, `/explainer-videos-for-government-and-education/`, `/explainer-videos-for-healthcare/`, `/explainer-videos-for-property-developers/`, `/explainer-videos-for-saas-companies/`, `/explainer-videos-for-startups-and-investors/`, `/healthcare-explainer-video-examples/`, `/how-long-does-2d-animation-take/`, `/how-long-does-anime-animation-take/`, `/how-long-should-an-explainer-video-be/`, `/how-much-do-motion-graphics-cost/`, `/how-much-does-an-anime-opening-cost/`, `/how-much-does-an-explainer-video-really-cost-in-2026/`, `/how-much-does-anime-animation-cost/`, `/how-to-brief-an-anime-studio/`, `/how-to-commission-anime-animation/`, `/how-to-explain-a-complex-saas-product/`, `/how-to-get-a-vtuber-model-made/`, `/how-to-get-your-manga-animated/`, `/how-to-make-an-anime-pilot/`, `/how-to-measure-explainer-video-roi/`, `/how-to-use-an-explainer-video-on-a-landing-page/`, `/how-to-use-explainer-videos-in-a-sales-funnel/`, `/how-to-write-an-explainer-video-script/`, `/internal-comms-video-animated-vs-talking-head/`, `/investor-relations-video/`, `/medical-device-explainer-videos/`, `/motion-graphics-for-corporate-communication/`, `/motion-graphics-for-social-media/`, `/motion-graphics-vs-animation/`, `/motion-manga-pv-vs-full-anime-trailer-cost/`, `/patient-education-videos-animated-vs-live-action/`, `/residential-vs-commercial-real-estate-video/`, `/saas-onboarding-vs-explainer-video/`, `/startup-explainer-video-examples/`, `/toon-boom-harmony-vs-clip-studio-paint/`, `/voiceover-for-explainer-videos/`, `/vtuber-animation-cost/`, `/vtuber-animation-studio-usa/`, `/what-are-motion-graphics/`, `/what-is-2d-animation/`, `/what-is-an-explainer-video/`, `/what-is-anime-animation/`, `/what-is-frame-by-frame-animation/`, `/what-software-do-anime-studios-use/` | 87 |
| case-study design | `/bee-bot-educational-animation/`, `/bitbrawl/`, `/bitzer-ag-animated-explainer-video/`, `/dolan-christmas-animation/`, `/educational-animation-series/`, `/homes-by-westbay-real-estate-explainer-video/`, `/larry-n-leonard-adult-animated-comedy-pilot/` | 7 |
| portfolio and case-study designs | `/animation-portfolio/`, `/case-studies/` | 2 |
| archive list design | `/category/anime/`, `/category/explainer/` | 2 |
| service template (the reference build) | `/explainer-video-production/` | 1 |
| homepage, locked design | `/` | 1 |

**Done: 151 of 155.** The four that are not:

| URL | Why it is still on the old template | What it needs |
|---|---|---|
| `/blogs/` | blog index still on the import template; its paginated pages use the archive design | Route it to the same `ArchiveList` the paginated pages use. A routing change, not a design one. |
| `/contact/` | form page still on the import template | A form page, not a service page: the shared quote panel plus the live heading and copy. |
| `/privacy-policy/` | legal pages render through the generic article template | Long legal text. It renders through the generic article template with the new shell and typography; it needs a decision on whether that counts as done. |
| `/terms/` | legal pages render through the generic article template | Same as the privacy policy. |

### Approved SEO differences: 141 rules in `baseline/approved-diffs.json`

| Check | Rules | What they cover |
|---|---|---|
| heading-missing | 46 | headings that stated a day count, process step day labels, and headings removed with a rush section |
| text-overlap | 38 | pages whose body differs by more than 2%: R1, R2, R5 and R6 removals, replaced form shells and the review stats held before yesterday |
| description | 19 | meta descriptions where our delivery was a day count, the VTuber estimate label, and the AU price lines |
| h1 | 12 | the homepage and service-page H1 rewrites approved in the brief |
| title | 8 | the six explainer city titles that stated 14 days, plus the two from batch 1 |
| image-missing | 6 | decorative and held media (blocked files, marquee clones) |
| jsonld-type-missing | 6 | LocalBusiness and address nodes replaced by the one global Organization, VideoObjects missing required fields, and the aggregate rating where live nested it in a removed node |
| status | 2 | /404-2/ and the retired category archive |
| redirect-hops | 2 | the two paths that now reach their target in one hop |
| link-missing | 2 | links inside sections replaced by a shared block |

### Open questions at the end of Phase 1
1. **Six explainer city titles changed** (Adelaide, Austin, Brisbane, Melbourne, Miami, Sydney), because each stated a 14-day delivery. R2 required it and the rest of each title is untouched, but these are ranking pages: say the word and I will revert the titles alone and keep the body fixes.
2. **"Starter and Pro" on /animation-video-cost/.** That page still calls our plans by the old names while the approved ones are Launch and Growth. Left as live, since renaming is a copy change.
3. **The four URLs above**: /blogs/, /contact/, /privacy-policy/ and /terms/.
4. **Price card on the 13 animation studio city pages.** None of them states a price, so none shows the card. Pilot question, still open.
5. **Shared work rows on city pages.** Left off all 43, so each city page shows only its own live work.
6. **Trust band timeline stat** on the multi-format studio pages, which shows "3-4 weeks, brief to final" while anime and 3D are custom quote.
7. **One-way sibling links** between the four New York pages, and the same pattern in the other cities. A Phase 4 item.
8. **"50+ Brands Served"** stays held: it was not part of the review-stat confirmation.
9. **Lighthouse** has not been verified since the step 6 pilot. The machine has been at load 4.8 to 6.4 throughout, and controls that scored 99 in their own batches measured 84 to 89 in the same sessions. A quiet window would settle every page in one pass.
10. **The AU prices** reach only the six explainer city pages and the pricing page's Australian line. The quote form's budget brackets are still USD-looking site-wide, and geo currency switching is declined for now.

## Phase 1 completion summary: updated to 155/155 (2026-11-23)
The four URLs listed as outstanding above are done, so every URL in the three sitemaps is on the new design.

| URL | Design now |
|---|---|
| `/blogs/` | `ArchiveList`, the same archive design as `/blogs/page/2-5/` and the category archives |
| `/contact/` | New two-column contact design: live heading, intro and contact cards beside the shared quote form |
| `/privacy-policy/` | New `LegalPage` layout: site shell, display title, last-updated date, one readable 760px column |
| `/terms/` | Same `LegalPage` layout |

**Totals: 155 of 155.** 54 on the service template's live-content variant, 87 on the post template, 7 case studies, 2 portfolio and case-study indexes, 4 archive lists (the blog index plus three paginated and category archives), the explainer hub reference build, the homepage, the contact page and the two legal pages.

Also changed since the first summary: the six explainer city titles are back to the live wording, so all 155 titles match live byte for byte, and their approved title diffs are gone. The old plan names (Starter, Pro, Standard, Premium) are renamed to Launch and Growth on 14 pages. Approved SEO difference rules: 136 after the six title rules were removed and the blog index rule added.

Parity: 1,148 URLs, 0 failing. The blog index now lists every post in live's own order and its text-overlap diff is owner-approved (2026-11-24) as a baseline artifact, with 0 genuinely missing live tokens. See "/blogs/ text-overlap: owner-approved" below for the evidence.

## /blogs/ text-overlap: owner-approved (2026-11-24)
Approved in writing by the owner, with the evidence below, after the one genuine gap was closed.

**What the page does now.** Page 1 lists every post in live's own order, taken from the live index's link order (`lib/archives.ts`), exactly as live did. The paginated pages are unchanged.

**The one genuine gap, closed.** Two live card labels differ from the posts' own titles: "Investor Relations Video: 6 Essential Compliance Rules" and "2D Animation for Marketing: Does It Still Work in 2026?". The archive cards now use those live labels (`content/archive-labels.json`), and nothing else changed: both posts keep their own title and H1. The per-word check against the live index now reports **0 genuinely missing live tokens** (164 distinct tokens, all present).

**Why the overlap figure stays below the 0.98 gate.** It is a measurement artifact, not missing content. The baseline crawl recorded this page's text with no spaces between adjacent elements, so 147 of the 315 tokens in its record are run-together strings that cannot appear in correctly spaced markup:

| Token in the baseline | What it actually is |
|---|---|
| `footerhomeservicesexplainer` | "footer" + "Home" + "Services" + "Explainer…" from the old theme's nav |
| `yorkhow` | the end of one card title and the start of the next |
| `animatedhow`, `graphicshow`, `chicagohow` | the same join, between other card titles |
| `contentskip` | "Skip to content" + "Skip to footer" |

This is the same cause as the approved diff on /how-much-does-an-explainer-video-really-cost-in-2026/ ("the baseline runs words together across tags"). The rule is recorded in `baseline/approved-diffs.json` with `source: owner 2026-11-24 (explicit approval)`.

## Perf + a11y + SEO fixes from Lighthouse (2026-11-24)
Lighthouse mobile, **production build** (`SITE_ENV=production npm run build`, `npm start`), 3 runs per page, **median** below. Next's image cache was warmed first, so the optimiser is not measured cold (on Vercel the CDN serves these). Machine load was 4 to 7 throughout; the spread per page is in the "3 runs" column so you can see the noise. Wording changes: `content/changes.md` ("Perf + a11y + SEO fixes from Lighthouse").

### Results: 90+ in every category on all 20 pages

| Page | Perf (3 runs) | Perf median | A11y | BP | SEO | LCP median | TBT median | Page weight |
|---|---|---|---|---|---|---|---|---|
| /dolan-christmas-animation/ | 95, 96, 96 | 96 | 100 | 100 | 100 | 2.72 s | 57 ms | 1,136 KiB |
| /bitzer-ag-animated-explainer-video/ | 96, 94, 96 | 96 | 100 | 100 | 100 | 2.73 s | 60 ms | 451 KiB |
| /bee-bot-educational-animation/ | 90, 95, 91 | 91 | 100 | 100 | 100 | 3.47 s | 50 ms | 535 KiB |
| /bitbrawl/ | 90, 91, 91 | 91 | 100 | 100 | 100 | 3.41 s | 51 ms | 554 KiB |
| /educational-animation-series/ | 90, 92, 90 | 90 | 100 | 100 | 100 | 3.63 s | 51 ms | 744 KiB |
| /homes-by-westbay-real-estate-explainer-video/ | 96, 96, 94 | 96 | 100 | 100 | 100 | 2.65 s | 60 ms | 441 KiB |
| /larry-n-leonard-adult-animated-comedy-pilot/ | 95, 95, 92 | 95 | 100 | 100 | 100 | 2.96 s | 61 ms | 616 KiB |
| /animation-portfolio/ | 100, 99, 100 | 100 | 100 | 100 | 100 | 1.22 s | 83 ms | 4,125 KiB |
| /case-studies/ | 100, 100, 100 | 100 | 100 | 100 | 100 | 1.21 s | 84 ms | 6,017 KiB |
| /animation-video-cost/ | 100, 100, 100 | 100 | 100 | 100 | 100 | 1.37 s | 55 ms | 721 KiB |
| /anime-animation-studio-chicago/ | 99, 99, 97 | 99 | 100 | 100 | 100 | 1.37 s | 81 ms | 5,382 KiB |
| /anime-animation-studio-texas/ | 99, 99, 99 | 99 | 100 | 100 | 100 | 1.37 s | 81 ms | 5,382 KiB |
| /category/anime/ | 99, 99, 99 | 99 | 100 | 100 | 100 | 1.06 s | 110 ms | 1,020 KiB |
| /category/explainer/ | 77, 100, 100 | 100 | 100 | 100 | 100 | 1.21 s | 53 ms | 751 KiB |
| /anime-vs-2d-animation/ | 100, 99, 99 | 99 | 100 | 100 | 100 | 1.37 s | 69 ms | 555 KiB |
| /what-is-frame-by-frame-animation/ | 100, 99, 99 | 99 | 100 | 100 | 100 | 1.36 s | 67 ms | 502 KiB |
| /2d-animation-studio/ | 99, 100, 99 | 99 | 100 | 100 | 100 | 1.52 s | 69 ms | 696 KiB |
| /contact/ | 100, 99, 100 | 100 | 100 | 100 | 100 | 1.22 s | 69 ms | 407 KiB |
| **control** /explainer-video-production/ | 99, 99, 99 | 99 | 100 | 100 | 100 | 1.37 s | 74 ms | 730 KiB |
| **control** /what-software-do-anime-studios-use/ | 99, 100, 99 | 99 | 100 | 100 | 100 | 1.36 s | 66 ms | 604 KiB |

Both controls are level with their own batch scores, so nothing regressed. The one 77 on /category/explainer/ is a single noisy run; its other two are 100.

### Before and after

| Page | Was | Now | What changed |
|---|---|---|---|
| /animation-video-cost/ | 88-91, TBT 195 ms, 2,921 KiB, **SEO 69** | 100, TBT 55 ms, 721 KiB, SEO 100 | A raw live section held a real `<iframe src="youtube.com/embed/...">`, so every visit downloaded the YouTube player: 1,672 KiB of script and 549 KiB of CSS. It is now the no-JS `srcdoc` facade. The SEO 69 was not a page fault: the build under test had been made in staging mode, where robots.txt is `Disallow: /`. |
| /dolan-christmas-animation/ | 89-94, TBT 150 ms, 2,920 KiB | 96, TBT 57 ms, 1,136 KiB | Live images now carry a srcset through Next's image route (the page's widest upload is 3,271 px / 635 KB, shown at 380 px; the same file is 17 KB of AVIF at 640 w), and its two live `<video>` elements, 1.1 MB of animatic and film, wait for a press of play. |
| The other 6 case studies | 90-91 | 90-96 | Same two fixes, plus a srcset on the hero poster, which is the LCP image on all 7. |
| 11 pages with an accessibility flag | 96-99 | 100 | Heading levels and tap targets, below. |
| /category/anime/, /category/explainer/ | no meta description | 153 and 140 characters | Logged in `content/changes.md`, with rules in `baseline/approved-diffs.json`. |

### LCP: target not met on the 7 case studies, and the reason is the fonts, not the images
Six of the 20 pages are under 2.5 s; the 7 case studies sit at 2.65 to 3.63 s. The LCP image is no longer the problem on any of them: it is preloaded with `fetchpriority="high"`, is not lazy, and loads in **26 to 65 ms**. What is left is the critical path that every page shares:

- render-blocking CSS: 19 KiB + 2 KiB, about **620 ms** of the simulated budget
- **5 font files, 148 KiB**, all preloaded in the root layout

FCP is already 1.2 s on these pages, and the element render delay after it is 130 to 220 ms. Getting the case studies under 2.5 s means trimming that shared critical path: preloading only the one or two faces that are above the fold would free roughly 70 to 110 KiB. **That is the site-wide font change the brief rules out ("NO site-wide font change"), so it was not done.** It is the same cause recorded for the four 87-89 blog posts in step 5. Say the word and it becomes its own batch with its own check pass across all 155 URLs.

### Heading order and tap targets
`npm run headings` and `npm run targets` (new, below) over all 155 URLs: **0 pages with a skipped heading level, 0 targets under 24 px**. Lighthouse accessibility is 100 on all 11 pages that were flagged and on both controls.

Heading levels change the tag only. A heading whose level changed carries an `as-h{original}` class, and the computed look was compared against the level it had: `.post-prose h4` vs `h3.as-h4` match on font size, weight, line height, family, colour, margins, letter spacing and max width; `.cs-live h3` vs `h2.as-h3` likewise (20 px / 600 / 33 px / 28 px-8 px, white in the dark hero, as before). The 29 pages whose live markup legitimately starts a section at h3 are untouched, because only an actual skip is corrected.

### Checks
| Check | Result |
|---|---|
| `seo:parity` (production build) | 1,148 URLs · 3,884 diffs · 3,884 approved · **0 failing** |
| Approved difference rules | 144 (2 added: the two category meta descriptions) |
| Live-content check, all 153 pages with a stored doc | The only words missing anywhere that were not already logged are "learn" and "more" on the six anime city pages, from the approved anchor-text change |
| `npm run headings` | 155 pages, 0 with a skipped level |
| `npm run targets` | 155 pages, 0 targets under 24 px |
| `tsc --noEmit`, `eslint` | clean |
| `postbuild` | 180 pages scanned, 0 unconfirmed; price check 0 mismatches |
| Staging build | robots.txt is `User-agent: *` / `Disallow: /`; every response carries `X-Robots-Tag: noindex, nofollow`; unauthenticated requests get 401 |

### Two new repeatable checks
`npm run headings -- <base>` and `npm run targets -- <base>` (default to every URL in `/sitemap.xml`). The tap-target check applies axe's own exceptions: an inline link inside a paragraph, list item, heading or table cell is exempt, and a small target passes when there is 24 px of clear space around it. Both exit non-zero on a failure, so they can gate a batch the way `seo:parity` does.

### Open questions
1. **The font preload trim** above: the only route to LCP under 2.5 s on the case studies, and it touches the head of every page.
2. **`STAGING_BASIC_AUTH` is empty in `.env.local`.** The proxy fails closed, so staging returns 401 to everyone, including you. The staging check above used a temporary value. This is part of "Vercel staging variables" on the waiting-on-the-owner list.
3. **`unsized-images`** still flags live uploads that carry no `width`/`height` (1,142 of 1,365 live images). Adding them means reading each file's real dimensions at build time. It costs best-practices points on some pages, not accessibility or SEO, and nothing scored under 100 on best practices, so it was left out of this batch.

## Batch B: WordPress uploads after the domain switch (2026-11-24, checked, nothing fixed)
Question: after magicmotionstudio.com points at Vercel and WordPress is gone, does every `/wp-content/uploads/...` URL still return 200?

### Where the uploads come from today
Not from WordPress and not from a CDN. `lib/render.ts` (`responsiveLive`) leaves each live `<img src>` exactly as live and adds a srcset through Next's own image route (`/_next/image/?url=/wp-content/uploads/...`), so the optimiser reads the file **from the deployment's own `public/`**. `next.config.ts` configures no `remotePatterns`, `proxy.ts` and `content/redirects.json` carry no `/wp-content/` rule, and `content/media-cdn.txt` ("served from the media CDN") is stale: the owner decided against a CDN on 2026-11-02 (`content/video-manifest.md`).

| | Files | Size |
|---|---|---|
| `public/wp-content/uploads/` (committed to git) | 254 | 64 MB |
| All of `public/` | 705 tracked | 128 MB |
| Full WordPress mirror, `wp-export/uploads/` (gitignored, local only) | 11,458 (1,090 originals + WP thumbnails) | 1.2 GB (835 MB originals) |

Of the 561 media tags on the new site that point at an upload, 558 are root-relative (same origin, already served from `public/`) and **3 are absolute `https://magicmotionstudio.com/...`**, so those three are fetched from WordPress today and will be served by Vercel after the switch.

### The answer: 22 of 239 referenced upload URLs do not return 200, and 6 of those are a regression
`npm run uploads -- http://localhost:3100` against the production build: **155 pages, 239 referenced upload URLs, 22 not returning 200.** Each was then requested against live WordPress:

**Already 404 on live too (16), carried over verbatim, no regression.** The schema logo on 88 pages (`/wp-content/uploads/mms-logo.png`), `logo.png` (5 pages), `2024/01/magic-motion-studio-logo.png` (20 pages), `2023/07/magic-motion-studio-logo.svg`, three article `image` values (`animation-video-cost-guide-2026.jpg`, `explainer-video-cost.jpg`, `how-long-explainer-video.jpg`), `2026/06/homes-by-westbay-…scene-01….jpg`, and the 8 `enter-tech-*.mp4` (the "❓ missing" row in the video manifest). All are structured-data fields, not visible images, so nothing looks broken on the page; Rich Results sees a dead `logo`/`image` URL exactly as it does on live today.

**Returns 200 on live and will 404 after the switch (6), all video:**

| URL | Where | Mirror size |
|---|---|---|
| `2024/03/EP-01.mp4` | homepage `VideoObject.contentUrl` (schema only) | 33 MB |
| `2024/03/Japan-Style-Anime.mp4` | homepage `VideoObject.contentUrl` | 33 MB |
| `2024/03/Story-animation-Final.mp4` | homepage `VideoObject.contentUrl` | 39 MB |
| `2024/03/videoplayback_3.mp4` | homepage `VideoObject.contentUrl` | 468 KB |
| `2025/12/Meme4_Animation-1223.mp4` | homepage `VideoObject.contentUrl` | 35 MB |
| `2026/06/beebot-session1-animation.mp4` | `/bee-bot-educational-animation/`: a real rendered `<iframe src="https://magicmotionstudio.com/…">` | 62 MB |

Five are schema-only: no visitor sees a broken element, but video rich results lose their `contentUrl`. The sixth is a visible player that goes blank. Two of the five (`Story-animation-Final`, and `Meme4_` under the 2025/12 path) are on the owner's hold/block list for rendering, so the homepage schema is pointing at files the site deliberately does not play.

Note the other two absolute URLs, `/dolan-christmas-animation/`'s `2026/06/Meme4_Animation-1223.mp4` and `Meme4_Animatic_4R-1218.mov`, already have copies in `public/` at the same path, so they switch from WordPress to Vercel without breaking.

### Google Images and external links
- **External links:** `baseline/gsc-links-external.csv` contains **no** external link to any upload URL, and no upload URL appears anywhere in the GSC page or indexing exports.
- **Google Images:** live pages reference 297 upload URLs (60 of them WP `-WxH` thumbnail variants); 250 of those are in `public/`, **47 are not**. 25 of the 47 exist in the local mirror (299 MB, mostly the full videos); the other 22 are the already-404 set above. Anything Google crawled beyond what live pages reference (the 11,204 mirror files absent from `public/`, overwhelmingly WP thumbnails) would also 404. Nothing in the current GSC data shows such URLs ranking.

### Proposed fix (not built, waiting on approval)
**Recommended: fix the 6, do not ship the videos (zero size, zero build cost).** It matches the 2026-11-02 decision (full videos on YouTube, 7 s preview loops in the repo):
1. Point the five homepage `VideoObject.contentUrl` values at the YouTube URL already in `content/youtube-uploads.md` (and drop the two held files from the schema, since the site does not play them).
2. Replace the bee-bot `<iframe>` with the `YouTubeFacade` the other case studies use, or with the local preview loop plus poster.
3. Fix the 16 pre-existing dead schema URLs in the same pass by pointing `logo` and `image` at files that exist. This is a logged content change (`content/changes.md` + an `approved-diffs.json` rule), not a visual one.

**Alternative A: copy the 6 into `public/wp-content/uploads/` at the same paths.** +202 MB in git and in every deployment; large single static files (62 MB) and no benefit over YouTube for playback.
**Alternative B: copy all 1,090 mirror originals.** +835 MB in git, every clone and every build; covers any Google Images URL that points at an original.
**Alternative C: blob store (Vercel Blob / R2) behind a rewrite from `/wp-content/uploads/:path*`.** Keeps the repo small and the paths identical, adds a storage bill and one more moving part at launch; worth it only if the owner wants the WP thumbnail space covered too.
**Rewrites to WordPress are not an option:** WordPress is gone after the switch, and keeping it alive only for uploads re-adds the origin the move removes.

### The new check
`npm run uploads -- <base>` (`scripts/check-uploads.ts`): crawls every URL in `/sitemap.xml`, collects every upload URL from `src`, `poster`, `srcset`, `href`, `meta content`, `/_next/image?url=` and any inline occurrence (JSON-LD included), then requests each one against the same base and exits non-zero on anything that is not 200. It gates a batch the way `seo:parity`, `headings` and `targets` do.

### Open questions
1. Which fix for the 6 regressions: the recommended schema + facade change, or copying files (A/B/C)?
2. The 16 already-dead schema URLs: fix now as a logged change, or leave them matching live until Phase 4?

## Batch B-FIX: applied (owner approved, 2026-11-24)
All of Batch B's findings are fixed. Details and before/after in `content/changes.md` ("Batch B-FIX"); the lists are data in `content/media-fixes.json`, applied by `lib/schema.ts` (structured data) and `lib/render.ts` (`localUploads`, `uploadEmbeds`).

- **The 6 regressions are gone.** 5 homepage `VideoObject` nodes removed and the bee-bot `<iframe>` now plays the Bee Bot video on YouTube (`xNGYuMAsJ7k`) through the site's click-to-play facade.
- **None of the five homepage videos has a YouTube upload**, so each node was removed rather than repointed: `EP-01.mp4`, `Japan-Style-Anime.mp4`, `videoplayback_3.mp4` are rows 10, 5 and 9 of `content/youtube-uploads.md`, still "New"; `Story-animation-Final.mp4` is row 14, held because every copy carries a "Preview" watermark; `2025/12/Meme4_Animation-1223.mp4` is the Dolan film, row 13, not uploaded yet. **Send those IDs and the five nodes come back.** The homepage keeps its other 7 VideoObjects.
- **The 16 already-dead schema URLs are fixed**: four logo URLs now point at `content/site.json`'s logo, the three article `image` values and the Homes by WestBay thumbnail at each page's own image, and the 8 Enter Tech `VideoObject` nodes are removed along with the ItemList that held them (one new parity rule, 145 now).
- **The 3 absolute upload URLs are root-relative.**
- **Google Images: the 50 MB budget does not cover it.** The 47 live-referenced uploads missing from `public/` are 4 images (32 KB, all favicon sizes) and 21 videos in the mirror totalling **299 MB**, plus 22 files that are not in the mirror at all and 404 on live today. The 4 images are copied in. **The videos were not copied: 299 MB is over the 50 MB budget.** Nothing on the new site references them; they matter only for old links to the files themselves, and Google Images does not index video files. Say the word if you want them in anyway, or in a blob store.
- `content/media-cdn.txt` deleted: it described a CDN the owner decided against on 2026-11-02.

**Checks:** `npm run uploads` 155 pages, 216 referenced upload URLs, **0 not returning 200** (was 239 / 22). `seo:parity` 1,148 URLs, 3,885 diffs, 3,885 approved, **0 failing**, no unused rule. `tsc --noEmit` and `eslint` clean; `postbuild` passed.

## Batch A: homepage design fixes (owner, 2026-11-24)
All 12 items applied. Shots at 390 and 1440 plus a close-up per item: `docs/review/homepage/` (`npm run shot:home`, which also reports horizontal overflow and checks every work-row stat value).

| # | Item | What changed | Measured after |
|---|---|---|---|
| 1 | Faded work rows unreadable | The out-of-focus row goes to **opacity 0.7**, not 0.35 (`components/home/WorkRows.tsx`) | On ink #0d0d1e: story text (white/80) **6.4:1**, stat labels (white/75) 5.8:1, quote (white/90) 7.5:1, attribution (white/70) **5.0:1**, headline (white, 28-32px) 9.6:1. All pass AA; at 0.35 the worst was 2.1:1. The focused row stays at opacity 1 and scale 1 against 0.7 / 0.98 |
| 2 | Larry N' Leonard card: no gap above "Read case study →" | The button sits in a wrapper that carries `mt-6 lg:mt-auto lg:pt-5`, so `mt-auto` can no longer collapse to nothing | Gap at 1440: Larry **20px** (was 0), the other three 65-116px |
| 3 | Calendly: empty grey box | The iframe's `load` event was the readiness signal, and it fires just the same when the request is cancelled or a content blocker steps in: the skeleton hid itself and left the grey panel. **Calendly's own embed handshake** is now the signal (`embed_type=Inline` + `embed_domain` added to the src), and a 4-second timer turns the placeholder into its fallback state | Blocked (request aborted), 390 and 1440: placeholder stays, spinner stops, "The calendar is taking a while." and a lemon **"Open Calendly in a new tab ↗"** (ink on #fff259, ~16:1, full opacity, not greyed). Unblocked: the handshake arrives, the placeholder goes, the calendar shows. Still lazy-loaded (300px rootMargin) |
| 4 | "episode" alone on a line | `[text-wrap:balance]` on every work-row h3 | At 1440 the Hyper headline breaks "A neon city," / "episode by episode."; all four headlines balance |
| 5 + 9 | "Ages 3–7" wrapped and clipped | Stat values are `whitespace-nowrap`, sized 22px / 24px (sm) / `clamp(22px, 1.75vw, 26px)` (lg). Between 1024 and 1280 the three-column row leaves a stat box about 68px of text, so there the two boxes stack (`lg:grid-cols-1 xl:grid-cols-2`) | 360, 390, 500, 640, 768, 900, 1024, 1100, 1279, 1280, 1440, 1700: **every stat value one line, nothing clipped, no box overflowed** |
| 6 | Review carousel cut mid-word | The quote is trimmed to the last whole word that fits the 4 lines and carries its own "…" (measured in a hidden copy of the element at its real width). `line-clamp-4` stays as the safety net and the pre-hydration render still carries the whole review | 390 and 1440: every truncated card ends on a whole word with "…" and keeps "Read more"; the full text is still in the dialog |
| 7 | Tall empty dark area before the rows fade in | The first row renders visible: before hydration, with no JavaScript and under reduced motion. `rootMargin` was already `0px 0px -10% 0px` | JavaScript off: first row opacity 1. Reduced motion: all rows opacity 1 |
| 8 | Footer CTA wording | "Get my estimate →" → **"Get my price →"** (`components/FooterEstimate.tsx`) | The homepage no longer contains "Get my estimate"; "Get a price in 24h" and the sticky bar's "Get a price" are untouched |
| 10 | "·" dangling after an industry | On phones the industries stack one per line with no separators; one line with separators from 640px up | 390px: 7 items, 7 lines, **0 visible separators** |
| 11 | "in 3–4 weeks" alone on a line | Two centred lines on phones, one line with the separator from 640px up; each half is `whitespace-nowrap` | 390px: "★ 4.9 from 100+ Google reviews" / "Delivered in 3–4 weeks", separator `display: none` |
| 12 | Sticky bar over the footer links | The footer's legal row clears the bar: `pb-[calc(76px+env(safe-area-inset-bottom))]`, back to `pb-4` from 768px up | 360 and 390, scrolled to the bottom: **0 visible footer links, buttons or summaries under the bar**; the Privacy/Terms/Sitemap row ends 16px above it |

### Checks
| Check | Result |
|---|---|
| Horizontal overflow | **0px at 360, 390 and 1440** |
| `seo:parity` | 1,148 URLs · 3,885 diffs · 3,885 approved · **0 failing** (no new rules) |
| `npm run uploads` | 155 pages · 216 upload URLs · **0 not 200** |
| `npm run headings` | 155 pages, 0 with a skipped level |
| `npm run targets` | 155 pages, 0 targets under 24px |
| Lighthouse mobile `/`, production build, 3 runs | **100 / 100 / 100 / 100**, LCP 1.22s, CLS 0.000, TBT 83ms. Before Batch A, same method: 100 / 100 / 100 / 100, LCP 1.22s, CLS 0.000, TBT 68ms. Nothing lower |
| `tsc --noEmit`, `eslint` | clean |
| `postbuild` | 180 pages scanned, 0 unconfirmed; price check 0 mismatches |

### Worth knowing
- **A rebuild into an existing `.next-prod` can leave the prerendered HTML pointing at a CSS chunk the new build renamed**, and `next start` serves the old HTML from its page cache. The homepage then requests a stylesheet that 500s and renders almost unstyled (that is what produced a 968px horizontal overflow mid-batch). Measurement builds are now `rm -rf .next-prod` first, and the server is stopped by port (`lsof -ti tcp:3100`), because `pkill -f "next start"` does not match the running process.
- The stat boxes stacking between 1024 and 1280 is the one layout change beyond the listed items; the alternative was a 16px stat value in a 68px box.

## Batch C: font preload + critical CSS (owner approved, 2026-11-24) — measured, and **not shipped**
Both approved changes were built and measured. Each one made the pages slower, and the LCP target turns out to be met already once the pages are measured with real throttling instead of Lighthouse's simulation. Nothing was shipped; the tree is as it was after Batch A. Two measurement tools are added: `npm run lh` and `npm run pixel-diff`.

### What was tried, and what each cost
| Change | Result on the two worst case studies |
|---|---|
| **Inline the critical CSS** (`experimental.inlineCss`, which inlines all of it and removes both blocking requests) | **Worse.** /educational-animation-series/ LCP 3.80 s → 3.90 s, perf 89 → 87, TBT 51 → 127 ms. /bee-bot-educational-animation/ LCP 3.66 → 3.82 s, perf 90 → 88, TBT 50 → 104 ms. The stylesheet is 102 KiB raw; inlining puts it in every HTML response instead of one cached file, so the document itself arrives later and parses longer |
| **Preload only the above-the-fold faces** (`preload: false` on Pacifico, the one face not in the first viewport on these pages; DM Sans and Roboto are) | **No change.** LCP 3.80 → 3.79 s and 3.66 → 3.66 s. It takes 22 KiB off the preload list and moves the same file to the end of the document → CSS → font chain, which the simulation charges for instead |
| **Preload the subsets the pages actually need** (Roboto latin-ext and symbols, the two files at the end of that chain) | **Worse.** /bee-bot-educational-animation/ LCP 3.66 → 4.08 s, perf 90 → 87. 53 KiB more at High priority competes with the LCP image |

### The target is already met; the 2.65-3.63 s was the simulation
`--throttling-method=simulate` (what every number in this sheet so far has used) replays a fast local load over a modelled network. `--throttling-method=devtools` throttles the browser for real. Same build, same machine, same Lighthouse:

| Page | Simulated perf / LCP | **Real throttling** perf / LCP |
|---|---|---|
| /dolan-christmas-animation/ | 91 · 3.51 s | **95 · 2.1 s** |
| /bitzer-ag-animated-explainer-video/ | 91 · 3.50 s | **96 · 2.2 s** |
| /bee-bot-educational-animation/ | 90 · 3.60 s | **93 · 2.5 s** |
| /bitbrawl/ | 90 · 3.64 s | **96 · 2.2 s** |
| /educational-animation-series/ | 89 · 3.79 s | **95 · 2.1 s** |
| /homes-by-westbay-real-estate-explainer-video/ | 91 · 3.51 s | **96 · 2.2 s** |
| /larry-n-leonard-adult-animated-comedy-pilot/ | 89 · 3.81 s | **95 · 2.3 s** |
| /2d-animation-cost/ | 89 · 3.71 s | **95 · 2.5 s** |
| /2d-animation-vs-motion-graphics/ | 88 · 3.95 s | **94 · 2.5 s** |
| /motion-graphics-vs-animation/ | 87 · 3.95 s | **96 · 2.2 s** |
| /explainer-video-cost-australia/ | 82 · 4.89 s | **79 · 4.9 s** ← the one real miss |
| **control** /explainer-video-production/ | 99 · 1.37 s | - |
| **control** /what-software-do-anime-studios-use/ | 100 · 1.36 s | - |
| / | 100 · 1.22 s | - |

A throttled real browser (Chromium, 1.6 Mbps, 150 ms RTT, 4x CPU) agrees: on /bee-bot-educational-animation/ **LCP is 1,352 ms and equal to FCP** (the hero poster paints with the first paint), and on /educational-animation-series/ 1,117 ms. The fonts never delay it: all three faces are `display: optional`, so a face that has not arrived is simply not used for that view, and none of them is on the paint path. What the simulation charges for is a three-hop chain, document → stylesheet → font, for the Roboto latin-ext (36 KiB) and symbols (17 KiB) subsets that `next/font` does not preload. Those subsets exist because of the glyphs in the copy: "★" in the review stars, "›" in the breadcrumbs, "–" and "…" in headings.

**10 of the 11 target pages are at or under 2.5 s with 93-96 performance, CLS 0.** So nothing needed changing, and the two approved changes would have cost real users bytes and blocking time for a number that is an artefact.

### The one page that really does miss: /explainer-video-cost-australia/
4.9 s under both methods, so this one is real. What is left on its critical path:

- FCP is 2.2 s; the LCP element is the hero image `/blog-img/Explainer-Video-Cost-Austrailia-1-scaled-1-1080.webp`, **111 KiB**, and it is the whole gap.
- It is one of 38 blog hero images in `public/blog-img/` that ship as hand-made 640 and 1080 WebP pairs with their own `srcset`, so `responsiveLive` leaves them alone and they never reach Next's image route. At device pixel ratio 1 the 640 file (44 KiB) is picked and LCP is 1,515 ms; at a phone's 2.625 the 1080 file is picked and LCP is 2,765 ms in a real browser, 4.9 s under Lighthouse's heavier emulation.
- **Proposed fix, not built:** let these images through Next's image route, or add an AVIF variant beside each WebP. The same picture as AVIF at 1080 is roughly 50 KiB instead of 111 KiB. It touches 38 files and no copy, markup or layout. Say the word.

### Checks
| Check | Result |
|---|---|
| `seo:parity`, full 155-URL / 1,148-URL pass | 1,148 URLs · 3,885 diffs · 3,885 approved · **0 failing** |
| `npm run uploads` | 155 pages · 216 upload URLs · **0 not 200** |
| `npm run headings` | 155 pages, 0 with a skipped level |
| `npm run targets` | 155 pages, 0 targets under 24px |
| CLS | **0.000 on all 14 pages**, in both throttling modes. Nothing higher anywhere |
| Pixel diff, 10 pages at 390 and 1440 | Not run: no change was shipped, so there is nothing to diff. `npm run pixel-diff <base-url> <new-url> <out-dir> <path>…` is committed for the next batch that does change something: it shoots both builds full-page at 390 and 1440, compares pixel by pixel with a channel tolerance of 8, prints the share of differing pixels per page and writes base/new/diff images for anything above 0.1% |
| `tsc --noEmit`, `eslint`, `postbuild` | clean |

### Worth knowing
- **Measure with `--throttling-method=devtools` from now on, or at least alongside.** Every "LCP target not met" in this sheet before today was the simulated number. The real one was always under 2.5 s except on the AU cost page.
- `npm run lh <base> <out-dir> <path>…` runs Lighthouse mobile 3 times per URL and prints the median of each metric, which is the method the earlier batches used by hand.

## Blog hero AVIF (owner approved, 2026-11-24)
The 43 posts whose hero image had a hand-made `public/blog-img/` WebP pair now put that image through Next's image route, which serves AVIF first (`next.config.ts` `formats`) at the width the 780px column asks for. `src`, `alt`, `width`, `title` and `sizes` are untouched, the `/blog-img/` files stay in `public/`, and `seo:parity` still reads the original path back out of `url=`.

### What the old srcset was actually doing
`eagerFirst` in `components/post/PostTemplate.tsx` offered `{base}-640.webp 640w`, `{base}-1080.webp 1080w` and **the original file with the tag's own `width` as its descriptor**. On /explainer-video-cost-australia/ that descriptor is `820w` for a file that is 1,640px wide and 357 KB, so a 1440px desktop at device pixel ratio 1 downloaded **the whole 357 KB original** for a 780px box, and a phone at 2.625 took the 111 KB WebP. Through the image route the same image is **45 KB of AVIF at 828px** for that desktop and **64 KB at 1080px** for the phone.

The srcset now offers 640, 828, 1080 and 1920, not the widths the tag's `width="820"` would allow. Capping at 828 would have handed a high-density phone less resolution than the old 1080 file, which would show; the image route never upscales past the source, so a width above it simply returns the source size.

### Lighthouse: production build, 3 runs, median (gate = real throttling, simulated for reference)
| Page | **Gate: devtools** perf / LCP | Simulated perf / LCP | Before (gate) |
|---|---|---|---|
| /explainer-video-cost-australia/ | **96 · 2.21 s** | 90 · 3.64 s | 79 · 4.9 s |
| /2d-animation-cost/ | **96 · 2.27 s** | 90 · 3.56 s | 95 · 2.5 s |
| /2d-animation-vs-motion-graphics/ | **96 · 2.26 s** | 90 · 3.65 s | 94 · 2.5 s |
| /motion-graphics-vs-animation/ | **95 · 2.28 s** | 89 · 3.79 s | 96 · 2.2 s |
| **control** /explainer-video-production/ | 94 · 2.20 s | 99 · 1.37 s | - |
| **control** /what-software-do-anime-studios-use/ | 96 · 2.20 s | 100 · 1.36 s | - |

Accessibility, best practices and SEO are 100 and CLS is 0.000 on all six, in both modes. **The target is met: LCP under 2.5 s and performance 90+ everywhere.** The AU cost page, the one page that genuinely missed, goes from 4.9 s to 2.21 s. Note the second control is itself one of the 43 affected posts, so it is a control for the template, not for this change.

### Pixel diff, 5 affected posts, 390 and 1440 (`npm run pixel-diff`)
Everything except one page is above the 0.1% line, so here is all of it, with what the differing pixels are:

| Page | 390 | 1440 | mean channel delta |
|---|---|---|---|
| /explainer-video-cost-australia/ | 0.231% | 0.721% | 0.06 / 0.33 |
| /2d-animation-cost/ | 0.196% | 0.399% | 0.05 / 0.11 |
| /2d-animation-vs-motion-graphics/ | 0.193% | 0.476% | 0.05 / 0.13 |
| /motion-graphics-vs-animation/ | 0.098% | 0.284% | 0.03 / 0.22 |
| /what-software-do-anime-studios-use/ | 0.262% | 0.867% | 0.06 / 0.41 |

Taking /explainer-video-cost-australia/ at 1440 apart row by row, the 0.721% is two things and no third:
1. **The hero's own 502 px band** (its box is 780x521): the same picture re-encoded, AVIF at 828px instead of a JPEG at 1,640px. Raising the tolerance from 8/255 to 48/255 drops the page to 0.149% and the 390px shot to **0.000%**, which is the signature of a re-encode rather than a change: nearly every pixel differs by a level or two and almost none by many.
2. **A dozen 11-18px bands of body text**, each one line of type moved down by exactly 1px. The `<img>` carries `width` but no `height`, so its rendered height has always come from the aspect ratio of whichever candidate loaded: 1095/1640 gives 520.8px at 780 wide, 553/828 gives 520.9px, and that rounds one section 1px taller, which cascades. The old srcset had the same property (the 640px file is 427/640), so this moved with the chosen candidate before today too. Nothing in the CSS, the markup or the layout changed.

Element geometry was compared directly as well: all 896 elements on the page match between the two builds except the 1px height above.

Artefacts (base, new and a red-on-grey diff per page and width, 39 MB) are in the gitignored `review/blog-avif/`, not committed. Regenerate with `npm run pixel-diff http://localhost:3101 http://localhost:3100 <out-dir> <paths…>` against a pre-change and a post-change build.

### Checks
| Check | Result |
|---|---|
| `seo:parity` | 1,148 URLs · 3,885 diffs · 3,885 approved · **0 failing** |
| `npm run uploads` (now covers `/blog-img/` too) | 155 pages · 216 referenced upload URLs **+ 76 unreferenced files in `public/blog-img/`** · **0 not returning 200** |
| `npm run headings` | 155 pages, 0 with a skipped level |
| `npm run targets` | 155 pages, 0 targets under 24px |
| `tsc --noEmit`, `eslint`, `postbuild` | clean |

`scripts/post-images.py` and the 76 files it made are left in place: nothing references them now, but the URLs are public and the check above keeps them honest.

## Blog hero box pinned to the source file (owner, 2026-11-24)
The hero's box no longer depends on which srcset candidate arrives. `components/post/PostTemplate.tsx` adds an inline `aspect-ratio` from the file's real pixel size, and a `width` attribute where the live tag states none. `lib/imageSize.ts` reads those dimensions from the file's own header at build time (JPEG, PNG, WebP; no dependency, nothing stored to drift; checked against sharp on 126 files, 0 mismatches). Live attributes are never overwritten.

### Why `aspect-ratio` and not a `height` attribute
`.post-prose img` is `height: auto`, so a `height` attribute does not decide the rendered height; it only shapes the box until the file arrives. **24 of the 43 hero tags state a height that contradicts their own file** (live says 1200x500 for a 1200x800 image), so adding or trusting that attribute would reserve the wrong box and then correct it. `aspect-ratio` from the real dimensions reserves the right box for all 43, and it matches the height the pages render today to within 0.02px.

### A regression the AVIF step introduced, and this fixes
**25 of the 43 hero tags state no width either.** With no width and `max-width: 100%`, the used width is the *intrinsic* width of whichever candidate loaded, which the browser derives from that candidate's srcset descriptor. On /what-software-do-anime-studios-use/ the AVIF build therefore rendered the hero **780px wide at device pixel ratio 1 and 533px at 2 or more**: a third smaller on exactly the screens that should show it best. The pre-AVIF build did not have this, because its srcset listed the original file under a descriptor that made it win everywhere. The file's own width fixes it.

| Build | dpr 1 | dpr 2 | dpr 3 |
|---|---|---|---|
| pre-AVIF | 780.0 x 712.83 | 780.0 x 712.83 | 780.0 x 712.83 |
| AVIF only | 780.0 x 713.11 | **533.0 x 487.09** | **533.0 x 487.09** |
| **now** | 780.0 x 712.81 | 780.0 x 712.81 | 780.0 x 712.81 |

/explainer-video-cost-australia/ likewise: 520.78 / 520.72 / 520.72 before, **520.78 at every ratio** now.

### Pixel diff against the pre-AVIF baseline, 5 posts, 390 and 1440
| Page | 390 | 1440 |
|---|---|---|
| /explainer-video-cost-australia/ | 1.853% | 0.583% |
| /2d-animation-cost/ | 1.746% | 1.574% |
| /2d-animation-vs-motion-graphics/ | 1.794% (page 1px shorter) | 0.758% |
| /motion-graphics-vs-animation/ | 2.860% (page 1px taller) | 1.427% |
| /what-software-do-anime-studios-use/ | 1.362% | 0.695% |

**The variability is gone; a one-time 1px reflow against the old build is not.** Taking the worst, /motion-graphics-vs-animation/ at 390, apart row by row: of the pixels that differ, 179px of rows are the hero's own band, **4,749px are thin bands of 24px or less, one per line of type**, and 294px are four taller blocks in the related-posts and footer area where a 1px offset lands inside a card. There is no fifth thing. The cause is the hero's reserved height now being the exact source ratio: at 390 that is 239.0px where the old candidate's rounding gave 238.9px, and everything below moves down 1px once. It cannot both be pinned and match every old rendering, because the old renderings disagreed with each other between candidates and widths.

### Harness: the earlier pixel-diff numbers were partly noise
Diffing a build **against itself** exposed up to **12% of pixels differing between two shots of the same page**. Three causes, all now handled in `scripts/pixel-diff.mjs`:
1. **`content-visibility: auto`** on blog sections after the second one: whether a section had been rendered when the shot was taken was down to timing. Forced to `visible`.
2. **Off-origin content**: the YouTube facades fetch their poster from i.ytimg.com inside an iframe, and it arrived in some shots and not others. All non-localhost requests are now aborted, so the check is about our own markup and CSS.
3. **Transitions and animations** that do not honour `prefers-reduced-motion`, caught mid-flight. Pinned to their end state.

Self-diff after the fix: **0.000% on three runs out of four and 0.106% on the fourth**, which is the noise floor the numbers above sit on. A page that is a pixel taller is no longer reported as a 100% change: the shared rows are compared and the height delta is printed beside them.

### Checks
| Check | Result |
|---|---|
| `seo:parity` | 1,148 URLs · 3,885 diffs · 3,885 approved · **0 failing** |
| `npm run uploads` | 216 referenced upload URLs + 76 unreferenced `public/blog-img/` files · **0 not returning 200** |
| Lighthouse, gate (devtools), 3 runs, median | /explainer-video-cost-australia/ **96 · LCP 2.18 s**; /what-software-do-anime-studios-use/ **96 · LCP 2.19 s**; CLS 0.000, a11y/BP/SEO 100 |
| `tsc --noEmit`, `eslint`, `postbuild` | clean |

**`scripts/post-images.py` deleted (owner, 2026-11-24).** It generated the 640/1080 WebP pairs that the hero srcsets no longer use. The 76 files it made stay in `public/blog-img/`, their URLs still return 200, and `npm run uploads` checks them whether a page references them or not. No npm script pointed at it.

## History rewrite: .next-base removed from the branch (owner, 2026-11-24)
| | |
|---|---|
| Backup branch | `backup/pre-rewrite` at `586d2bd`, the pre-rewrite HEAD |
| New HEAD | **`59e8de6`** ("Delete scripts/post-images.py") |
| Rewritten commits | the 6 from "Batch A" onward; `98aae6c`, `19402f6` and `2dd95e6` were untouched and keep their hashes |
| Tree after vs tree before | **identical**: `git diff backup/pre-rewrite HEAD` is empty |
| `.next-base` objects reachable from the branch | **0** |
| Branch alone, as a fresh clone would carry it | **233.93 MiB → 145.78 MiB** (`git clone --no-hardlinks --single-branch`, then `gc --prune=now`, measured for each branch) |
| `.git` on this machine | 274.57 MiB → 241 MiB, and it stays there while `backup/pre-rewrite` holds the old objects. Deleting that branch and running `git gc --prune=now` is what reclaims the rest |

`git-filter-repo` is not installed here, so this was `git filter-branch --index-filter 'git rm -r --cached --ignore-unmatch .next-base' --prune-empty` over `886b359..HEAD`, then a `--msg-filter` pass to correct one commit message that described removing files the rewrite had just erased ("Stop tracking…" is now "Ignore the local measurement build directories"). `refs/original` was deleted, the reflog expired and the repo garbage collected.

`.gitignore` covers `.next-prod/`, `.next-base/` and `.next-*/`. After the rewrite the tree still builds (`exit 0`, postbuild clean), `seo:parity` is 1,148 / 3,885 approved / **0 failing**, and `npm run uploads` is 216 + 76 / **0 not 200**.

## Batch A item 4 recheck: work-row headlines (owner, 2026-11-24)
The owner found "A neon city, episode by episode." still breaking into three lines at desktop. My own check had only looked at 1440, where `text-wrap: balance` happens to give two lines; **between 1024 and 1439 the three-column row leaves the headline 216 to 305px and it broke as "A neon city," / "episode" / "by episode."**

Two changes in `components/home/WorkRows.tsx`:
1. **A `nowrap` field on the row**, rendered as a `whitespace-nowrap` span around the tail of the headline. The Hyper row sets it to "episode by episode."; nothing else needs one.
2. **The headline scales with its column from 1024**: `clamp(21px, 2.1vw, 32px)`, with the design's 32px kept from 1440 up. 32px cannot work below that: the longest unbreakable run of "Coding lessons kids actually watch." is "kids actually watch." at 305px against a 283px column at 1280, so `balance` was forced into three lines with "Coding" alone. At 1440 the column is 314px and 32px fits again.

Checked at 360, 390, 500, 768, 1024, 1040, 1080, 1150, 1280, 1366, 1439, 1440, 1441, 1524, 1536, 1700 and 1920px: **every one of the four headlines is two lines, no word alone on a line, and nothing overflows its column** (the widest line sits 8 to 91px inside it). Mobile is untouched at 28px.

Close-ups at 1440 (device pixel ratio 2): `docs/review/homepage/work-row-headline-1-1440.png` … `-4-1440.png`. Checks: `seo:parity` 1,148 / **0 failing**; `npm run targets` 0 under 24px; horizontal overflow 0px at 360, 390 and 1440.

## Unstyled sections on service pages (owner's design review, 2026-11-24)
`npm run unstyled` (`scripts/check-unstyled.ts`) audits every page for sections that never reached a design component. Full results: `docs/unstyled-audit.md`. **155 pages, 531 findings on 38 pages, every one of them on the service (live) template**; the homepage, the 7 case studies, the 75 blog posts, the archives and the imported pages are clean.

### Why "155 of 155 on the new design" passed these
`components/service/sections/ContentSection.tsx` ends its parse with `if (!b.head || !covers(b.source, pieces)) return <Raw …>`, and `Raw` is documented as "never loses text": it prints the imported live markup, with its classes stripped at import, inside the template's spacing. **That fallback satisfies every gate we had**, because all of them measure content, not design:

| Gate | Why it passes on a raw section |
|---|---|
| `seo:parity` | Title, meta, canonical, H1, every H2/H3, every internal link, every image and alt, every JSON-LD type and 98% text overlap are all still there: it is the same words in the same order |
| Live-content check | Same reason: it is the live HTML |
| `npm run headings` | `fixHeadingOrder` runs on the raw HTML too |
| `npm run targets` | The raw markup's links are full-width block elements, so they pass 24px |
| Lighthouse | Performance, a11y, best practices and SEO are all 100 or near it on a plain, light page |
| Screenshots | Only the homepage was shot per batch; service pages were checked by parity, not by eye |

So "155/155 on the new design" meant "155 URLs render through the new templates", not "every section inside them uses a design component". Nothing in the gate list could tell the difference. `npm run unstyled` is that missing gate: it fails while any page renders a `Raw` fallback that `baseline/approved-raw.json` does not approve, and it should run beside `seo:parity` from now on.

### The same six families, 243 raw sections across 38 pages
| Sections · pages | Family | Proposed component | What the parser needs |
|---|---|---|---|
| 23 · 23 | Stats band ("1K / 1000+ Videos Delivered", "★★ Google Rating", "∞ All Styles") | `ProofBand` (the trust band already used under every hero), or the `dl` stat row `HomeReviews` takes as `after` | `parseBlock` already produces `b.stats`; these sections fail `covers()` because the star glyphs and the icon `<svg>` are text the pieces never account for. Teach `blockPieces` to count glyph-only and `<svg>` nodes as covered |
| 22 · 22 | Bare CTA link, 14 characters ("Get in touch →") | `Links` (already exported from `ContentSection`), or fold it into the next section's CTA row | No heading, so `b.head` is null and the parse bails before it starts. Render a lone link list directly |
| 13 · 13 | Process steps ("From brief to broadcast-ready in 5 steps.") | `ProcessSteps`, which the template already uses for `process` | These are a second process block that the auto-layout classified as `content`. Classify by shape (ordered "01/02/03" + week labels), not by position |
| 12 · 12 | Closing CTA ("Ready to brief an animation studio?") | `ClosingSection` | Same classification problem: a closing block that did not land in the `closing` slot |
| 15 · 15 | Long-form prose explainer ("What is anime animation?") | `ContentSection` prose branch with `enhanceProse`, which the blog template already uses | The prose branch exists; it is skipped because `covers()` fails on inline `<strong>`/link fragments inside paragraphs |
| 2 · 2 | Review cards ("What clients say…") | `HomeReviews` with the page's own confirmed reviews, which the template already does for `reviews*` keys | The key was auto-named `content3`, so the `reviews` branch never ran. Match on content, not key name |
| 156 · 30 | Everything else: numbered use cases ("03 Product Onboarding…"), industry lists ("Biotech and life sciences"), software stacks, founder blocks, pipeline comparisons | `ContentSection` cards / `CompareSection` / `PortfolioSection` as each shape dictates | Each needs its own `covers()` gap closed; the numbered use-case blocks are the single biggest group and map onto the existing numbered-card layout |

**Nothing above changes a word of copy.** The two text fixes the owner called out, the duplicated initials and the broken counters, are the stats and reviews they are confirming, so they stay exactly as they are until that comes back.

### Also fixed now: duplicate React keys
`/anime-animation-studio/` logged `duplicate key "/contact/Get a Quote"`: eight link lists across five section components keyed on `href + text`, and a section with three "Get a Quote" links produced three identical keys. The key now includes the index. Checked with a real browser on /anime-animation-studio/, /2d-animation-studio/ and /saas-explainer-video/: **no console errors or warnings**.

### Family 1 of 6: the trust mosaic (owner approved 2026-11-25)
23 raw sections gone, on 23 pages. `parseStatsMosaic` (`lib/liveSections.ts`) reads the tiles, the stills and the "Our Promise" card out of the live markup and `StatsMosaic` (`components/service/sections/StatsMosaic.tsx`) renders them: the stat tiles in the proof band's type with their eyebrow, star row and label, the promise card beside them, and the stills as a wall that drifts and stops for reduced motion, like the client-logo marquee. The parser returns null unless every word of the section is inside a tile, a badge or a leftover block, and it is only tried on the way to the raw fallback, so no section that already renders through a component can change.

- **Display fix applied**: the live counter badge is dropped, so a tile shows one value ("1000+ Videos Delivered", not "1K" beside it). Values and labels are the live text, through `rewriteText`, so the one-rating rule still turns "5 Stars / Flawless Google rating" into "4.9 / from 100+ Google reviews".
- **`npm run unstyled`**: 531 → **439 findings**, raw-fallback 243 → **220**, emoji-as-icon 27 → 4.
- **`seo:parity`**: 1,148 URLs, 3,885 diffs, **0 failing**, with 2 new rules. Separating the tiles removes the baseline's own run-together tokens from that block ("1k1000", "starsflawless", "rating100"), which took /anime-animation-studio-los-angeles/ and /anime-animation-studio-seattle/ from 0.942 to 0.938 text overlap, just under the general run-together rule's floor. Every word still renders; only the concatenations are gone.
- Shots: `docs/review/sections/stats-mosaic-{anime,chicago}-{390,1440}.png`.

### Family 2 of 6: the step carousel (owner approved 2026-11-25)
13 raw sections gone, on 13 pages: the 12 `/animation-studio-{city}/` pages and `/real-estate-explainer-video/`. Each carried a second process block, which the auto-layout files as plain content, written as a carousel of `<article>` elements (number div, H3, paragraphs, a "Read more" button and a decorative `<svg>`). No content shape matched it, so the section rendered raw. `parseStepCarousel` reads it and the locked `ProcessSteps` design renders it, with the same lemon CTA as the main process block.

- **Kept out of `parseProcess` on purpose.** The first attempt added the shape there, and `classify()` in `lib/serviceLayout.ts` calls that function to decide which section *is* the process: a numbered services list and a buyer's guide in the same markup were reclassified, the auto keys shifted, and `/2d-animation-studio/` failed its build with "config order names sections that no longer exist: why2". The parser is now standalone, only the template's fallback path calls it, and it returns null unless the only leftover is the carousel's own "01 / 05" counter.
- **`ProcessSteps` illustrations are now optional**: the 12 city pages set none, and the card was rendering an empty 16:9 box. Pages that do set one are unchanged.
- **`npm run unstyled`**: 439 → **413 findings**, raw-fallback 220 → **207**.
- **`seo:parity`**: 1,148 URLs, **0 failing**, no new rules.
- Shots: `docs/review/sections/process-steps-{chicago,realestate}-{390,1440}.png`.

### Family 3 of 6: closing CTAs and the bare "Get in touch" ticker (owner approved 2026-11-25)
62 raw sections gone, 207 → 145, more than the 34 this family named: the first of the two changes unblocked sections across the other families as well.

- **The closing blocks (12 pages).** The only word nothing accounted for was the live `<button>` label, "Get your free quote", so `covers()` failed and the whole block fell back. `parseBlock` now collects live button labels, `blockPieces` counts them, and `ContentSection` renders them as this site's quote button with the live label. On most of those pages the block then classifies as the page's closing and renders the full closing design: heading, intro, trust chips, CTA and the quote form.
- **The CTA ticker (22 pages).** A section whose whole content is one `<a href="/contact/">` repeated eight times by the live marquee. `parseCtaOnly` returns the single link when there is nothing else in the section, and it renders as one button in a slim band.
- **A regression parity caught and I fixed before committing.** Counting the button labels let many sections through `covers()` that `ContentSection` renders, and that component never rendered images the parse did not place: 52 images vanished from the city pages. `parseBlock` now returns `looseImages`, the images no structured piece carries, and `ContentSection` renders them as a grid. `seo:parity` went 54 failing → 2.
- **Live trust chips** (`<span><svg/>Fixed price, always</span>` repeated) ran together inside the templated closing. They are styled as chips now, wherever live copy puts them.
- **`seo:parity`**: 1,148 URLs, **0 failing**, 2 new rules: /animation-studio-austin/ and /animation-studio-philadelphia/ at 0.938 and 0.939 text overlap, just under the general run-together rule's floor. What is missing there is the old site's hidden quote-modal states, which `stripPopups` removes everywhere, plus the baseline's own run-together stat tokens.
- Shots: `docs/review/sections/closing-cta-{390,1440}.png`, `docs/review/sections/cta-link-{390,1440}.png`.

### Family 4 of 6: long-form prose (owner approved 2026-11-25)
11 more raw sections gone, 145 → 134. These sections parse cleanly; they fell back over two or three words, and the words were never missing. Live stat values are written `$12<span>B</span>` and `6,151<span>+</span>`, so `words()` counted "12" and "b" in the source against "12b" in the parsed piece and `covers()` failed. An inline tag inside a word is no longer a word break (`span`, `b`, `strong`, `em`, `i`, `sup`, `sub`, `small`); a tag between words still is, so two blocks can never merge into one token.

- **`seo:parity`**: 1,148 URLs, **0 failing**. Four pages dipped under the general run-together rule's floor as their stat tiles stopped producing concatenated tokens. Checked section by section against the live doc before approving: on /explainer-video-production-sydney/ the only live words absent are the R1/R2/R6 removals this page already has approved ("14 days", the guarantee wording, the unverifiable claims), and on the three anime city pages the absences are all baseline concatenations ("producers150kanimenyc", "26bglobal", "202654%of"). Sydney's existing rule was widened to 0.91 rather than a new one added.
- Shots: `docs/review/sections/prose-{anime,chicago}-{390,1440}.png`.

### Family 5 of 6: review cards (owner approved 2026-11-25)
The anime page's reviews now render in the locked testimonial carousel beside the homepage set, with the owner's three confirmed reviewers: **A.B. (Manga Creator, United States)**, **Dr. Myke Merrill (Author, Consultant & Speaker)** and **S.K. (VTuber Debut Client, United Kingdom)**. Not a word of review text changed.

Two bugs, both display:
1. **The duplicated initials.** `parseTestimonials` drops the avatar block only when it is one to three bare capitals ("AB"), so "A.B" beside "A.B." kept both: the name became "A.B" and the role "A.B.", which pushed the real role off the card. The avatar copy is now dropped whenever it repeats the name ignoring dots, spaces and case. One name per review, as approved.
2. **The section never reached the carousel.** `classify()` required a lowercase second letter in a reviewer's name to tell a review apart from a chart figure ("30M", "2025"), so a page whose reviewers are "A.B." and "S.K." was not recognised. It now takes any name that starts with a capital and holds no digit. That renamed the auto keys on `/anime-animation-studio/`, whose explicit order had to be renumbered (`content3` became `reviews`, everything after it shifted by one, closing is `content9`); the build's own guard caught it both times.
- `content/reviews-confirmed.json` matching ignores dots, spaces and case for the same reason.
- **`npm run unstyled`**: 314 → **310**, raw-fallback 134 → **133**, duplicate-initials **1 → 0**.
- **`seo:parity`**: 1,148 URLs, **0 failing**, one new rule: /anime-animation-studio/ at 0.936, where the absences are baseline concatenations from the mosaic and the review block ("1k1000", "mmdr" from the repeated initials).
- Shots: `docs/review/sections/reviews-anime-{390,1440}.png`.

### Family 6 of 6, first pass: headless blocks and live heroes (owner approved 2026-11-25)
raw-fallback 133 → **49**, total findings 310 → **78**. Two mechanisms, both one gap repeated many times:

- **Live heroes (16 pages).** The hero renders the owner's locked "Get a price in 24h" button instead of the live one, but the live `<button>` label ("Get a free quote", "Get a scoping call") was never counted, so `covers()` failed and the whole hero fell back to raw markup. `parseHero` collects the labels now and the hero's coverage check counts them; nothing about the hero's design changes.
- **Blocks with no `<h2>` (139 sections).** Numbered use cases, logo rows and stat strips carry their content under H3s and nothing else, and `ContentSection` bailed on the missing head before looking at anything else. A headless block now renders, as long as `covers()` still accounts for every word.

Two things that had to be handled on the way, both found by `seo:parity`, not by eye:
1. **Live review cards are not generic content.** Rendering them through `ContentSection` dropped each card's date and project line. They are guarded back to the raw fallback until the review branch learns their shape.
2. **A page's own confirmed review now wins over the homepage copy of the same person.** `HomeReviews` dropped the page's version as a duplicate, which cost /explainer-video-production-chicago/ its "Samsara anime short film teaser" and "Sep 2023" lines, against the owner's 2026-11-23 rule that a confirmed live review keeps its own headline and project line. The lead card is still the homepage one.

- **`seo:parity`**: 1,148 URLs, **0 failing**. Two existing rules widened (/explainer-video-production-chicago/ and -new-york/), with the reason recorded; what is absent on them is the baseline's run-together tokens, the approved R1/R2/R6 removals and the live "Read more" chrome.
- Shots: `docs/review/sections/use-cases-{390,1440}.png`, `docs/review/sections/hero-live-{390,1440}.png`.

**Still raw: 49 sections on 32 pages** — `why` blocks, a few `process` blocks, the 6 configured `layout: "raw"` guides, and the live review cards above. None of them lose a word today; they are the next pass.

### The audit was under-counting (owner, 2026-11-25)
The owner found six unstyled sections on /anime-animation-studio/ where `npm run unstyled` reported two. The detector was right about what it looked for and wrong about where: it only looked for the raw fallback itself (`.svc-raw`). Families 1 to 6a moved many sections *into* a component, and a component can still render a section's copy as a column of paragraphs, which is just as unstyled and no longer had a marker.

Two checks added, and the symptom checks now run wherever live markup is rendered (`.svc-raw`, `.prose-live`, a live `.cs-live` subtree) rather than only in the fallback:

| Check | What it catches |
|---|---|
| `prose-dump` | A live section where 70% or more of the text is leftover paragraphs and there is no card, list, table or stat. "Why creators choose our anime animation studio" is 97% of 2,138 characters; /about-us/ has four of them, including "Principles that shape every frame" at 96% |
| `stray-heading` | Two `<h2>`s in one live section: a second section's heading that never got a section, so everything under it renders with no design. "Anime Production Guides" inside "What is anime animation?", and the same on /real-estate-explainer-video/ |

Chips with an icon are skipped by the run-together check, since those are styled now.

**The real number across all 155: 131 findings on 46 pages** (was reported as 78 on 32). By check: raw-fallback 49, prose-dump 31, raw-stat-value 22, run-together-list 15, emoji-as-icon 11, stray-heading 3. **53 findings and 14 pages had been invisible.** /anime-animation-studio/ now reports all six the owner listed: four raw sections, the prose dump, and the stray heading.

### /anime-animation-studio/: the six sections (owner, 2026-11-25)
`npm run unstyled` on that page: **0 findings**. Six generic components, built to be reused by the other 45 pages, not written for this one:

| # | Section | Component | Parser |
|---|---|---|---|
| 1 | "Anime animation for every creator type" | `FeatureCards` (icon, title, text, chips) | `parseIconCards` |
| 2 | "Why creators choose our anime animation studio" | `FeatureCards` + `QuoteCard` for Usman's quote | `parseIconCards` (the founder block comes back beside the cards) |
| 3 | "Two professional animation pipelines" | `CompareCards`: two cards, each with its feature list, a "Best for" line and its own lemon button ("Get a CSP Quote", "Get a Toon Boom Quote") | `parseComparePanels` |
| 4 | "Motion Manga PV vs. Full Anime Trailer" | `CompareTable`: a real table from 640px up, one card per option below that | `parseCompareGrid` |
| 5 | "What is anime animation?" | `Prose`: one measure, the site's reading type and spacing | `parseGuideSection` |
| 6 | "Anime Production Guides" (the stray heading) | `LinkCards` + `QuickAnswer` + `Checklist`, beside the prose | the same parser: the second heading now has its own block |

- **Emoji are replaced by the site's icon set** (`components/service/sections/icons.tsx`, lucide), mapping each live emoji to an icon and keeping the character only where there is no match. Copy is unchanged everywhere.
- Every parser returns null unless it accounts for every word of its section, and they are tried in order ahead of the raw fallback, so a page that already renders through a component cannot change.
- **Checks:** `npm run unstyled` **0 on this page** (155-page total 131 → **123 on 45 pages**); `seo:parity` 1,148 URLs, **0 failing**; `npm run headings` 0 skipped; `npm run targets` 0 under 24px; `npm run uploads` 0 not 200.
- Shots: `docs/review/anime/{1-creator-types,2-why-choose,3-pipelines,4-compare-table,5-6-definition-guides}-{390,1440}.png`.

### /anime-animation-studio/ v2: built to the explainer page's design (owner, 2026-11-25)
The page now follows the explainer page's rhythm and components. Everything below is a reusable variant, switched on per page from the config, not anime-only code.

| # | Owner's note | What was built | Reusable by |
|---|---|---|---|
| 8 | Stats band + logos like the explainer | `trustStats` in the page config overrides the shared four; this page shows 4.9, 1,000+ videos, 3M+ views and its own confirmed **47+ anime projects** (no week stat: anime is quoted), then the same logo strip | any live page that needs its own fourth stat |
| 1 | Portfolio as work rows | `videosAsRows` renders the live videos section through `PortfolioSection`, the homepage/explainer rows: big video, headline, text, stat boxes, project card with bullets and a button. `videoWork` maps a live video to a case study so the row carries that project's summary, metrics and facts | any live page with a videos section |
| 2 | Packages as pricing cards | `parsePackageCards` + `PackageCards`: icon, name, sentence, delivery-time chip, inclusions as a checklist, own "Get a Quote" button, **no prices** (R7). Moved directly after the portfolio | any quoted service (anime, 3D, motion graphics) |
| 3 | Creator types too tall | `FeatureCards` gained a `carousel` variant, the same snap carousel as the process, with compact cards. Used automatically from five cards up | every icon-card block |
| 4 | Why creators choose | The same compact carousel, with Usman's quote under it as the `QuoteCard`. The explainer's two-column ✗/✓ design needs paired opposites, which this copy does not have | as above |
| 5 | Pipelines too tall | `CompareCards` tightened, and the long live paragraph is clamped to three lines behind "Read more" (`ClampText`); both quote buttons stay | any two-option block |
| 6 | Comparison table | `CompareTable` restyled to the compare section's language: tinted chip per column (grey, then lemon), tick and cross circles wherever a value is a yes or a no, tighter rows. "Still not sure?" kept | any comparison grid |
| 7 | Reviews at the bottom | Section order now hero → stats + logos → portfolio → packages → why us → process → creator types → pipelines → comparison → definition + guides → FAQ → **reviews** → closing form | the order lives in the page config |

**Two things need the owner.**
1. **Three of the four portfolio rows have no stats or bullets.** Only BitBrawl has an eligible case study. Sweden Rock Festival has one but it is on the hold list (`content/work/sweden-rock-festival.json`, `"held": true`), and Patchy and the Japanese-style sample have no entry at all. Those rows render with the live name, the live description and the video, and no figures, because inventing them is not an option. Either confirm the Sweden Rock hold can lift, or send two stats and two bullets for each of the three.
2. **No filter chips on the portfolio.** The four videos sit in four different categories, so every chip would show one row.

**Checks**: `npm run unstyled` **0 findings on this page**; `seo:parity` 1,148 URLs, **0 failing** (no new rules: the moved and restructured sections keep every word, link, image and heading); `npm run headings` 0 skipped; `npm run targets` 0 under 24px. Shots: `docs/review/anime-v2/` — every section plus the full page at 390 and 1440.

### The closing form's duplicate block (owner, 2026-11-25)
The owner's note was cut off mid-sentence ("remove this from above from"), and the paste covered both the live lines and the quote form itself. What it matched exactly is the block that sat **above** the form and repeated it, so that is what went: the old WordPress form's strapline ("Tell us about your project", "Anime animation studio production from Magic Motion Studio, New York", "We respond within 1 business day. No obligation.") and its four chips. **The quote form, its fields, its guarantees, the Calendly panel and the 4.9 / 3M+ / 1 day stat row are all untouched.**

- `closingExtras: false` in the page config drops those live lines. Generic, off only where the owner says so.
- One of them, "Thanks! We will be in touch within one business day…", was a hidden success state of the old form rendering as body copy. `STATUS` in `lib/render.ts` now covers "Thanks!" and "Thank you!" the way it already covered "You're all set!", so that string stops rendering **everywhere**, not just here.
- **Checks**: `seo:parity` 1,148 URLs, **0 failing, no new rules needed**; `npm run unstyled` unchanged at 123 findings on 45 pages, **0 on this page**. Shot: `docs/review/anime-v2/11-closing-{390,1440}.png`.

If the cut-off note meant something else, say the word and this is one commit to revert.

### Anime page: the four review fixes (owner, 2026-11-25)
1. **Row order** is the owner's: BitBrawl, Patchy, Sweden Rock Festival, then the Japanese-style sample. `videoOrder` in the page config sets it, matched on words alone so either spelling of a name finds its row (the house style rewrites "Patchy — Meme Coin Anime" to "Patchy, Meme Coin Anime" before the template sees it, which is why the first attempt put Patchy last).
2. **Rows with no case study** no longer print the project name twice over an empty card. The card shows the category as a chip ("Character Animation", "Motion Animation") with the "View Full Anime Portfolio →" button, the two centred rather than pushed apart. On the left, a description that says nothing the headline and the chip do not say is dropped: three words or fewer, or four fifths of its words already in them. No stats or bullets are invented, and Sweden Rock Festival stays on hold for case-study data.
3. **Package cards**: each intro is clamped to three lines behind "Read more", the same pattern as the pipeline cards, and the checklist is pushed to the bottom of the card. At 1440 the three buttons sit on exactly the same line and the three checklists start within 34px of each other; the remaining difference is the third card, whose live copy has no delivery line, so it has no chip to clear.
4. **390px**: no horizontal scroll at 360 or 390, the four carousels scroll and snap, the comparison table becomes one card per option under 640px, and the package cards stack full width.

**Checks**: `npm run unstyled` **0 on this page**; `seo:parity` 1,148 URLs, **0 failing**, no new rules. Shots refreshed: `docs/review/anime-v2/2-portfolio-{390,1440}.png`, `3-packages-{390,1440}.png`, `full-page-{390,1440}.png`.

### Anime page: Character Animation delivery chip (owner, 2026-11-26)
`packageTiming` (page config, card title to chip text) fills a chip only where a card's live copy has no delivery line. Set on /anime-animation-studio/ only: "Anime Character Animation" shows "Timeline based on scope". Titles in `PackageCards` reserve two lines from `lg` up, so all three chips sit at the same height (253px into each card at 1440, buttons at 510px). Logged in `content/changes.md`.
- **Checks**: `tsc` clean; production build passes; `seo:parity` 1,148 URLs, **0 failing**, no new rules; no horizontal scroll at 390.

## Rollout batch A: 2D, frame-by-frame, about-us, animation video cost (owner, 2026-12-01)
Template: /anime-animation-studio/. Copy unchanged; no stats, bullets or timings added. Gate: `npm run gates -- http://localhost:3100` on a fresh production build.

**`npm run unstyled`**: Batch A pages 31 → **0**. Site-wide 123 → **73 findings on 39 pages**: the new readers also fixed matching sections on later-batch pages. `unstyled` still fails until the other batches are done.
**`seo:parity`**: 1,148 URLs, **0 failing**. **headings, targets, uploads**: pass. No horizontal scroll at 390.
**approved-raw.json**: no additions. Nothing in this batch had to stay raw.

### New reusable pieces (all return null unless every word is accounted for)
| Piece | What it reads | First used on |
|---|---|---|
| `parseHero` chips + quote card | icon proof lines as chips; the old quote card (H3, sentence, note) as a small panel under the hero CTA | 2D |
| `parseVideos` tiles + reel row | project tiles linking to case studies become portfolio rows with that case study's confirmed summary, metrics and facts (live still and alt kept); an unlabelled player is the reel row | 2D, cost |
| `parseIconCards` SVG icons + labelled chips | "Common formats" chip rows | 2D industries |
| article cards (`mark`, notes) | number, initials badge, role, body, "What we build in it" note | 2D software stack |
| `parseArticleAside` → `ArticleAsideBlock` | prose with H3s beside titled side panels (lists, numbered pipelines) | frame-by-frame |
| `tableGrid` → `CompareTable` | a real `<table>` of ✓/✗ comparisons, our column highlighted, its corner label kept | frame-by-frame |
| `parseTileCards` → `TileCardsBlock` | short-tile groups: timeline, stat cards, team cards, % bars, labelled chip rows | about-us, cost |
| `parseTableStack` → `TableStackBlock` | several H3 + own-table blocks under one heading | cost |
| `parseTestimonials` star-row quotes | quotes in a div after a star row (no quote marks) | about-us |
| card inclusions list | `<ul>` inclusions as a checklist; `data-missing` items shown crossed out as not included | cost |
| block `facts` | label/value rows | about-us founder |
| `mergeCards` (config) | one card group split across sections, folded into one carousel; build fails if a merged section is not fully covered | 2D use cases |
| `layout: "process"` / `"content"` (config) | send a block to the locked process carousel, or out of the auto compare design (which drops table cell text) | 2D, frame-by-frame |
| second review section | shows only that section's own confirmed reviews, no second homepage set | 2D |
| closing icon chips; `Extras` labelled groups | icon trust lines as chips; 3+ lines under one bold label ("Most studios") as one list | 2D |

Also: the hidden form state "🎬 Got it" is now caught by `STATUS` (leading icon, run-on text); carousel counters ("01 / 06") are removed as slider chrome; a process block's closing /contact/ link counts like its button, and the locked CTA renders.

### Section order (approval rules, page by page)
- **/2d-animation-studio/**: hero, trust, stats mosaic, portfolio, packages, why us ("What makes us different"), process, CTA ticker, six styles, use cases (one carousel), industries, software, definition, FAQ, reviews ×2, closing.
- **/frame-by-frame-anime-animation/**: hero, trust, stats mosaic, portfolio, why us ("No substitutes"), process, use cases, comparison, definition, FAQ, reviews, closing.
- **/animation-video-cost/**: hero, trust, stats mosaic, portfolio, **"Cost at a Glance" kept here** (see question 1), budget goal, budget tiers, what affects cost, budget breakdown, ticker, cost by style, by length, studio vs freelancer, Australia, FAQ, reviews, closing.
- **/about-us/**: story order kept (it is not a service page).
- Parity rules added (`baseline/approved-diffs.json`): 2D `heading-missing` "Got it" (hidden form state); text-overlap on /about-us/ (0.936), /animation-video-cost/ (0.898), and /animation-studio-{atlanta,chicago,new-york}/ (≈0.94) from the shared changes. Each was checked token by token: only run-together baseline tokens, hidden form states and already-approved fixes (R6 Fiverr, revision rounds, plan names) are absent.

### Data fix
/animation-video-cost/ budget tiers: the live page marks four inclusions as not included (`li.missing`: Starter "Custom character design", "Complex scene changes…", "Source file handover"; Mid-Tier "Source file handover"). The import had dropped the class, so they would have shown as included. They now carry `data-missing` and render crossed out; `scripts/import-wp.ts` keeps the marker on re-import.

Shots: `docs/review/rollout/a-{2d-animation-studio,frame-by-frame-anime-animation}-{390,1440}.png`.

### Open questions
1. **Cost page order**: your order would move "Animation Video Cost at a Glance" (the direct-answer table) below the other sections. I kept it under the portfolio because it answers the page's main query. Say the word and it moves.
2. **About-us says "founded in New York in 2014"** (story and timeline), but the confirmed fact is 2016 (the founder block on the same page says 2016). Copy unchanged; which should stand?
3. **Trust band + stats mosaic** repeat the same figures on 2D and frame-by-frame (the anime page dropped the mosaic on your call). Drop it on these too?
4. **The 2D pricing card is headed "Explainer video cost"** above the approved 2D prices ($2,950 / $4,450). That's existing behaviour; retitle it "2D animation cost"?

## Explainer industry pages on the explainer page's structure (owner, 2026-12-01)
Order on every explainer industry page now follows /explainer-video-production/: hero → stats + logos → **"What changes when you work with us"** (the explainer page's block, same copy, now the shared `CompareChanges` component) → why us → portfolio rows → process → published pricing (Launch $2,500 / Growth $5,000) → reviews → types → definition / why it works → numbers → FAQ → related → closing form.

### Section moves (approval rules, page by page)
| Page | Order (config keys) |
|---|---|
| /real-estate-explainer-video/ | changes, "Expertise built over 10 years" (stat cards, text clamped to 3 lines), portfolio, process, pricing, reviews, "Six types" (carousel, 4-line clamp), CTA ticker, definition + guides (long read, reading column clamped to ~10 lines + Read more), FAQ |
| /corporate-explainer-video/ | changes, "Why companies choose", portfolio, process, pricing, **cost drivers** (next to pricing), reviews, types (carousel), definition (compact), "Ten years" numbers, then as accordion rows: style guide, measuring results, after the brief, vs live action, use cases by industry, **objections** (last, beside the FAQ), FAQ |
| /saas-explainer-video/ | changes, why SaaS companies choose, portfolio, process, pricing, reviews, "One video. Four channels.", definition, FAQ |
| /startup-explainer-video/ | changes, six reasons, portfolio, process, pricing, reviews, "60 seconds" types, 7 places, definition, 2D vs alternatives, FAQ |
| /fintech-explainer-video/ | changes, "Complex products. Made simple.", portfolio, process, pricing, reviews, brands that use explainer video, ticker, definition, FAQ |
| /healthcare-explainer-video/ | changes, "Clinical clarity", portfolio, process, pricing, reviews, brands that use explainer video, definition, FAQ |

No words cut. The accordion rows carry each section's real H2 in the summary and its full content inside (`collapse` in the block config; the inner heading is left out, not hidden, so each H2 appears once). `seo:parity` needed no new rules for the moves: headings, links and text are unchanged.

### Checks
`npm run gates`: seo:parity **0 failing**, headings pass, targets pass, uploads pass; `unstyled` 0 findings on all six explainer pages (site-wide 70, the rest are later batches). Shots: `docs/review/rollout/x-{real-estate,corporate}-explainer-video-{390,1440}.png`, no horizontal scroll.

### Notes
- "What changes when you work with us" is new to these six pages: it is the explainer page's own approved copy, added as you asked.
- The real-estate "Expertise" figures render as the page's why-us stat cards; the trust band above keeps the shared four figures.

## Rollout batch B: 13 /animation-studio-{city}/ pages + /explainer-video-pricing/ (owner, 2026-12-01)
Template: /anime-animation-studio/. Copy unchanged; no figures added; no prices on any R7 page (the new plan parser refuses any card without a published price, so it never fires on anime, 3D or motion graphics pages). There are 13 city configs, not 12: Atlanta, Austin, Boston, Chicago, Dallas, Houston, Los Angeles, New York, Philadelphia, Portland, San Francisco, Seattle, Washington DC.

**`npm run unstyled`**: Batch B pages 33 findings on 14 pages → **0**. Site-wide 70 → **37 findings on 24 pages** (all in batches C, D, E and the case studies). `unstyled` still fails until those batches are done.
**`seo:parity`**: 1,148 URLs, **0 failing**. **headings, targets, uploads, tokens**: pass. No horizontal scroll at 390 or 1440.
**approved-raw.json**: no additions. Nothing in this batch had to stay raw.

### Batch A follow-ups (done in this commit)
About-us founding year 2016 (`content/edits.json`, head + body + schema); frame-by-frame trust mosaic removed; 2D pricing card titled "2D animation cost"; cost-page table kept high (no change needed). The 2D mosaic was already gone (401d27a).

### New reusable pieces (all return null unless every word is accounted for)
| Piece | What it reads | Used on |
|---|---|---|
| `parseBuyerGuide` → `BuyerGuideBlock` | numbered tab buttons over question panels (H3, paragraph, "Red flag" / "Where we stand" notes), plus anything between intro and tabs in live order (H3 cards, a list, paragraphs) | Austin, Chicago, LA, NY, Philadelphia, SF, DC |
| `parseAreaChips` | "Areas We Serve": label paragraph over a looping row of place names (shown once), closing paragraph of links | the same 7 |
| `parseTileCards` titled groups | an H3 and a paragraph over a tile group ("Milestones on the Bay Area animation timeline") | SF, DC heritage (raw before); the other 5 heritage sections gain their group title |
| `parseLivePlans` → `LivePlansBlock` | the pricing page's intro, figures, call/custom buttons and the Launch/Growth switcher, both cards side by side | /explainer-video-pricing/ only |
| `ticks()` icon lines | `<div><svg/> No obligations</div>` (icon straight in the line) | pricing page closing |
| counter removal | "Question 01 of 06" | city guides |

Also: the NY, Austin, Chicago, Philadelphia, SF and DC `guide` blocks lose their old `layout: "raw"` override.

### Section order (approval rules, page by page)
Every city page now follows the anime template's flow: hero → trust → stats mosaic → portfolio → **why us ("What we do differently" / LA "Why brands pick…")** → **process** → formats → **industries (intro + its numbered cards folded into one carousel, `mergeCards`)** → CTA ticker (where the page has one) → cost table → buyer's guide → heritage → areas → FAQ → reviews (where the page has them) → closing.
| Page | Order (config keys) |
|---|---|
| Atlanta, Boston, Dallas, Seattle, Portland | content2, content3, content11, why2, why, content4 (+5–9), content10, content12, faq, reviews |
| Houston | content2, content3, content11, why2, why, content4 (+5–9), content10, content12, faq (no reviews section) |
| Austin, Philadelphia, SF, DC | content2, content3, content9, why2, why, content4 (+5–8), why3, guide, content10, content11, faq |
| Chicago, New York | content2, content3, content10, why2, why, content4 (+5–9), why3, guide, content11, content12, faq |
| Los Angeles | content2, content3, content9, why2, why, content4 (+5–8), why3, content10 (guide), content11, content12, faq |
| /explainer-video-pricing/ | unchanged: content2 (plans), auLine, reviews, content3, process, content4–10, faq, closing |

Moves vs live: why-us and process move up above formats and industries (was: industries, formats, why us, process); the reviews block, where present, moves from before the FAQ to after it on Atlanta/Boston/Dallas/Portland/Seattle; Houston's process moves above "How to choose". No words cut.

Parity rules added: /about-us/ description (2016); /frame-by-frame-anime-animation/ image-missing + text-overlap 0.938 (mosaic); text-overlap on /animation-studio-{los-angeles 0.931, san-francisco 0.928, washington-dc 0.937}/ (place names shown once, guide counter removed; checked token by token, only menu, footer, hidden form states and run-together baseline tokens absent).

Shots: `docs/review/rollout/b-{animation-studio-los-angeles,explainer-video-pricing}-{390,1440}.png`.

### Open questions
1. **Stats mosaic on the 13 city pages** (stills + six tiles under the trust band): you removed it on anime, 2D and now frame-by-frame. Kept here because it wasn't in the brief. Drop it on these too?
2. **Pricing page plan cards say "2 revision rounds" (Launch) and "5 revision rounds, was 2" (Growth)**, live copy, unchanged. The accuracy rule is "up to 3 revision rounds per stage". Change them, and to what?
3. **Unused parity rules**: /explainer-video-company-in-miami/ and /corporate-explainer-video/ now score above their text-overlap rules (already true before this batch). Remove the rules?

## Step 0b: Batch B browser-review fixes (owner, 2026-12-01)
1. **Heritage sections**: LA's "A century of American animation" rendered its milestones as plain lines because the generic parse covered it, so the tile design never ran. A tile group with its own H3 title now always takes the tile design. Checked all 13: 7 pages have a heritage section (Austin, Chicago, LA, NY, Philadelphia, SF, DC) and all 7 now render a year timeline plus the titled milestone card; the other 6 have none. 3-item timelines use 3 columns.
   **Detector**: new `loose-year-lines` check in `scripts/check-unstyled.ts` (3+ consecutive short plain lines, 2+ with a year, outside any list/card/table/stat). On the pre-fix build it flagged 5 city pages; after the fix it flags 1 page site-wide, `/anime-animation-studio-seattle/` content3 (Batch C). Site-wide `unstyled`: **38 findings on 25 pages** (37 + that one).
2. **Reviews** sit after the FAQ, directly before the closing form, on all 13 city pages and the pricing page.
3. **Revision rounds**: see content/changes.md. Every remaining instance on the built site is listed in `docs/revision-rounds-audit.md` (451 on 151 pages). Off-rule ones left, all outside this step's scope: James L.'s confirmed review project line "2 revision rounds" on Atlanta, Boston, Dallas, Portland, Seattle (review text, not a cost table) and on /2d-animation-studio/; "two revision rounds" in about 25 blog posts and other pages; /animation-video-cost/ "6 Revision Rounds" and "✓ Two revision rounds" (budget tiers); "unlimited revision rounds" on /anime-animation-studio-pricing-breakdown/.
4. **Pricing hero**: the four proof chips were spans, so the hero reader missed them and printed them as loose lines with huge icon gaps. The reader now takes span chips too, and the pricing page drops them (`heroExtras: false`) because they repeat the stats band.

Parity: 0 failing. New text-overlap rules for /animation-studio-{boston,dallas,seattle}/ at 0.939 (checked token by token against Atlanta).
Shots refreshed: `docs/review/rollout/b-{animation-studio-los-angeles,explainer-video-pricing}-{390,1440}.png`.

Open: the pricing page's Growth card still lists the revision line under "+7 Only on Growth", and the intro says Growth "adds … extra revision rounds"; both now contradict the equal-revisions rule. Say how to word them.

## Rollout batch C: 3D, anime music video, 6 anime city pages (owner, 2026-12-01)
Template: /anime-animation-studio/. Copy unchanged; no prices or figures added (R7: these pages stay quote-only; the plan reader refuses cards without a published price).

**`npm run unstyled`**: Batch C pages 10 findings on 7 pages → **0**. Site-wide 38 → **28 findings on 18 pages** (all Batch D, E and case studies).
**`seo:parity`** 0 failing; headings, targets, uploads, tokens pass. **approved-raw.json**: no additions.

### Shared reader changes (each null unless every word is accounted for)
| Change | Fixes |
|---|---|
| quote-led paragraphs count as review cards only when there are more of them than H3 cards | AMV case cards (a song title in quotes opened each paragraph, so the section went raw) |
| a case card's figure row after its paragraph becomes that card's notes (`fig`, ignored by the auto layout's "uses" test), not section stats | AMV case cards |
| stat tiles accept a short attribution third line ("Wikipedia / Sakura-Con official", "UT Austin Gaming Industry data"); a value split into spans is no longer read as a pair | anime city market sections (Seattle loose-year-lines, Texas raw) |
| process steps with no label before the paragraph take a short timing note after it as the chip | Texas process (raw) |
| emoji tool rows (label, then emoji/name/line spans) → features; emoji ignored when matching leftovers | anime LA, NY, SF "Production software" |
| leftover lines that are only spans render as chips | anime city company lists ("Sentai Filmworks (Houston)San Japan…" ran together) |
| callout labels up to six words | 3D "Choose 3D explainer video when" / "Choose 2D instead when" (prose-dump) |
Checked: the auto layout's section kinds are unchanged on every other service page (only Texas's process now reads as a process).

### Section order (approval rules)
Only move: reviews after the FAQ on all 8 pages (3D and AMV: then their CTA section). AMV case cards in 2 columns (`cols: 2`).
Parity: one new rule, /anime-animation-studio-texas/ text-overlap 0.912 (process and market sections now structured; only earlier approved removals and run-together tokens absent).
Shots: `docs/review/rollout/c-{3d-animation,anime-animation-studio-texas}-{390,1440}.png`.

### Open questions
1. **Trust mosaic on the 6 anime city pages** (stills + six tiles). The anime template dropped it; kept here pending your call, as with the 13 city pages.
2. **Process timings on anime service pages** (Texas "1-2 weeks", "2-8 weeks"; AMV similar): live copy, unchanged. R7 makes anime service pages quote-only; label them "estimated", replace with "Timeline based on scope" (as on the anime page's Character Animation card), or keep?
3. **/anime-animation-studio-chicago/** shows "VTuber animation cost estimates: debut animations ($1,200–$4,000)…" in a linked card. Prices on an R7 service page, already labelled estimates. Keep?
