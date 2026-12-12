# Step 1: every price on the site (main, efc35aa), with the Done column after Steps 2–5 (branch pricing-page, 2026-12-12)

Source: production build of main, 166 sitemap pages plus the homepage, compared with `content/` and the component code. "Our price" rows only; general market ranges are counted at the end and left alone. **Flag** = typed by hand instead of read from `content/pricing.json`.

## A. The price file: content/pricing.json (change once, many pages follow)

| What | Current | New | Pages that follow it | Done |
|---|---|---|---|---|
| `categories.explainer / saas / regulated` | starter 2500, pro 5000 | Launch 3500, Growth 4000, Premium 5500 (+ upfront 3150 / 3600 / 4950) | Plan cards on every service and US city page (~35), `{{standard}}` tokens in shared sections, EstimateQuiz, ProofBand, WhyBento | ✓ |
| `categories.motion` | starter 2500, pro 3450 | motion modifier −500: 3000 / 3500 / 5000 (upfront 2700 / 3150 / 4500) | /motion-graphics-services/ cards, hero, tokens | ✓ |
| `categories.2d` | starter 2999, pro 4499 | main plans 3500 / 4000 / 5500 | /2d-animation-studio/ cards, hero, tokens | ✓ |
| `plans[]` (Launch, Growth, motion variants) | Launch includes script; Growth "up to 90 seconds", badge "Best for ads" | Launch "You bring the script", Growth "Everything done for you" (badge "Best value"), new Premium "Everything, faster" | Plan cards everywhere | ✓ |
| `revisions` | "3 revision rounds per stage" | 3 / 4 / 5 rounds per stage by plan | Plan cards, FAQs | ✓ |
| `includedInEvery` | includes "Scriptwriting", "3–4 week delivery" | script only on Growth/Premium; delivery by plan | Plan cards | ✓ |
| `custom.from` | 8000 | no price; "Get a custom quote" for anime-style, 2.5D, medical, 3D, over 3 min, series | Custom-quote banner | ✓ dropped, banner shows no price (owner decision 4) |
| New fields | none | length table (60/90/120/180 s), +$500 per 30 s, first 10 s free, payment terms, multi-video 10%, fresh script promise, cost per minute $1,800–$5,500, budget options, `updated` date | Pricing page, calculator, schema, /pricing.md | ✓ |
| `packs`, `subscription` | $8,950 / $12,450 / $17,950 packs, $4,750 a month | **Decision needed** (not shown on any page today) | none | ✓ removed (owner decision 2) |
| `currencies.AUD` | AU$3,950 / AU$7,900 | **Decision needed**: keep for the AU phase (6 AU city pages) | 6 AU explainer production pages | ✓ kept unchanged for the AU phase (owner decision 3); AU pages also keep their old plan copy |

## B. Prices typed by hand in code (Flag: all move to pricing.json)

| Where it shows | Current wording | New wording | File | Done |
|---|---|---|---|---|
| Quote form, all 157 pages | Budget: Not sure yet · $2,500–5k · $5k–10k · $10k–20k · $20k+ | Not sure yet · Under $3,500 · $3,500–$5,000 · $5,000–$10,000 · $10,000+ | components/QuotePanel.tsx:17 **Flag** | ✓ |
| Service hero line (fallback), ~30 pages | Explainers from $2,500 | Explainers from $3,500 | components/service/sections/LiveHero.tsx:113 **Flag** | ✓ |
| Homepage hero | Explainers from $2,500 | Explainers from $3,500 | components/home/Hero.tsx:99 **Flag** | ✓ |
| Blog post sidebar, ~68 posts | Explainers from $2,500. Delivered in 3–4 weeks. | Explainers from $3,500. Delivered in 3–4 weeks. | components/post/PostTemplate.tsx:272 **Flag** | ✓ "Delivered in about 3–4 weeks" |
| Blog post closing form, ~69 posts | Explainer videos from $2,500. Fixed price, 3–4 week delivery. | Explainer videos from $3,500. Fixed price, about 3–4 weeks. | components/post/PostTemplate.tsx:309 **Flag** | ✓ "Fixed price, about 3–4 weeks" |
| Old post template (unused for posts) | Plans start at $2,500 | Plans start at $3,500 | components/PostPage.tsx:30 **Flag** | ✓ |
| Mega menu badges, every page | From $2,500 · From $2,999 (2D) · From $2,500 (motion) | From $3,500 · From $3,500 · From $3,000 | components/MegaMenu.tsx:37,45,53 **Flag** | ✓ |
| Mobile menu badges, every page | same three | same three | components/MenuPanel.tsx:15-17 **Flag** | ✓ |
| 404 page | Packages from $2,500 | Packages from $3,500 | app/not-found.tsx:72 **Flag** | ✓ "Plans from $3,500" |
| Service template fallback | "2,500" if no plans | read from pricing.json | components/service/ServiceTemplate.tsx:223 **Flag** | ✓ |
| Estimate quiz, ~44 pages | "$2,500 Launch plan · fixed price 3–4 week delivery" (price from file, wording typed) | "$3,500 Launch plan (your script) · about 3 weeks" | components/EstimateQuiz.tsx | ✓ "$3,500 with your script, or $4,000 with ours · About 3 weeks" (lengths 60s / 90s / 2 min) |
| /llms.txt | **does not exist** (404) | new file, links /pricing.md | new: app/llms.txt | ✓ |
| /pricing.md | does not exist | new plain-text summary from pricing.json | new: app/pricing.md | ✓ |

## C. Titles, metas, schema and body copy typed in content files (Flag: all)

| Page | Field | Current wording | New wording | File | Done |
|---|---|---|---|---|---|
| / | Body | ity. At Magic Motion Studio, explainer videos start at $2,500 for a 60-second 2D animation, incl | ity. At Magic Motion Studio, explainer videos start at $3,500 for a 60-second 2D animation, incl | content/pages/home.json | ✓ "…$3,500 … with your script, or $4,000 with ours, including storyboarding…" |
| / | Meta | Animated explainer video company producing 2D, anime, motion graphics and 3D animation for brands worldwide. 1000+ videos. From $2,500. Free strategy call. | Animated explainer video company producing 2D, anime, motion graphics and 3D animation for brands worldwide. 1000+ videos. From $3,500. Free strategy call. | content/pages/home.json | ✓ |
| / | Schema Description | Professional 2D animation portfolio from Magic Motion Studio. Character animation, explainer videos, and motion graphics delivered in 3 to 4 | Professional 2D animation portfolio from Magic Motion Studio. Character animation, explainer videos, and motion graphics delivered in 3 to 4 | content/pages/home.json | ✓ |
| /2d-animation-cost/ | Body | and enterprise clients. Our 2D character animation is $2,999 (Launch) or $4,499 (Growth), publi | and enterprise clients. Our 2D character animation is $3,500 (Launch) or $4,000 (Growth), publi | content/posts/2d-animation-cost.json | ✓ "$3,500 (Launch, with your script) or $4,000 (Growth, script written for you)" |
| /2d-animation-services-in-miami/ | Body | e files and full commercial rights included in Pro and Enterprise packages. Production Timelines by 2D Anima | e files and full commercial rights included in every plan. Production Timelines by 2D Anima | content/posts/2d-animation-services-in-miami.json | ✓ |
| /animation-video-cost/ | Meta | How much does animation video cost? From $2,500 motion graphics to $50,000+ custom 2D animation. Full 2026 pricing by style, length, and studio type. | How much does animation video cost? From $3,000 motion graphics to $50,000+ custom 2D animation. Full 2026 pricing by style, length, and studio type. | content/pages/animation-video-cost.json | ✓ |
| /animation-video-cost/ | Schema Description | How much does animation video cost? From $2,500 motion graphics to $50,000+ custom 2D animation. Full 2026 pricing by style, length, and stu | How much does animation video cost? From $3,000 motion graphics to $50,000+ custom 2D animation. Full 2026 pricing by style, length, and stu | content/pages/animation-video-cost.json | ✓ |
| /animation-video-cost/ | Title | Animation Video Cost (2026): Real Prices From $2,500 | Animation Video Cost (2026): Real Prices From $3,500 | content/pages/animation-video-cost.json | ✓ as **From $3,000** (lowest plan, motion graphics Launch; matches the meta) |
| /anime-animation-studio-pricing-breakdown/ | Body | imation. If the quote does not specify, assume rigged. Unlimited revisions included. Either the studio has pr | imation. If the quote does not specify, assume rigged. 3 to 5 revision rounds per stage, depending on the plan. Either the studio has pr | content/posts/anime-animation-studio-pricing-breakdown.json | ✓ |
| /best-explainer-video-examples-2026/ | Body | e-brand alignment, single CTA. Explainer packages from $2,500. Delivered in 3 to 4 weeks. See Ou | e-brand alignment, single CTA. Explainer packages from $3,500. Delivered in 3 to 4 weeks. See Ou | content/edits.json | ✓ |
| /explainer-video-pricing/ | Body | Explainer Video Pricing 2026: Honest Rates From $2,500 Skip to content Services Industrie | Explainer Video Pricing 2026: Honest Rates From $3,500 Skip to content Services Industrie | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Body | e boutique studio spend between $2,000 and $10,000. At $2,500, Magic Motion Studio delivers broa | e boutique studio spend between $2,000 and $10,000. At $3,500, Magic Motion Studio delivers broa | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Body | er. What is included in the Launch plan at $2,500? The Launch plan at $2,500 is a co | er. What is included in the Launch plan at $3,500? The Launch plan at $3,500 is a co | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Body | o 4 weeks. What extra do I get with the Growth plan at $5,000? The Growth plan includes everythi | o 4 weeks. What extra do I get with the Growth plan at $4,000? The Growth plan includes everythi | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Body | ted explainer video from Magic Motion Studio starts at $2,500 for a complete 60-second video. Th | ted explainer video from Magic Motion Studio starts at $3,500 for a complete 60-second video. Th | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page |
| /explainer-video-pricing/ | Meta | Flat-rate explainer video pricing: $2,500 Launch or $5,000 Growth. No hourly billing, script to 4K delivery in 3 to 4 weeks. See full cost breakdown. | Fixed explainer video prices: $3,500 with your script, $4,000 with ours, $5,500 in 2 weeks. Source files on every plan. Save 10% upfront. | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Schema Description | Explainer video pricing from $2,500. Script, voiceover, animation and revisions included. No hidden fees, every price published upfront. | Explainer video pricing from $3,500. Script, voiceover, animation and revisions included. No hidden fees, every price published upfront. | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Schema Name | Explainer Video Pricing 2026: Honest Rates From $2,500 | Explainer Video Pricing 2026: Honest Rates From $3,500 | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Schema Name | What extra do I get with the Growth plan at $5,000? | What extra do I get with the Growth plan at $4,000? | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-pricing/ | Schema Name | What is included in the Launch plan at $2,500? | What is included in the Launch plan at $3,500? | content/pages/explainer-video-pricing.json | ✓ replaced by the rebuilt page (Step 3) |
| /explainer-video-production-chicago/ | Title | Explainer Video Production Company in Chicago \| From $2,500 | Explainer Video Production Company in Chicago \| From $3,500 | content/pages/explainer-video-production-chicago.json | ✓ |
| /explainer-video-production-new-york/ | Body | , and YouTube Shorts. A subtitle SRT file is included. Enterprise packages include source files with full co | , and YouTube Shorts. A subtitle SRT file is included. Included on every plan with full co | content/pages/explainer-video-production-new-york.json | ✓ |
| /explainer-video-production-new-york/ | Meta | NYC explainer video production for New York startups, SaaS & fintech brands. Fixed pricing from $2,500, delivered in 3 to 4 weeks. No quote wall. | NYC explainer video production for New York startups, SaaS & fintech brands. Fixed pricing from $3,500, delivered in 3 to 4 weeks. No quote wall. | content/pages/explainer-video-production-new-york.json | ✓ |
| /explainer-video-production-new-york/ | Title | Explainer Video Production New York (NYC) \| From $2,500 | Explainer Video Production New York (NYC) \| From $3,500 | content/pages/explainer-video-production-new-york.json | ✓ |
| /explainer-video-production/ | Body | deo from Magic Motion Studio starts at $2,500 for the Launch plan and $5,000 for | deo from Magic Motion Studio starts at $3,500 for the Launch plan and $4,000 for | content/pages/explainer-video-production.json | ✓ (rendered from content/services/explainer-video-production.json, updated) |
| /explainer-video-production/ | Body | eos. All four styles are available at the Launch ($2,500) and Growth ($5,000) price points. | eos. All four styles are available at the Launch ($3,500), Growth ($4,000) and Premium ($5,500) price points. | content/services/explainer-video-production.json | ✓ (styles answer rewritten: anime-style is now custom quote) |
| /explainer-video-production/ | Meta | Custom animated explainer video production for US startups, SaaS & enterprise brands. Fixed pricing from $2,500, 1,000+ delivered in 3 to 4 weeks. | Custom animated explainer video production for US startups, SaaS & enterprise brands. Fixed pricing from $3,500, 1,000+ delivered in 3 to 4 weeks. | content/pages/explainer-video-production.json | ✓ (rendered from content/services/explainer-video-production.json, updated) |
| /how-long-should-an-explainer-video-be/ | Body | en deliver it in 3 to 4 weeks. Explainer packages from $2,500. See Explainer Video Packages Rela | en deliver it in 3 to 4 weeks. Explainer packages from $3,500. See Explainer Video Packages Rela | content/edits.json | ✓ |
| /how-to-write-an-explainer-video-script/ | Body | nimated video in 3 to 4 weeks. Explainer packages from $2,500. Get a Free Quote Frequently Asked | nimated video in 3 to 4 weeks. Explainer packages from $3,500. Get a Free Quote Frequently Asked | content/edits.json | ✓ |
| /motion-graphics-services/ | Meta | Custom motion graphics video production for US SaaS, finance & tech brands. Script, voiceover & animation from $2,500, delivered in 3 to 4 weeks. | Custom motion graphics video production for US SaaS, finance & tech brands. Script, voiceover & animation from $3,000, delivered in 3 to 4 weeks. | content/pages/motion-graphics-services.json | ✓ "Storyboard, voiceover & animation from $3,000" (Launch has no script) |
| /product-demo-video-production/ | Body | made to make sense. Animated product demo videos from $2,500, delivered in 3–4 weeks with scrip | made to make sense. Animated product demo videos from $3,500, delivered in 3–4 weeks with scrip | content/pages/product-demo-video-production.json | ✓ |
| /product-demo-video-production/ | Meta | Animated product demo videos for SaaS and software companies: script, UI animation, voiceover and sound. Launch $2,500 for 60s, Growth $5,000 for up to 90s. | Animated product demo videos for SaaS and software companies: script, UI animation, voiceover and sound. Launch $3,500 for 60s, Growth $4,000 for up to 90s. | content/pages/product-demo-video-production.json | ✓ "From $3,500 with your script, or $4,000 with ours" |
| /product-demo-video-production/ | Title | Animated Product Demo Video Agency \| From $2,500 | Animated Product Demo Video Agency \| From $3,500 | content/pages/product-demo-video-production.json | ✓ |
| /real-estate-explainer-video/ | Body | ate explainer video from Magic Motion Studio starts at $2,500 for a 60-second animated video. Th | ate explainer video from Magic Motion Studio starts at $3,500 for a 60-second animated video. Th | content/pages/real-estate-explainer-video.json | ✓ |
| /real-estate-explainer-video/ | Schema Offer price | 2500 | 3500 (read from pricing.json) | content/pricing.json via schema | ✓ |
| /saas-explainer-video/ | Meta | Custom SaaS explainer videos built to drive demos and trial sign-ups. Script, voiceover & animation from $2,500, delivered in 3 to 4 weeks. | Custom SaaS explainer videos built to drive demos and trial sign-ups. Script, voiceover & animation from $3,500, delivered in 3 to 4 weeks. | content/pages/saas-explainer-video.json | ✓ "From $3,500 with your script or $4,000 with ours" |
| /saas-explainer-video/ | Title | SaaS Explainer Video Production \| Fixed Price From $2,500 | SaaS Explainer Video Production \| Fixed Price From $3,500 | content/pages/saas-explainer-video.json | ✓ |
| /startup-explainer-video/ | Body | Startup Explainer Videos From $2,500 \| 3–4 Week Delivery Skip to conten | Startup Explainer Videos From $3,500 \| 3–4 Week Delivery Skip to conten | content/edits.json | ✓ |
| /startup-explainer-video/ | Meta | Custom 2D startup explainer videos for seed and Series A launches. Pitch decks, product demos & landing pages from $2,500, in 3 to 4 weeks. | Custom 2D startup explainer videos for seed and Series A launches. Pitch decks, product demos & landing pages from $3,500, in 3 to 4 weeks. | content/pages/startup-explainer-video.json | ✓ |
| /startup-explainer-video/ | Title | Startup Explainer Videos From $2,500 \| 3–4 Week Delivery | Startup Explainer Videos From $3,500 \| 3–4 Week Delivery | content/pages/startup-explainer-video.json | ✓ |

/explainer-video-pricing/ is rebuilt in full from the spec (Step 3), so its rows above are replaced by the new page, not edited one by one.

## D. Contradictions to fix

| Page | Current wording | New wording | File | Done |
|---|---|---|---|---|
| /anime-animation-studio-pricing-breakdown/ | "Unlimited revisions included." | removed (our plans: 3 to 5 rounds per stage) | content/posts/anime-animation-studio-pricing-breakdown.json | ✓ list item removed |
| /explainer-video-production-chicago/, -los-angeles/, -new-york/ | comparison table: "Source files ✓ Enterprise package includes all" | "Source files ✓ Included on every plan" | content/pages/explainer-video-production-{chicago,los-angeles,new-york}.json | ✓ |
| /explainer-video-production-new-york/ | "Enterprise packages include source files…" | "Every plan includes editable source files…" | content/pages/explainer-video-production-new-york.json | ✓ |
| /2d-animation-services-in-miami/ | "…full commercial rights included in Pro and Enterprise packages" | "…included on every plan" | content/posts/2d-animation-services-in-miami.json | ✓ |
| /animation-video-cost/ | "Premium packages add … source files" next to "Both include full source files" | source files on every plan; keep the market sentence only if it is clearly about other studios | content/pages/animation-video-cost.json | ✓ |
| Every page that says Launch includes the script | e.g. "starts at $2,500 for a complete 60-second explainer with script" | **Decision needed**: Launch is now "you bring the script", so "from $3,500" can't say "script included". Proposed: "from $3,500 with your script, $4,000 with ours" | many (rows in C) | ✓ owner decision 1 applied: "from $3,500 with your script, or $4,000 with ours" |

"money-back" and "additional fee" for our own pricing: none found. "additional fee" appears only as "at no additional fee" (our source files, correct).

## E. Left alone: general market prices


236 mentions on 72 pages are market ranges, competitor figures or red-flag advice (for example "$5,000 to $15,000 per minute", "Unlimited revisions is not a policy"). They stay as they are. Anime pages and posts quote anime ranges ($800–$3,500 motion manga, $2,500–$12,000 trailers); anime is custom quote, so these are left alone too unless you say otherwise.


## After Steps 2–5 (2026-12-12)

- Built-site search (160 pages + /pricing.md + /llms.txt): no "$2,999", "$3,450", "$4,499", "Enterprise package", "$8,000" custom price, "money-back" (only "We do not offer a money-back guarantee" in /pricing.md) or own "unlimited revisions" remain. Remaining "$2,500", "$5,000", "additional fee(s)" and "unlimited revisions" are market ranges, competitor advice or the terms page's change-order clause, left alone as agreed (section E). The new budget options contain "$5,000" by design.
- One image alt text still reads "Price tag reading From $2,500 above a price range slider" (/how-much-does-an-explainer-video-really-cost-in-2026/ hero image): the alt describes the picture, so the image itself needs replacing before the alt can change.
- The 6 AU pages differ from main only in the site-wide quote-form budget options.
