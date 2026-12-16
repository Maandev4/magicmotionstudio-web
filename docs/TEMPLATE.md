# Service template: section library and mapping rules

Locked 2026-11-18 (owner brief, Step 1). Every service, industry and style page uses the sections in
`components/service/sections/`. No page has one-off styling: colours, type, spacing and buttons come from the
DESIGN.md tokens via `sections/ui.ts` and the global theme.

Two content sources feed the same library:

| Source | Used by | Renderer |
|---|---|---|
| Curated data, `content/services/<slug>.json` (ServiceData) | /explainer-video-production/ only | `components/service/ServiceTemplate.tsx` |
| Live copy, `content/pages/<slug>.json` + a small config `content/services/<slug>.json` with `"variant": "live"` | /saas-explainer-video/ and every rollout page | `components/service/LiveServiceTemplate.tsx` |

## Section library

| Section | Component | Notes |
|---|---|---|
| Hero with work wall | `LiveHero` (live) · curated hero in ServiceTemplate | **Clean hero** (owner 2026-11-18): eyebrow, H1, lead, "Get a price in 24h" + live text link only. Live hero stat rows and bullet/"What you get" lists are removed by page-scoped edits; verified stats live in the trust band. Ink. H1 from the live page (pink + sky-blue Pacifico accents). One lemon "Get a price in 24h"; no /contact/ link in the hero. Wall: `WorkWall`, 8+ distinct stills, the two columns get disjoint halves so no frame shows twice (390–1920). Stills only, our published work, no text near edges, no Bitzer bathrobe frames. |
| Trust band | `ProofBand compact` (components/home) | Verified stats only (5.0 Google, 1,000+ videos, 3M+ views, 3–4 weeks). `compact` = smaller statement on phones. |
| Portfolio rows | `PortfolioSection` → `WorkRows` | Explainer-page rows, industry tabs, "Explainers for:" line (self-link omitted). 3 rows desktop / 1 row mobile, rest behind "See more work" (rows stay in the HTML). Live project cards follow as a horizontal scroller on mobile. |
| Content (text + aside) | `ContentSection` (short feature lists ≤5 items → sticky ink aside; longer feature lists → reason-style cards; short ticks → lemon pills) | Live heading (eyebrow, H2, intro, links), first paragraph as a 20px lead + sticky aside: stat tiles, numbered list as an ink card with lemon step numbers, or timeline. |
| Use-case cards | `ContentSection` (`carousel`) | Carousel showing 3 cards on desktop (arrows), swipe on mobile; equal-height cards. Placed after the pricing card. Label "Use Case 01: Highest ROI" shows as number + lemon tag; 24px DM Sans 900 H3; outlined chips under a divider; heading, H2 and intro stacked left. |
| Process | `ProcessSteps` | **Locked design (owner 2026-11-18):** large cards in a snap carousel at every width (arrows on desktop, swipe on mobile): illustration, Pacifico number, week chip, title, full live step text, tag chips. Same on every page; not changed per page. |
| Pricing card | `PricingSection` + `PricingPanel` | Launch/Growth from `pricing.json` (`toPanelPlans`). Heading "[Topic] explainer video pricing, published." (config `pricingHeading`); /explainer-video-production/ keeps "Every explainer video production price, published". Mobile: link cards become a compact link list. Anime and 3D: custom-quote variant (to build with Batch B). |
| Comparison table | `CompareSection` | Real `<table>`, Magic Motion Studio column highlighted (lemon header, tint, check). Mobile: stacked cards with the MMS value; other columns behind "Compare with other options". |
| Numbered reason cards | `CompareSection` | 3/2/1 grid, Pacifico index, 24px DM Sans 900 H3, body 17px / 1.6 clamped to 6 lines with "Read more" (`ClampText`). Mobile: first 3, then "Show 3 more". Centred lemon "Get a price in 24h" (added). Comparison header is sticky only within the table. |
| FAQ (two-column) | `FaqSection` + `FaqList` | Sticky intro + contact card left (xl+), rows right. One FAQ list = live accordion + schema-only questions, duplicates merged (`liveFaq`); the FAQPage schema is generated from the same list (`withOneFaq`). |
| Related | `RelatedServices` (live) · related articles in ServiceTemplate | Same links the generic page carried. |
| Closing + form | `ClosingSection` (full or slim) | Live CTA section and the form as one ending: heading, intro, ticks, one lemon button + live links left; live card(s) (stand-alone links inside the first card) + week timeline right (timeline behind a disclosure on mobile); homepage form below (4 chips, "Get my price", no "heard" field). **Slim** when the live closing has only a heading and intro (SaaS: repeated ticks, links, card and timeline removed by owner): centred heading + intro, then the form. |
| Mobile helpers | `sections/Mobile.tsx` | `MobileMore`, `MobileDisclosure`, `CompareToggle`: CSS-hidden under md, always shown md+, content stays in the HTML. |

## Locked designs (owner, do not change per page)

| Section | Component | Locked design |
|---|---|---|
| Testimonials | `components/reviews/ReviewsSection.tsx`, filled by `components/reviews/HomeReviews.tsx` (homepage, explainer page, every live page) | Homepage "What clients say after we deliver.": ink stage, H2 + rating line, one review pulled out large (Angelo C. with the Larry N' Leonard project card), the rest in the 3-up card carousel (stars, quote mark, highlighted phrase, "Read more", dots + arrows). Locked 2026-11-19. **One review set everywhere** (owner 2026-11-19): the homepage reviews, verbatim, same order. A live page keeps its own review heading and eyebrow; its live reviews, rating line and review stats are replaced. Pages with no live review section get the set before the FAQ. Not on blog posts, legal pages or contact. |
| Process | `components/service/ProcessSteps.tsx` | The /explainer-video-production/ process: large cards in a snap carousel (arrows desktop, swipe mobile), 16:9 illustration, Pacifico pink number, ink week chip, 23px title, 17px muted text, lemon CTA below. Live pages keep full step text + tag chips in the same card. Locked 2026-11-18/19. |
| Hero | `LiveHero` | Clean hero: eyebrow, H1, lead, "Get a price in 24h" + one live text link, work wall (8–12 distinct business stills, no repeats). No stats row, no lists. |
| Closing | `ClosingSection` (slim) | Heading, intro, homepage form. |
| Use cases | `ContentSection` carousel | 3 cards on desktop, after pricing. |

## Mapping rules (`lib/serviceLayout.ts`)

Each live section is classified by content, in this order:

1. **decor**: fewer than 3 words (decorative images). Kept for image parity, rendered faint and lazy in the closing.
2. **hero**: first section with text and no H2.
3. **faq**: 3+ accordion questions (button + answer), or 3+ H3 questions ending in "?" with answer paragraphs in a section whose eyebrow/H2 says FAQ or questions.
4. **process**: 3+ week/number/title/paragraph steps (also "Day 1 to 2" label + title with the number outside, and "Stage 01" label + H3 title).
5. **compare**: a `<table>` plus 3+ H3 cards.
6. **work**: 3+ H3 cards with no body text and a link to /animation-portfolio/.
7. **closing**: one of the last two sections, with heading links and a tick list or timeline.
8. **uses**: 3+ H3 cards that all carry tag chips or notes ("The fix", "What it replaces") → carousel (3 visible on desktop), after pricing.
9. **content**: everything else (text + optional aside).

Order: hero → trust (added) → work → content → process → pricing (added) → use cases → comparison table → numbered reasons (one "Get a price in 24h" after the last) → reviews → FAQ → related → closing + form. **Same design on every page** (owner 2026-11-18): closings are slim (heading, intro, form); repeated closing links, badges, ticks and cards are removed by page-scoped edits.

A page config can override any part (`sections`, `order`, `closing`, or a `blocks.<key>` field such as `accent`).
Examples: corporate sets `sections.process` (the "Stage" section, not the numbered style cards), `sections.decor` (style marquee
and "Get in touch" ticker), an explicit `order` (drops the live duplicate section) and a `styles` block; real estate sets
`closing` because its closing has no heading links. Eyebrows are the leaf `div`, `p` or `span` right before the H2.
The SaaS page needs only `blocks.why.accent = "choose"`; the automatic mapping reproduces the rest exactly.

**Never lose text.** Every parser is checked word for word (`covers()`); if a section cannot be reproduced exactly it
renders raw in template styling (`Raw`), never dropped. The strict check (live words present in the built HTML) runs per page.

## Page config (`content/services/<slug>.json`, live variant)

| Field | Purpose |
|---|---|
| `variant: "live"`, `pricingCategory`, `preselect` | Template, pricing category, form chip |
| `pricingHeading`, `pricingTitle` | "[Topic] explainer video pricing, published." · "[Topic] explainer video cost" |
| `trustHeading` | Trust band statement from approved copy ({before, accent, after}) |
| `wall` | 8–12 distinct stills (`public/wall/`, `public/wall/stills/`) |
| `workRows`, `workTabs`, `workPosters` | Portfolio rows (explainer-page items), tabs, poster overrides |
| `edits` | Owner-approved claim fixes, exact match, applied to copy and structured data; the build fails if one stops matching |
| `faqFromSchema`, `faqMerge` | Show schema-only FAQ questions; merge duplicates |
| `blocks` | Per-section overrides (`accent`, `tone`, `cols`, `mobileInitial`) |

## Edits on imported pages that are not on this template

`content/edits.json` (path → edits): same exact-match rules, applied in `lib/content.ts` to copy and structured data, or
with `"in": "head"` to the head tags only (title, description, OG/Twitter). Used for the Fiverr/Upwork removals on the cost
pages and for head fixes on live pages (their copy edits stay in `content/services/<slug>.json`). The build fails if one stops matching.

## Approved claim-fix patterns (applied as `edits`, logged in content/changes.md)

Never mention Upwork or Fiverr (owner 2026-11-19: as a review source and as a freelancer example; generic "freelancers" / "freelance platforms" instead);
"14 days" in titles and meta descriptions → "3–4 weeks" (owner 2026-11-19); FAQ prices → the published plan prices from pricing.json; no em dashes (house style: "A — B" → "A, B", applied automatically in `applyEdits`); 3–4 weeks (never 14 days); up to 3 revision rounds per stage; source files on request for an additional fee; social
cuts (1:1, 9:16) on the Growth plan; no named competitors or competitor timelines; unsourced third-party stats held;
no "same day" / "by Monday"; no refund, satisfaction-guarantee or "rework it" promises; founding claims as "10+ years".
Anything else goes to the owner.

## Checks per page

`npm run seo:parity` 0 failing (page-specific allow-list entries only for approved heading/overlap changes) · strict
live-content check · FAQ schema = visible questions · contrast audit 0 at 390 and 1440 (expanders opened) · wall: no
duplicate frame visible · Lighthouse mobile 90+ · only the target page changes in the site-wide rendered-text diff.

## Portfolio and case studies (2026-11-20)
- `/animation-portfolio/` and `/case-studies/`: `components/portfolio/PortfolioPages.tsx` (LiveHero + trust band + grid/cards + `SlimClosing`). Grid: `components/portfolio/WorkGrid.tsx` (filter chips, hover previews, lightbox: YouTube, self-hosted full video, or the 7 s preview). Items: `lib/portfolio.ts` = case studies (content/work) + LLC Booster + `content/portfolio.json` clips + each case study's `clips`.
- Case studies: `components/CaseStudy.tsx`, ink hero with the film, meta row, challenge/approach/result, `clips` groups (episodes, animatic vs final), frames, live copy (lazy media), credits, more work, slim closing.
- `notFeatured` on a work keeps it out of service/city/home auto-features (Dolan). `video.heroPoster` overrides the poster on the case study and grid only.
- Every new page: run `scripts/live-check.ts` first (live vs stored), then `scripts/content-check.ts` (every stored live word on the built page).

## Custom quote and non-explainer services (2026-11-20)
- `pricingCategory` in `pricing.json` `customQuote` (3D, anime): no pricing card, no price quiz (`QuoteRedirect`: every "Get a price in 24h" scrolls to the form), trust band without the explainer summary and timeline stat. Put the live cost section where pricing would sit (`order`).
- Non-explainer priced services (motion graphics): their own plans in `pricing.json` named "Motion graphics, Launch"; the tab shows "Launch", the card shows the full name. `trustLabel: ""` hides the shared explainer label and summary.
- Every price names its service: generic pages say "2D character animation from {{price.launch}}" / "Explainer video from {{price.launch}}"; category cards "2D character animation, Growth".
- Process illustrations: `node scripts/illustrations.cjs 3d` (3D pipeline set, `public/process/3d-*`).

## Anime style pages and the order guard (2026-11-20)
- `blocks.<key>.layout: "videos"` renders a live YouTube section as the portfolio grid (lightbox play), with the live heading, closing line and links.
- Anime processes: number + H3 + label lines ("Day 1", Japanese stage term) + paragraph + note; "Stage N:" titles; track headers become chips on the first step of each track.
- Cards without H3s: format cards (title + duration chip + "best for" chips) and case-study cards (title, subtitle, tag, body, labelled lesson note, footer chip). Card lines after the paragraph: marker lines → chips, "↗" results → text.
- Comparison/reasons sections also render card chips/notes, stats (with citations), feature items and ticks when present.
- Guard: when a config sets `order`, every live section must be in it, be the closing, be decoration, or be listed in `skip`; order keys must exist. The build fails otherwise (regenerate the order after parser changes).

## Blog posts (2026-11-21)
- Template: `components/post/PostTemplate.tsx`; posts switch over when listed in `content/blog-rollout.json` (by batch).
- `lib/postChunks.ts` splits each live section into one chunk per H2 (every word kept, checked on all 75 posts). Chunks with cards/stats/tiles/steps (no images or video) render with `ContentSection`; others as `.post-prose` (globals.css), with `lib/postProse.ts` adding classes to stat strips, label/description lists, labels and chip rows (no text changes).
- One FAQ per post (`faqChunkIndex`: the "Frequently asked…" chunk), service FAQ design; FAQPage schema only where the live post has one, listing the visible questions. Content after the FAQ in that chunk renders after it.
- Copy rules: page-scoped edits in `content/edits.json`; house-style em dashes via `applyEdits(doc, [])` (visible text only).
