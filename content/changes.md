# Content changes log (keyword-preservation contract, CONTENT-STRATEGY §1.6)

Every rewrite: before/after title, H1, meta. Plan names: **Launch** (formerly Standard, tier `starter`) and **Growth** (formerly Pro, tier `pro`); quoted "Before" copy keeps the old names verbatim. Status: DRAFT (owner reviewing) · APPROVED · SHIPPED · REVERTED.

## / (homepage) · 2026-11-04 · owner brief (Living Filmstrip hero copy) · PENDING owner review

| Field | Before | After |
|---|---|---|
| H1 | Your product deserves better than a *template explainer.* | "Animated *explainer* videos that drive demos and *sign-ups.*" (owner-approved 2026-11-04; primary keyword at the start of the H1). Eyebrow "For SaaS, fintech and healthcare brands" is a separate line outside the H1 (eyebrow is a small span inside the H1: primary keyword back in the H1, resolves the earlier conflict) |
| Eyebrow (first text in the hero) | Animation studio for US brands | Animated explainer videos for SaaS, fintech and healthcare brands |
| Hero sub | Magic Motion Studio is an animated explainer video company for SaaS, fintech and healthcare teams: scripted, animated and delivered in 3–4 weeks. | Magic Motion Studio is an animation studio that scripts, designs and animates videos people actually watch, delivered in 3–4 weeks. |
| Eyebrow / sub (revised, owner) | (as above) | Eyebrow "Animated explainer videos for SaaS, fintech and healthcare"; sub "Magic Motion Studio scripts, designs and animates videos people actually watch, delivered in 3–4 weeks." Sub later revised to "Our animation studio scripts, designs and animates videos people actually watch, delivered in 3–4 weeks." ("animation studio" restored). |
| Keyword contract | **Conflict (flagged to owner): rule 1 keeps the primary keyword in the H1; the new H1 has "explainer" only.** "Animated explainer videos" (title phrase) is in the eyebrow and "animation studio" in the sub, both in the first 100 words. "video animation services" still absent. | 14-day daily US monitoring, > 3-position revert rule |

## / (homepage) · 2026-11-04 · owner brief (stage showreel hero) · PENDING owner review

| Field | Before | After |
|---|---|---|
| H1 | Animated explainer videos that convert. (approved 2026-11-02; live: "We create motion and animation that converts.") | Your product deserves better than a *template explainer.* |
| Hero sub | "Magic Motion Studio is the video animation studio for SaaS, fintech and healthcare teams: explainers, anime and 2D, delivered in 3–4 weeks." | "Magic Motion Studio is an animated explainer video company for SaaS, fintech and healthcare teams: scripted, animated and delivered in 3–4 weeks." |
| Title / meta / canonical | unchanged | unchanged |
| Keyword contract | Top-20 page. "animated explainer video company" (title phrase) now in the sub; "animation studio" kept via the hero eyebrow; **"video animation services/studio" no longer in the first 100 words** (flagged to owner) | 14-day daily US monitoring, > 3-position revert rule |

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

## /explainer-video-pricing/ + /explainer-video-production/ · 2026-11-03 · APPROVED fact fix (owner)

| Field | Before | After |
|---|---|---|
| Title / meta / canonical / H1 | unchanged | unchanged |
| Pricing copy | "Pro is $5,000" · "Pro explainer video plan $5,000 USD" · "the Pro plan at $5,000?" | "Pro is $4,950" · "… $4,950 USD" · "… at $4,950?" |
| Production copy | "Pro production plan $5,000 USD" | "Pro production plan $4,950 USD" |
| Schema (schemaLive) | Offer "Pro Plan" price 5000 · Offer "Pro Explainer Video" price "5000" · 3 FAQ/description texts "$5,000" | 4950 / "4950" / "$4,950" |
| Market-rate ranges ($5,000 to $20,000 etc.) | unchanged | unchanged |

## Sitewide · 2026-11-03 · held claim added
"2M+" (e.g. "2M+ Views on client platforms") joins the held list: sentences and stat tiles containing it no longer render.

## / (homepage) · 2026-11-04 · owner brief ("Why teams pick us")
| Field | Before | After |
|---|---|---|
| Hero sub | "…explainers, anime and 2D, from $2,500, in 3–4 weeks." | "…explainers, anime and 2D, delivered in 3–4 weeks." (homepage covers anime/2D/3D; explainer prices stay on explainer + pricing pages) |
| Hero trust row | "From $2,500" | "10+ years in production" |
| Hero stat tile | "$2,500 starting price" | "10+ yrs in production" |
| "Why teams pick us" | 3 stat boxes (incl. "$2,500 starting price") + 4 text cards | Animated bento grid + stat strip (1,000+ videos · 5.0 on Google · 20+ languages · 3M+ views) |
| Title / meta / canonical | unchanged ("From $2,500" remains in the live meta description: head parity) | unchanged |

## / (homepage) · 2026-11-09 · owner brief ("No surprises" removed)
| Field | Before | After |
|---|---|---|
| "No surprises" section | Separate section | Removed; summary line added under the "Get my price" button |
| FAQ: "Do I own the files…" (+ stored schema) | 100% ownership incl. source files, rigs, stems | Full rights once paid; source files on request for an additional fee |
| FAQ: "Do you offer revisions…" (+ stored schema) | Unlimited revisions | Up to 3 rounds per stage: script, storyboard, animation |

## / (homepage) · 2026-11-09 · owner full-page review
| Field | Before | After |
|---|---|---|
| Work rows | 8 projects | Bitzer AG, INCO Academy, BitBrawl, Larry N' Leonard; rest on /animation-portfolio/ |
| Form stat / Calendly list | "1 day" / "Reply in 24h (US business days)" | "1 business day" / "Reply within 1 business day" |
| Hero | No price line | "Explainers from $___" (PLACEHOLDER: owner to supply number before launch) |

## Blog images · 2026-11-09 · owner brief
Featured image, og:image and twitter:image changed to new illustrations in /blog/ on /how-long-should-an-explainer-video-be/, /how-to-write-an-explainer-video-script/ and /how-much-does-an-explainer-video-really-cost-in-2026/. Needs a seo:parity allow-list entry (head parity).

## Parity pass · 2026-11-09 · owner brief
| Field | Before | After |
|---|---|---|
| H1 on 6 posts | Another article's title (import error) | The post's own title |
| Page-level JSON-LD | Not rendered | Rendered from live data; sitewide nodes, LocalBusiness, ratings and invalid videos removed |
| /blogs/page/N/, /category/*, /feed/, /locations.kml, /local-sitemap.xml | 404 | Built |
| Footer | No location | "LOCATION · USA & Australia" |

## Owner decisions · 2026-11-09
| Field | Before | After |
|---|---|---|
| 6 /work/ projects | Listed with DEMO markers | Held: noindex, unlisted, pages kept (remove "held" from content/work/*.json to publish) |
| "Unlimited revisions" as our offer | /explainer-video-pricing/, /animation-video-cost/, /explainer-video-production-{austin,canberra,new-york,san-francisco}/, homepage live copy, /what-is-an-explainer-video/ | 3 revision rounds per stage (script, storyboard, animation). Buyer-warning copy kept |
| Related | 3 "Keep reading" on posts | Related block on posts and service/location pages |
| Service schema | Lost with LocalBusiness; stale prices | Service with provider = Organization; prices from pricing.json |

## Owner decisions · 2026-11-09 (2)
| Field | Before | After |
|---|---|---|
| Hyper (/work/hyper-episode-2/) | Held | Published; back in homepage Work. "Full film on YouTube soon" caption → "Preview" |
| Sweden Rock logo | In Proof Band | Removed (project held) |
| Explainer Growth price (tier `pro`) | $4,950 in pricing.json, /explainer-video-pricing/, /explainer-video-production/; $3,000 on /explainer-video-production/ | $5,000 everywhere; postbuild check-pro-price fails on any mismatch |
| Duplicate Offer tiers | LA, Startup | One Offer per price; stale prices map to the nearest published price |

## /explainer-video-production/ · 2026-11-09 · service master template
| Field | Before | After |
|---|---|---|
| Layout | Imported sections | content/services/explainer-video-production.json + components/service/ServiceTemplate.tsx |
| Removed (unverifiable/fabricated) | Sarah Mitchell / James Okafor / Rachel Chen testimonials, "never missed a client deadline", "Fortune 500 vendors", "one of the only US-based animation studios", city-name pricing paragraph, 8x "Get in touch" | Gone |
| Plans | Standard 2 rounds, Pro 5 rounds, Pro 60–90s with resizes/GIFs/stills, price shown as "view our pricing" in FAQ | From pricing.json: Launch $2,500 / Growth $5,000, 3 revision rounds per stage, Growth up to 90s + 15s/30s cutdowns + source files |
| Schema | Live LocalBusiness/Service/FAQ | Service + 2 Offers, FAQPage, BreadcrumbList matching the page |

## /explainer-video-production/ · 2026-11-18 · owner brief (FAQ section)
| Field | Before | After |
|---|---|---|
| FAQ layout | Grey boxed `<details>` list | Sticky intro + contact card left, divider rows right (xl); single column below |
| FAQ intro | "Everything you need to know before starting your project. Still have a question? Email us at … and we will reply within one business day." | "Still have a question? We reply within one business day." (email moved to the contact card) |
| FAQ "How much does an animated explainer video cost?" (+ FAQPage schema) | "…9:16 and 1:1 versions, source files and licensed music." | "…9:16 and 1:1 versions and licensed music. Source files available on request for an additional fee." |

## /explainer-video-production/ + /explainer-video-pricing/ · 2026-11-18 · owner brief (Growth source files, licensing wording)
| Field | Before | After |
|---|---|---|
| Growth plan (pricing.json; production pricing card, pricing page 2 cards, estimate quiz on both pages) | "Source files + licensed music" | "Licensed music" + note line "Source files available on request for an additional fee" |
| Production FAQ "Do I own the animated video after it is delivered?" (+ FAQPage schema) | Full ownership on payment; Growth clients receive source files; "no licensing fees … no ongoing costs of any kind" | Final video owned once paid (both plans); source files on request for a fee; third-party licences in the quote or invoiced separately |
| Production "In short" (Service schema description) | "…9:16 and 1:1 versions, source files and licensed music." | "…9:16 and 1:1 versions and licensed music; source files are available on request for an additional fee." |
| Pricing page intro | "No hourly rates, no surprise invoices, no licensing fees of any kind." | "No hourly rates and no surprise invoices. No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately." |
| Pricing page plans intro | "There are no hourly rates, no licensing fees and nothing held back for a sales call." | "There are no hourly rates and nothing held back for a sales call. No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately." |
| Pricing page checklist | "Full file ownership from day one, no licensing fees" | "Full file ownership from day one. No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately." |
| Pricing page comparison row "Delivery and ownership" | "…full ownership. No licensing fees, no annual renewal, no usage restrictions by platform or territory." | "…full ownership. No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately. No annual renewal and no usage restrictions by platform or territory." |
| Pricing page FAQ ownership answer | "There are no licensing fees, no usage restrictions, no platform limitations, and no ongoing costs of any kind." | "No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately. There are no usage restrictions or platform limitations." |
| Pricing page FAQPage schema (same question) | "There are no licensing fees, no usage restrictions, and no ongoing costs of any kind." | "No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately. There are no usage restrictions." |
| og:description (pricing page) | contains "no licensing fees of any kind" | unchanged (head parity; needs owner approval + approved-diffs entry) |
| Scope check | – | Full 194-page rendered-text diff: only these two pages changed |

## /explainer-video-pricing/ · 2026-11-18 · owner brief (finish pricing page)
| Field | Before | After |
|---|---|---|
| og:description (owner-approved head change; seo:parity does not compare OG) | "…No hourly rates, no surprise invoices, no licensing fees of any kind. …" | "…No hourly rates, no surprise invoices, and no ongoing fees for your final video. …" (rest unchanged; still 338 chars, see note) |
| FAQ "Do I own the video files after it's complete?" (+ FAQPage schema) | "Growth plan clients also receive the full source project files in the native Toon Boom Harmony or After Effects format." (schema: "…in the native animation format.") | "Source project files are available on request for an additional fee." |
| Checklist | "Full file ownership from day one." | "You own the final video once it's paid for." |
| Second pricing card (Growth) button + badge | `#FFC42F` yellow | lemon `#FFF259`, ink text |
| Scope check | – | 194-page rendered-text diff: only /explainer-video-pricing/ changed |

## Owner confirmation · 2026-11-18
Testimonials, including the "James M." 34% quote and the unnamed New York SaaS testimonial, are confirmed real by the owner. Keep them; no longer pending.

## /saas-explainer-video/ · 2026-11-18 · service template rollout, pilot (feat/service-template-rollout)
| Field | Before | After |
|---|---|---|
| Template | Generic imported layout (ServicePage) | Service template, live-content variant (`components/service/LiveServiceTemplate.tsx`, config `content/services/saas-explainer-video.json`) |
| Title / meta / canonical / robots / OG / H1 / H2 / H3 | – | Unchanged (rendered from the live page) |
| Body copy, links, anchor text, image alt | – | Unchanged; strict check: all 2,534 live words present, 0 missing |
| Structured data | – | Byte-identical to before (same `pageSchema`) |
| Section order | hero, work, use cases, what is, why, process, FAQ, CTA | hero, work, what is, use cases, process, why, FAQ, CTA |
| Added shared blocks (`data-block="added"`) | – | Trust band (verified stats: 5.0 Google, 1,000+ videos, 3M+ views, 3–4 weeks), pricing card (pricing.json), work wall in hero, process illustrations, "Get a price in 24h" buttons |
| Removed (generic-layout additions, not live copy) | "Recent work" rows (Bitzer, INCO), visible breadcrumb, "100% file ownership" hero line | Gone |
| Live decorative pattern images | In the hero | Moved to the closing CTA section, lazy-loaded (same src + alt) |
| Claims-audit conflicts | – | Listed for owner approval; not changed |
