# DESIGN LOCK: /explainer-video-production/ (owner, 2026-12-01)

`/explainer-video-production/` is the **locked design reference for the whole site**. Every page must match this
document. The reference page and the components listed below must not be changed without **explicit owner approval**.

- Enforced by `npm run design-lock -- <base>` (part of `npm run gates`): full-page shots at 1440 and 390 compared
  with `baseline/design-lock/explainer-video-production-{1440,390}.png`. Fails on any height change or more than
  0.05% of pixels off by more than 8/255 (noise between two shots of one build: 0.009% at 1440, 0% at 390).
- Re-baseline (`npm run design-lock -- <base> --update`) **only** after the owner approves a change in writing.
- Reference shots: `docs/review/design-lock/explainer-video-production-{1440,390}.png` (copies of the baseline).
- Locked at commit "Lock /explainer-video-production/ as design reference" (parent `259f0d4`).
- Re-baselines:
  - 2026-12-24 owner-approved: added "AI Video" column (4 links: AI Video Production, AI Commercials, AI + 2D Animation, AI Video Pricing) to site-wide `<Footer />` (`content/site.json`, `components/Footer.tsx`). 0px height change at both 1440px (12063px) and 390px (17849px); 0 pixels changed above the footer (`0.2152%` at 1440px, `0.1816%` at 390px strictly inside `<Footer />`).
  - 2026-12-12 owner-approved (3): plan-card section redesign. Open layout (no grey panel), cards row 1140px, centred Pay 50/50 / upfront toggle; white cards with full short tick lists, dark ink Growth card with yellow "Best value" badge and yellow button; first plan renamed "Animate Only" (no strategy call). 1440 12247 → 11878 17585px, 390 16580 → px. Above the cards 0% changed; below, only anti-aliasing from the height change.
  - 2026-12-12 owner-approved (2): "Dedicated project manager" line removed from the three plan cards. 1440 12281 → 12247px, 390 16636 → 16580px; nothing else changed (rows below the cards differ only by sub-pixel anti-aliasing from the shift).
  - 2026-12-12 owner-approved: pricing section shows the three plan cards from `/explainer-video-pricing/` (Launch, Growth "Best value", Premium) under the copy and link cards; under lg one swipeable row, Growth first. Only price and plan content changed. 1440 +830px, 390 +469px.
  - 2026-12-09 owner-approved (3): streamlined `QuotePanel` (side-by-side Name & Work email on desktop, optional Budget defaulted to "Not sure yet", compact optional 2-row project note) and redesigned `EstimateQuiz` into a frictionless 1-screen instant quote modal with live price preview.
  - 2026-12-16 owner-approved: the 390px baseline only. Plan cards run Growth, Premium, Animate Only on phones, plus the 44px tap links (17585px → 17605px). 1440px baseline unchanged.
  - 2026-12-09 owner-approved (2): `/explainer-video-production/` hero aligned 1:1 with the homepage Living Wall hero (pink `Explainer` + sky-blue `convert.` with matching underline, `"Get a price in 24h"` + `"Watch the reel"`, `"Explainers from $2,500"`, `"★ 4.9 from 100+ Google reviews · Delivered in 3–4 weeks"`), plus floating pill header upgraded with the dark-stage Mega Menu (`Services`, `Industries`, `Work`, `Pricing`, `Studio`, smart on-page `"Get a price"` CTA).
  - 2026-12-09 owner-approved: `/explainer-video-production/` hero upgraded to the homepage Living Wall hero (`LivingWall` + `HOME_COLUMNS`, centered `"Explainer Video Production Studio"` eyebrow, pink Pacifico `convert.` + sky-blue `.draw-on` underline, non-breaking `3–4\u00A0weeks` in subhead, `"Get my estimate →"` + circular play `"Watch an example"`, microcopy, and Google rating).
  - 2026-12-02 owner-approved: "Custom projects from $8,000" link card removed from the pricing section everywhere (PricingSection now has two link cards). 1440 −6px, 390 −49px.
  - 2026-12-02 owner-approved: process moved below pricing (order: hero, trust band, what changes, portfolio, pricing, process, reviews, lemon band, types, why band, FAQ, related, form). Applies to every page on the lock except `/explainer-video-pricing/` (page exception); quote-only (R7) pages put process right after the quote CTA in the pricing slot; all future rollouts use this order.
  - 2026-12-01 owner-approved: pricing switcher badge + price suffix wrapping at mobile (`components/service/PricingPanel.tsx`: below 480px the "Best for ads" badge sits on its own line above the switcher, right-aligned; tabs and badge nowrap; "USD · fixed price" kept together). 390 shot +26px, 1440 unchanged.

Page entry: `app/[...slug]/page.tsx` → `components/service/ServiceTemplate.tsx` (the curated template), data in
`content/services/explainer-video-production.json`. The same file is passed as `shared` to
`components/service/LiveServiceTemplate.tsx`, so live-copy pages reuse its trust band, pricing and reviews.

## Section order

| # | Section | Background | Component (file) |
|---|---|---|---|
| 1 | **Hero**: Living Wall homepage hero, centered eyebrow, fluid H1 with pink Pacifico accent + sky-blue underline, sub line, "Get my estimate" + "Watch an example" buttons, microcopy, rating | dark (`bg-black` + Living Wall masonry & radial vignette), `min-h-[min(100svh,880px)]`, sits under the header (`-mt-[84px]`) | inline in `ServiceTemplate.tsx`; wall `components/home/LivingWall.tsx`; buttons `components/EstimateQuiz.tsx` (`EstimateButton`), `components/service/VideoLightboxButton.tsx` |
| 2 | **Trust band**: label, display line "Every frame made to earn attention.", summary, four stats (4.9 · 1,000+ · 3M+ · 3–4 weeks), client logo marquee | white | `components/home/ProofBand.tsx` (`compact`, `headingAs="h2"`) |
| 3 | **"What changes when you work with us."** typical studio vs Magic Motion Studio | white | `components/service/sections/CompareChanges.tsx` |
| 4 | **Portfolio** "Explainer videos we have produced.": industry filter chips, video rows with a side card (client, result, facts), "See more work" | dark (`stage`) | `components/service/sections/PortfolioSection.tsx` → rows `components/home/WorkRows.tsx` |
| 5 | **Pricing** "Every explainer video production price, published": short copy left and two link cards right, then the three plan cards (Launch, Growth, Premium) full width with the 50/50 or upfront switch, inside one panel; under lg the cards are a swipeable row, Growth first | white section, `bg-panel` rounded-[32px] card | `components/service/sections/PricingSection.tsx` |
| 6 | **Process** "From brief to final file in 3 to 4 weeks.": step cards with images in a horizontal scroller, lemon CTA | white | `components/service/ProcessSteps.tsx` (+ `components/service/Scroller.tsx`) |
| 7 | **Reviews** "What clients say after we deliver.": rating line, one review pulled out large, 3-up carousel of the rest (homepage set and order) | dark (`stage`) | `components/reviews/HomeReviews.tsx` → `components/reviews/ReviewsSection.tsx` |
| 7b | **Lemon CTA band** "Get a price" (ink pill button) | lemon `#fff259` | inline in `ServiceTemplate.tsx` |
| 8 | **Types / formats** "Every type of explainer video we produce.": cards in a horizontal scroller, 2-line teasers + "Read more" | panel (`bg-panel`, #f5f5f7) | inline in `ServiceTemplate.tsx` + `Scroller.tsx` |
| 9 | **Why band** "The fastest way to explain anything.": bullets (4 visible, rest behind "Read more") and two number cards | dark (`bg-ink`) | inline in `ServiceTemplate.tsx` |
| 10 | **FAQ** "Questions about explainer videos.": sticky intro + contact card left, question rows right (xl+) | white | `components/service/sections/FaqSection.tsx` |
| 11 | **Related articles** | panel (`bg-panel`) | `components/service/sections/RelatedArticles.tsx` (shared with live pages, owner 2026-12-02), cards `components/home/BlogCard.tsx` |
| 12 | **Form** "Ready to start your explainer video?" (id `book`): centred H2, sub line, tick row, quote form | dark (`stage stage-glow`) | inline section + `components/QuotePanel.tsx` |
| – | Sticky mobile CTA and the price quiz dialog | – | `components/StickyCta.tsx`, `components/EstimateQuiz.tsx` |

Rhythm: dark → white → white → **dark** → white (pricing) → white (process) → **dark** → lemon → panel → **dark** → white → panel → **dark**.
No two dark sections touch; the lemon band is the only yellow surface.

## Layout

- **Container**: `WRAP` = `mx-auto max-w-[1200px] px-4 sm:px-8` (`components/service/sections/ui.ts`). Every section
  uses it; nothing is full-bleed except backgrounds, the hero wall and the logo marquee.
- **Section spacing**: `SECTION` = `py-14 lg:py-16`, `SECTION_LG` = `py-14 lg:py-20`; FAQ `py-20 xl:py-28`; reviews
  `py-16 lg:py-20`; process `py-14 lg:py-16`. Hero: `pt-[100px] pb-10 lg:pb-6`.
- **Cards**: `rounded-[24px]` (steps, types, reviews), `rounded-[20px]` (link cards, related), panel `rounded-[32px]`;
  2px borders `border-line`/`border-line-2` on white, `border-white/20` on dark.

## Type and headings

- Fonts: display **DM Sans** (`--font-display`, H1–H4, buttons), body **Roboto** (`--font-sans`), accent script
  **Pacifico** (`--font-serif`, class `font-serif`).
- H1 (hero): `clamp(40px,4.3vw,62px)`, leading 1.04, white; accent word Pacifico in lemon `#fff259`.
- H2: `components/RevealHeading.tsx`: `clamp(34px,3.8vw,56px)`, semibold, leading 1.04, tracking -0.035em, the
  **last word(s) in Pacifico** (`font-serif`, normal weight, pink `#ff3fac` on white / dark). Live-copy H2s use
  `H2_LIVE` (`max-w-[24ch]`, `[&_span]` → Pacifico) for the same look.
- Eyebrows: DM Sans 15px bold (`EYEBROW`); pink-ink on white, lemon on dark.
- Body: 17–20px, leading-relaxed; secondary text `text-ink-2` on white, `text-white/75` on dark.

## Buttons

- **Primary**: lemon pill, `rounded-full bg-[var(--color-lemon)] text-ink`, DM Sans bold 17px, `min-h-14` (hero) /
  `min-h-12` (sections), `hover:brightness-95`.
- **Secondary on dark**: outline pill `border-2 border-white/60 text-white`, `hover:border-white`.
- **On lemon / white**: ink pill `bg-ink text-white hover:bg-ink-2`, `min-h-[52px]`.
- Text links: DM Sans bold with underline on hover, `→` arrow, never below 44px tap height (`min-h-11`).

## 390px behaviour

- Hero: single column; buttons stack full width below 480px (`min-[480px]:flex-row`); wall below the copy.
- Trust band stats: 2 × 2 grid with ink dividers; marquee scrolls.
- Portfolio: 1 row shown, the rest behind "See more work" (all rows in the HTML); filter chips wrap, centred (`components/home/WorkRows.tsx`).
- Process and types: horizontal snap scrollers, cards `w-[82vw] max-w-[380px]`.
- Pricing: link cards become a divided list above the plan card.
- Reviews: carousel cards at 85% width with the next one peeking (2-up from `md`, 3-up from `lg`; `components/home/ReviewCarousel.tsx`).
- FAQ: single column (intro above the questions), no sticky column below `xl`.
- Sticky bottom CTA ("Get a price") appears after the hero and hides over the hero CTAs and the form.
- No horizontal page scroll; every tap target ≥ 24px (`npm run targets`).

## Page exceptions (owner-approved)

| Page | Exception | Approved |
|---|---|---|
| `/explainer-video-pricing/` | The locked pricing section (`PricingSection`, same as the reference page) sits **directly after the trust band**, headed by the page's own question as a real H2 ("How much does an animated explainer video cost?"; `pricingHeadingTag: "h2"`), its "See the full cost breakdown" card pointing at the on-page guide (`#cost-guide`). No AU line on this page. Then before/after, process, reviews, cost guide 01–06, FAQ, related, form. | owner 2026-12-01, tracker row 3 |

`components/service/sections/CompareChanges.tsx` takes an optional `intro` (live intro paragraphs under the H2; owner 2026-12-01). The reference page passes none and renders identically (design-lock 0%).

## Site-wide rules (owner-approved)

- **Closing section (2026-12-01):** eyebrow, centred H2, then the form, as on the reference page. The old live proof block is removed on every page: the intro paragraph under the H2, the "Get a Free Quote" / "View pricing first" links, the ✓ list and the "Get a price in 24h" button (`closingExtras: false`, `closingIntro: false` in the page config; `ClosingSection` renders the slim layout). Applied page by page as each tracker row is done.
- **Section intros (2026-12-03):** left-aligned, at most 2 lines visible. Anything longer goes behind "Read more" or into a callout / bullets. Long centred paragraphs are not allowed. Applies in every group rollout (`SectionHead` defaults to left; `ProcessHead` for a process intro with a note).
