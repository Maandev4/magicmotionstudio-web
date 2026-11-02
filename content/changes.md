# Content changes log (keyword-preservation contract, CONTENT-STRATEGY §1.6)

Every rewrite: before/after title, H1, meta. Status: DRAFT (owner reviewing) · APPROVED · SHIPPED · REVERTED.

## / (homepage) · 2026-11-02 · APPROVED by owner (ships with launch; daily US monitoring for 14 days, partial-revert rule)

| Field | Before (live) | After |
|---|---|---|
| Title | Animated Explainer Video Company \| Magic Motion Studio | unchanged |
| Meta description | Animated explainer video company producing 2D, anime, motion graphics and 3D animation for brands worldwide. 1000+ videos. From $2,500. Free strategy call. | unchanged |
| Canonical | https://magicmotionstudio.com/ | unchanged |
| H1 | We create motion and animation that converts. | Animated explainer videos that convert. |
| H2s | The work we're proud of. · Why 1000+ brands choose us over every other studio. · From brief to broadcast in 4 steps. · What clients say after we deliver. · Animation built for your industry. · Everything you need to know before starting your project. · Start a project with us · Learn before you buy. | Work that did a job. · Pick a style. See it moving. · Why teams pick us. · Need animation? Don't build a team. · Brief to final cut in 3–4 weeks. · What clients say after we deliver. · Let's make yours. · What we do · Questions, answered. |
| Primary US queries kept | "magic motion" (brand), "video animation services", "animation studio" | in the hero sub (first 100 words) |
| Removed (owner hold) | "1000+ brands", "Only ever 5-star reviews", "One of the only US studios…", "3-minute watch time across 2M+ views", "96% of people…" (FAQ 1, 2nd paragraph) | held until confirmed |
| Kept verbatim | 10 FAQ Q&As (minus the held sentence), 8 reviews, 6 industry links, 3 blog links, all footer links | |
| Monitoring | Top-20 page: watch the 3 queries daily for 14 days after ship; revert rule > 3 positions | |

## Sitewide · 2026-11-02 · SHIPPED to staging (SEO-AUDIT C5 + owner hold)

| Change | Where | Reversible |
|---|---|---|
| Sentences containing held claims removed at render time: "one of the only US…", "only ever 5-star", "1000+ brands", "96% of people…", "3-minute watch time" | every page that renders live copy (`lib/render.ts` `stripHeldClaims`), incl. homepage FAQ | yes: delete the pattern from `HELD` once confirmed |
| Hidden form success/error messages from the old site no longer render as text | service + location pages | – |

## /explainer-video-pricing/ · PENDING owner decision
Live copy says "Pro is $5,000" / "Pro explainer video plan $5,000 USD"; current owner pricing is Pro **$4,950**. Proposed fact fix: $5,000 → $4,950 in those lines (top-20 page; title/meta unchanged). Also shows "2M+ Views on client platforms" (related to the held "2M+ views" claim).
