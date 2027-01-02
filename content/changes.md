# Content changes log (keyword-preservation contract, CONTENT-STRATEGY §1.6)

Every rewrite: before/after title, H1, meta. Plan names: **Launch** (formerly Standard, tier `starter`) and **Growth** (formerly Pro, tier `pro`); quoted "Before" copy keeps the old names verbatim. Status: DRAFT (owner reviewing) · APPROVED · SHIPPED · REVERTED.

## Split PR #52 (NY Meta + Intro) & Pricing Title Test · 2026-12-25 · DRAFT (owner reviewing) · BRANCH ny-intro-pricing-title

| Page | Field | Before | After |
|---|---|---|---|
| `/explainer-video-production-new-york/` | Meta description | `Fixed-price explainer videos for New York startups, SaaS and fintech teams. From $3,500 with voiceover, 4K master and source files. See every price.` | `Explainer video company in New York: fixed prices from $3,500 for NYC startups, SaaS and fintech teams, delivered in 3 to 4 weeks with source files.` (155ch, `{{price.launch}}`) |
| `/explainer-video-production-new-york/` | Hero intro | Original long NY hero paragraph (with PR #50 link at end) | Prepended `Magic Motion Studio is a distributed explainer video production company with its main office in New York.` (linked to `/explainer-video-production/`) to the full original NY hero paragraph; zero existing text removed or shortened; H1 & title unchanged; `/startup-explainer-video/` untouched |
| `/explainer-video-pricing/` | Title tag | `Explainer Video Pricing 2027: Honest Rates From $3,500` | `Explainer Video Cost: $3,500 to $5,500 Fixed Price (2027)` (57ch, `{{price.launch}}` & `{{price.premium}}`; H1 unchanged) |
| `/explainer-video-pricing/` | Meta description | `Fixed explainer video prices: $3,500 with your script, $4,000 with ours, $5,500 in 2 weeks. Source files on every plan. Save 10% upfront.` | `How much does an explainer video cost? $3,500 with your script, $4,000 with ours, $5,500 in 2 weeks. Fixed price in 1 business day, source files included.` (154ch, `{{price.launch}}`, `{{price.growth}}`, `{{price.premium}}`) |

## Site Navigation & Footer: AI Video Group · 2026-12-24 · APPROVED by owner · BRANCH ai-nav

| Area | Summary |
|---|---|
| Main menu (`components/MegaMenu.tsx`) | Added "AI Video" group inside the Services dropdown with 4 links: AI Video Production (`/ai-video-production/`), AI Commercials (`/ai-commercial-production/`), AI + 2D Animation (`/ai-animation-studio/`), and AI Video Pricing (`/ai-video-cost/`). Existing items untouched. |
| Mobile drawer (`components/MenuPanel.tsx`) | Added "AI Video" sub-group inside the Services accordion with the same 4 links and 44px tap targets. Existing items untouched. |
| Footer (`content/site.json`, `components/Footer.tsx`) | Added dedicated "AI Video" column with the same 4 links and balanced 4-column desktop/tablet and 2x2 mobile grid. Existing columns and links untouched. |

## AI Video Pages v1 (Launched, `aiLaunch = true`) · 2026-12-24 · APPROVED by owner · BRANCH ai-pages-v1

| Page / Component | Summary |
|---|---|
| `lib/aiLaunch.ts` | Flipped `aiLaunch = true` (owner-approved launch 2026-12-24). All 4 `/ai-*/` pages are indexable (`index,follow`), included in `/sitemap.xml`, `/page-sitemap.xml`, `/llms.txt`, and `/pricing.md`, and all 9 internal links are live. |
| `content/pricing.json` (`ai`) | Added separate `"ai"` package set: AI Social Spot (15s `$1,500` / 7 business days), AI Commercial (30s + 15s cutdown `$2,500` / 10 business days, Most popular), AI Brand Film (60s `$3,500` / 3 weeks), Hybrid AI + 2D Explainer (60s `$4,000` / 3 weeks), `+$500` per extra 30s, 10% upfront discount (`$1,350` / `$2,250` / `$3,150` / `$3,600`), and Monthly **AI Creative Plan** (`$3,950/mo`, 3-month minimum, one video at a time, 2 revision rounds). 2D plans untouched. |
| `/ai-video-production/` | Hub page (`ServiceTemplate`, `pricingCategory: "ai"`): 6-item Jump Bar, embedded 2-minute AI studio showcase video (`public/video/ai-studio-showcase.mp4`) + 6 service cards, 2-column Direct Answer card, interactive 50/50 vs 10% upfront toggle, 4 aligned AI cards + Monthly AI Creative Plan + 6-column price table, verified studio proof stats + Google reviews, AI vs Hybrid vs 2D decision guide, 8-row Common Concerns table + Enterprise Readiness strip, process, 9 FAQs synced word-for-word to `FAQPage` schema, E-E-A-T band, and AI quote form. |
| `/ai-commercial-production/` | AI commercials page (`$2,500` 30s + 15s cutdown / `$1,500` 15s spot) with full showcase, pricing + monthly plan, decision guide, concerns + governance strip, 9 FAQs + `FAQPage` schema, and AI quote form. |
| `/ai-video-cost/` | Price-first AI pricing guide (`$1,500` to `$4,000`, `+$500` per extra 30s, `$3,950/mo` monthly plan) with Direct Answer + AI packages + full table above the showcase, 10 FAQs + `FAQPage` schema, and AI quote form. |
| `/ai-animation-studio/` | Hybrid AI + 2D explainer page (`$4,000` for 60s) with showcase, pricing + monthly plan, decision guide, concerns + governance strip, 9 FAQs + `FAQPage` schema, and AI quote form. |
| Internal links + validators | Live 9 internal links across `/`, `/2d-animation-studio/`, `/explainer-video-pricing/`, `/saas-explainer-video/`, and between the 4 AI pages (plus `/pricing.md` AI-agent link). Extended `scripts/check-pro-price.ts` and `scripts/check-plan-consistency.ts` to validate AI (including monthly + 10% upfront) and 2D sets separately and forbid cross-mixing. |

## PR A: Title & Description CTR Rewrites on 5 High-Impression Posts · 2026-12-22 · DRAFT (owner reviewing) · BRANCH ctr-rewrites-5-posts

| Page | New Title (<=60ch) | New Meta Description (140-160ch) | H2 / Notes |
|---|---|---|---|
| `/how-much-does-anime-animation-cost/` | `How Much Does It Cost to Make Anime? 2027 Price Table` (53ch) | `Estimated anime prices: motion manga PVs $800 to $3,500, trailers $2,500 to $12,000. Compare studio vs freelancer costs in our per-project table.` (145ch) | Added H2 `Anime cost per episode and motion comic cost` with owner-approved paragraph ($160K-$320K TV episode, $500K+ streaming, $800-$3,500 motion manga PV); removed "Not our explainer pricing." |
| `/what-software-do-anime-studios-use/` | `What Software Do Anime Studios Use? MAPPA's Tools + More` (56ch) | `See the software anime studios like MAPPA and Ufotable use, from Clip Studio Paint and TVPaint to RETAS, Toon Boom Harmony, and Autodesk Maya.` (142ch) | Added 37-word H2 `What software does MAPPA use?` near top sourced strictly from https://www.mappa.co.jp/recruit/ (logged in `content/claims-sources.md`); removed unsourced MAPPA and Ufotable names from the Autodesk Maya entry. |
| `/what-is-anime-animation/` | `What Is Anime Animation? How It's Made, Step by Step` (52ch) | `Anime is hand-drawn and digital animation from Japan. Learn how studios make it step by step and how anime differs from Western cartoons today.` (143ch) | Plain 5th-grade English, zero new numbers. |
| `/how-long-does-anime-animation-take/` | `How Long Does It Take to Make an Anime Episode? (2027)` (54ch) | `A 24-minute TV anime episode takes an estimated 6 to 12 months at a Japanese studio. See estimated times for motion manga PVs, trailers, and VTuber debuts.` (155ch) | Skipped extra H2 because the page already includes the 6 to 12 month 24-minute TV episode timeline in the Quick Answer, table, and FAQ. |
| `/animation-video-cost/` | `Animated Video Cost 2027: From $3,500, Price by Style` (53ch) | `Compare 2027 animated video costs in one guide: 2D from $3,500, motion graphics from $3,000, plus whiteboard and 3D prices by length and style.` (143ch) | Dynamic `{{price.launch}}` and `{{price.motionLaunch}}` tokens from `content/pricing.json`. |

## Shared Blog Template & Index Redesign · 2026-12-16 · DRAFT (owner reviewing) · BRANCH blog-redesign

| Field | Detail |
|---|---|
| Scope | Shared blog post template (`PostTemplate.tsx`), `/blogs/` index (`ArchiveList.tsx`, `ArchiveFilter.tsx`), and reusable components (`components/post/*`). Zero URL, slug, meta tag, schema, or article text changes; zero changes to `components/home/BlogCard.tsx`. |
| Bug fixes (all 103 posts) | Fixed residual raw `**bold**` / nested `*italic*` markdown in tables, lists, and callouts (`lib/postProse.ts`); removed forced `<br>` inside H1–H4 headings with `text-wrap: balance`; centralized starting prices via `startingPriceFor()` in `lib/pricing.ts` (`$3,000` motion / `$3,500` 2D); unified all 103 posts onto `PostTemplate` (removed `blog-rollout.json` gate); fixed `parseFaq` (`lib/liveSections.ts`) so `## FAQs` sections render as collapsible accordions without duplicating answers. |
| Reading layout & hero | Wider `1380px` 3-column desktop reading canvas (sticky left share rail, `876px` content column with `74ch` body prose + `1000px` wide tables, sticky right TOC with scroll-spy progress + dark navy CTA card), top reading progress bar, compact balanced H1, Usman Masood author + `★ 4.9 from 100+ Google reviews` trust row, optional `heroMedia` / branded gradient fallback banner, mobile collapsible TOC + sticky bottom CTA bar. |
| Reusable components | Wide tables (sticky dark header, zebra rows, non-wrapping price cells, mobile swipe fade), 3-card `BlogPricingCards`, 2-column `VideoExampleGrid` (lite-YouTube click-to-play facade), `KeyTakeawaysBox`, `StatCallout`, `PullQuote`, `NoteCallout`, high-contrast `InlineBlogCta`, `AuthorBioCard`, and 3-card `EditorialBlogCard` related reading grid. |
| `/blogs/` index | Added 2-column Featured Guide hero card, live search input, category filter chips, and 3-column `EditorialBlogCard` grid with branded fallback thumbnails (all links preserved in SSR HTML). |

## Sitewide · 2026-12-16 · SRT/VTT caption files on every plan + mobile footer tap width · APPROVED by owner · BRANCH site-fixes-dec16

| Field | Detail |
|---|---|
| `content/pricing.json` | Added `SRT/VTT caption files` as `Included` on Animate Only, Growth and Premium (both `features` and `includedEverywhere`, kept separate from Premium's `Subtitles in 2 languages`). Updated `updated` to `2026-12-16`. No prices changed. |
| `/explainer-video-pricing/` | Shows `SRT/VTT caption files` on all three plan cards, in the plan-by-plan feature table, in "Often billed as an extra elsewhere", in the hero answer, plan notes, jump bar, FAQs and `OfferCatalog` schema. |
| `/pricing.md` & `/llms.txt` | Added `SRT/VTT caption files` to the plan-by-plan table and terms in `/pricing.md` and to the summary in `/llms.txt`. |
| Mobile tap targets | Added `min-width: 44px` alongside `min-height: 44px` on `footer a[href]` below 768px (`app/globals.css`) so short footer links (`Blog`, `Terms`) meet 44×44px. Mobile plan order, table swipe hints, FAQ/card 44px tap targets and non-H2 footer headings were already live on `main` (commit `a1917ed`). |
| Design lock | Re-baselined 2026-12-16 (owner-approved): +31px at 1440px and +92px at 390px from the new `SRT/VTT caption files` bullet on all three plan cards. |

## 2027 Blog Program Wave 2 (1 new service page + 15 posts) · 2026-12-16 · APPROVED by owner · BRANCH blog-2027-wave-2, stacked on blog-2027-wave-1 (567ae7c)

| Slug | Action | New Title | Money Page |
|---|---|---|---|
| `/educational-video-production/` | New service page (Bee-Bot & INCO Academy) | Educational & Training Video Production \| From $3,000 | `/educational-video-production/` |
| `/explainer-video-production-companies/` | New (standing list-post rule) | 9 Explainer Video Production Companies in the US (2027) | `/explainer-video-production/` |
| `/best-training-video-production-companies/` | New (standing list-post rule) | 8 Best Training Video Production Companies (2027 Guide) | `/educational-video-production/` |
| `/educational-video-production-companies/` | New (`/explainer-videos-for-government-and-education/` untouched) | Educational Video Production Companies: Checklist & Costs | `/educational-video-production/` |
| `/animated-training-videos/` | New | Animated Training Videos: Styles, Costs & 10 Examples | `/educational-video-production/` |
| `/patient-education-videos-animated-vs-live-action/` | Refresh (URL kept) | Patient Education Videos: Custom Animation vs Libraries | `/healthcare-explainer-video/` |
| `/hiring-a-healthcare-animation-studio/` | New | Hiring a Healthcare Animation Agency: 10-Point Checklist | `/healthcare-explainer-video/` |
| `/healthcare-animation-cost/` | New | Medical Animation Pricing (2027): Patient & Device Costs | `/healthcare-explainer-video/` |
| `/medical-device-explainer-videos/` | Refresh (URL kept) | Medical Device Animation: 2D vs 3D, Cost & Timeline | `/healthcare-explainer-video/` |
| `/atrial-fibrillation-patient-education-video/` | New (real clinical case study) | How We Made an AFib Patient Education Video (Case Study) | `/healthcare-explainer-video/` |
| `/how-to-explain-a-complex-saas-product/` | Refresh (URL kept) | B2B Explainer Videos: Explain Complex Tech in 60s (2027) | `/saas-explainer-video/` |
| `/best-product-demo-video-agencies/` | New (standing list-post rule) | 8 Best Product Demo Video Agencies for SaaS (2027) | `/product-demo-video-production/` |
| `/saas-onboarding-vs-explainer-video/` | Refresh (URL kept) | Customer Onboarding Videos for SaaS: Types & 2027 Costs | `/saas-explainer-video/` |
| `/product-demo-video-brief/` | New (copy-paste one-page brief template) | Product Demo Video Brief: Free Template & 2027 Guide | `/product-demo-video-production/` |
| `/how-long-does-an-explainer-video-take/` | New (typical-windows schedule) | How Long Does an Explainer Video Take? (2027 Timeline) | `/explainer-video-production/` |
| `/explainer-video-source-files/` | New | Explainer Video Source Files: What You Should Own (2027) | `/explainer-video-pricing/` |

- **Link clusters (`lib/linkClusters.ts`):** Added `/educational-video-production/` service label and `education` hub-and-spoke cluster for the 3 new Wave 2 education posts (zero existing pages affected).
- **Superseded edits (`content/edits.json`):** Removed old find/replace rules for `/how-to-explain-a-complex-saas-product/` and `/saas-onboarding-vs-explainer-video/`.

## 2027 Blog Program Wave 1 (9 posts) · 2026-12-16 · APPROVED by owner · BRANCH blog-2027-wave-1, rebased on main (dc03428)

| Slug | Action | New Title | Money Page |
|---|---|---|---|
| `/how-much-does-an-explainer-video-really-cost-in-2026/` | Refresh (URL kept; refocused on cost per minute) | Explainer Video Cost Per Minute (2027): $1,800 to $5,500 | `/explainer-video-pricing/` |
| `/best-healthcare-video-production-companies/` | New (updated with standing list-post rule) | Healthcare Video Production Company: 8 US Picks (2027) | `/healthcare-explainer-video/` |
| `/healthcare-explainer-video-examples/` | Refresh (URL kept) | 12 Medical Explainer Videos That Work (2027 Guide) | `/healthcare-explainer-video/` |
| `/2d-animation-cost/` | Refresh (URL kept) | How Much Does 2D Animation Cost Per Minute? (2027) | `/2d-animation-studio/` |
| `/animated-product-demo-vs-screen-recording/` | New | Animated Product Demo vs Screen Recording (2027) | `/product-demo-video-production/` |
| `/how-to-choose-an-explainer-video-company/` | New | How to Choose an Explainer Video Company: 12 Questions | `/explainer-video-production/` |
| `/saas-explainer-video-cost/` | New | SaaS Explainer Video Cost: $3,500, $4,000 & $5,500 | `/saas-explainer-video/` |
| `/best-saas-explainer-videos/` | New (`/startup-explainer-video-examples/` untouched) | 15 Best SaaS Explainer Videos (2027 Breakdowns) | `/saas-explainer-video/` |
| `/explainer-video-freelancer-vs-studio/` | New | Explainer Video Freelancer vs Studio vs Agency (2027) | `/explainer-video-production/` |

- **Blog card blurb (`components/home/BlogFeature.tsx`):** Updated Post 1 teaser from "What explainer videos cost in 2026, and what moves the price." to "2027".
- **Design lock:** Re-baselined 2026-12-16 (owner-approved after rebase on main `dc03428`): +26px height on `/explainer-video-production/` from Post 1's longer 2027 title in the "From the blog" card plus 2027 blurb update, combined with `seo-dec16` mobile/footer changes on `main`.

## Sitewide · 2026-12-12 (2) · One plan description everywhere, three plan cards on every page · BRANCH pricing-page, not deployed

| Field | Detail |
|---|---|
| Owner decision | "Pricing must be identical across the whole website" and "No page may describe a plan differently from the pricing page." Design lock re-baseline approved for this change only. |
| Three plan cards | Every non-AU service, industry and US city page, and the reference page `/explainer-video-production/`, now shows the pricing page's three cards (`PlanCards` in `components/pricing/PricingClient.tsx`, data from `planViews()` in `lib/pricing.ts`) instead of the Launch/Growth tab panel. Motion graphics shows $3,000 / $3,500 / $5,000. Under lg the cards are one swipeable row with Growth first (the smaller change against the design lock); the pricing page keeps its stacked cards. The Growth note "Need it in about 2 weeks? Premium is $5,500" is gone. AU pages keep the old panel. |
| Design lock | Re-baselined 2026-12-12 (owner-approved): pricing section on `/explainer-video-production/` = copy and link cards on top, three cards below. 1440 11451 → 12281 px, 390 16167 → 16636 px. Layout and other components unchanged. |
| Old plan copy | `lib/planWording.ts` rewrites old two-plan wording after the page edits (like the founding year): "both plans" → "all three plans"; "up to 3 revision rounds" → "3 to 5 revision rounds" (Launch sentences keep 3); "two rounds of revisions" (our claims only) → "3 to 5"; the Standard/Pro table on the 7 `/animation-studio-*` pages → Launch / Growth / Premium rows; "recommend Launch or Growth" → all three. Market statements ("two rounds is the professional standard") are not touched. AU pages excluded. |
| Price tokens | Hand-written prices in `content/edits.json` and live service configs are now `{{price.launch}}`, `{{price.growth}}`, `{{price.premium}}`, `{{price.motionLaunch}}` etc., filled from `content/pricing.json` at load. |
| Forms and bands | Quote form guarantees, contact page, homepage bento, "The Magic Motion way" list: "3 revision rounds" → "3 to 5 revision rounds" (AU pages keep theirs). |
| /animation-video-cost/ | Our plan paragraph: "start at $3,500 for character animation, or $3,000 for motion graphics without characters". Title "From $3,000" kept. |
| Blog hero | `/how-much-does-an-explainer-video-really-cost-in-2026/`: new image `/blog/explainer-video-fixed-price.webp` (same artwork, tag reads "Fixed price", no amount); alt, og:image and schema image updated: "Yellow price tag reading Fixed price above a price range slider". Old file left in place, unreferenced. |
| Removed | `components/Pricing.tsx`, `components/PlanCards.tsx` (old two-plan cards, unreachable since the pricing page moved to the live template); unused `quiz` blocks in the explainer and product demo configs; `pricing.plans` in the price file. |
| Social versions (owner 2026-12-12) | Pricing page: "Social versions included on Growth and Premium"; "Included with us, often extra elsewhere: editable source files, 4K master, strategy call. Ad cutdowns and vertical versions come with Growth and Premium." Sitewide, `lib/planWording.ts` (late rules, after page edits) qualifies every "1:1 and 9:16 / social cuts included in every package / every delivery" claim with "on Growth and Premium": 2D studio FAQ and features, NY production FAQ and table, NY company page, Chicago/LA/Miami/SF/SaaS comparison tables and checklists, Austin and SF copy, blogs (explainer examples, 2D, motion graphics, cost 2026 table, video length). Past-project cards that list social cuts are left as they are. |
| Project manager (owner 2026-12-12) | "Dedicated project manager" removed as a plan feature: the feature row in `content/pricing.json` (cards, comparison, /pricing.md, /llms.txt), the Rush section and the FAQ "Can you deliver faster?" (now "with storyboard and subtitles in 2 languages"), and the Premium row of the /animation-studio-* tables. Market and buyer-advice copy about studios with project managers is unchanged. The check fails the build on any claim that our plans include one. Design lock re-baselined (owner-approved 2026-12-12): cards one line shorter, 1440 −34px, 390 −56px. |
| Check | `scripts/check-plan-consistency.ts` (postbuild): lists every plan name, price, revision count, delivery time and "source files" mention per URL and fails the build on any mismatch with `content/pricing.json`. AU pages and market ranges are listed but not checked. Report: `.next/plan-mentions.md`, copy in `docs/pricing/plan-mentions.md`. |

## Sitewide · 2026-12-12 · New pricing (owner spec docs/pricing/pricing-page-spec.md + prompt) · BRANCH pricing-page, not deployed

| Field | Detail |
|---|---|
| Price file | `content/pricing.json` rewritten: Launch $3,500 (your script), Growth $4,000 (we write it, "Best value"), Premium $5,500 (about 2 weeks), all on 60 s; +$500 per extra 30 s, first 10 s free; upfront saves 10%; 10% off 3+ videos; motion graphics $500 less ($3,000 / $3,500 / $5,000); 2D uses the main plans. Removed: packs ($8,950 / $12,450 / $17,950), the $4,750 subscription, "custom from $8,000". AU pages keep AU$3,950 / AU$7,900 and their old plan copy (`currencies.AUD.plans`, `.shared`) until the AU phase. |
| Read from the file | `lib/pricing.ts` (+ `lib/pricingPage.ts`, `lib/pricingText.ts`): plan cards, quiz, hero lines, menu badges, quote-form budgets, 404, blog sidebar/closing, schema offers, /pricing.md, /llms.txt. |
| /explainer-video-pricing/ | Title "Explainer Video Pricing 2027: Honest Rates From $3,500"; meta "Fixed explainer video prices: $3,500 with your script, $4,000 with ours, $5,500 in 2 weeks. Source files on every plan. Save 10% upfront." H1, review text and rating schema unchanged. New: hero answer, best-fit line, jump links, 3 plan cards with Pay 50/50 / upfront toggle (Growth first on mobile), price by length, rush, calculator (GA4 `calculator_used`, `lock_price_click`), what's included, cost per minute, live case studies, concerns, 16 FAQs from the price file, "Who's behind this page" + last updated. Schema: OfferCatalog (3 plans), FAQPage, BreadcrumbList. Dropped as superseded: "Turn viewers into customers", process, "What $2,500 covers", provider tiers, length (approved-diffs rules added). |
| Titles (price only, keywords kept) | Chicago, NY, SaaS, startup, product demo ("Animated Product Demo Video Agency \| From $3,500"): $2,500 → $3,500. /animation-video-cost/: "Real Prices From $3,000" (lowest plan: motion graphics). |
| Wording rule | Where the script is mentioned: "from $3,500 with your script, or $4,000 with ours"; elsewhere "from $3,500"; motion graphics "from $3,000". |
| Contradictions fixed | Anime pricing breakdown: "Unlimited revisions included" list item removed. Chicago/LA/NY tables and NY copy: source files "Included on every plan" (was "Enterprise package"). Miami 2D: "included on every plan". /animation-video-cost/: our plan paragraph rewritten, market "Premium packages" no longer list source files. |
| Checks | `scripts/check-pro-price.ts` now scans the built pages for Launch, Growth, Premium and motion prices from the price file. |

## Sitewide · 2026-12-09 · Standalone CRM split & Hostinger build compatibility · SHIPPED

| Field | Detail |
|---|---|
| Isolation | Moved all CRM code, routes, and dependencies (`pg`, `imapflow`, `nodemailer`, `web-push`) out of `magicmotionstudio-web` into private standalone repo `Maandev4/magicmotionstudio-crm` so CRM deploys never touch `magicmotionstudio.com`. |
| Lead forwarding | `POST /api/contact` forwards quote leads to `https://crm.magicmotionstudio.com/api/webhooks/lead` (`x-webhook-secret` header, 2.5s timeout, fire-and-forget, skipped if `CRM_WEBHOOK_SECRET` is unset). Resend delivery to `info@magicmotionstudio.com` is unaffected if the CRM is slow or offline. |
| Hostinger fixes | Converted `next.config.ts` to plain JS `next.config.mjs`, switched `"build"` to `"next build --webpack"`, and added `.gitattributes` (`docs/` and `baseline/` `export-ignore`) to keep GitHub Download ZIP lean (~130 MB). |
| Public SEO impact | Zero. All pages, redirects, sitemaps, and `robots.txt` rules are unchanged (`seo:parity` 0 failing across 1,148 URLs). |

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

## /saas-explainer-video/ · 2026-11-18 · pilot approved + owner changes (claims, hero, FAQ, work, related)
Owner-approved page-scoped edits live in `content/services/saas-explainer-video.json` → `edits` (exact match, applied to the copy AND the structured data; the build fails if one stops matching). `content/pages/saas-explainer-video.json` (the imported live copy) is unchanged.

| # | Before | After | Why |
|---|---|---|---|
| 1 | SaaS Video Performance Data · 96 % · Have watched an explainer video to learn about a product or service · 80 % · Higher conversion rate on landing pages with video vs without · 14 days · MMS delivery vs 6 to 10 weeks at a typical animation studio · 82 % · Of marketers report positive ROI from video marketing | (held, removed) | Hero stat panel held: 96%, 80% and 82% have no source on file, and the remaining 14-days tile is replaced by 3–4 weeks in the trust band |
| 2 | According to Wyzowl's 2026 State of Video Marketing report, 96% of people have watched an explainer video to learn about a product or service. Landing pages with video convert 80% higher than pages without. Homepage explainer videos convert 25 to 45% of visitors versus 8 to 15% without video. | (held, removed) | Held third-party stats (no source on file) |
| 3 | 60 –90s · Optimal length, based on analysis of 1,200+ SaaS explainer videos · 80 % · Higher conversion on landing pages that include video | (held, removed) | Held stat tiles: 1,200+ analysis, 80% (no source on file) |
| 4 | A 60-second explainer in the hero section converts 25 to 45% of visitors versus 8 to 15% without video. | (held, removed) | Held third-party stat |
| 5 | Based on analysis of 1,200+ SaaS explainer videos, viewer retention drops sharply after 90 seconds for top-of-funnel product videos. | (held, removed) | Held third-party stat |
| 6 | Analysis of 1,200+ SaaS videos consistently points to this range for homepage and top-of-funnel videos. | (held, removed) | Held third-party stat (schema) |
| 7 | According to Wyzowl's 2026 State of Video Marketing report, 82% of marketers report positive ROI from video. Landing pages with video convert 80% higher than pages without. Homepage explainer videos convert 25 to 45% of visitors compared to 8 to 15% without video. | (held, removed) | Held third-party stats |
| 8 | According to Wyzowl's 2026 State of Video Marketing report, 82% of marketers report positive ROI from video. Landing pages with video convert 80% higher than those without. Homepage explainer videos convert 25 to 45% of visitors compared to 8 to 15% without video. | (held, removed) | Held third-party stats (schema) |
| 9 | Studios like Vidico and Explainify produce excellent work | Many studios produce excellent work | Competitors unnamed |
| 10 | Vidico / Explainify | Many studios | Competitors unnamed |
| 11 | 8 to 12 weeks standard | Often much longer | No competitor timelines |
| 12 | 4 to 10 weeks, often slips | Varies, often slips | No competitor timelines |
| 13 | Vidico, Explainify, and most SaaS video agencies hide pricing | Many SaaS video agencies hide pricing | Competitors unnamed |
| 14 | Vidico and Explainify take 8 to 12 weeks. That timeline | Many studios take much longer. That timeline | Competitors unnamed, no timelines |
| 15 | Premium SaaS video agencies like Vidico and Explainify charge premium rates | Many premium SaaS video agencies charge premium rates | Competitors unnamed |
| 16 | Premium agencies like Vidico and Explainify charge premium rates | Many premium agencies charge premium rates | Competitors unnamed (schema) |
| 17 | Most animation studios take 6 to 10 weeks. Vidico and Explainify typically quote 8 to 12 weeks. That timeline | Many studios take much longer. That timeline | Competitors unnamed, no timelines |
| 18 | Most animation studios take 6 to 10 weeks to produce a SaaS explainer video. Premium agencies like Vidico and Explainify typically quote 8 to 12 weeks. | Many studios take much longer to produce a SaaS explainer video. | Competitors unnamed, no timelines (schema) |
| 19 | Most animation studios take 8 to 12 weeks. | Many studios take much longer. | No competitor timelines |
| 20 | , including what is included at each tier and what add-ons cost. | , including what is included at each tier. | No add-ons are listed on the pricing page |
| 21 | with script, voiceover, and social cuts included, delivered in | with script and voiceover included (social cuts on the Growth plan), delivered in | Social cuts are Growth only |
| 22 | Script, voiceover, and social cuts included. | Script and voiceover included, social cuts on Growth. | Social cuts are Growth only |
| 23 | Included in every package | Included on the Growth plan | Social cuts are Growth only |
| 24 | Every format delivered, no extra cost | Every format delivered on the Growth plan | Social cuts are Growth only (H3 change, approved-diffs entry) |
| 25 | Your SaaS explainer video ships in every format you need: | On the Growth plan, your SaaS explainer video ships in every format you need: | Social cuts are Growth only |
| 26 | All three are included in every Magic Motion Studio package. | All three are included on the Growth plan. | Social cuts are Growth only |
| 27 | Script, voiceover, animation, and social cuts. See the full breakdown | Script, voiceover and animation, plus social cuts on Growth. See the full breakdown | Social cuts are Growth only |
| 28 | are all produced from the same source video with no additional production cost. | are all produced from the same source video on the Growth plan. | Social cuts are Growth only |
| 29 | can be repurposed into a 16:9 homepage embed, a 1:1 LinkedIn cut, and a 9:16 vertical ad with no additional production cost. | can be repurposed into a 16:9 homepage embed, a 1:1 LinkedIn cut, and a 9:16 vertical ad on the Growth plan. | Social cuts are Growth only (schema) |
| 30 | sound design, and all format cuts. | sound design and, on the Growth plan, all format cuts. | Social cuts are Growth only |
| 31 | including script, voiceover, full animation, and social format cuts. | including script, voiceover and full animation, with social format cuts on the Growth plan. | Social cuts are Growth only (schema) |
| 32 | All four formats (16:9, 1:1, 9:16, and subtitled) are included in every Magic Motion Studio package. One production, four distribution channels, no additional cost. | All four formats (16:9, 1:1, 9:16, and subtitled) are included on the Growth plan. One production, four distribution channels. | Social cuts are Growth only |
| 33 | Final MP4 files delivered in every format: 16:9 for homepage and YouTube, 1:1 for LinkedIn, 9:16 for Instagram and TikTok. Subtitled versions and full source files included. | Final MP4 files delivered: 16:9 for homepage and YouTube, plus 1:1 for LinkedIn and 9:16 for Instagram and TikTok on the Growth plan. Subtitled versions included. Source files available on request for an additional fee. | Social cuts Growth only; source files on request for a fee |
| 34 | Two rounds of revision on the animation. | Up to 3 rounds of revision on the animation. | Up to 3 revisions per stage |
| 35 | We write the full 60-to-90-second script the same day, built around | We write the full 60-to-90-second script, built around | 'Same day' not in the Terms |
| 36 | Brief us today and your SaaS explainer video is in production by Monday. Custom 2D animation, script, voiceover, and all-format social cuts included. | Brief us today. Custom 2D animation, script and voiceover included, with all-format social cuts on the Growth plan. | 'By Monday' not in the Terms; social cuts Growth only |
| 37 | 3 to 4 week delivery. Script, voiceover, animation, and all-format cuts included. | 3 to 4 week delivery. Script, voiceover and animation included; all-format cuts on Growth. | Social cuts are Growth only |
| 38 | All packages include professional scriptwriting, voiceover, animation, music, sound design, social media cuts, and full commercial rights. | All packages include professional scriptwriting, voiceover, animation, music, sound design and full commercial rights; social media cuts come with the Growth plan. | Social cuts are Growth only (schema FAQ, now visible) |
| 39 | sound design, and two revision rounds. | sound design, and up to 3 revision rounds per stage. | Up to 3 revisions per stage (schema FAQ, now visible) |
| 40 | Every package includes social media cuts optimised for all major ad formats | The Growth plan includes social media cuts optimised for all major ad formats | Social cuts are Growth only (schema FAQ, now visible) |
| 41 | Every project includes two full revision rounds. | Every project includes up to 3 revision rounds per stage. | Up to 3 revisions per stage (schema FAQ, now visible) |

Layout/styling (no text change): hero CTAs = "Get a price in 24h" + "See Pricing" text link ("Start a Project" kept in the closing CTA only); white `<strong>` text on ink (0 low-contrast elements at 390/1440); hero wall = homepage stills only (Bitzer van, INCO Academy, Bee-Bot, Larry N' Leonard; no loops, no LLC Booster text frames, no Bitzer bathrobe frame); work rows added (Bitzer AG, INCO Academy, LLC Booster; Bitzer row uses the business-context frame); FAQ shows all 17 schema questions (7 live + 10 from schema, behind "Show 11 more questions"); Related services restyled, same 4 links.
Founding year ("since 2014", "12 years") unchanged pending owner confirmation.
approved-diffs: heading-missing (H3 "Every format delivered, no extra cost") and text-overlap 0.87–0.89 for this path, both owner-approved claims fixes.

## /saas-explainer-video/ · 2026-11-18 · owner brief (work section = explainer page portfolio)
| Field | Before | After |
|---|---|---|
| Work rows (added, shared) | Bitzer AG, INCO Academy, LLC Booster | Same as /explainer-video-production/: LLC Booster, Bitzer AG, INCO Academy, Homes by WestBay, Bee-Bot, with the industry tabs (All · SaaS · Education · Real estate · Home services) and "Explainers for:" line (self-link to SaaS omitted) |
| Live heading, live project cards, "See the full portfolio" | – | Unchanged |

## /saas-explainer-video/ · 2026-11-18 · owner brief ("Why SaaS companies choose" layout)
Layout only (`components/service/CompareBlock.tsx`, enabled by `blocks.why.layout = "compare"`). All live text, headings, links and structured data unchanged (strict check 0 missing; JSON-LD byte-identical).
| Field | Before | After |
|---|---|---|
| H2 accent | Pacifico on "Magic Motion Studio." | Pacifico pink on "choose" (same words) |
| Comparison table | Generic table | Same `<table>`: lemon "Magic Motion Studio" header + tinted column with check icons, muted other columns, sticky header (desktop), stacked cards under 768px (CSS only); factor cells now `<th scope="row">` |
| Reason cards 01–06 | Generic cards | 3/2/1 grid, Pacifico index, 24px DM Sans 900 H3, hover lift |
| Added | – | Centred lemon "Get a price in 24h" button (shared block) |
| approved-diffs | text-overlap 0.87–0.89 | 0.85–0.89 (token artifacts only) |

## /saas-explainer-video/ + /explainer-video-production/ · 2026-11-18 · owner brief (shared template fixes)
| Field | Before | After |
|---|---|---|
| Closing (live-content variant) | CTA section, Related services, then a separate "Let's make yours." form section | One ending: live CTA heading, intro, bullets, "Launching a product…" card (with "Brief Us Today") and week timeline in two columns, one lemon "Get a price in 24h" + live "Start a Project" / "See Pricing" links, form below. "Let's make yours." block removed (template chrome, not live copy) |
| Form (both pages) | "How did you hear about us?" field; SaaS used default chips + "Send: get my price" | Homepage form: Explainer · Anime · 2D animation · Not sure, "Get my price", no "heard" field, designed Calendly loading state. Homepage unchanged (keeps its field) |
| Hero wall (both pages) | 4–5 tiles, frames repeated in view; explainer page used Bitzer bathroom + LLC kinetic-text loops | 12 distinct stills, columns get disjoint halves; 0 duplicate frames visible at 390–1920 (sampled over time). New stills in public/wall/stills/ from our own published work |
| Work rows (both pages) | All 5 rows shown | 3 rows + "See more work" (all rows stay in the HTML); 1440 section height 1,704px (SaaS), 1,657px (explainer) |
| FAQ (SaaS) | Two FAQPage nodes (10 + 7), duplicates on page | One FAQPage = the 13 visible questions. Merged: "How long does SaaS explainer video production take?" → "How long does it take to produce a SaaS explainer video?"; "Where should SaaS companies use explainer videos?" and "Where should I use my SaaS explainer video?" → "Where should SaaS companies use their explainer video?" (live answers kept) |
| Refund (SaaS, page + schema) | "…we will rework it completely at no additional cost or issue a full refund. We have never had a client request a refund — but the guarantee exists…" | Removed. Answer now: "Every project includes up to 3 revision rounds per stage." |

## Step 0 decisions · 2026-11-18 · owner brief
| Page | Before | After |
|---|---|---|
| /saas-explainer-video/ pricing card heading (not an H2) | "Every explainer video production price, published" | "SaaS explainer video pricing, published." (pattern "[Topic] explainer video pricing, published." for every new page; /explainer-video-production/ keeps its heading) |
| / (homepage) form | "How did you hear about us?" field | Removed (homepage only) |
| /explainer-video-production/ hidden FAQ data (schemaLive, not rendered) | "We offer a 100% satisfaction guarantee. Every project includes two full revision rounds. If the final video does not meet the agreed brief after revisions, we will rework it or refund your investment." | "Every project includes up to 3 revision rounds per stage." |
| /2d-animation-studio/ FAQ schema | "…and maintain a 5-star client rating with 100% satisfaction guarantee." | "…and maintain a 5-star client rating." |
| /2d-animation-studio/ trust row | "3 to 4 week delivery guarantee" | "3 to 4 week delivery" |
| /explainer-video-cost-usa/ comparison | Row "Satisfaction guarantee · Rare · Full refund policy" | Row removed |
| /explainer-video-cost-australia/ comparison | Row "Satisfaction guarantee · Rare · Full refund policy" | Row removed |
| /explainer-video-cost-australia/ CTA | "…within 24 hours. No calls required. 14-day delivery guaranteed." | "…within 24 hours. No calls required." |
| /how-much-does-an-explainer-video-really-cost-in-2026/ red flags | "No clear satisfaction guarantee or refund policy" (followed by "None of these apply to Magic Motion Studio.") | Item removed |
| /how-much-does-an-explainer-video-really-cost-in-2026/ comparison | Row "Satisfaction guarantee · Rare · Full refund if not satisfied" | Row removed |
| /how-much-does-an-explainer-video-really-cost-in-2026/ ticks | "100% satisfaction guarantee." | Removed |
| /explainer-video-production/ contrast | Pink accent on grey panels ("published", "produce.") 2.94:1 | pink-ink (AA) on those two panels |
| Kept | /terms/ refund policy; "refund requests" retail example on /explainer-videos-for-startups-and-investors/; competitor descriptions ("no timeline guarantee", "no delivery guarantee") | Unchanged |
Side effect: "min read" on 5 related-post cards dropped from 11 to 10 (shorter articles). seo:parity 0 failing.

## Founding year + cost guide · 2026-11-18 · owner brief
| Page | Before | After |
|---|---|---|
| /saas-explainer-video/ hero bullet | "B2B SaaS specialists since 2014. We understand…" | "B2B SaaS specialists for 10+ years. We understand…" |
| /saas-explainer-video/ hero bullet | "1,000+ videos produced for US SaaS and tech companies since 2014" | "…over 10+ years" |
| /saas-explainer-video/ comparison table | "12 years, 1,000+ SaaS videos" | "10+ years, 1,000+ SaaS videos" |
| /saas-explainer-video/ H3 (reason 03) | "B2B SaaS specialists since 2014" | "B2B SaaS specialists for 10+ years" (approved-diffs entry) |
| /saas-explainer-video/ closing tick | "1,000+ videos produced for B2B SaaS and tech companies since 2014." | "…over 10+ years." |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | "Source files always included." | "Source files available on request for an additional fee." |
| Other pages | 61 files carry year/founding claims | Converted to "10+ years" as each page goes through the rollout |

## Template lock · 2026-11-18 · owner brief (Step 1)
Section library in components/service/sections/ (docs/TEMPLATE.md); both templates compose from it; live pages get their layout from the automatic section mapping (lib/serviceLayout.ts), the SaaS config now only overrides the "choose" accent.
| Field | Before | After |
|---|---|---|
| Desktop (1440) | – | No visible change on either page except the founding-year text (pixel diff: nav/logo anti-aliasing, SaaS table column widths from the new "10+ years" text) |
| Mobile rules (390, content stays in the HTML) | – | Portfolio 1 row + "See more work"; live project cards scroll horizontally; comparison shows the MMS value with "Compare with other options"; reason cards 3 + "Show 3 more"; use cases 2 + "Show more"; week timeline behind "What happens after you brief us"; pricing link cards as a compact list; smaller trust statement |
| 390 page height | SaaS 25,425px · explainer 17,508px | SaaS 19,334px · explainer 15,504px |

## /saas-explainer-video/ · 2026-11-18 · owner brief (remove live project cards)
| Field | Before | After |
|---|---|---|
| Work section | Portfolio rows + 5 live project cards (SaaS product explainer · SaaS explainer, SaaS onboarding explainer · SaaS explainer, SaaS platform walkthrough · Product demo, Software development explainer · Tech explainer, Coding platform explainer · Tech explainer) + "See the full portfolio" | Portfolio rows only (page-scoped edit; 5 H3s and the link removed; /animation-portfolio/ still linked 6× elsewhere on the page). approved-diffs: 5 heading-missing, text-overlap now 0.84–0.89 |

## /saas-explainer-video/ · 2026-11-18 · owner brief (section design, carousel, closing repetition)
| Field | Before | After |
|---|---|---|
| "What Is a SaaS Explainer Video" (ContentSection, template-wide) | Heading + paragraphs, formula in a bordered card | First paragraph as a 20px lead; formula as a sticky ink card with lemon step numbers and a connecting line. Same words |
| Use-case cards (template-wide) | 2×2 grid; mobile 2 + "Show more" | Carousel at every width (arrows on desktop, swipe on mobile), equal-height cards; label split into "Use Case 01" + lemon tag; 24px DM Sans 900 H3; outlined chips under a divider; split header (heading left, intro right) |
| Closing (page-scoped edit) | Heading, intro, "Start a Project" / "See Pricing", 4 ticks, "Launching a product or raising a round?" card with "Brief Us Today", week timeline, then the form | Heading, intro, form (removed content repeated the hero, process and pricing). approved-diffs: H3 removed, text-overlap 0.75–0.89 |
| 390 / 1440 page height | 19,334 / 13,374px | 17,716 / 12,351px |

## /saas-explainer-video/ · 2026-11-18 · owner brief (SaaS pricing)
| Field | Before | After |
|---|---|---|
| Pricing card | Explainer category: Launch $2,500 / Growth $5,000 | SaaS category from pricing.json ("SaaS / tech / app explainer"): Launch $2,500 / Growth $3,450, same plan contents. Matches the page's published-price set (lib/anchor: saas) and the pricing page's SaaS row |
| lib/service.ts | Plans only for categories with their own plan definitions | Categories without plans (saas) use the explainer Launch/Growth plans, priced from their own row |
| Structured data | Offer without a price | Unchanged |

## /saas-explainer-video/ + shared template · 2026-11-18 · owner design fixes 9–14
| Field | Before | After |
|---|---|---|
| Comparison header (shared) | Sticky header | Sticky only within the table: header bottom never passes the table's bottom edge (measured every 40px of scroll: 0px overhang) |
| Use cases (shared) | Carousel | Desktop 2×2 grid; 390: first 2 + "Show more"; heading, H2 and intro stacked left; no double top padding after a white section |
| Process (shared, also /explainer-video-production/) | Carousel | All steps visible: 5 columns at xl, 3/2 columns on smaller screens; 390: first 2 + "Show all 5 steps" |
| Pricing card | Title "Explainer video cost"; bullet "3 revision rounds per stage" | SaaS title "SaaS explainer video cost" (config `pricingTitle`); bullet "Up to 3 revision rounds per stage" in pricing.json (all pages: SaaS, explainer, pricing page, estimate quiz) |
| Trust band (SaaS) | "Every frame made to earn attention." | "Explainers for SaaS teams, from seed to Series B." ("SaaS teams" in Pacifico); stats, logos and summary unchanged; compact size on phones |
| Reason cards (shared) | Full text | H3 24px, body 17px / 1.6, 6 lines visible, rest behind "Read more" (in the HTML) |
| Page height 1440 / 390 | 12,351 / 17,716px | 12,696 / 18,723px (process and use cases no longer carousels) |

## Process section · 2026-11-18 · owner brief (revert + lock)
| Field | Before | After |
|---|---|---|
| Process (all pages: SaaS, explainer, every rollout page) | 5-column grid (fix 10) | Reverted to the previous design: large cards in a snap carousel at every width; locked in docs/TEMPLATE.md and the component |

## Use cases · 2026-11-18 · owner brief (carousel, after pricing)
| Field | Before | After |
|---|---|---|
| Use cases (template default, all live pages) | 2×2 grid before the process | Carousel showing 3 cards on desktop (arrows), 1 on mobile (swipe); placed after the pricing card. Order now: hero, trust, work, content, process, pricing, use cases, comparison, FAQ, closing |

## /startup-explainer-video/ · 2026-11-18 · rollout batch A, page 1 (template rebuild + approved claim patterns)
Template: live-content variant (auto layout). Page config `content/services/startup-explainer-video.json`. Title, meta, canonical, OG, H1 unchanged. Structured data from the same pipeline; FAQ = one FAQPage matching the 10 visible questions.
| Claim fix (approved pattern) | Before | After |
|---|---|---|
| Hero lead | "…all in 14 business days." | "…all in 3 to 4 weeks." |
| Hero stat | "14-day · Turnaround" | "3–4 weeks · Turnaround" |
| Hero list | "Social cuts: 1:1 square and 9:16 vertical" | "…on the Growth plan" |
| Problem card 1 | "EverString saw a 27% increase in signups after adding a homepage explainer to their site." | Held (removed: unsourced third-party result) |
| Use case 01 | "EverString saw a 27% lift in signups from adding an explainer video to their homepage, replacing a static headline and product screenshot." | Held (removed) |
| Reason 06 | "Our 14-business-day production timeline…" | "Our 3 to 4 week production timeline…" |
| Use case 07 | "Source files are delivered with every enterprise package for future updates." | "Source files are available on request for an additional fee, for future updates." |
| Process step 05 | "…delivered in all formats within 3 to 4 weeks from kickoff." | "…delivered within 3 to 4 weeks from kickoff." |
| Comparison table | "Production timeline: 14 business days"; "Yes — square and vertical cuts included" | "3 to 4 weeks"; "Yes — square and vertical cuts on the Growth plan" |
| FAQ timeline | "…14 business days… (Days 1 to 2)… (Days 13 to 14)." | "…3 to 4 weeks… This covers the discovery call, script and voiceover, style frames and storyboard, full animation, revision rounds, and final delivery." |
| FAQ formats | "Every package includes: MP4…, MOV…, 1:1…, 9:16…, and a subtitle SRT file." | "Every package includes: MP4…, MOV… and a subtitle SRT file. The Growth plan adds a 1:1… and a 9:16…" |
| FAQ formats | "Enterprise packages also include full source files transferred to your team." | "Source files are available on request for an additional fee." |
| Closing H2 | "Your startup explainer video in 14 days." | "…in 3 to 4 weeks." (approved-diffs entry) |
| Closing intro | "Brief us today and your startup explainer video is in production by Monday. We handle…" | "Brief us today. We handle…" |
| Closing badge | "14-day turnaround" | "3–4 week turnaround" |
| Schema (WebPage description; FAQ answers, not visible) | "…14 days."; "The Pro package at $5,000 includes… source files."; "…14 business days…"; "…1:1… 9:16… Pro packages include full source files." | "…3 to 4 weeks."; "The Growth plan at $5,000 includes… and social media cuts; source files are available on request for an additional fee."; "3 to 4 weeks"; Growth formats + source files on request |
Template additions (shared, reused by every page): testimonials carousel, "Quick Answer" callouts, card numbers + "What it replaces" notes, stat sources, closing badges, hero "What you get" list, numbered reasons without a table, table-only comparisons, process without week labels, portfolio rows with the approved shared heading when a page has no live work section, explicit related services. Wall: 10 business stills; desktop wall slightly shorter at 1024–1279 so no frame repeats.
approved-diffs: H2 "…in 14 days" → "…in 3 to 4 weeks"; text-overlap 0.90–0.93 (claim fixes).

## /healthcare-explainer-video/ · 2026-11-18 · rollout batch A, page 2 (template rebuild + approved claim patterns)
Template: live-content variant (auto layout). Config `content/services/healthcare-explainer-video.json` (pricing category `regulated`: $2,950 / $4,450). Title, meta, canonical, OG, H1 unchanged. FAQ = one FAQPage matching the 11 visible questions.
| Claim fix (approved pattern) | Before | After |
|---|---|---|
| Hero lead (+ schema descriptions) | "…14-day delivery. Published pricing." | "…3 to 4 week delivery. Published pricing." |
| Hero stat | "14 days · Standard Delivery" | "3–4 weeks · Standard Delivery" |
| Hero + reviews stat | "500+ · Videos Produced" | "1,000+ · Videos Produced" |
| Why section | "It is delivered in 14 days." | "It is delivered in 3 to 4 weeks." |
| Why chips | "14-Day Delivery" | "3–4 Week Delivery" |
| Why feature | "This is the only way to guarantee clinical accuracy…" | "…to ensure clinical accuracy…" |
| Why feature | "14-Day Standard Delivery · From approved brief to final delivery in 14 days." | "3–4 Week Standard Delivery · …in 3 to 4 weeks." |
| Why feature | "…delivered in 16:9 for web, 1:1 and 9:16 for social, and MP4 for embedding." | "…16:9 for web and MP4 for embedding; 1:1 and 9:16 for social come with the Growth plan." |
| Why feature | "…has produced over 500 animated videos…" | "…over 1,000 animated videos…" |
| Process H2 | "From brief to delivery in 14 days." | "…in 3 to 4 weeks." (approved-diffs entry) |
| Process labels | Day 1 · Day 3 · Day 6 · Day 10 · Day 14 | Week 1 · Week 1 · Week 2 · Week 3 · Week 4 |
| Process step 04 | "Two rounds of revisions included." | "Up to 3 rounds of revisions per stage included." |
| Process step 05 | "…16:9 web master, 1:1 and 9:16 social cuts, MP4 for web, and ProRes master." | "…16:9 web master, MP4 for web and ProRes master, plus 1:1 and 9:16 social cuts on the Growth plan." |
| FAQ (+ schema) | "Our standard timeline is 14 days…" | "…3 to 4 weeks…" |
| Closing tick | "14-day standard delivery. Extended script review windows available." | "3–4 week standard delivery. …" |
Template additions (shared): leftover-text safety net (every live word in template styling, never raw), feature lists and label/text groups as cards, span stats and span process labels, span-marker chips, card CTA links inside their cards, reviewer initials, stats inside reviews. approved-diffs: H2 "…in 14 days"; text-overlap 0.90–0.93.

## Hero stats removed · 2026-11-18 · owner brief
| Page | Before | After |
|---|---|---|
| /startup-explainer-video/ | Hero stat row "1,000+ Videos delivered · 3–4 weeks Turnaround · 5.0★ Client rating · 50+ Industries served" | Removed (page-scoped edit; the trust band carries the verified stats) |
| /healthcare-explainer-video/ | Hero stat row "1,000+ Videos Produced · 3–4 weeks Standard Delivery · 50+ Brands Served · Published Pricing. No Surprises." | Removed (page-scoped edit) |
| /saas-explainer-video/ | – | Already removed earlier (hero stat panel held) |
Rule for the rest of the rollout: live hero stat rows are removed the same way.

## Hero lists removed · 2026-11-18 · owner brief ("so it looks clean")
| Page | Before | After |
|---|---|---|
| /saas-explainer-video/ | 5 tick bullets: "Custom 2D animation built for your SaaS product…", "Script and voiceover included, social cuts on Growth. view pricing", "3 to 4 week delivery…", "B2B SaaS specialists for 10+ years…", "1,000+ videos produced for US SaaS and tech companies over 10+ years" | Removed (page-scoped edit) |
| /startup-explainer-video/ | "What you get · A startup explainer video that works on every channel." + 6 ticks + "View Pricing" | Removed (page-scoped edit) |
| /healthcare-explainer-video/ | No hero list | – |
Hero is now eyebrow, H1, lead, "Get a price in 24h" + one live text link. /explainer-video-pricing/ stays linked elsewhere on each page. Rule for the rest of the rollout.

## Same design as SaaS · 2026-11-18 · owner brief (startup + healthcare)
| Field | Before | After |
|---|---|---|
| Card groups with notes (startup "Every startup gets 60 seconds…" pain cards, "7 places…") | Plain grids before the process | Use-case carousel cards after pricing (same as SaaS "One video. Four channels.") |
| Comparison + reasons (startup) | Reasons first, then the table; two "Get a price in 24h" buttons | Table first, then reason cards, one button after the last block (same as SaaS) |
| Closing (startup, page-scoped edit) | "Get a Free Quote" / "View Pricing" + badges "3–4 week turnaround · 1,000+ videos delivered · 5.0 client rating · 50+ industries served · Full commercial rights" | Slim closing: heading, intro, form (as SaaS) |
| Closing (healthcare, page-scoped edit) | "Tell Us What You Need" / "See Pricing" + 4 ticks + "What to include in your brief" card (H3 "The more clinical context you share, the better our first draft.", 5 ticks, "Start the Brief") + "What happens next" (3 ticks) | Slim closing (approved-diffs: H3 removed) |
Order now on every live page: hero → trust → work → what → process → pricing → use cases → comparison → reasons → reviews → FAQ → related → closing.

## No em dashes + healthcare section design · 2026-11-18 · owner brief
| Field | Before | After |
|---|---|---|
| Em dashes (all live-content pages, copy + structured data) | e.g. "…onboarding flows — all in 3 to 4 weeks"; table "No — works from brief"; SaaS FAQ answers from the schema | "A — B" → "A, B" in the shared edit pipeline (punctuation only). 0 em dashes on SaaS, startup, healthcare and the explainer hub |
| Healthcare "Clinical clarity. Without compromise." | Plain check list + basic feature grid | Checks as lemon pills; six features as reason-style cards (24px titles, 17px body, 6 lines + "Read more", "Show 3 more" on mobile) |
| Healthcare "What is a healthcare explainer video?" | Format cards grid, then prose | SaaS "What is" layout: prose in the main column, "Four healthcare explainer video formats" in a sticky ink aside card |
Both layouts are shared rules (short feature lists ≤5 items → ink aside; longer → reason cards; short ticks → pills).

## / (homepage) · 2026-11-19 · owner brief (white space under "The making of your film")
| Field | Before | After |
|---|---|---|
| Pinned "making of" stage (desktop) | Stage always a full screen tall (h-screen); on tall screens a large white band under Scene 04 before the reviews | Stage is as tall as its content, pinned under the header while a 60vh spacer scrolls past; the next section follows directly (gap 0px at the end of the pin at 1440×900 and 1464×1507). Same four scenes and progress bar; mobile/reduced-motion layout unchanged |

## Locked designs: testimonials + process · 2026-11-19 · owner brief
| Field | Before | After |
|---|---|---|
| Testimonials (homepage, /explainer-video-production/, every live page) | Homepage section inline; explainer page carousel only; live pages own ink carousel | One component `components/reviews/ReviewsSection.tsx` = the homepage design (H2 + rating, one review pulled out large with the Larry N' Leonard project card when Angelo C. is present, others in the 3-up carousel). Homepage text and order unchanged; explainer page now leads with Angelo C. like the homepage; live pages keep their own heading, eyebrow, rating line and verbatim reviews |
| Healthcare reviews | Avatar initials "LK", "JM", "DP" | Removed (decorative, page-scoped edit); review text unchanged |
| Process (every page) | Live pages: 16px step text | Locked explainer-page card style: 23px title, 17px muted text, week chip; live tag chips kept at the card bottom |
Locked designs recorded in docs/TEMPLATE.md ("Locked designs") and in project memory.

## No Upwork mentions · 2026-11-19 · owner brief
| Page | Before | After |
|---|---|---|
| /startup-explainer-video/ reviews | "5.0 from 8 verified client reviews on Upwork"; 8× "Upwork · Verified client review"; "“This was by far my best experience on Upwork. Communicative…"; "Reviews copied from our Upwork contracts." | "5.0 from 8 verified client reviews"; "Verified client review"; "“This was by far my best experience. Communicative…" (homepage wording); "Reviews copied from our client contracts." |
| Homepage, explainer, SaaS, healthcare | – | 0 mentions (checked in the built HTML) |
Not changed (listed for the owner): generic freelancer-market mentions on /animation-video-cost/, /anime-pilot-production-studio/, /2d-animation-cost/, /explainer-video-cost-usa/, /explainer-video-cost-australia/, /how-much-does-an-explainer-video-really-cost-in-2026/, /how-much-does-anime-animation-cost/, /vtuber-animation-cost/ (e.g. "freelancers on Fiverr or Upwork"). Rule for the rollout: remove Upwork as a review source on every page.

## Reviews on every page · 2026-11-19 · owner brief (item 1 approved)
| Page | Before | After |
|---|---|---|
| /saas-explainer-video/, /corporate-explainer-video/, /real-estate-explainer-video/ | No review section | Homepage review set (HomeReviews) before the FAQ |
| /startup-explainer-video/ | Its own 8 reviews (same people as the homepage, with dates/projects/"Verified client review"), rating "5.0 from 8 verified client reviews" | Homepage review set; live heading "What clients say after we deliver." and eyebrow kept; rating line "5.0 Google reviews" |
| /healthcare-explainer-video/, /fintech-explainer-video/ | Lauren K. ("studios in LA that charged four times more…"), James M. ("Conversions went up 34% in the first month."), Daniel P.; stats 4.9/5 Average Rating · 98% On-Time Delivery · 500+ Videos Produced · 85% Client Return Rate | Homepage review set; live heading "What clients say about working with us." and eyebrow kept. Unverified stats and the three page-only reviews removed |
| Homepage, /explainer-video-production/ | Homepage set | Unchanged (same component, identical output) |

## No Fiverr / Upwork mentions · 2026-11-19 · owner brief (item 2 approved) · content/edits.json
| Page | Before | After |
|---|---|---|
| /animation-video-cost/ | Table row "Freelance platforms (Fiverr etc.)"; schema answer "Freelancers on Fiverr or Upwork are the next tier" | "Freelance platforms"; "Freelancers are the next tier" |
| /anime-pilot-production-studio/ | "Upwork freelancers offer individual production skills…" | "Freelancers offer individual production skills…" |
| /2d-animation-cost/ | "Freelancer (platforms like Fiverr, Upwork)" | "Freelancer (freelance platforms)" |
| /explainer-video-cost-usa/ | "Upwork and Fiverr animators." | "Freelance animators." |
| /explainer-video-cost-australia/ | "Upwork and Airtasker animators."; "offshore Fiverr-level studios" | "Airtasker and other freelance animators." (Airtasker kept, outside the brief); "offshore budget studios" |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | "Fiverr templates"; "Upwork and Fiverr animators."; schema "freelancers on Fiverr or Upwork ($500-2,000)" | "cheap templates"; "Freelance animators."; "freelancers ($500-2,000)" |
| /how-much-does-anime-animation-cost/ | H3 "Freelancers on Fiverr and Upwork ($200 to $1,500)"; "cost on platforms like Fiverr starts at" | H3 "Freelancers ($200 to $1,500)" (approved-diffs); "cost starts at" |
| /vtuber-animation-cost/ | "quote Fiverr prices"; table "Fiverr freelancer"; schema "freelance rates on Fiverr and Upwork start lower" | "quote freelancer prices"; "Freelancer"; "freelance rates start lower" |

## Startup + healthcare sign-off · 2026-11-19 · owner brief
| Field | Before | After |
|---|---|---|
| /startup-explainer-video/ title, og/twitter title, schema name/headline | "Startup Explainer Video Production in 14 Days" | "Startup Explainer Video Production in 3–4 Weeks" |
| /startup-explainer-video/ meta description | "…Pricing upfront. 14 days." | "…Pricing upfront. 3 to 4 weeks." (same wording as the approved schema edit) |
| /healthcare-explainer-video/ meta description | "…14-day delivery. Published pricing." | "…3 to 4 week delivery. Published pricing." |
| /startup-explainer-video/ FAQ "How much does a startup explainer video cost?" | "Seed-stage packages with custom character design start at $3,500 for up to 120 seconds. Enterprise packages for Series A companies with source files start at $7,000." | "The Launch plan starts at $2,500 for one 60-second explainer. The Growth plan starts at $5,000." (pricing.json, explainer category) |
| Warner Bros / Disney claim | – | Not changed: the brief left keep/remove open |

## Batch 1: fintech, corporate, real estate on the live template · 2026-11-19
Same design as SaaS (locked hero, trust band, work rows, process carousel, pricing card, use-case carousels, table then reasons, homepage reviews, two-column FAQ, slim closing). Every claim fix below is an approved pattern; all page-scoped edits are in `content/services/<slug>.json` (head fixes in `content/edits.json`).

**/fintech-explainer-video/** (pricing category regulated: $2,950 / $4,450)
| Field | Before | After |
|---|---|---|
| Title / H1 | unchanged | unchanged |
| Meta description, schema descriptions | "…fixed pricing, 14-day delivery." / "…understandable. 14-day delivery." | "3 to 4 week delivery" |
| Hero | Lead "…14-day delivery." + stat row "500+ Videos Produced · 14 days Standard Delivery · 50+ Brands Served · Published Pricing. No Surprises." | Lead "…3 to 4 week delivery."; stat row removed (clean hero) |
| Process | H2 "From brief to delivery in 14 days."; Day 1/3/6/10/14; "Two rounds of revisions included."; step 05 "16:9 web master, 1:1 and 9:16 social cuts, MP4 for web, ProRes master for broadcast." | H2 "…in 3 to 4 weeks." (approved-diffs); Week 1/1/2/3/4; "Up to 3 rounds of revisions per stage included."; "…MP4 for web and ProRes master for broadcast, plus 1:1 and 9:16 social cuts on the Growth plan." |
| Features | "14-Day Delivery"; "14-Day Standard Delivery … in 14 days. Script on Day 3, storyboard on Day 6, animation on Day 10, final cut on Day 14."; "All Formats Included … 1:1 and 9:16 for social … Social ad cuts … included as standard, not as extras."; "Over 500 animated videos" | "3–4 Week Delivery"; "3–4 Week Standard Delivery … in 3 to 4 weeks. Script in week 1, storyboard in week 2, animation in week 3, final cut in week 4."; "…1:1 and 9:16 for social come with the Growth plan. Social ad cuts … come with the Growth plan."; "Over 1,000 animated videos" |
| Body / FAQ (+ schema) | "deliver the finished video in 14 days"; "final delivery in 14 days"; "Paid Social Ad … 1:1 and 9:16 formats included."; FAQ "timeline is 14 days … Script on Day 3…Day 14." | "3 to 4 weeks"; "…1:1 and 9:16 formats on the Growth plan."; "3 to 4 weeks … Script in week 1 … final delivery in week 4." |
| Reviews | Lauren K. / James M. / Daniel P. + 4.9 · 98% · 500+ · 85% stats | Homepage review set |
| Closing | Two buttons, 4 ticks (incl. "14-day standard delivery"), "What to include in your brief" card (H3 "The more product detail you share, the clearer our first draft.") | Slim closing (approved-diffs H3) |

**/corporate-explainer-video/** (pricing category explainer: $2,500 / $5,000)
| Field | Before | After |
|---|---|---|
| Hero | Scoping-form card (H3 "Get a scoping call", "Brief received" success state) + "1,000+ videos · 10+ years" | Removed (clean hero; the form is in the closing). approved-diffs for both H3s |
| Style marquee (s1) | Image marquee with tiles "1000+ Videos Delivered · 5 Stars Flawless Google rating · ✓ Verified Studio 100% Client Satisfaction · 50+ Industries · 10yrs+ · Our Promise Every style, beautifully." and TV-show stills | Decoration only (faint, lazy, in the closing); tiles not shown (100% Client Satisfaction is unverified; verified stats are in the trust band); blocked TV-show stills never render |
| "Get in touch →" ticker (s2) | 8 repeated links | Decoration (dropped; /contact/ is linked elsewhere) |
| "Why companies choose…" | Live page carries the section twice (desktop + mobile copy) | Shown once |
| Process | "Stage 01–06" cards | Locked process carousel (6 stages; Style frames reuses the storyboard illustration) |
| "Masters and source files handed over." | – | "Masters handed over; source files on request for an additional fee." |
| Closing | Two buttons, 3 ticks, "Related:" line (5 links) | Slim closing; related links in the Related section |
| Reviews | None | Homepage review set |

**/real-estate-explainer-video/** (pricing category explainer: $2,500 / $5,000)
| Field | Before | After |
|---|---|---|
| Title, twitter:title, schema name/headline | "Real Estate Explainer Video \| Proven 14-Day Delivery" | "…\| Proven 3–4 Week Delivery" (same accuracy fix as startup) |
| Meta description, schema | "…No quote wall. 14 business days." / "…delivered in 14 days." | "3 to 4 weeks" |
| Hero eyebrow (+ og:description) | "Real Estate Explainer Video · Since 2014 · 1,000+ Videos Delivered" | "· 10+ Years ·" |
| Hero | "Delivered in 14 days." + stats "403% more inquiries (Wistia / NAR) · 86% higher conversion (HubSpot 2025) · 20% faster sale (NAR 2025) · 14 business days" | "Delivered in 3 to 4 weeks."; stat row removed (clean hero; third-party stats held) |
| Expertise tiles | "2014 … Founded in New York in 2014, Magic Motion Studio has spent over a decade…"; "14 Business days … Our 14-day production timeline … Day 3 … Day 6 … Day 14."; "3 Social formats … three aspect ratios … at no additional cost. … on Day 14." | "10+ … Magic Motion Studio has spent over a decade…"; "3–4 Weeks … 3 to 4 week … week 1 … week 2 … week 4."; "16:9 … On the Growth plan it also comes in 1:1 … and 9:16 …, delivered together in week 4." |
| Process | H2 "…in 14 days."; "Four milestones, 14 days"; Day 1 to 2 / 3 to 5 / 6 to 12 / Day 14; "…final delivery in MP4 (16:9, 1:1, and 9:16 formats), and 100% ownership of all files on delivery. Nothing is charged separately."; "All source files included." | H2 "…in 3 to 4 weeks." (approved-diffs); "3 to 4 weeks"; Week 1 / Week 1 / Week 2 to 3 / Week 4; "…(16:9, plus 1:1 and 9:16 on the Growth plan), and full ownership of the final video once paid. Source files are available on request for an additional fee."; "Source files on request for an additional fee." |
| FAQ (+ schema) | "starts at $1,500"; "14 business days … Day 3 … Day 14"; "includes social format exports: 16:9 …, 1:1 …, and 9:16 …" | "$2,500" (pricing.json; the schema already said $2,500); "3 to 4 weeks … week 1 … week 4"; "16:9 master …; the Growth plan adds 1:1 … and 9:16 …" |
| Closing | 5 ticks (incl. "14-day delivery", "100% file ownership on delivery") + live form card | Slim closing |
| Reviews | None | Homepage review set |
Not changed, for the owner: the sourced stat tiles and sentence in "What is a real estate explainer video" (403% / 86% / 20% / 85%, Wistia, NAR, HubSpot, Google); "Rush timelines can be discussed" (FAQ); "across 30+ countries"; schema foundingDate 2014.
Template changes (shared): FAQ from H3 question cards; process from "Day 1 to 2" labels and "Stage 01" + H3 steps; span eyebrows; blocked and duplicate decor images filtered; review set added where a page has none. Site-wide rendered-text diff: only the 14 pages above changed.

## Batch 1 fixes: owner plan rules · 2026-11-20 · docs/REVAMP-PLAN.md
| Page | Before | After |
|---|---|---|
| content/pricing.json (pricing cards, quiz, Offer schema on pages using these categories) | SaaS $2,500 / $3,450; fintech/healthcare/government $2,950 / $4,450 | One explainer price: Launch $2,500 / Growth $5,000 (explainer, SaaS, fintech/healthcare/government). 2D character animation ($2,950 / $4,450) and motion graphics ($2,500 / $3,450) unchanged, for the owner |
| /saas-explainer-video/, /healthcare-explainer-video/, /fintech-explainer-video/ pricing card | $3,450 · $2,950 / $4,450 · $2,950 / $4,450 | $2,500 / $5,000 |
| /healthcare-explainer-video/, /fintech-explainer-video/ reviews | Homepage set only | Homepage set plus the page's confirmed review: James M., Founder, Series A SaaS, "Magic Motion Studio delivered something our entire sales team now uses on every demo call. Conversions went up 34% in the first month." (content/reviews-confirmed.json). Lauren K. and Daniel P. held until confirmed |
| / (homepage) | "…without cutting corners on quality. Rush delivery is available for hard-deadline campaigns."; FAQ schema "…Rush delivery options are available for campaigns with hard deadlines."; VideoObject descriptions "…delivered in 14 days from $1,500." / "Packages from $1,500 with 14-day turnaround." / "Packages from $1,500." | Rush sentences removed; "…delivered in 3 to 4 weeks from $2,500." / "Packages from $2,500 with a 3 to 4 week turnaround." / "Packages from $2,500." |
| /startup-explainer-video/ | "…Toon Boom Harmony and After Effects — the same pipeline used by Warner Bros and Disney."; FAQ (+ schema) "Rush 7-day delivery is available on request." | "…Toon Boom Harmony and After Effects."; rush sentence removed |
| /healthcare-explainer-video/ | "Rush timelines are available on request." | Removed |
| /real-estate-explainer-video/ | FAQ "Rush timelines can be discussed for time-sensitive campaign launches." (schema: "…if your launch or campaign date requires faster delivery.") | Removed |
| /explainer-video-pricing/ | "…Toon Boom Harmony and After Effects — the same pipeline used by Warner Bros and Disney."; "Produced in Toon Boom Harmony, the same package used by Netflix, Disney, Cartoon Network and Nickelodeon." | "…Toon Boom Harmony and After Effects."; "Produced in Toon Boom Harmony." |
| /explainer-video-cost-australia/ | "Airtasker and other freelance animators." (2026-11-19) | "Freelance animators." |
Kept, per the plan: "30+ countries"; SaaS "The 3 to 4 week timeline is not a rush option…" (states there is no rush option); fintech/real estate "no … guaranteed returns" / "without financial guarantees" (compliance wording, not a promise).

## Batch 2: portfolio and case studies · 2026-11-20 · docs/REVAMP-PLAN.md Phase 1.2
Live check before building (scripts/live-check.ts → baseline/live-check.json): all 9 URLs unchanged on WordPress since the import (same modified time, title, meta, H1; same body words). Homepage, explainer page, pricing page and the six rebuilt service pages: rendered markup identical before/after (checked).

| Page | Before | After |
|---|---|---|
| /animation-portfolio/ | Old grid design; live intro + stat row as text; videos as a YouTube-thumbnail grid | Locked design: clean hero (eyebrow "Our Work", H1, live lead, "Get a price in 24h", live link "Our Case Studies →"; stat row "1,000+ · 10+ · 50+ Industries served · 5 ★ Average client rating" removed per the clean-hero rule, content/edits.json), trust band, one filterable grid of 28 films and clips, slim closing "Let's make yours." with the homepage form. "Get in touch →" ticker dropped (decoration) |
| Portfolio grid content | 9 case studies + Lobee | + LLC Booster, Dolan, 8 Enter Tech episodes, the BitBrawl animatic, 8 anime clips (no client names), the 3D reel (YouTube S6VMDkNB4bI) |
| /case-studies/ | Live cards as plain text over the old grid | Locked design: clean hero (live eyebrow + lead), trust band, the live cards (same category, title, text, "View Case Study", images, links) on the ink stage, slim closing "Start a similar project." |
| Case-study template (/bitbrawl/, /bee-bot-…/, /bitzer-ag-…/, /educational-animation-series/, /larry-n-leonard-…/, /homes-by-westbay-…/, /dolan-…/, /work/*) | Light header, film below | Ink hero with breadcrumb, eyebrow, H1, summary, "Get a price in 24h" and the film beside it; slim closing with the homepage form after "More work". Live copy unchanged (embedded players and images now load lazily) |
| /educational-animation-series/ | One episode | "The series 8 episodes": Introduction, AI, Coding, Cybersecurity, Data Analytics, Game Design, Software Development, UX Design (7 s previews until the YouTube IDs arrive) |
| /bitbrawl/ | Final film only | "From animatic to final": animatic (preview) + final film |
| /larry-n-leonard-…/ | Character designs + backgrounds | + "Character turnarounds": Larry, Leonard, Erica, Ms. Gilfy, Rodrigo, Leroy the spider, Tommy the hamster, size lineup. Pitch-deck pages held for the owner (creator's name and story text; the live page already shows them) |
| /dolan-christmas-animation/ | 301 → /2d-animation-studio/ (owner D-4) | 200, published (owner plan 2026-11-20), same head as live (indexed). Redirect removed (content/redirects.json, build-redirects.ts); Meme4_ and dolan-final unblocked (they are the Dolan film and animatic, re-encoded at the same /wp-content/uploads/ URLs); `notFeatured`: never auto-shown on service, city or home pages; share image stays the empty living room |
| /homes-by-westbay-…/ hero | 1024 px PNG poster | webp hero poster (`video.heroPoster`); the work rows on service pages keep their poster |

## Owner decisions on batch 2 · 2026-11-20
| Item | Decision / change |
|---|---|
| Price naming (generic pages: 2D studio, 26 city pages, 16 explainer city pages, pricing page category switcher) | Hero line "From $2,950" → "2D character animation from $2,950" ("Explainer video from $2,500" on explainer pages); category cards "Launch" → "2D character animation, Launch" etc. Prices unchanged: one-price rule = explainer Launch/Growth only |
| Lauren K., Daniel P. | Brief left blank: still hidden until confirmed |
| Larry pitch-deck pages | Stay on the Larry case study exactly as live; not in the portfolio gallery (no change needed) |
| Larry card credit "created for director Michael Lovasco" | Brief left blank: unchanged (live wording) |
| Portfolio headings, case-study headings, anime clip titles | Approved; none of them makes a claim |
| Pricing page studio list (Netflix, Cartoon Network, Nickelodeon) | Stays removed |
| Em-dash rule fix (lib/service.ts) | The 2026-11-18 clean-up also removed real commas next to tags; now only text that had an em dash changes. Restored live commas on /saas-explainer-video/ and /real-estate-explainer-video/ (e.g. "…a quote wall, and shows you a…", ", according to Wistia research…") |

## Batch 3: /3d-animation/ and /motion-graphics-services/ · 2026-11-20
Live check first: both unchanged on WordPress since the import.

**/3d-animation/** (custom quote: no price card, no price quiz; "Get a price in 24h" opens the quote form)
| Field | Before | After |
|---|---|---|
| Hero | Lead "…with full commercial rights and source files included."; stat row "1,000+ Videos delivered · 10+ Years in production · 50+ Industries served · 100% In-house 3D team"; reel video | "…with full commercial rights; source files on request for an additional fee."; stat row removed (clean hero); work wall of 10 stills from the 3D reel (frame with another company's slate/logo excluded) |
| Trust band | – | Shared heading; no explainer label, no explainer price summary, no "3–4 weeks" stat (custom quote) |
| "Studio expertise. Indie speed." | Card "Your happiness, our guarantee. We review at every stage … will not finalise the video until every detail meets your approval."; "Full file ownership: Rendered files plus models, rigs and scene files transfer to you on final payment. No licensing fees, ever." | Guarantee card removed; "Rendered files transfer to you on final payment; models, rigs and scene files are available on request for an additional fee. No ongoing fees for your final video. Third-party licences (music, stock and fonts) are included in your quote or invoiced separately." (approved pricing-page wording) |
| FAQ "Do I own the 3D animation and the source files?" (+ schema) | "…source files … are available so your animation can be extended…" | "…are available on request for an additional fee, so your animation can be extended…" |
| Pipeline | 8 stages as text | Locked process carousel; 5 new 3D illustrations (character design, modelling, texturing, rigging, lighting) + 3 existing |
| Closing | Two buttons + 4 ticks ("Source files included", "Full commercial rights"…) | Slim closing |
| Reviews | None | Homepage review set |

**/motion-graphics-services/** (motion graphics prices unchanged: $2,500 / $3,450)
| Field | Before | After |
|---|---|---|
| Pricing card (added) | – | "Motion graphics video cost": tabs Launch / Growth, card line "Motion graphics, Launch" / "Motion graphics, Growth"; plan wording from the explainer plans with "explainer" → "motion graphics video" (content/pricing.json, for approval) |
| Hero | Stat row "500+ Videos Produced · 10+ Years · 50+ Brands Served · 4 styles" | Removed (clean hero) |
| "All-Format Delivery" | "Every project is delivered in 16:9, 1:1, 9:16, and subtitled versions as standard." | "Every project is delivered in 16:9 and subtitled versions as standard; 1:1 and 9:16 come with the Growth plan." |
| Formats: Social Ad | "…15 to 30 second cut. 1:1 and 9:16." | "…1:1 and 9:16 on the Growth plan." |
| Process step 5 | "MP4 in 16:9, 1:1, and 9:16." | "MP4 in 16:9, plus 1:1 and 9:16 on the Growth plan." |
| Reviews | Lauren K. / James M. / Daniel P. + 4.9 · 98% · 500+ · 85% | Homepage set + James M. (confirmed); others held |
| Closing | Two buttons, 4 ticks ("…since 2014", "all formats included"), brief card (H3 "The more detail you share, the better our response."), next-steps | Slim closing (approved-diffs H3) |
| Trust band | – | "Motion graphics for brands and SaaS teams." (for approval); no explainer label or summary |
Template additions (shared, rebuilt pages' markup unchanged): custom-quote mode, "01 · phase · title" and "Phase 1 of 5" process steps, in-card lists as chips, links beside a card grid, block anchor ids, trust label/summary override, plan label + short tab.

## Batch 3 decisions · 2026-11-20 · owner brief
| Item | Before | After |
|---|---|---|
| /motion-graphics-services/ meta description, og/twitter description, schema description | "…Script, voiceover, animation and every social format, delivered in 3 to 4 weeks. Free quote in 24 hours." | "…Script, voiceover and animation delivered in 3 to 4 weeks, with social formats on the Growth plan. Free quote in 24 hours." (also shows in the Related cards on /3d-animation/ and /corporate-explainer-video/) |
| Motion group labels "What we bring to every project", "Animation styles we produce" | Plain lines under the cards | Template subheadings above their card grid / style tiles (shared rule: a short label line right before a card grid or tile group; no other page affected) |
| Motion plan wording, "No outsourced sequences" (3D), motion FAQ "5 to 7 days" | – | Brief left the choices blank: kept as they are |

## Batch 4: the six anime style pages on the live template · 2026-11-20 · docs/REVAMP-PLAN.md Phase 1.4
Live check first: all six unchanged on WordPress since the import. /frame-by-frame-anime-animation/ (the seventh anime style page) is a top-traffic page and stays for the design-only step 7.
Custom quote (no price card, no price quiz; "Get a price in 24h" opens the form). Same design as the other service pages: clean hero with an anime wall, trust band, the live "Watch our anime animation studio work" films as a video grid, process carousel, use cases, comparison/reasons, homepage reviews, FAQ, related, slim closing. The style marquee (stat tiles incl. "100% Client Satisfaction"; TV-show stills blocked) is decoration, as on corporate.

**/anime-trailer-production/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| no rush wording | "Rush delivery available for crowdfunding launch dates and convention deadlines." | (removed) |
| no rush wording | "Rush delivery is available for fixed launch dates, crowdfunding campaigns, and convention deadlines." | (removed) |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start your anime trailer production? Written quote within 24 hours. No calls required. Full IP transfer on delivery. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View Anime Portfolio" | (removed) |

**/anime-pilot-production-studio/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| source files on request for an additional fee | "the series, the characters, the world, the animation, and all source files." | "the series, the characters, the world and the animation. Source files are available on request for an additional fee." |
| up to 3 revision rounds per stage | "Two rounds of storyboard revisions are included" | "Up to 3 rounds of storyboard revisions are included" |
| no rush wording | "Rush delivery available for campaign launch and convention deadlines." | (removed) |
| no rush wording | "Rush timelines are available for campaigns with fixed launch dates." | (removed) |
| no rush wording | "Rush timelines are available for fixed crowdfunding launch dates and convention deadlines." | (removed) |
| no named competitors | "Austin Visuals is a commercial animation studio serving broadcast, corporate, and government clients:" | "Some are commercial animation studios serving broadcast, corporate, and government clients:" |
| no named competitors | "Pixune Studios is a Poland-based studio producing 3D animation, kids animation, game art, and 2D anime under the same roof:" | "Others produce 3D animation, kids animation, game art, and 2D anime under the same roof:" |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start your anime pilot production? Written quote within 24 hours. No calls required. Full IP on delivery. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View All Anime Services" | (removed) |

**/anime-opening-animation-studio/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| source files on request for an additional fee | "composited video, and working source files." | "and composited video. Working source files are available on request for an additional fee." |
| no rush wording | "Rush delivery available for fixed launch dates and convention deadlines." | (removed) |
| no rush wording | "Rush delivery is available for fixed launch or convention deadlines." | (removed) |
| no rush wording | "Rush timelines are available for fixed release dates, album drops, and tour announcement windows." | (removed) |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start production on your anime opening? Written quote within 24 hours. No calls. Full IP transfer on delivery. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View Anime Portfolio" | (removed) |

**/manga-animation-studio/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| up to 3 revision rounds per stage | "Two rounds of storyboard revisions are included" | "Up to 3 rounds of storyboard revisions are included" |
| no rush wording | "Rush timelines are available for fixed volume release dates, crowdfunding launch dates, and convention deadlines." | (removed) |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start your manga animation studio project? Written quote within 24 hours. No calls required. Both tracks available. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View All Anime Services" | (removed) |

**/anime-music-video-production/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| source files on request for an additional fee | "composited video, and working source files." | "and composited video. Working source files are available on request for an additional fee." |
| up to 3 revision rounds per stage | "Two rounds of storyboard revisions are included" | "Up to 3 rounds of storyboard revisions are included" |
| no rush wording | "Rush delivery available for fixed release dates." | (removed) |
| no rush wording | "Rush timelines are available for fixed release dates and album drop windows — contact the studio with your release date and the format you need, and a written quote will be returned within 24 hours." | (removed) |
| no rush wording | "Rush timelines are available for fixed release dates, album drops, and tour announcement windows." | (removed) |
| no named competitors | "Pixune Studios is a Poland-based animation studio that lists animated music videos among its services alongside" | "Some animation studios list animated music videos among their services alongside" |
| no named competitors | "Advids is a video production agency that outsources animation projects to third-party studios — it does not operate an in-house animation pipeline and cannot" | "Some video production agencies outsource animation projects to third-party studios; they do not operate an in-house animation pipeline and cannot" |
| no named competitors | "Anideos is a commercial animation studio serving brand, corporate, and marketing clients — anime music video production is a service category" | "Other commercial animation studios serve brand, corporate, and marketing clients; anime music video production is a service category" |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start your anime music video production? Written quote within 24 hours. No calls required. Full IP on delivery. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View All Anime Services" | (removed) |

**/anime-style-marketing-video/**
| Rule | Before | After |
|---|---|---|
| source files on request for an additional fee | "are transferred on request." | "are available on request for an additional fee." |
| no rush wording | "Rush delivery available for fixed campaign and convention deadlines." | (removed) |
| no rush wording | "Rush delivery is available for fixed campaign launch dates and convention deadlines." | (removed) |
| no named competitors | "Richter Studios in Highland Park, Hatch Studios, Ajax Creative, and Calabash Animation (founded 1985) all produce commercial and corporate animation across multiple styles. Anime appears in none of their portfolios." | "Many of them produce commercial and corporate animation across multiple styles, and anime appears in none of their portfolios." |
| no named competitors | "CATACI is a Japan-based broker connecting global brands with Japanese illustrators; it does not operate its own frame-by-frame animation pipeline." | "Some are brokers connecting global brands with illustrators, without their own frame-by-frame animation pipeline." |
| no named competitors | "Pixune Studios is a Poland-based studio producing 3D animation, kids animation, game art, and anime-style video under one roof, with anime being one menu option among many." | "Others produce 3D animation, kids animation, game art, and anime-style video under one roof, with anime being one menu option among many." |
| no named competitors | "Advids, Vidico, and Superside produce animated marketing videos in any style a client requests," | "Many agencies produce animated marketing videos in any style a client requests," |
| Owner 2026-11-18: repeated call to action removed (the process ends with "Get a price in 24h") | "Ready to start your anime style marketing video? Written quote within 24 hours. No calls required. Full IP transfer on delivery. Get a Free Quote" | (removed) |
| Owner 2026-11-18: same design as SaaS: slim closing (heading, intro, form) | "Get a Free Quote View All Anime Services" | (removed) |

Kept as live (named sources about other companies, not claims about Magic Motion Studio): Under the Dog Kickstarter figures, ASOS × D'ART Shtajio, Variety / Billboard / ANN figures, Warner Bros. × WEBTOON adaptation example, platform names (Netflix, Crunchyroll, Kickstarter). The video grid keeps the live films, including Sweden Rock Festival 2025 and Patchy (already published on these pages).
Template additions (shared; rebuilt pages' markup unchanged): video section, anime process steps (number + H3 + day label + note, "Stage N:" titles, track headers as chips), div-accordion FAQs, format cards and case-study cards without H3s, card credit/footer/result lines, stat citations and fact rows, numbered <ul> lists, span-marker ticks outside cards, comparison sections now show card chips/notes/stats/features/ticks, table row labels, link-only lines as link chips, long words in stat tiles wrap, review sections need real reviewer names, and a build guard: an explicit section order must place every live section (corporate: duplicate section listed in `skip`).

## Batch 5a: blog pilot (8 posts on the new template, 2 held) · 2026-11-21 · docs/REVAMP-PLAN.md Phase 1 step 5
New post template (components/post/PostTemplate.tsx): ink hero (breadcrumb, category, H1, author, published/updated dates, read time), every live section in the service-page type (sections with cards/stats/tiles via the section library, narrative sections and any section with images or video as prose), the post's FAQ in the service FAQ design, related reading (4 posts), one closing call to action with the form and the related service. The old inline "Need an explainer video?" box at 40% of the post is gone (one call to action only). Posts: /what-software-do-anime-studios-use/, /2d-animation-styles/, /how-long-does-2d-animation-take/, /best-explainer-video-examples-2026/, /toon-boom-harmony-vs-clip-studio-paint/, /what-is-frame-by-frame-animation/, /what-is-anime-animation/, /best-anime-animation-studios-usa/, /2d-animation-vs-motion-graphics/, /2d-animation-cost/.
House style on these posts: no em dashes in visible text ("A — B" → "A, B"; alt text, titles and meta untouched); FAQPage kept only where the live post has one, listing the visible questions.

| Page | Rule | Before | After |
|---|---|---|---|
| /2d-animation-styles/ | no "14 days": 3–4 weeks (stat tile) | "14 days standard delivery at Magic Motion Studio" | "3–4 weeks standard delivery at Magic Motion Studio" |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks | "explainer videos delivered in 14 business days." | "explainer videos delivered in 3 to 4 weeks." |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks (H3) | "Need a 60-second video in 14 business days?" | "Need a 60-second video in 3 to 4 weeks?" |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks | "and 14 business days at Magic Motion Studio." | "and 3 to 4 weeks at Magic Motion Studio." |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks | "MMS delivery 14 business days" | "MMS delivery 3–4 weeks" |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks | "At Magic Motion Studio, 60-second 2D animations are delivered in 14 business days." | "At Magic Motion Studio, 60-second 2D animations are delivered in 3 to 4 weeks." |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks (body + FAQ schema) | "Magic Motion Studio delivers 60-second 2D animations in 14 business days" | "Magic Motion Studio delivers 60-second 2D animations in 3 to 4 weeks" |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks | "Magic Motion Studio's standard delivery for 60-second animations is 14 business days." | "Magic Motion Studio's standard delivery for 60-second animations is 3 to 4 weeks." |
| /how-long-does-2d-animation-take/ | no "14 days": 3–4 weeks (FAQ schema) | "Magic Motion Studio's standard delivery is 14 business days for 60-second animations." | "Magic Motion Studio's standard delivery is 3 to 4 weeks for 60-second animations." |
| /best-explainer-video-examples-2026/ | no "14 days": 3–4 weeks | "Script, storyboard, and finished animation in 14 days." | "Script, storyboard, and finished animation in 3 to 4 weeks." |
| /best-explainer-video-examples-2026/ | explainer price Launch $2,500, named; 3–4 weeks | "Packages from $1,500. Delivered in 14 days." | "Explainer packages from $2,500. Delivered in 3 to 4 weeks." |
| /2d-animation-vs-motion-graphics/ | no "14 days": 3–4 weeks | "Magic Motion Studio delivers both styles in 14 days from brief to delivery, with no rush fee." | "Magic Motion Studio delivers both styles in 3 to 4 weeks from brief to delivery, with no rush fee." |
| /2d-animation-vs-motion-graphics/ | no "14 days": 3–4 weeks (body + FAQ schema) | "Magic Motion Studio delivers both styles in 14 business days from approved brief to final delivery" | "Magic Motion Studio delivers both styles in 3 to 4 weeks from approved brief to final delivery" |
| /2d-animation-vs-motion-graphics/ | no "14 days": 3–4 weeks | "Published pricing, 14-day delivery, no discovery call required." | "Published pricing, 3–4 week delivery, no discovery call required." |

Already logged earlier and still applied: /2d-animation-cost/ "Freelancer (platforms like Fiverr, Upwork)" → "Freelancer (freelance platforms)" (2026-11-19).
Kept as written (industry context, not claims about Magic Motion Studio): Disney / Warner Bros. history and software-usage facts (frame-by-frame, Toon Boom, 2D styles posts), market price ranges, industry rush-fee education (2D cost post), "no rush fee" / "no rush surcharge" (states there is none), named studios in /best-anime-animation-studios-usa/ (a studio comparison list).
Template fixes found by the checks: em-dash rule now changes text between tags only (it was rewriting image alt text); sections with images/video render as prose (an infographic was being dropped); FAQ accordions with the question as button text and icon spans ("+"); paragraph-pair FAQs; content after a FAQ (call-to-action boxes) renders after it.
Held from the new template (Lighthouse 87–91, open question): /2d-animation-cost/, /2d-animation-vs-motion-graphics/. Their copy fixes above apply on their current template. On new-template posts every "Get a price" button opens the closing form (no quiz dialog); the first image gets smaller webp versions (public/blog-img/, scripts/post-images.py) with its original src and alt unchanged.

## Batch 5b: blog, 9 posts on the new template (1 held) · 2026-11-21 · docs/REVAMP-PLAN.md Phase 1 step 5
Posts: /how-much-does-an-anime-opening-cost/, /motion-graphics-for-social-media/, /how-to-get-a-vtuber-model-made/, /how-to-get-your-manga-animated/, /how-to-make-an-anime-pilot/, /how-long-should-an-explainer-video-be/, /anime-vs-cartoon-animation/, /anime-vs-2d-animation/, /how-to-write-an-explainer-video-script/. Same template and house style as batch 5a.

| Page | Rule | Before | After |
|---|---|---|---|
| /how-long-should-an-explainer-video-be/ | no "14 days": 3–4 weeks; explainer price Launch $2,500, named | "…and channel then deliver it in 14 days. Packages from $1,500." | "…and channel then deliver it in 3 to 4 weeks. Explainer packages from $2,500." |
| /how-long-should-an-explainer-video-be/ | no rush (as /startup-explainer-video/, 2026-11-19) | FAQ answer: "…sound design, and revision rounds. Rush 7-day delivery is available on some packages. See our…" | sentence removed (body + FAQ schema) |
| /how-to-write-an-explainer-video-script/ | no "14 days": 3–4 weeks (H2) | "Skip the Script and Get a Video in 14 Days" | "Skip the Script and Get a Video in 3 to 4 Weeks" |
| /how-to-write-an-explainer-video-script/ | no "14 days"; explainer price Launch $2,500, named | "…finished 2D animated video in as little as 14 days. Packages from $1,500." | "…finished 2D animated video in 3 to 4 weeks. Explainer packages from $2,500." |
| /how-to-write-an-explainer-video-script/ | explainer price Launch $2,500 (one 60-second explainer), named | "script development is included in all packages starting at $1,500 for a complete 60-second animated video." | "script development is included in all explainer packages, starting at $2,500 for a complete 60-second animated video." |

Kept as written (industry context, not claims about Magic Motion Studio): Disney, Pixar, DreamWorks, Studio Ghibli, Warner Bros. history (anime vs cartoon, anime vs 2D); Netflix and Crunchyroll acquisition facts and the Cannon Busters example (anime pilot); market price ranges (anime opening, VTuber); "Rushed or inaccurate douga…" and "Rushed timelines below 10 weeks are possible but typically require compromises…" (anime opening: describes the trade-off, offers no rush service); "Academy Award" (Spirited Away, a fact about the film).
Not changed, in open questions (docs/rollout-review.md, batch 5b): Fiverr as a VTuber platform; anime prices and "7 to 14 days" in the manga post; the explainer length table and "10 to 14 business days" FAQ; "10-18 business days" in the script post.
Template fix found by the checks: FAQ questions written as a plain text div followed by the answer paragraph (two posts) are now read as the FAQ (lib/liveSections.ts parseFaq, paragraph-pair branch; lib/postChunks.ts faqRemainder). Batches 1–4 unchanged.
Held from the new template: /motion-graphics-vs-animation/ (Lighthouse mobile 83–87 across 3 runs, same cause as the two held 5a posts). No copy edits on it.
Side effect of the logged edits: the blog card for /how-long-should-an-explainer-video-be/ on the homepage and /explainer-video-production/ shows "10 min read" instead of "11 min read" (read time is counted from the post's words; the rush sentence came out).

## Standing content rules (owner, 2026-11-21): apply to every later batch without asking
- R1. No rush offer anywhere. Deadlines go through the form ("Tell us your deadline on the form and we'll confirm what's possible").
- R2. Our own timelines: explainers 3–4 weeks. Anime / manga / 3D are custom quote: "timeline confirmed in your quote". Never state day counts as our delivery.
- R3. Market figures (industry prices, industry timelines) may stay ONLY if the sentence or table clearly frames them as the market ("Typical market range…", "Some studios offer…"). If it reads as our offer, apply our pricing/timeline rules.
- R4. Never claim we're faster than fast-track.
- R5. Our prices: only the approved ones, each naming its service. Anime, manga and 3D prices: none shown, custom quote only.
- R6. Marketplaces (Fiverr/Upwork/Airtasker) never named; use "freelance marketplaces". Other studios may be named only in industry/list content, never in sales copy.
- R7 (owner, 2026-11-22). When a post states prices or timelines for anime/manga work, keep them only as estimates: label them "estimated" and add "your exact price/timeline is confirmed in your quote." This replaces R5 for blog posts (and R2's anime/manga part); service pages stay custom quote with no prices. Rush offers still go under R1; 3D prices stay under R5.
- R8 (owner, 2026-11-22, city pages, revised the same day). Local presence: never add or strengthen a claim of a physical office, address, local team or local phone number. Live wording stays as it is. The Woodhaven, Queens studio in New York is a confirmed real location, so its address, postcode, hours and travel time stay exactly as live. For every other city, list any address, hours or "based in" claim under Open questions and change nothing.
- R9 (owner, 2026-11-22, city pages). No new local content: no invented local clients, stats, landmarks or testimonials. Every live word stays; R1-R7 apply as usual.
- R10 (owner, 2026-11-22, city pages). Schema: keep the live LocalBusiness/Service schema exactly. Never add address, geo or areaServed beyond what live has. Log any schema node that carries an address.
- R11 (owner, 2026-11-22, city pages). Same-city links: a city page links to its sibling pages in the same city only where live already links them. Add no new internal link blocks yet; list the missing sibling links as a suggestion in the review sheet.

## Batch 5a + 5b follow-ups (owner decisions) · 2026-11-21
| Page | Rule | Before | After |
|---|---|---|---|
| /how-long-does-2d-animation-take/ | R1 (5a decision 1) | H2 "Rush Delivery: When Speed Is Worth the Trade-Off", its intro, H3 lists "When rush delivery makes sense" / "What you sacrifice on a rush timeline" and the closing paragraph | section removed; its last sentence (links to the 2D cost guide, explainer video pricing and the ROI guide) kept |
| /how-long-does-2d-animation-take/ | R1, R3 (5a decisions 1–2) | FAQ "What is the fastest…": "The fastest realistic timeline… is 10 to 14 business days… Rush timelines below 10 business days are possible but limit…" | "Across the market, the fastest realistic timeline… is 10 to 14 business days… Magic Motion Studio's standard delivery for 60-second animations is 3 to 4 weeks. Tell us your deadline on the form and we'll confirm what's possible." (body + FAQ schema) |
| /how-long-does-2d-animation-take/ | R3 (5a decision 2) | "The table below is the quickest answer to how long does 2D animation take at each video length." | "…at each video length, using typical market timelines." |
| /how-long-does-2d-animation-take/ | R3 | "Six to eight weeks at standard pace, 3 to 4 weeks on fast-track, and 3 to 4 weeks at Magic Motion Studio." | "Across the market, six to eight weeks at standard pace and 3 to 4 weeks on fast-track; at Magic Motion Studio, 3 to 4 weeks." |
| /how-long-does-2d-animation-take/ | R3 | video-type intro ends "…delivery timelines." | adds "The standard and fast-track figures below are typical market timelines." |
| /how-long-does-2d-animation-take/ | R4 (5a decision 3) | "The follow-up is always "can it be done faster?" At Magic Motion Studio, 60-second 2D animations are delivered in 3 to 4 weeks. Here is how we do it without cutting corners." | "At Magic Motion Studio, 60-second 2D animations are delivered in 3 to 4 weeks. Here is how we keep that timeline without cutting corners." (table kept) |
| /how-long-does-2d-animation-take/ | R2 (missed in 5a) | H2 "14 Business Day Delivery. No Compromise on Quality." | "3 to 4 Week Delivery. No Compromise on Quality." |
| /best-explainer-video-examples-2026/ | R3 (5a decision 5) | "Most high-performing explainer videos are produced in the $1,500 to $10,000 range." | "Across the market, most high-performing explainer videos…" |
| /how-to-get-a-vtuber-model-made/ | R6 (5b decision 1) | platform card "Fiverr" ("A large general freelance marketplace… The lower end of Fiverr's VTuber listings…", "…established Fiverr sellers…"); FAQ "…Fiverr (a general freelance marketplace with a large VTuber section)…" | "Freelance marketplaces" ("Large general freelance marketplaces with substantial VTuber modelling and rigging sections. The lower end of their VTuber listings…", "…established marketplace sellers…"); FAQ "…general freelance marketplaces (with large VTuber sections)…" (body + FAQ schema) |
| /how-to-get-your-manga-animated/ | R2, R5 (5b decisions 2–3) | Quick Answer "The full process takes 7 to 14 days for a motion manga PV and 4 to 6 weeks for a frame-by-frame anime trailer."; "It delivers in 7 to 14 days and costs $800 to $3,500."; "It takes 4 to 6 weeks and costs $2,500 to $12,000."; price cards "$800 – $3,500 / Delivers in 7 – 14 days" and "$2,500 – $12,000 / Delivers in 4 – 6 weeks" | "Both formats are custom quote, with the timeline confirmed in your quote."; "It is custom quote, with the timeline confirmed in your quote." (×2); cards "Custom quote / Timeline confirmed in your quote" |
| /how-to-get-your-manga-animated/ | R2, R5 | FAQ cost answer with $800–$3,500 / $2,500–$12,000; "…motion manga PV starts at $800 and is…"; FAQ timeline "…takes 7 to 14 days… takes 4 to 6 weeks for a 30-second production." | custom quote + link to the form ("Tell us about your project on the form for a fixed-price quote."); "…motion manga PV is the most budget-efficient way…"; "…the timeline is confirmed in your quote, counted from delivery of approved panels." (body + FAQ schema) |
| /how-long-should-an-explainer-video-be/ | R3 (5b decision 4) | "Here is what to expect from a professional animated explainer video production timeline:"; column "Approx. Cost" | "Here are typical market ranges for a professional…"; "Typical market cost" (table kept) |
| /how-long-should-an-explainer-video-be/ | R2 (5b decision 4) | FAQ "A professional 60-second animated explainer video takes 10 to 14 business days to produce…" | "…video from Magic Motion Studio takes 3 to 4 weeks to produce…" (body + FAQ schema) |
| /how-to-write-an-explainer-video-script/ | R2 (5b decision 5) | "Total production time from approved script to final delivery is typically 10-18 business days depending on complexity and package tier." | "At Magic Motion Studio, total production time from approved script to final delivery is 3 to 4 weeks." |
| /2d-animation-cost/ | R6 | "Freelancer (freelance platforms)" (2026-11-19 edit) | "Freelancer (freelance marketplaces)" |

Sitemap (owner 2026-11-21): /category/uncategorized/ and its /page/2–5/ 301 to /blogs/ (archive removed, out of every sitemap). /404-2/: real 404 with `noindex` (Next's 404 page), out of every sitemap. /sitemap.xml (submitted in Search Console, with /page-sitemap.xml and /post-sitemap.xml) stays at the same URL as a flat list like live, now with /category/anime/ and /category/explainer/ (155 URLs = live 157 minus /404-2/ and /category/uncategorized/). Page sitemap 66 (live 67 minus /404-2/), post sitemap 87.
Held posts (5a decision 6): post-template fixes already in place (fetchpriority="high" + preload on the first image, every other image lazy). Fonts already use `display: optional` (never blocks text). Preloading only above-the-fold fonts needs the root layout (every page), which the owner ruled out, so no font change. Lighthouse mobile performance, 3 runs: /2d-animation-cost/ 91/88/88, /2d-animation-vs-motion-graphics/ 89/91/89, /motion-graphics-vs-animation/ 88/88/91. All three migrated as approved exceptions (87–89 rule).
Read time on blog cards follows the edited word count (11 → 10 → 11 min for the explainer-length post on the homepage and /explainer-video-production/; 18 → 17 min for the 2D timeline post in two related-reading rows).

## Batch 5c: blog, 9 posts on the new template (1 held) · 2026-11-21
Posts: /best-explainer-video-companies-in-australia/, /2d-animation-for-marketing/, /how-to-commission-anime-animation/, /healthcare-explainer-video-examples/, /how-to-brief-an-anime-studio/, /explainer-video-examples-that-convert/, /explainer-video-cost-australia/, /2d-animation-vs-3d-animation/, /how-much-do-motion-graphics-cost/. Rules R1–R6 applied without asking.

| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-examples-that-convert/ | R2 (×4 body, 1 H3, 1 H2) | "…in 14 business days…", H3 "14-business-day delivery", H2 "…That Convert, Delivered in 14 Business Days" | "…in 3 to 4 weeks…", H3 "3 to 4 week delivery", H2 "…Delivered in 3 to 4 Weeks" |
| /explainer-video-cost-australia/ | R2 | stat "14 / Days, MMS delivery vs 6–8 wk AU average"; comparison "Delivery time … 14 days" | "3–4 / Weeks, MMS delivery vs 6–8 wk AU average"; "3–4 weeks" |
| /explainer-video-cost-australia/ | R1, R2 | "Magic Motion Studio's standard is 14 days with no rush fee." / "…standard timeline is 14 days, no rush fee applies." | "…standard is 3 to 4 weeks. Tell us your deadline on the form and we'll confirm what's possible." (×2) |
| /explainer-video-cost-australia/ | R1, R2 | FAQ "…delivers in 14 business days from script approval, with structured milestones at Day 3 (script), Day 6 (storyboard), Day 12 (draft animation), and Day 14 (final delivery)… work backwards from Day 14 to set your brief submission date." | "…delivers in 3 to 4 weeks from script approval, with structured milestones for script, storyboard, draft animation and final delivery… tell us your deadline on the form and we'll confirm what's possible." |
| /how-to-commission-anime-animation/ | R3, R1 | FAQ "A 30-second anime trailer… typically takes 8 to 12 weeks." / "Rush production is possible but generally requires…" | "Across the market, a 30-second anime trailer…" / "Some studios offer rush production, but it generally requires…" (body + FAQ schema) |
| /how-much-does-an-anime-opening-cost/ (5b) | R1, R3 consistency | "Rushed timelines below 10 weeks are possible but typically require…" | "Some studios offer timelines below 10 weeks, but they typically require…" (body + FAQ schema) |
| /2d-animation-vs-motion-graphics/ (5a) | R1 consistency | "…from brief to delivery, with no rush fee." / "…from approved brief to final delivery, with no rush fee" | "…from brief to delivery. Tell us your deadline on the form and we'll confirm what's possible." / "…; tell us your deadline on the form and we'll confirm what's possible" (body + FAQ schema) |

Kept as written (R3/R6): market tiers and city/industry ranges in the AU cost post (framed as Australian studio rates); market rush premiums ("Most Australian studios charge 25–50%…", "Some studios quote…"); named studios as style references in /how-to-brief-an-anime-studio/ (industry content); Vyond/Animaker/Canva as DIY tools; source lines (Wyzowl, Vidico, Punchy Studio, Global Pictures); "rush" as an ordinary verb ("skip or rush through the animatic").
Held, unchanged on the earlier template (open question): /anime-animation-studio-pricing-breakdown/.
Defect fix (5c): /explainer-video-examples-that-convert/ YouTube iframe title "HubSpot <a href=" (the live auto-linker put a link inside the title attribute, so the rest of the title became hidden fallback text) → "HubSpot Animated Explainer Video: Inbound Marketing". Nothing visible changes.
Lighthouse exception (5c, owner rule 87–89 → migrate and log): /explainer-video-cost-australia/ 89, 90, 89.

## Batch 5d: blog, 8 posts on the new template (2 held) · 2026-11-21
Posts: /anime-style-video-for-brands/, /how-to-explain-a-complex-saas-product/, /voiceover-for-explainer-videos/, /animated-real-estate-video/, /how-to-use-explainer-videos-in-a-sales-funnel/, /explainer-videos-for-healthcare/, /explainer-videos-for-startups-and-investors/, /how-much-does-an-explainer-video-really-cost-in-2026/. Rules R1–R6 applied without asking.

| Page | Rule | Before | After |
|---|---|---|---|
| /how-to-explain-a-complex-saas-product/ | R2 (×3, incl. H3) | "…for SaaS companies in 14 business days…"; H3 "14-business-day delivery" + "…final delivery in 14 business days." | "…in 3 to 4 weeks…"; H3 "3 to 4 week delivery" + "…final delivery in 3 to 4 weeks." |
| /voiceover-for-explainer-videos/ | R1, R3 | FAQ "Rush turnarounds of 24 hours are available at a premium." | "Some voice actors offer 24-hour turnarounds at a premium." (body + FAQ schema) |
| /anime-style-video-for-brands/ | R3 | FAQ "A 60 to 90 second anime style brand video… typically takes 8 to 14 weeks…" | "Across the market, a 60 to 90 second anime style brand video…" (body + FAQ schema) |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | R2 | stat "14 days / Magic Motion Studio delivery vs 6–8 wk industry avg"; comparison "Delivery time … 14 days"; "Published pricing. 14-day delivery."; FAQ "…delivers in 14 days from approved brief…" | "3–4 weeks"; "3–4 weeks"; "3 to 4 week delivery"; "…delivers in 3 to 4 weeks from approved brief…" (body + FAQ schema) |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | R1, R2 | "Magic Motion Studio delivers in 14 days standard with no rush fee." / "…standard timeline is 14 days, so there is no rush fee for that window." / "14-day delivery. No rush fees." | "…delivers in 3 to 4 weeks as standard. Tell us your deadline on the form and we'll confirm what's possible." / "…standard timeline is 3 to 4 weeks. Tell us your deadline…" / "3 to 4 week delivery. Tell us your deadline…" |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | R1, R3 | FAQ "Rush delivery under one week is available at most studios for a 25 to 50 percent premium…" | "Some studios offer delivery under one week for a 25 to 50 percent premium…" (body + FAQ schema) |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | owner 2026-11-21 | "After producing 500+ videos…"; "500+ videos · 30+ countries · 4.9 / 5 rating" | "After producing 1,000+ videos…"; "1,000+ videos · 30+ countries · 4.9 / 5 rating" |
| /explainer-video-production-austin/ (city page, step 6) | owner 2026-11-21 | "Magic Motion Studio has produced over 500 animated videos…" | "…over 1,000 animated videos…" (as /healthcare-explainer-video/) |

Kept as written (R3/R6): market tiers, city and industry ranges in the 2026 cost post (framed as studio/market rates); "Most studios charge 25 to 50 percent… for delivery under two weeks" (market); Crunchyroll, Netflix, Ufotable, Trigger, Ghibli as industry/style references; voice-actor "two to four business days" (market voiceover timing). /about-us/ "2019 · 500 videos milestone" kept (a dated milestone).
Held, unchanged on the earlier template (open question 1 of batch 5c): /how-much-does-anime-animation-cost/, /motion-manga-pv-vs-full-anime-trailer-cost/.

## Batch 5e: blog, 9 posts on the new template (1 held) · 2026-11-21
Posts: /what-is-an-explainer-video/, /explainer-video-company-in-brisbane/, /what-are-motion-graphics/, /explainer-video-company-in-melbourne/, /explainer-videos-for-saas-companies/, /medical-device-explainer-videos/, /explainer-video-company-in-sydney/, /explainer-video-company-in-perth/, /explainer-videos-for-fintech-and-financial-services/. Rules R1–R6 applied without asking. The four AU city posts get the same post design (owner 2026-11-21).

| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-company-in-brisbane/, -melbourne/, -sydney/, -perth/ | R2 | "…service: fixed published pricing and 14-day delivery." | "…and 3 to 4 week delivery." |
| Brisbane, Melbourne, Sydney | R2 (×4 each) | "…delivers broadcast-quality animated explainer videos in 14 business days." / "…explainer videos in **14 business days** from approved brief…" / "Custom 2D animated explainer videos delivered in 14 business days." / "14-day delivery · Custom animation · …" | "…in 3 to 4 weeks." / "…in **3 to 4 weeks** from approved brief…" / "…delivered in 3 to 4 weeks." / "3 to 4 week delivery · Custom animation · …" |
| Brisbane, Melbourne, Sydney | R2 | production schedule table "Stage / What Happens / Timeline" with our schedule in day counts (Day 1 … Days 13–14; 1-2 days … 1-2 days) | Timeline column removed; stages and what happens kept |
| /explainer-video-company-in-brisbane/ | R2 (meta description) | "…producing custom 2D animation in 14 business days." | "…in 3 to 4 weeks." |
| /explainer-video-company-in-sydney/ | R1 | "For full pricing details and rush delivery options, view our published pricing here." | "For full pricing details, view our published pricing here." |
| /explainer-video-company-in-perth/ | R1, R2 | FAQ "A standard 60 to 90 second explainer video takes four to six weeks… Rush production timelines of two to three weeks are available for time-sensitive requirements such as investor roadshows, conference presentations, or AUKUS tender submissions." | "A standard 60 to 90 second explainer video from Magic Motion Studio takes 3 to 4 weeks… For time-sensitive requirements such as investor roadshows, conference presentations, or AUKUS tender submissions, tell us your deadline on the form and we'll confirm what's possible." (body + FAQ schema) |
| /what-are-motion-graphics/ | R2 (×5, incl. H3) | "…in 14 business days" (CTA box, intro, H3 "14 business day delivery" card, FAQ); "Magic Motion Studio compresses this to 14 business days…" | "…in 3 to 4 weeks" (as /motion-graphics-services/); H3 "3 to 4 week delivery"; "Magic Motion Studio delivers in 3 to 4 weeks…" |
| /what-are-motion-graphics/ | R3 | "Total… 17 to 34 business days under standard conditions." | "…under typical market conditions." |

Kept as written (R3/R6): "Specialist (boutique) studios… can deliver in 14 business days" and "…within 14 business days for standard brief types" (framed as other studios); Vyond/Powtoon as template tools; source lines (Vidico, Global Pictures, Wyzowl); city economic statistics; "Australian-owned studio" (owner 2026-11-21: confirmed); Perth "Complex technical animations… may take eight to ten weeks" (scope-dependent, not a standard delivery claim).
Held, unchanged on the earlier template (open question 1 of batch 5c): /how-long-does-anime-animation-take/.
Template fix found by the checks (5e): FAQ answers written as an inline-only div (Perth) are now read as the FAQ (lib/liveSections.ts parseFaq, paragraph-pair branch). No other page changed.

## Anime pricing posts (owner 2026-11-21: "these are estimates… just remove the delivery thing") · 2026-11-21
Prices stay as written (estimates; overrides R5 for these posts). Our delivery times and rush offers removed (R1, R2). Now on the new template.

| Page | Before | After |
|---|---|---|
| /anime-animation-studio-pricing-breakdown/ | "A short timeline. A rushed schedule compresses production and may require overtime rates… Standard timelines of four to six weeks for a 30 second trailer are priced at standard rates. Delivery inside two to three weeks typically adds 20 to 35 percent." | "A short timeline. Tell us your deadline on the form and we'll confirm what's possible." |
| /how-much-does-anime-animation-cost/ | project-type table with a Timeline column (7-14 days … 6-12 months) and "The right-hand column (timeline) assumes…" | Timeline column and that sentence removed; prices kept |
| /how-much-does-anime-animation-cost/ | "…a fixed-price contract with a guaranteed delivery date…"; "…costs between $800 and $3,500 and can be delivered in 7 to 14 days." | "…a confirmed delivery date…" (no guarantee wording); "…costs between $800 and $3,500, with the timeline confirmed in your quote." (body + FAQ schema) |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | short answer "…and delivers in 7 to 14 days." / "…and takes 4 to 6 weeks."; "…can be delivered in 7 to 14 days and costs a fraction…"; cards "60-90 seconds · 7-14 days", "30 seconds · 4-6 weeks"; table rows "Delivery timeline" and "Rush delivery possible? Yes (4-5 days, +25%)"; "Delivery is typically 7 to 14 days from approved panel delivery."; "…costs 40 to 70 percent less and delivers 3 to 4 times faster."; FAQ "…takes 7 to 14 days… Rush delivery within 4 to 5 days is sometimes available at additional cost. A full anime trailer by comparison takes 4 to 6 weeks…" | delivery parts removed; rows removed; "The timeline is confirmed in your quote."; "…costs 40 to 70 percent less."; FAQ "For both a motion manga PV and a full anime trailer, the timeline is confirmed in your quote, counted from delivery of approved manga panels… Tell us your deadline on the form and we'll confirm what's possible." (body + FAQ schema) |
| /motion-manga-pv-vs-full-anime-trailer-cost/ (meta description, og:description) | "Motion manga PV costs $800–$3,500 and delivers in 7–14 days. Full anime trailer costs $2,500–$12,000 in 4–6 weeks. …" | "Motion manga PV costs $800–$3,500. Full anime trailer costs $2,500–$12,000. …" |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | "Budget-tier freelancers on platforms like Fiverr…" | "…on freelance marketplaces…" (R6) |

Template fix found by the checks: a section wrapper holding two H2s one level down (the pricing breakdown's quote section and FAQ) is now split again, so its FAQ uses the FAQ design. Checked on all 75 posts: only that post's sections changed.
Still held: /how-long-does-anime-animation-take/ (its subject is delivery time; owner question).

## Timeline post and manga prices (owner 2026-11-22: "1. go with the estimates. 2. Put them back as they are estimates") · 2026-11-22

/how-long-does-anime-animation-take/ moves to the new template (option A: timelines kept, labelled as estimates; rush section removed). /how-to-get-your-manga-animated/ gets its anime price estimates back; its delivery times stay out.

| Page | Before | After |
|---|---|---|
| /how-long-does-anime-animation-take/ | Quick Answer "Anime animation takes 7 to 14 days…" | "Anime animation takes an estimated 7 to 14 days…" |
| /how-long-does-anime-animation-take/ | "Every timeline in this guide reflects real production experience, not estimates from a rate card." | "Every timeline in this guide reflects real production experience. They are estimates: your exact timeline is confirmed in your quote." |
| /how-long-does-anime-animation-take/ | "These are the production timelines at Magic Motion Studio for standard delivery — not rush, not extended scope."; table header "Timeline"; "Here is an exact breakdown…" | "These are estimated production timelines at Magic Motion Studio for standard scope. Your exact timeline is confirmed in your quote."; "Estimated timeline"; "Here is an estimated breakdown…" |
| /how-long-does-anime-animation-take/ | Section "Can Anime Animation Be Rushed?" (H2 + four paragraphs: rush in 4 to 5 days, 20 to 30 percent premium, 3 to 3.5 weeks, capacity) and its contents entry "What shortens the anime animation timeline" | removed (R1) |
| /how-long-does-anime-animation-take/ | "…whether standard delivery is possible, whether a rush arrangement is needed, or whether…" | "…whether standard delivery is possible or whether…" |
| /how-long-does-anime-animation-take/ | FAQ "Rush delivery in 4 to 5 days is sometimes available at an additional cost of 20 to 35 percent."; FAQ "Can anime animation be rushed?" answer "Yes, within limits. Rush production is generally available at a 20 to 35 percent premium… Motion manga PVs can be rushed to 4 to 5 days." | "Tell us your deadline on the form and we'll confirm what's possible." (both; question and the frame-limit explanation kept; body + FAQ schema) |
| /how-to-get-your-manga-animated/ | (follow-ups) "custom quote" wording in place of $800 to $3,500 / $2,500 to $12,000 in the Quick Answer, body, price cards and FAQ | live prices back: "It costs $800 to $3,500.", "It costs $2,500 to $12,000.", cards "$800 – $3,500" / "$2,500 – $12,000", FAQ cost answer and "starts at $800" as on live |
| /how-to-get-your-manga-animated/ | delivery: "The full process takes 7 to 14 days… 4 to 6 weeks…"; card lines "Delivers in 7 – 14 days" / "Delivers in 4 – 6 weeks" | "The timeline for both formats is confirmed in your quote."; card delivery lines removed (FAQ timeline answer stays as in the follow-ups) |

Kept as written: the timeline post's meta description (it lists the timelines, which option A keeps); its FAQ timeline answers; "47+ anime animation projects" and "10 years" (existing claims, not covered by R1–R6).

Template: a section emptied by an approved edit is skipped instead of rendering a blank band. Earlier batches unchanged.

## Timeline post meta description (owner 2026-11-22, approval of 9befcc6, item 1)
| Page | Before | After |
|---|---|---|
| /how-long-does-anime-animation-take/ (meta description; twitter:description and WebPage schema carry the same text) | "How Long Does Anime Animation Take? motion manga PV (7–14 days), anime trailer (4–6 weeks), VTuber debut (2–4 weeks). Plan your schedule right." | "How Long Does Anime Animation Take? Estimated: motion manga PV (7–14 days), anime trailer (4–6 weeks), VTuber debut (2–4 weeks). Plan your schedule right." (154 characters; approved SEO difference) |

Kept as on live: og:description (an auto excerpt of the Quick Answer).

## Batch 5f: blog, 9 posts on the new template · 2026-11-22
Posts: /explainer-video-company-in-miami/, /startup-explainer-video-examples/, /explainer-video-storyboard/, /explainer-video-company-in-chicago/, /explainer-video-cost-usa/, /explainer-video-company-in-austin/, /explainer-videos-for-employee-onboarding/, /what-is-2d-animation/, /how-to-measure-explainer-video-roi/. No copy edits needed: storyboard, onboarding, ROI.

| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-company-in-miami/, /explainer-video-company-in-austin/ | R2 | "…fixed published pricing and 14-day delivery."; "…delivers broadcast-quality animated explainer videos in 14 business days."; "…in **14 business days** from approved brief…"; "Custom 2D animated explainer videos delivered in 14 business days."; "14-day delivery · …" | "3 to 4 week delivery" / "in 3 to 4 weeks" (same sentences otherwise) |
| /explainer-video-company-in-miami/, /explainer-video-company-in-austin/ | R2 | process table with a "Typical Duration" column (1-2 days … 1-2 days, adding up to our 14 days) | column removed; stages and what happens kept (as the 5e city posts) |
| /explainer-video-company-in-chicago/ | R2 | stat "14 / Business Day Delivery"; "…fixed published pricing and 14-day delivery."; "14-day turnaround."; "Standard delivery… is 14 business days…"; "…delivers standard 60-second animated explainer videos in 14 business days…"; "Get a Broadcast-Quality Explainer Video in 14 Business Days"; "We deliver… in 14 business days with…" | "3–4 / Week Delivery"; "3 to 4 week delivery"; "3 to 4 week turnaround."; "…is 3 to 4 weeks…"; "…in 3 to 4 weeks…" (×3) |
| /explainer-video-company-in-chicago/ | R3 | format table with a "Timeline" column (7–28 days), unframed | lead-in adds "Timelines in the table below are typical market ranges." |
| /explainer-video-cost-usa/ | R2 | stat "14 / Days: MMS vs 6–8 wk US studio average"; "…same rate and 14-day timeline."; comparison "Delivery time: 14 days"; "All US cities, same 14-day timeline…" | "3–4 / Weeks: MMS vs 6–8 wk…"; "3 to 4 week timeline"; "3–4 weeks"; "same 3 to 4 week timeline" |
| /explainer-video-cost-usa/ | R1, R2 | "Magic Motion Studio's standard is 14 days with no rush fee and no timeline negotiation required."; "Magic Motion Studio's standard is 14 days with no rush fee." | "…standard is 3 to 4 weeks, with no timeline negotiation required."; "…standard is 3 to 4 weeks." |
| /explainer-video-cost-usa/ | R2 | "…delivers in 14 business days from script approval, with structured milestones at Day 3 (script), Day 6 (storyboard), Day 12 (draft animation), and Day 14 (final delivery)." | "…delivers in 3 to 4 weeks from script approval, with structured milestones for script, storyboard, draft animation and final delivery." |
| /what-is-2d-animation/ | R2 | stat "14 days / standard delivery…"; H3 "14 Business Days"; "…standard delivery is 14 business days for a finished explainer video…" | "3–4 weeks"; H3 "3 to 4 Weeks"; "…3 to 4 weeks…" |
| /startup-explainer-video-examples/ | accessibility | 11 empty thumbnail links (`<a href="youtube…"><div></div></a>`, no text or image) beside each card's "Play ▶" link | empty links removed; every "Play ▶" link to the same video kept (Lighthouse accessibility 94 → 97) |

Kept as written (market framing or not covered by R1–R7): "Fast-turnaround (specialist) studios (can) deliver in 14 business days" (Miami, Austin FAQ); cost-usa's US tiers, city and style price tables, "Most US studios add 25–50% for delivery under two weeks", the "Rush Delivery Premiums" hidden-cost section (market rush fees, no offer from us) and the Vidico / CRFT Video data-source line; Miami's "bilingual adds 1-2 days per language" (process table, stage description); "Faster than the industry average" (what-is-2d, true at 3–4 weeks vs the 4–8 weeks it cites); "5.0 ★ Client Rating" (Chicago); Wyzowl citations.

Template fix found by the checks: FAQ written as native `<details><summary>` accordions (Chicago) is now read as the FAQ (lib/liveSections.ts parseFaq; lib/postChunks.ts faqRemainder). Earlier batches unchanged.

## Batch 5g: blog, 8 posts on the new template · 2026-11-22
Posts: /how-to-use-an-explainer-video-on-a-landing-page/, /explainer-video-company-in-adelaide/, /motion-graphics-for-corporate-communication/, /explainer-video-company-in-canberra/, /patient-education-videos-animated-vs-live-action/, /explainer-videos-for-government-and-education/, /explainer-video-company-in-los-angeles/, /internal-comms-video-animated-vs-talking-head/. No copy edits needed: landing page, corporate communication, patient education, government and education, internal comms.

| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-company-in-adelaide/, /explainer-video-company-in-canberra/, /explainer-video-company-in-los-angeles/ | R2 | "…fixed published pricing and 14-day delivery." | "…3 to 4 week delivery." |
| /explainer-video-company-in-adelaide/ | R3 | animation style table with an unframed "Timeline" column (3 to 10 weeks) | lead-in adds "Timelines in the table below are typical market ranges." |
| /explainer-video-company-in-adelaide/ | R1 | FAQ "Rush production of two to three weeks is available for conference presentations, tender submissions, or investor roadshows with fixed deadlines." | "Tell us your deadline on the form and we'll confirm what's possible." (body + FAQ schema) |
| /explainer-video-company-in-canberra/ | R3 | stage timeline table (Standard Commercial / Government / Research day counts), unframed | lead-in adds "The stage timelines below are typical market ranges." |
| /explainer-video-company-in-canberra/ | R1 | "A standard 60 to 90 second animation can be produced in two to three weeks with rush production, which compresses the approval window… Rush production should be discussed before brief sign-off…"; FAQ "Rush production timelines of two to three weeks are available for Senate committee deadlines…" | "Tell us your deadline on the form and we'll confirm what's possible." (both; body + FAQ schema) |
| /explainer-video-company-in-los-angeles/ | R2 | stats "14 / Business Day Delivery" and "14 / Day Delivery"; "14-day turnaround."; "Standard delivery… is 14 business days…"; "…delivers standard 60-second explainer videos in 14 business days…"; "Get a Broadcast-Quality Explainer Video in 14 Business Days"; "We deliver… in 14 business days with…" | "3–4 / Week Delivery" (both); "3 to 4 week turnaround."; "…3 to 4 weeks…" (×4) |
| /explainer-video-company-in-los-angeles/ | R3 | format table with an unframed "Timeline" column (7–28 days) | lead-in adds "Timelines in the table below are typical market ranges." |

Missed in earlier batches, found by a sweep of all migrated posts for "14 days" while running 5g (fixed here):
| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-company-in-chicago/ (5f) | R2 | FAQ stat strip "14 / Day Delivery" | "3–4 / Week Delivery" |
| /2d-animation-styles/ | R2, R1 | H3 "14 Business Days Standard"; "…Faster than the industry average of 4 to 8 weeks. No rush surcharge at the standard timeline." | H3 "3 to 4 Weeks Standard"; "No rush surcharge…" sentence removed |
| /how-long-does-2d-animation-take/ (5a) | R2 | stat "14 / Business day delivery at Magic Motion Studio" | "3–4 / Week delivery at Magic Motion Studio" |

Kept as written: Canberra's commercial / government timelines in weeks in its FAQ (four to six, nine to eleven, ten to twelve weeks: general guidance, not our delivery); "Canberra clients regularly tell us that our process is faster and more structured than working with a generalist local studio" (client-feedback claim, not covered by R1–R7: open question); "Vidico produced a widely cited animated explainer for Airwallex…" (another studio named in industry content, allowed by R6); Wyzowl / Vidico statistics.

Template fix found by the checks: a FAQ question written as a div holding a link (Canberra's first question) was skipped, so that Q&A did not render. The parser now accepts inline tags in the question div; no other page changed.

## Batch 5h: blog, 8 posts on the new template · 2026-11-22
Posts: /vtuber-animation-studio-usa/, /saas-onboarding-vs-explainer-video/, /explainer-videos-for-property-developers/, /residential-vs-commercial-real-estate-video/, /investor-relations-video/, /vtuber-animation-cost/, /explainer-video-company-in-new-york/, /explainer-video-company-in-san-francisco/. No copy edits needed: property developers, residential vs commercial, investor relations.

| Page | Rule | Before | After |
|---|---|---|---|
| /saas-onboarding-vs-explainer-video/ | R2 | H3 "14-business-day delivery" (twice); "…explainer video is 14 business days from a locked script." | H3 "3 to 4 week delivery"; "…is 3 to 4 weeks from a locked script." |
| /vtuber-animation-studio-usa/ | R7 | stat "4–12 wks / Production timeline from brief to delivery"; FAQ "A standard 2D Live2D commission takes 4 to 6 weeks… can take 10 to 12 weeks." | "4–12 wks / Estimated production timeline…"; "…takes an estimated 4 to 6 weeks… can take 10 to 12 weeks. Your exact timeline is confirmed in your quote." (body + FAQ schema) |
| /vtuber-animation-cost/ | R7 | Quick Answer "VTuber animation cost starts at $400 to $1,200…"; "Timeline is 1-2 weeks for emotes…"; price cards with no label; FAQ cost answer | "…starts at an estimated $400 to $1,200…"; "Estimated timeline is 1-2 weeks… Your exact price and timeline are confirmed in your quote."; card lead-in adds "Prices and timelines below are estimates; your exact price and timeline are confirmed in your quote."; FAQ adds "They are estimates: your exact price is confirmed in your quote." |
| /vtuber-animation-cost/ | R1, R7 | "Rush productions require more communication and sometimes carry a 20 to 35 percent premium…, but are possible with sufficient notice."; FAQ "Rush delivery within 1 to 2 weeks for debut animations is sometimes available at a 20 to 35 percent premium." | "Tell us your deadline on the form and we'll confirm what's possible."; FAQ "These are estimates: your exact timeline is confirmed in your quote. Tell us your deadline on the form and we'll confirm what's possible." |
| /vtuber-animation-cost/ | no guarantee wording | "…full pipeline production, guaranteed timelines, and output quality…" | "…confirmed timelines…" |
| /explainer-video-company-in-new-york/ | R2 | "…14-day delivery."; "Get your explainer video in 14 business days"; "…within 14 business days."; stat "14 days / Standard delivery"; "…delivers in 14 business days from approved brief…"; "Your New York explainer video. 14 business days."; process step labels "Days 1–2" … "Days 12–14" | "3 to 4 week delivery"; "…in 3 to 4 weeks" (×4); stat "3–4 weeks"; step day labels removed (steps kept) |
| /explainer-video-company-in-san-francisco/ | R2 | "…14-day delivery."; "…for SF tech companies in 14 business days."; "Delivered in 14 business days."; "14-day delivery · …"; process phase durations (1 – 2 days … 1 day) | "3 to 4 week delivery" / "in 3 to 4 weeks"; phase durations removed (phases kept) |

Kept as written: SF's market price table ("SF Market Price Range", with a Timeline column), "The fastest professional studios deliver in 14 business days…" and its rush-premium sentences (market, no offer from us); NY buyer advice "Ask for a guaranteed delivery date in the contract, not an estimate." and "a guaranteed timeline commitment" in its criteria list (advice about any studio: open question); "Toon Boom Harmony, the professional animation software used by Disney, Netflix, and Cartoon Network" (NY; not a certification claim); the VTuber cost meta description (prices without "estimated": open question); the comparison table rows for independent animators and agencies (market).

## Step 5 open questions: owner answers · 2026-11-22
Owner answers to the five open questions in the Step 5 summary (docs/rollout-review.md). Answers: 1 = yes, add both the
"estimated" label and the quote line; 2 = VTuber counts as anime work for R7 (confirmed, nothing to change); 3 = shorten the
VTuber cost meta description; 4 = New York buyer advice changes "guaranteed" to "confirmed"; 5 = keep the Canberra claim.

### 1. R7 on the four anime price posts done before R7
| Page | Rule | Before | After |
|---|---|---|---|
| /anime-animation-studio-pricing-breakdown/ | R7 | pipeline comparison cards "$4,000 to $6,000 / per finished minute" (and CSP, Harmony) | "…/ estimated, per finished minute" (all three cards) |
| /anime-animation-studio-pricing-breakdown/ | R7 | FAQ "Magic Motion Studio publishes three per-minute ranges: Moho at 4,000 to 6,000 US dollars…"; answer ends "The choice should be driven by where your content is going, not by cost alone." | "…publishes three estimated per-minute ranges…"; answer adds "Your exact price is confirmed in your quote." (body + FAQ schema) |
| /how-much-does-anime-animation-cost/ | R7 | Quick Answer "Anime animation cost ranges from $800 to $3,500 … This guide breaks down every project type with real numbers." | "Anime animation cost is an estimated $800 to $3,500 … real numbers. The prices in this guide are estimates: your exact price is confirmed in your quote." |
| /how-much-does-anime-animation-cost/ | R7 | project-type table header "Cost Range" | "Cost Range (estimated)" |
| /how-much-does-anime-animation-cost/ | R7 | FAQ "…trailer costs between $2,500 and $6,000 when produced in Clip Studio Paint, and $5,000 to $12,000 when produced in Toon Boom Harmony." | "…costs an estimated $2,500 to $6,000 … and an estimated $5,000 to $12,000 … Your exact price is confirmed in your quote." (body + FAQ schema) |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | R7 | Short Answer "A motion manga PV (60-90 seconds) costs $800 to $3,500. A full anime trailer … costs $2,500 to $12,000." | "…costs an estimated $800 to $3,500. A full anime trailer … costs an estimated $2,500 to $12,000. Your exact price is confirmed in your quote." |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | R7 | comparison table rows "Starting price", "Professional studio range" | "Starting price (estimated)", "Professional studio range (estimated)" |
| /motion-manga-pv-vs-full-anime-trailer-cost/ | R7 | FAQ "A professional motion manga PV … from a dedicated studio costs between $800 and $3,500."; "The motion manga PV typically costs $1,500 to $2,500 at this stage" | "…costs an estimated $800 to $3,500. Your exact price is confirmed in your quote." (body + FAQ schema); "…costs an estimated $1,500 to $2,500 at this stage" |
| /how-to-get-your-manga-animated/ | R7 | "It costs $800 to $3,500."; "It costs $2,500 to $12,000."; price cards "$800 – $3,500" and "$2,500 – $12,000"; "A professional motion manga PV at $1,200 to $2,000 delivers…" | "It costs an estimated $800 to $3,500."; "It costs an estimated $2,500 to $12,000."; cards "$800 – $3,500 estimated" and "$2,500 – $12,000 estimated"; "…at an estimated $1,200 to $2,000 delivers…" |
| /how-to-get-your-manga-animated/ | R7 | FAQ "Getting your manga animated starts at $800 to $3,500 … A full frame-by-frame anime trailer costs $2,500 to $12,000 for 30 seconds of finished animation."; FAQ "A professional motion manga PV starts at $800 and is the most budget-efficient…" | "…starts at an estimated $800 to $3,500 … costs an estimated $2,500 to $12,000 … Your exact price is confirmed in your quote."; "…starts at an estimated $800 and…" (body + FAQ schema) |

Kept as written on these four: third-party and market figures (Japanese TV episodes at $160,000 to $320,000, freelancer and
independent-studio tiers, agency ranges, Kickstarter funding targets) under R3; the pricing breakdown's stage percentages and
line items, which the live copy already frames ("These are estimates, not quotes", "These are representative ranges, not fixed
prices", "Treat every range as an estimate rather than a fixed quote").

### 2. VTuber and R7
Confirmed by the owner: VTuber animation counts as anime work for R7. The 5h labels on /vtuber-animation-cost/ and
/vtuber-animation-studio-usa/ stand. No change.

### 3. VTuber cost meta description (head)
| Page | Rule | Before | After |
|---|---|---|---|
| /vtuber-animation-cost/ | R7 | meta description (151 characters) "VTuber animation cost by project type: debut animations ($1,200–$4,000), lore trailers ($2,500–$7,000), emote packs ($400–$1,200). Professional studio." | "VTuber animation cost estimates: debut animations ($1,200–$4,000), lore trailers ($2,500–$7,000), emote packs ($400–$1,200). Professional studio." (145 characters; also twitter:description, same text) |
| /vtuber-animation-cost/ | R7 | og:description excerpt "VTuber animation cost starts at $400 to $1,200…" | "…starts at an estimated $400 to $1,200…" (matches the labelled page copy) |

Shortened by dropping "by project type", which the title already carries ("VTuber Animation Cost in 2026: Every Project Type
Explained"); every other live word in the description stays. Logged in baseline/approved-diffs.json.

### 4. New York buyer advice
| Page | Rule | Before | After |
|---|---|---|---|
| /explainer-video-company-in-new-york/ | no guarantee wording | "Ask for a guaranteed delivery date in the contract, not an estimate."; criteria list "…verified testimonials, a guaranteed timeline commitment, and full commercial rights transfer on delivery." | "Ask for a confirmed delivery date in the contract, not an estimate."; "…a confirmed timeline commitment…" |

### 5. Canberra client-feedback claim
Owner decision: keep. /explainer-video-company-in-canberra/ FAQ "Canberra clients regularly tell us that our process is faster
and more structured than working with a generalist local studio…" stays exactly as live. No change.

## Batch 6 New York pilot: 4 city pages · 2026-11-22
Pages: /animation-studio-new-york/, /anime-animation-studio-new-york/, /explainer-video-production-new-york/ (service template, live-content variant) and /2d-animation-services-in-new-york/ (post template). One page from each of the four city families. Rules R1-R11.

| Page | Rule | Before | After |
|---|---|---|---|
| /anime-animation-studio-new-york/ | R1 | FAQ "A typical anime opening sequence runs 6 to 10 weeks through the full pipeline… Rush delivery is available for time-sensitive campaigns. Every project receives a delivery date in writing before work begins…" | the rush sentence removed, the rest unchanged (body + FAQ schema), as on the six anime style pages in batch 4 |
| /explainer-video-production-new-york/ | R2 | "…since 2014, with 14-day delivery and explainer animation production New York clients rely on…" | "…with 3 to 4 week delivery…" |
| /explainer-video-production-new-york/ | R2 | "…custom-built from scratch, never templated, and completed in 14 business days." | "…completed in 3 to 4 weeks." |
| /explainer-video-production-new-york/ | R2 | "Magic Motion Studio gives NYC businesses the same custom quality in 14 days from view our pricing." | "…the same custom quality in 3 to 4 weeks from…" |
| /explainer-video-production-new-york/ | R2 | comparison table row "Delivery timeline / 14 business days" | "3 to 4 weeks" (the "6 to 10 weeks" agency and "4 to 8 weeks" freelancer columns stay: market figures, R3) |
| /explainer-video-production-new-york/ | R2 | stat tile "14 days / from brief to final delivery, vs 6 to 10 weeks at a typical NYC agency" | "3–4 weeks / …" |
| /explainer-video-production-new-york/ | R2 | H3 "14-day delivery, not 10 weeks" | "3 to 4 week delivery, not 10 weeks" (body + structured data) |
| /explainer-video-production-new-york/ | R2 | "…delivers your complete animated explainer video in 14 business days from brief to all-format final delivery…" | "…in 3 to 4 weeks from brief…" |
| /explainer-video-production-new-york/ | R2 | FAQ "Magic Motion Studio starts from view our pricing with 14-day delivery." | "…with 3 to 4 week delivery." (body + FAQ schema) |
| /explainer-video-production-new-york/ | R2 | FAQ "…since 2014, with a 5.0 client rating and 14-day delivery." | "…and 3 to 4 week delivery." (body + FAQ schema) |
| /explainer-video-production-new-york/ | R2, R1 | FAQ "Magic Motion Studio delivers in 14 business days, covering discovery, script, voiceover, style frames, full animation, revisions, and all format deliverables. Rush 7-day delivery is available for NYC clients with hard launch deadlines." | "…delivers in 3 to 4 weeks, covering … all format deliverables. Tell us your deadline on the form and we'll confirm what's possible." (body + FAQ schema) |
| /explainer-video-production-new-york/ | R2 | closing H2 "Your New York explainer video in 14 days."; "…from our Queens studio to your screen in two weeks."; badge "14-day turnaround" | "…in 3 to 4 weeks."; "…to your screen in 3 to 4 weeks."; "3 to 4 week turnaround" |
| /explainer-video-production-new-york/ | R2 | structured data: Service description "14-day delivery from approved brief to final video."; FAQ answer "Magic Motion Studio delivers in 14 days from approved brief to final delivery." | "3 to 4 week delivery…"; "…delivers in 3 to 4 weeks…" |
| /2d-animation-services-in-new-york/ | R2 | stat strips "14 / Business Day Delivery" and "14 / Day Delivery" | "3–4 / Week Delivery" (both) |
| /2d-animation-services-in-new-york/ | R2 | studio card "1,000+ videos. Original assets. 14-day delivery. 5.0 stars from verified reviews." | "…3 to 4 week delivery…" |
| /2d-animation-services-in-new-york/ | R2 | "…delivers standard 60-second 2D animation projects in 14 business days from approved brief with named milestones…"; "Standard delivery for a 60-second 2D animation project is 14 business days from an approved brief."; "…delivers standard 60-second projects in 14 business days from an approved brief."; structured data "Magic Motion Studio delivers in 14 business days from an approved brief," | "…in 3 to 4 weeks…" (all four; body + FAQ schema) |
| /2d-animation-services-in-new-york/ | R2 | closing heading "Get Broadcast-Quality 2D Animation in 14 Business Days" | "…in 3 to 4 Weeks" |
| /2d-animation-services-in-new-york/ | R2 | process step labels "Days 1–2", "Days 2–4", "Days 4–7", "Days 7–8", "Days 8–12", "Days 12–14" | day labels removed, the six steps kept (precedent: /explainer-video-company-in-new-york/, batch 5h) |
| /2d-animation-services-in-new-york/ | R3 | style table with an unframed "Production Time" column (10–20 days, 7–14 days, 8–16 days, 14–24 days) | lead-in adds "The production times in the table below are typical market ranges." (precedent: Adelaide, Canberra) |

No copy edits were needed on /animation-studio-new-york/: it states no prices, no day counts and no rush offer.

Kept as written (R8, R9, R10 and the earlier rules):
- /explainer-video-production-new-york/ states a physical studio throughout: eyebrow "Explainer Video Production New York · Woodhaven, Queens"; "Based in Woodhaven, Queens, we handle explainer video production New York clients across Manhattan, Brooklyn, the Bronx, Staten Island, and New Jersey depend on."; "As an explainer video company in New York operating from Woodhaven, Queens, we keep our cost structure lean."; "04 In-person collaboration in Queens. Woodhaven is 30 minutes from Midtown Manhattan by subway."; "Queens / Our Studio / Woodhaven, Queens, NY 11421"; "Studio Location / Jamaica Ave, Woodhaven, New York, NY 11421 / info@magicmotionstudio.com / Mon to Fri, 9:00 AM to 6:00 PM EST"; FAQ "Magic Motion Studio is based in Woodhaven, Queens, and is available for in-person meetings for NYC area clients…"; badge "Based in NYC since 2014". R8: live wording left exactly as it is, logged as an open question.
- /animation-studio-new-york/ says the opposite: "We are not based in New York and we do not pretend to be." and "…a Manhattan address adds rent to your quote without adding anything to the video." Also left exactly as live (open question).
- /animation-studio-new-york/ own stats with no source on file: "5 Stars Flawless Google rating", "100% Client Satisfaction", "50+ Industries Served", "10yrs+ In Animation", "100 ✓ Verified Studio". Its two "guarantee" sentences are about the client's own compliance exposure ("A claim about returns, a simplified risk model, an implied guarantee: each one is a legal exposure", "We flag anything reading as a guarantee, a projection or an implied return"), not a promise from us, so they stay.
- /anime-animation-studio-new-york/ process stage timelines ("Timeline: 24 hours / 1 to 2 weeks / 2 to 8 weeks / 3 to 7 days / Agreed date") and the FAQ's "2 weeks … 8 to 16 weeks … 6 to 10 weeks" ranges: stage durations and ranges, kept as on the six anime style pages (batch 4), which were approved with their stage timelines intact.
- /2d-animation-services-in-new-york/ market prices ("2D animation services in New York typically range from $3,000 to $15,000…", framed as the market, R3) and "Production moves faster than character animation" (a format comparison, not a fast-track claim).
- Schema (R10): no LocalBusiness, PostalAddress, geo or telephone node exists on any of the four pages, and none was added. /explainer-video-production-new-york/ carries a live `areaServed` with "addressRegion": "NY" and an `aggregateRating` of 4.9 from 87 reviews; both stay exactly as live (open question, since the pages elsewhere say 5.0).
- Live reviews (/explainer-video-production-new-york/): the eight Google review cards (Luis S., Kole S., Angelo C. and five more) are held until the owner confirms them, as on every page rolled out so far; the homepage review set shows instead.
- Internal links (R11): no link block was added. Related-services links were set to pages each page already links to on live.

## Owner decisions: New York address, one rating, confirmed reviews · 2026-11-22

### 1. The New York studio is real (R8 revised)
The Woodhaven, Queens studio is confirmed. Two consequences.

The page that denied it is corrected:

| Page | Before (live) | After |
|---|---|---|
| /animation-studio-new-york/ | "We are not based in New York and we do not pretend to be." | "Our New York studio is in Woodhaven, Queens, and we work with teams across the city." |

And four defensive rewrites added on 2026-11-03, which were quietly replacing the live New York wording site-wide, are removed, so the live wording now renders as written:

| Rewrite removed | Pages it was changing |
|---|---|
| "Based in NYC since 2014" became "New York-based distributed studio since 2014" | /explainer-video-production-new-york/ (closing badge) |
| "Based in NYC" became "New York-based distributed studio" | /explainer-video-production-new-york/ (hero stat) |
| "Based in New York, we" became "As a New York-based distributed studio, we" | /anime-animation-studio/ |
| "is a New York-based animation production company" became "is a New York-based distributed studio" | /about-us/ (body and og:description) |
| "is based in New York but" became "is a New York-based distributed studio, and" | /anime-animation-studio/ (FAQ) |
| "Based in New York." became "New York-based distributed studio." | /explainer-video-company-in-new-york/ |

Everything else about the Woodhaven address stays exactly as live: the eyebrow, the street address, the postcode, the opening hours, the "30 minutes from Midtown Manhattan by subway" line and the in-person meeting offer.

### 2. One rating site-wide: 4.9 from 100+ Google reviews
The figure now lives in one place, `content/site.json` ("rating"), and everything reads from it: value 4.9, label "from 100+ Google reviews", structured data ratingValue 4.9, reviewCount 100, bestRating 5, worstRating 1.

Shared surfaces (every page): the footer badge ("★★★★★ 5.0 on Google" becomes "★★★★★ 4.9 from 100+ Google reviews"), the quote form's proof row ("5.0 ★ / Google reviews" becomes "4.9 ★ / Google reviews"), the trust band stat ("5.0 / Google rating" becomes "4.9 / from 100+ Google reviews"), the review section's rating line ("5.0 Google reviews" becomes "4.9 from 100+ Google reviews"), the homepage hero line and the homepage stat strip ("5.0 on Google" becomes "4.9 from 100+ Google reviews"), and the explainer hub's proof chips.

Live copy (site-wide rewrites in lib/render.ts, applied to text nodes): "5 Stars" and "Flawless Google rating" become "4.9" and "from 100+ Google reviews"; "5.0", "5.0 / 5.0", "5.0 / 5" and "5.0★" become "4.9"; "Client Rating", "Client rating", "Client Satisfaction Rating", "Average Rating", "Average client rating", "verified client rating" and "Satisfaction rating" become "from 100+ Google reviews"; "4.9 / 5 Google Rating", "4.9 / 5 rating", "5.0 client rating", "5.0 stars from verified reviews" and "5.0 stars from verified client reviews" become "4.9 from 100+ Google reviews"; "a 5.0 rating across verified reviews" and "a 5-star client rating" become "a 4.9 rating from 100+ Google reviews".

Structured data: every live AggregateRating is normalised to 4.9 / 100 / 5 / 1 instead of being dropped (this reverses SEO-AUDIT 6.3 for the aggregate; individual review nodes still stay out). It renders on the three pages whose live copy nests it inside a node we keep: /explainer-video-production-new-york/, /explainer-video-production-canberra/ and /explainer-video-production-san-francisco/. On the other pages live nested it inside an Organization or LocalBusiness node, and those sitewide nodes are still replaced by the one global Organization (SEO-AUDIT D1). Logged in baseline/approved-diffs.json.

57 pages carried a rating phrase in their own copy: /, /about-us/, /animation-portfolio/, /explainer-video-pricing/, /2d-animation-studio/, /3d-animation/ (schema), /animation-video-cost/, /frame-by-frame-anime-animation/, /anime-animation-studio/, /manga-animation-studio/, /motion-graphics-services/, /corporate-explainer-video/, /fintech-explainer-video/, /healthcare-explainer-video/, /startup-explainer-video/, /saas-explainer-video/ (schema), /explainer-video-production/, the 13 /animation-studio-{city}/ pages, the 6 /anime-animation-studio-{city}/ pages, the 5 anime style pages, /explainer-video-production-{austin,brisbane,canberra,chicago,los-angeles,melbourne,miami,new-york,perth,san-francisco}/, /2d-animation-services-in-{chicago,los-angeles,new-york}/, /explainer-video-company-in-{chicago,los-angeles,new-york}/, /explainer-videos-for-employee-onboarding/, /how-much-does-an-explainer-video-really-cost-in-2026/ and /internal-comms-video-animated-vs-talking-head/. The footer badge changed on all 154 built pages.

### 3. The eight New York Google reviews are confirmed
Added to content/reviews-confirmed.json, so they show on /explainer-video-production-new-york/ alongside the homepage set, with the names and roles exactly as live: Luis S. (Founder & Creative Director, Coat Studio · Bronx, NY), Kole S. (Client), Angelo C. (Creator, Larry N' Leonard · Tampa, FL), J M. (Client · London, UK), Tiny Pixel Creative (Animation studio), Azhar M. (Learning Roots), Par J. (Client) and Ulmeken N. (Horizon Holdings · Dubai, UAE). Each card's date, project title and "Posted on Google" line are not part of the review design, so they do not appear.

## Batch 6-2d: the 11 remaining /2d-animation-services-in-{city}/ posts · 2026-11-22
Adelaide, Austin, Brisbane, Canberra, Chicago, Los Angeles, Melbourne, Miami, Perth, San Francisco, Sydney, all on the post template. Rules R1-R11. Every live word present on all 11.

| Rule | Change | Pages |
|---|---|---|
| R2 | "in 14 business days" / "14-day delivery" / "14-day turnaround" as our delivery becomes "in 3 to 4 weeks" / "3 to 4 week delivery" / "3 to 4 week turnaround": hero and closing badges, studio cards, standard-delivery sentences and the Magic Motion Studio sentences in the FAQ and the closing block | Austin, Brisbane, Chicago, Los Angeles, Melbourne, Miami, San Francisco, Sydney |
| R2 | Brisbane's 2D versus 3D table cell "14–21 business days for a 60–90 second video with a specialist boutique studio" becomes "3 to 4 weeks for a 60–90 second video with a specialist boutique studio" | Brisbane |
| R2 | process step day labels removed, the steps kept ("Days 1–2" … "Days 13–14", and Austin's "1 – 2 days" … "4 – 6 days") | Austin, Brisbane, Chicago, Los Angeles, Melbourne, Sydney |
| R1 | "Rush timelines are possible but attract a premium…", "Rush timelines of two to three weeks are available for Senate committee deadlines…", "Rush production of two to three weeks is available for time-sensitive requirements…" and "Rush delivery in 7 business days is available for time-critical campaigns." all become "Tell us your deadline on the form and we'll confirm what's possible." | Adelaide, Canberra, Melbourne, Perth |
| R1 | "4 to 6 weeks for 60 to 90 seconds. Rush options available." becomes "4 to 6 weeks for 60 to 90 seconds."; "For more information and rush delivery options, see our…" becomes "For more information, see our…"; "For pricing details on 2D animation packages and rush delivery," becomes "For pricing details on 2D animation packages," | Perth, Brisbane, Melbourne |
| R3 | tables with an unframed price or production-time column get a lead-in sentence: "The costs and timelines below are typical market ranges." or "The production times in the table below are typical market ranges." or "The prices and timelines in the table below are typical market ranges." | Adelaide, Austin, Canberra, Chicago, Los Angeles, Perth |

Kept as written: every market price range (all of them are framed, for example "typically starts from around $5,000 to $10,000 in Australia", "Freelancers and marketplace studios typically charge between $1,500 and $4,000", "2D animation services in New York typically range from $3,000 to $15,000"); the market delivery claims that are framed as the market and not as our offer ("The fastest professional studios serving Austin deliver a complete 60 to 90-second animated video in 14 business days", the same sentence on San Francisco, "Specialist boutique studios with dedicated production pipelines deliver in 14 business days" on Melbourne, "A professional boutique studio with dedicated production capacity delivers a 60 to 90-second animated explainer in 14 business days" on Miami); the buyer-advice rush cost factors, which are market cost drivers and not an offer from us ("Rush delivery: expedited timelines typically carry a 20 to 30% premium" on Miami, "expedited timelines under 10 business days typically carry a 20 to 30% premium" on Austin, "Limited rush capacity due to rendering time" in Perth's 3D column); Perth's and Canberra's commercial and government timelines in weeks; every local statistic with its source (SA Film Corporation, KPMG, Screenwest, ACT Budget and the rest); and "Rush University Medical Center" on Chicago, which is a hospital, not a rush offer.

R8: none of the 11 claims a local office, address, local team or local phone number. R10: none carries a LocalBusiness, PostalAddress, geo or telephone node; nothing was added. R11: no link block was added.

## Batch 6-explainer: the 11 remaining /explainer-video-production-{city}/ pages · 2026-11-22
Adelaide, Austin, Brisbane, Canberra, Chicago, Los Angeles, Melbourne, Miami, Perth, San Francisco, Sydney, all on the service template (live-content variant). Rules R1-R11. 269 logged edits; the full before/after for each is in content/services/explainer-video-production-{city}.json ("edits") and content/edits.json (head tags).

### Head tags (R2)
| Page | Live | Now |
|---|---|---|
| /explainer-video-production-adelaide/ (title) | "Explainer Video Production Adelaide \| Proven 14-Day Delivery" | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-austin/ (title) | "Explainer Video Production Austin \| 14 Days \| Magic Motion Studio" | "… \| 3 to 4 Weeks \| …" |
| /explainer-video-production-brisbane/ (title) | "Explainer Video Production Brisbane\| Proven 14-Day Delivery" | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-melbourne/ (title) | "Explainer Video Production Melbourne\| Proven 14-Day Delivery" | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-miami/ (title) | "Explainer Video Production Miami \| 14 Days, Pricing Upfront" | "… \| 3 to 4 Weeks, Pricing Upfront" |
| /explainer-video-production-sydney/ (title) | "Explainer Video Production Sydney \| 14 Days, Pricing Upfront" | "… \| 3 to 4 Weeks, Pricing Upfront" |
| Meta descriptions on all 11 (and the matching og:description, twitter:description and the Article and WebPage copies in the structured data) | "…14 business days." / "…14-day delivery." | "…3 to 4 weeks." / "…3 to 4 week delivery." |

### Body and structured data
| Rule | Change | Pages |
|---|---|---|
| R2 | every statement of our delivery as a day count becomes 3 to 4 weeks: hero and closing badges, stat tiles ("14 / Business days from brief to final delivery", "14 days", "14-day / Turnaround"), headings ("Fixed 14-Day Production Timeline", "14-day delivery fits your sprint cycle", "From brief to final cut in 14 days.", "Your Chicago explainer video in 14 days."), the our-column in every market comparison table, the FAQ answers and their structured-data copies | all 11 |
| R2 | day-by-day timelines removed, the stages kept: "Day 1-2: brief and scope. Day 3: script delivered…", "script on Day 3, storyboard on Day 6, animation complete by Day 12, final delivery on Day 14", and the process step labels ("Day 1" … "Day 14", "Days 1–3" … "Days 13–14") | Adelaide, Austin, Brisbane, Canberra, Melbourne, Miami, Perth, San Francisco, Sydney |
| R1 | "Rush timelines are available on request", "Rush delivery in 7 business days is available as an add-on", "we will confirm whether a rush production is available" and "We do not offer rush delivery outside the standard workflow" all replaced by "Tell us your deadline on the form and we'll confirm what's possible." | Austin, Brisbane, Canberra, Perth |
| no guarantee wording | "guarantees 14-day delivery" becomes "confirms 3 to 4 week delivery"; "MMS delivery guarantee vs. 6 to 8 weeks at a typical studio" becomes "MMS delivery vs. …"; "the 3 to 4 week guarantee is the practical difference" becomes "…the 3 to 4 week timeline…"; "3 to 4 week delivery guarantee," becomes "3 to 4 week delivery,"; "14 business days guaranteed delivery from brief to final file" becomes "3 to 4 weeks confirmed delivery…" | Brisbane, Chicago, Los Angeles, Miami, San Francisco, Sydney |
| R6 | unverifiable speed claims about other studios removed: ", faster than any local Chicago/LA/Miami studio quotes", ", faster than any Sydney-based studio quotes publicly", ", faster than any Sydney studio quotes" and ", faster than Sandwich Video, Thinkmojo, or any other SF studio quotes publicly" (the only two named competitors in the family) | Chicago, Los Angeles, Miami, San Francisco, Sydney, Brisbane |
| R5 | unapproved prices replaced by the published ones: "3 to 4 week delivery from $1,500" becomes "from $2,500"; the schema priceRange "AU$1,500 to AU$15,000" becomes "$2,500 to $5,000"; "starts at AU$1,500 for a 60-second custom 2D animated video" becomes "starts at $2,500…" | Adelaide, Brisbane |
| the 1,000+ figure | the hero stat "500+ / Videos Produced" becomes "1,000+ / Videos Produced" | Austin |

Kept as written: every market price range and market timeline that is framed as the market ("Most explainer video production Chicago studios charge between $5,000 and $30,000 … with production taking 6 to 8 weeks", the "Typical LA Studio" and "Freelancer" columns, "Often $500 to $2,000 extra" for source files); "Most Sydney studios hide pricing and give no delivery guarantee" (about other studios, not a promise from us); "communicates your product value proposition faster than any text-based landing page" (a format comparison); all local statistics with their sources (TechChicago, Tracxn, Colliers, Beacon Council, StartupAUS, KPMG, Screenwest and the rest); Canberra's and Perth's commercial and government timelines in weeks; and the Woodhaven address in the schema `addressLocality` on the AU pages, which is live and now confirmed real.

R8: none of the 11 claims a local office, local team or local phone number; the only address in any of them is the New York one in the Organization schema, which stays. R10: no LocalBusiness, geo or telephone node was added; the live `aggregateRating` nodes on Canberra and San Francisco now carry the one confirmed figure (4.9 from 100 reviews). R11: no link block was added; related services point only at pages each page already links to on live.

## Batch 6-studio: the 12 remaining /animation-studio-{city}/ pages · 2026-11-22
Atlanta, Austin, Boston, Chicago, Dallas, Houston, Los Angeles, Philadelphia, Portland, San Francisco, Seattle, Washington DC, all on the service template (live-content variant), same shape as the New York pilot: no price card (none of them states a price), the live form shell replaced by the shared quote form, the buyer's guide rendered as live markup where it is a tabbed panel, and the neighbourhood marquee scrolling inside its own block.

| Rule | Change | Pages |
|---|---|---|
| R2 | review-block project line "Character animation, motion graphics, 2 revision rounds, delivered in 14 days" becomes "…delivered in 3 to 4 weeks" | Atlanta, Boston, Dallas, Portland, Seattle |
| the one rating | "5 Stars / Flawless Google rating" and "5.0 / 5.0 verified client rating" become "4.9 / from 100+ Google reviews" through the site-wide rewrite | all 12 |

No other copy edit was needed: none of the 12 states a price, a rush offer or a day count outside that one review line.

Kept as written:
- "We are not based in {City} and we do not pretend to be." on all 12. Unlike New York, this is accurate for those cities, so R8 leaves it exactly as live. Only the New York page was corrected.
- The three "guarantee" sentences on Chicago, Philadelphia and San Francisco, which are about the client's own compliance exposure ("We flag anything that reads as a guarantee, a projection or an implied return while it is still words on a page"), not a promise from us.
- The rhetorical "faster than" lines on Dallas, Houston and Washington DC ("filters the list of animation studios in Dallas faster than any showreel", "narrows a list … faster than anything else", "far faster than a page of text"), which are not delivery claims.
- "Money has moved through San Francisco since the gold rush" (not a rush offer).
- Every city statistic with its source, and the own stats in the shared stat strip ("100% Client Satisfaction", "50+ Industries Served", "10yrs+ In Animation", "Verified Studio"), which are on the items-for-approval list from batch 1.
- The live review block on Atlanta, Boston, Dallas, Portland and Seattle (James L., Co-Founder and CEO of a SaaS Platform in New York; Sarah K., Head of L&D at a Financial Services Group in London; Marcus R., VP Marketing at a HealthTech Company in San Francisco) is held until you confirm the reviewers, as on every page so far; the homepage set shows instead.

R8: none of the 12 claims a local office, address, local team or local phone number. R10: no LocalBusiness, PostalAddress, geo or telephone node exists on any of them and none was added; only Houston's live FAQPage is emitted, with the visible questions. R11: no link block was added.

## Batch 6-anime: the 5 remaining /anime-animation-studio-{city}/ pages · 2026-11-22
Chicago, Los Angeles, San Francisco, Seattle, Texas, all on the service template (live-content variant), custom quote like the rest of the anime work: no price card, the buttons open the quote form.

| Rule | Change | Pages |
|---|---|---|
| R1 | "Rush delivery is available for campaigns with fixed launch dates or convention deadlines…", "Rush delivery is available for time-sensitive campaigns." and "Rush delivery options are available for campaigns with hard deadlines." removed, the surrounding sentences kept (body and FAQ schema), exactly as on the six anime style pages in batch 4 | all 5 |
| R1 | "Chicago clients with convention deadlines get dedicated rush slots." and "Seattle clients with Sakura-Con or convention deadlines get dedicated rush slots." become "Tell us your deadline on the form and we'll confirm what's possible." | Chicago, Seattle |
| the one rating | "5.0 ★ / Client Rating" becomes "4.9 / from 100+ Google reviews" through the site-wide rewrite | all 5 |

Kept as written: the stage timelines in the six-step process ("Timeline: 24 hours", "1 to 2 weeks", "2 to 8 weeks", "3 to 7 days", "Agreed date") and the FAQ ranges ("2 weeks for a short VTuber debut animation to 8 to 16 weeks for a full anime opening or pilot episode", "6 to 10 weeks through the full pipeline", "12 to 20 weeks" for a pilot), which are stage durations and ranges rather than a stated delivery date, as approved for the anime style pages in batch 4; every market figure with its source (the $34.9B global anime market growing to $66.7B, Anime Expo's 422,000 visitors and $115M impact, Crunchyroll subscriber data, the Texas game-studio statistics); and the named third parties in industry context (Crunchyroll, Nintendo of America, Sentai Filmworks, Take-Two), which R6 allows outside sales copy.

R8: none of the 5 claims a local office, address, local team or local phone number. R10: no LocalBusiness, PostalAddress, geo or telephone node exists on any of them and none was added; each live FAQPage is emitted with its visible questions. R11: no link block was added.

## Published Australian prices · 2026-11-22
Owner decision: the six AU explainer city pages publish Australian prices, AU$3,950 (Launch) and AU$7,900 (Growth). One USD was 1.51 AUD on the day they were set; these are published prices held in `content/pricing.json` ("currencies"), not a conversion done at render time, so they do not move with the rate. A page opts in with `"currency": "AUD"` in its config; every other page is unchanged and still shows $2,500 and $5,000.

Pages: /explainer-video-production-{adelaide,brisbane,canberra,melbourne,perth,sydney}/. On each one the AUD figures now appear in the price card, the estimate quiz and the trust band summary ("Custom animated explainer videos from AU$3,950, delivered in 3-4 weeks…").

Body and structured data (replacing the USD figures put in earlier the same day under R5):
| Page | Before (live) | Now |
|---|---|---|
| /explainer-video-production-adelaide/ | "14-day delivery from $1,500." (Service description) | "3 to 4 week delivery from AU$3,950." |
| /explainer-video-production-adelaide/ | schema priceRange "AU$1,500 to AU$15,000" | "AU$3,950 to AU$7,900" |
| /explainer-video-production-adelaide/ | "Explainer video production for Adelaide businesses starts at AU$1,500 for a 60-second custom 2D animated video." | "…starts at AU$3,950…" (body + FAQ schema) |
| /explainer-video-production-brisbane/ | "Brisbane explainer video production starts at AU$1,500 for a 60-second custom 2D animated video." | "…starts at AU$3,950…" (body + FAQ schema) |

Why these figures: our own AU pages state the market as "professional broadcast quality typically starts from around $5,000 to $10,000 in Australia", freelancers and marketplaces at "$1,500 to $4,000" (Melbourne, Perth) or "$2,000 to $5,000" (Brisbane, Sydney), and boutique studios at "$5,000 to $15,000 per minute". Independent Australian guides put a 60-second 2D explainer at A$3,000 to A$6,000 for template work and A$5,000 to A$20,000 for custom production. AU$3,950 sits above USD parity (US$2,616 at 1.51), below the A$5,000 professional floor our own pages quote, and clear of the freelancer band.

Still in USD on those pages, both noted rather than changed: the related-services card for /explainer-video-pricing/ shows that page's own meta description ("Explainer video pricing from $2,500…"), and the quote form's budget brackets ("$2,500–5k", "$5k–10k", "$10k–20k") are shared site-wide.

## Owner decisions: five reviewers confirmed, and GST · 2026-11-22

### Reviewers confirmed
James L. (Co-Founder and CEO, SaaS Platform, New York), Sarah K. (Head of L&D, Financial Services Group, London), Marcus R. (VP Marketing, HealthTech Company, San Francisco), Lauren K. and Daniel P. are confirmed real and added to `content/reviews-confirmed.json`, so they show alongside the homepage review set with their quotes, names, roles and project lines.

That un-holds them on ten pages, four more than the ones under review: /animation-studio-{atlanta,boston,dallas,portland,seattle}/ and /2d-animation-studio/ (James L., Sarah K., Marcus R.), and /explainer-video-production-austin/, /fintech-explainer-video/, /healthcare-explainer-video/ and /motion-graphics-services/ (Lauren K., Daniel P.). The last three were held in batches 1 and 3, so this reverses those entries.

Four parts of each live review card still do not render, because the review design has no slot for them: the card headline above the quote (a sentence the quote repeats word for word), the "Read full review" link, the avatar initials, and the per-review result figures. The review *stats* stay held as unsourced, as decided in batch 1: "98% On-Time Delivery", "85% Client Return Rate" and the per-review completion-rate numbers.

### GST
Magic Motion Studio is not registered for GST and charges none, so AU$3,950 (Launch) and AU$7,900 (Growth) are the full prices. The line "No GST applies" now sits under the price card on all six AU explainer city pages. It is held with the amounts in `content/pricing.json` ("currencies"), so it travels with any page that opts into AUD. "inc. GST" and "+GST" are never to be written. /explainer-video-pricing/ has no Australian line yet, so there was nothing to add the note to there; step 7 will carry it when the AU line is added.

## Owner decision: review stats un-held · 2026-11-23
The review stats confirmed in batch 1 now render. Two template additions, both driven by live content and used only where a page has it:

- The live review stat row renders under the review carousel: "4.9 / from 100+ Google reviews", "98% / On-Time Delivery", "1,000+ / Videos Produced" and "85% / Client Return Rate" on /explainer-video-production-austin/, /healthcare-explainer-video/, /fintech-explainer-video/ and /motion-graphics-services/.
- Each confirmed live review keeps its own card headline above the quote and its project line under the name, so Sarah K.'s "Completion rates up from 61% to 94%", James L.'s "Closed our Series A round within six weeks" and Marcus R.'s headline appear on /animation-studio-{atlanta,boston,dallas,portland,seattle}/, with their project lines.

| Rule | Change | Pages |
|---|---|---|
| R2 | Sarah K.'s project line, visible for the first time, "3 languages, cut-out animation, full sound design, delivered in 21 days" becomes "…delivered in 3 to 4 weeks", matching the treatment already applied to James L.'s line on the same cards | /animation-studio-{atlanta,boston,dallas,portland,seattle}/ |

The live "500+ / Videos Produced" in those stat rows already renders as "1,000+" through the standing figure fix. Still not rendered, because the review design has no slot for them: the avatar initials and the "Read full review" link. Still held: "50+ Brands Served", which was not part of the confirmation.

## Step 7 group A: the studio pages · 2026-11-23
/2d-animation-studio/, /anime-animation-studio/ and /frame-by-frame-anime-animation/ move to the service template, live-content variant. Design only apart from one rule fix.

| Rule | Change | Page |
|---|---|---|
| R1 | "Rush delivery available for fixed launch and convention deadlines." (process note) and "Rush delivery is available for fixed launch dates and convention deadlines." (FAQ answer, body + schema) removed, the surrounding sentences kept, as on the six anime style pages in batch 4 | /frame-by-frame-anime-animation/ |

No other copy edit was needed: none of the three states a day count, a held stat or an unapproved price. /anime-animation-studio/ and /frame-by-frame-anime-animation/ are custom quote, so neither shows a price card (R5). /2d-animation-studio/ keeps the approved 2D prices ($2,950 Launch, $4,450 Growth) in the shared card.

Rendering notes: /2d-animation-studio/ renders its "Our Work" section as live markup, because the video treatment dropped three live images (a corporate explainer still, a screenshot and the Bee-Bot character). /frame-by-frame-anime-animation/ renders its "Frame-by-Frame vs Rigged Animation" section as live markup, because neither the comparison nor the generic block layout reproduced it word for word. Both now keep every live word and image. /2d-animation-studio/ has two FAQPage nodes on live; as on every rolled-out page they become one, listing exactly the 15 visible questions. Its James L., Sarah K. and Marcus R. reviews show with the headlines and project lines un-held yesterday.

## Step 7 group B: the money pages · 2026-11-23
/animation-video-cost/ and /explainer-video-pricing/ move to the service template, live-content variant.

| Rule | Change | Page |
|---|---|---|
| R2 | "Magic Motion Studio's standard turnaround is 14 business days for approved projects" becomes "…is 3 to 4 weeks for approved projects" (body + FAQ schema) | /animation-video-cost/ |

### The Australian line (new, owner 2026-11-23)
/explainer-video-pricing/ keeps USD as its main price and gains one added block under the plans: "Australian pricing: Launch AU$3,950 / Growth AU$7,900. No GST applies." followed by links to the six AU explainer city pages. The amounts, the symbol and the GST note all come from `content/pricing.json` ("currencies"), so the line and the AU city pages can never drift apart. It is marked `data-block="added"` like the other shared blocks, and a page opts in with `"auLine": true`.

Kept as written on /animation-video-cost/: every market figure in its six comparison tables, each already framed as the market ("All prices below are for a 60-second video at professional studio rates", "Who you hire changes the animation video cost", the Australian market section, the freelancer and DIY columns, the budget tiers). Our own prices in that guide are the approved ones and each names its service.

Rendering notes: three sections of /animation-video-cost/ render as live markup, because the parsers dropped content from them: the work section (three live images), the "Studio vs Freelancer vs DIY" section (its "See Pricing and Packages" link) and the budget-tier section (the Magic Motion Studio package comparison paragraph). /explainer-video-pricing/ skips its live form shell, as every rolled-out page does, and its Google review cards show without their dates and "Posted on Google" lines, as on the other pages carrying that review set.

### Open question (step 7)
- /animation-video-cost/ calls our plans "Starter and Pro" ("Magic Motion Studio's Starter and Pro packages cover the first two tiers above. The Starter package includes…"). The approved plan names are Launch and Growth. Left as live, since renaming is a copy change: confirm and I will rename them wherever the old names appear.

## Step 7 group C: /about-us/ · 2026-11-23
/about-us/ moves to the service template, live-content variant. No copy edit was needed: it states no price, no day count, no rush offer and no held stat. Its live "New York-based animation production company" wording now renders as written, since the Woodhaven studio is confirmed.

The page has no live FAQ section, which no rolled-out page had hit before: `lib/service.ts` and the template now accept `faq: -1` and render no FAQ block rather than crashing, the same shape as the `process: -1` guard.

## Step 7 follow-ups: titles, plan names, "50+ Brands Served" · 2026-11-23

### 1. The six explainer city titles are back to the live wording
Reverted, so all 155 titles now match live exactly. The R2 fixes in each page's body, meta description, headings and structured data stay.

| Page | Title (live, restored) | Proposed in step 6, now a Phase 4 suggestion |
|---|---|---|
| /explainer-video-production-adelaide/ | Explainer Video Production Adelaide \| Proven 14-Day Delivery | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-austin/ | Explainer Video Production Austin \| 14 Days \| Magic Motion Studio | "… \| 3 to 4 Weeks \| …" |
| /explainer-video-production-brisbane/ | Explainer Video Production Brisbane\| Proven 14-Day Delivery | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-melbourne/ | Explainer Video Production Melbourne\| Proven 14-Day Delivery | "… \| Proven 3 to 4 Week Delivery" |
| /explainer-video-production-miami/ | Explainer Video Production Miami \| 14 Days, Pricing Upfront | "… \| 3 to 4 Weeks, Pricing Upfront" |
| /explainer-video-production-sydney/ | Explainer Video Production Sydney \| 14 Days, Pricing Upfront | "… \| 3 to 4 Weeks, Pricing Upfront" |

The six approved title diffs were removed from baseline/approved-diffs.json, since there is nothing left to approve. Note that each of these titles still promises a 14-day delivery to anyone reading the search result, while the page itself says 3 to 4 weeks.

### 2. Plan names: Launch and Growth everywhere
| Page | Before (live) | After |
|---|---|---|
| /animation-studio-{austin,chicago,los-angeles,new-york,philadelphia,san-francisco,washington-dc}/ | "Source files on the Pro plan." | "Source files on the Growth plan." |
| /2d-animation-studio/ | "…included in the Pro package and are available as an add-on for the Starter package"; "The Pro package includes source files as standard." | "…included in the Growth plan and are available as an add-on for the Launch plan"; "The Growth plan includes source files as standard." |
| /animation-video-cost/ | "Magic Motion Studio's Starter and Pro packages cover the first two tiers above. The Starter package includes…. The Pro package adds…" | "…Launch and Growth plans cover…. The Launch plan includes…. The Growth plan adds…" |
| /best-explainer-video-companies-in-australia/ | "all source files as standard with our Pro package" | "…with our Growth plan" |
| /how-long-should-an-explainer-video-be/ | "all Growth and Premium packages include multiple aspect ratios" | "all Growth plans include multiple aspect ratios" (we have two plans, so there is no Premium) |

Left alone, because they are market tiers rather than our plans: "Premium tier:" on /explainer-video-company-in-new-york/, "Premium tier ($12,000 to $30,000+ AUD)" on /what-is-an-explainer-video/, "Full (Premium tier)" on /toon-boom-harmony-vs-clip-studio-paint/ (a software licence), and the budget-tier wording "Premium packages add custom music composition…" on /animation-video-cost/.

### 3. "50+ Brands Served" is confirmed and not held
It renders on /explainer-video-production-austin/. On /healthcare-explainer-video/, /fintech-explainer-video/ and /motion-graphics-services/ it is absent for a different reason: the clean-hero decision of 2026-11-18 removed the whole hero stat row on those pages as a repeat of the trust band. Nothing holds the claim now, so restoring those three hero rows is a design call, not a claims one, and it would also bring back "1,000+ Videos Produced" and "3–4 weeks Standard Delivery" next to the trust band that already carries both.

## Step 7 group D: the last four pages · 2026-11-23
/blogs/, /contact/, /privacy-policy/ and /terms/ leave the import template, so all 155 sitemap URLs are on the new design.

| Page | What changed | Live words |
|---|---|---|
| /blogs/ | Routed to the same `ArchiveList` the paginated pages and the category archives use, instead of the import template | listing only, see the note below |
| /contact/ | New two-column design: the live heading, intro and the four contact cards (email, Calendly, response time, the Woodhaven address) on the left, and the same quote form every page closes with on the right, same component and same fields | 131/131 |
| /privacy-policy/ | New `LegalPage` layout: site header and footer, the display face for the title, a "last updated" date from the page's own modified date, and one readable 760px column. No pricing, reviews or calls to action | 1,531/1,531 |
| /terms/ | Same layout | 1,641/1,641 |

The live contact form's success and error states ("Message sent!", "Something went wrong…") are dropped by the shared render, as on every other page, because the quote form handles those itself.

**One thing to decide about /blogs/.** The archive design lists posts by date. Live's page 1 opened with a curated set (the cost and anime posts), so seven of its card titles now sit on page 2 instead, and text overlap against the live page is 0.12. Nothing is lost: every post keeps its URL and every title is still linked from the archive, one page further in. Approved as a diff so the build passes, but if you would rather page 1 reproduced live's order, that is a change to `lib/archives.ts` and I can do it.

## Step 7 decisions: titles, work rows, trust stat, blog order · 2026-11-23

### 1. The six city titles, fixed minimally (R2 applies to titles too)
Only the day count changes; the rest of each title is byte for byte as live.

| Page | Live | Now | Length |
|---|---|---|---|
| /explainer-video-production-adelaide/ | Explainer Video Production Adelaide \| Proven 14-Day Delivery | … \| Proven 3–4 Weeks | 54 |
| /explainer-video-production-brisbane/ | Explainer Video Production Brisbane\| Proven 14-Day Delivery | … \| Proven 3–4 Weeks | 53 |
| /explainer-video-production-melbourne/ | Explainer Video Production Melbourne\| Proven 14-Day Delivery | … \| Proven 3–4 Weeks | 54 |
| /explainer-video-production-miami/ | Explainer Video Production Miami \| 14 Days, Pricing Upfront | … \| 3–4 Weeks, Pricing Upfront | 61 |
| /explainer-video-production-sydney/ | Explainer Video Production Sydney \| 14 Days, Pricing Upfront | … \| 3–4 Weeks, Pricing Upfront | 62 |
| /explainer-video-production-austin/ | Explainer Video Production Austin \| 14 Days \| Magic Motion Studio | … \| 3–4 Weeks \| Magic Motion Studio | 67 |

Three land at 53 to 54 characters. Miami, Sydney and Austin come out at 61, 62 and 67: "3–4 Weeks" is two characters longer than "14 Days", and Austin's live title was already 65. Getting those three under 60 means dropping live words ("Pricing Upfront", or "| Magic Motion Studio"), which the brief rules out, so they stay slightly long. Logged as approved title diffs.

### 2. Shared work rows on the 12 explainer city pages
`workRows` set to the five verified projects (Bitzer AG, Enter Tech, LLC Booster, Homes by Westbay, Bee-Bot), placed after the trust band. The multi-format and anime city pages keep only their own live work.

### 3. Trust band timeline stat dropped on the 19 multi-format and anime pages
The 13 `/animation-studio-{city}/` pages now set `noTimelineStat`, so the shared band shows the rating, the video count and the views, without "3–4 weeks, brief to final". The 6 `/anime-animation-studio-{city}/` pages are custom quote and already dropped it. Note the closing form's guarantee list still reads "3–4 weeks, brief to final" on those pages; say the word if that should go too.

### 4. /blogs/ reproduces live's page 1
`lib/archives.ts` now orders the blog index by the live page's own link order and, for page 1, lists every post exactly as live did. The paginated pages are unchanged.

## Step 7 final decisions · 2026-11-24
1. **Titles over 60 characters stay as they are.** Miami (61), Sydney (62) and Austin (67) keep every live word; only the day count changed.
2. **The closing form's timeline promise** is hidden on the 19 pages that also drop the trust band's timeline stat: the 13 `/animation-studio-{city}/` pages (via `noTimelineStat`) and the 6 `/anime-animation-studio-{city}/` pages (custom quote). Its guarantee list there reads "Full rights to your video", "3 revision rounds", "One team, no handoffs". The explainer pages keep "3–4 weeks, brief to final".
3. **The blog index uses live's two card labels.** "Investor Relations Video: 6 Essential Compliance Rules" and "2D Animation for Marketing: Does It Still Work in 2026?" now label those cards, from `content/archive-labels.json`. Archive cards only: both posts keep their own title and H1. The per-word check against the live index reports 0 genuinely missing live tokens, and the remaining text-overlap figure is owner-approved as a baseline artifact (see the review sheet for the evidence).

## Fix: navigation scroll, menu closing, menu contents · 2026-11-24
Three navigation bugs the owner found. All three were reproduced first with a Playwright script across four page types (home, service, blog post, city page) at 390 and 1440, desktop and touch, then re-run after the fix.

**1. Scroll position on page change.** Nothing in the code was blocking Next's scroll reset: no `scroll={false}`, no custom `scrollRestoration`, no smooth-scroll library, and no element replacing the window as the scroll container. Next's own reset simply lost the race on some routes: measured from 3,000px, two of the eight page-and-width combinations opened the new page still at 3,000. `components/ScrollToTop.tsx` now resets the scroll on every pathname change, with two exceptions kept deliberately: a URL with a hash scrolls to its anchor instead (`html` keeps `scroll-padding-top: 96px` for the fixed nav), and Back or Forward leave the browser's own restoration alone, so `history.scrollRestoration` stays "auto".

**2. The menu panel stayed open.** It was a native `<details>`, which only closes when its own summary is clicked again. Replaced by `components/MenuPanel.tsx`, a controlled panel that closes on a link click, on any route change (the header gives it `key={pathname}`, so it remounts closed), on a click or tap outside it, and on Escape, which returns focus to the ☰ button. While open: `aria-expanded` and `aria-controls` on the button, page scroll locked on phones only, and Tab kept inside the panel.

**3. The menu was missing most of the site.** It listed 10 links, built from the desktop nav. It now lists 17, taken from live's main menu and footer and grouped so the panel stays short:
- Services: Explainer videos, 2D animation, Anime animation, Motion graphics, 3D animation, Pricing
- Industries: SaaS, Startups, Fintech, Healthcare, Real estate, Corporate
- Company: Work, Case studies, Blog, About, Contact

The six that were missing (2D animation, Motion graphics, 3D animation, Blog, About, Contact) are in, along with Case studies. The list lives in `content/site.json` under "menu". The panel caps its height and scrolls inside itself: verified at 1440×600 (bottom 593 of 600) and 390×640 (bottom 633 of 640).

Measured after the fix, all 8 page-and-width combinations: navigation lands at 0, the panel closes on navigation, Back restores the previous position, a same-page `#book` click still scrolls to the anchor and clears the fixed nav (target top 96px). Screenshots of the open panel: `review/nav-fix/`.

## Perf + a11y + SEO fixes from Lighthouse · 2026-11-24
Loading hints, heading levels, tap targets and two meta descriptions. **No page's words change**, with one exception, logged below: the anchor text of the "Learn more" links on the six anime city pages, which the owner approved.

### 1. Anchor text: "Learn more" on the 6 anime city pages (owner-approved)
A generic "Learn more" tells a crawler and a screen reader nothing about where the link goes. Anchor text now names the destination; the `href`, the card, the heading and every other word are unchanged. 21 links on 6 pages, as page-scoped edits in `content/services/anime-animation-studio-{city}.json`.

| Link target | Before | After |
|---|---|---|
| /anime-opening-animation-studio/ | Learn more | See our anime opening animation service |
| /anime-trailer-production/ | Learn more | See our anime trailer production service |
| /frame-by-frame-anime-animation/ | Learn more | See our frame-by-frame anime animation service |
| /vtuber-animation-studio/ | Learn more | See our VTuber animation service |
| /anime-music-video-production/ | Learn more | See our anime music video service |
| /how-to-get-your-manga-animated/ | Learn more | Read our guide to getting your manga animated |
| /anime-animation-studio/ | Learn more | See our anime animation studio |

Chicago, Seattle and Texas carry six of these each; Los Angeles, New York and San Francisco one each. The live-content check now reports "learn" and "more" as the only missing live words on those six pages.

### 2. Meta descriptions on the two category archives (owner-approved)
Live left both empty, so Google wrote its own. Both are under 155 characters, in `content/archives.json`, and both are recorded in `baseline/approved-diffs.json` (check `description`).

| Page | Live | Now | Characters |
|---|---|---|---|
| /category/anime/ | (none) | "Anime animation guides from Magic Motion Studio: how openings, trailers, pilots and manga adaptations are made, what they cost and how to brief a studio." | 153 |
| /category/explainer/ | (none) | "Explainer video guides from Magic Motion Studio: scripts, storyboards, voiceover, cost and timelines, plus examples by industry and by city." | 140 |

The paginated archive pages are `follow, noindex` and were left alone.

### 3. Heading order (owner-approved: levels only, same look)
11 pages skipped a heading level, which Lighthouse flags and a screen-reader outline reads as a missing section: 9 posts went h2 to h4 inside a section, and `/2d-animation-studio/` and `/contact/` went h1 to h3 because the live hero's form heading sits directly under the H1.

`lib/render.ts fixHeadingOrder` changes the tag only. Where a level changes, the tag keeps an `as-h{original}` class and `app/globals.css` gives it the look of the level it had, so nothing on any page moves or resizes. Headings whose level was already correct are untouched, so the 29 pages with a section that legitimately starts at h3 are unchanged.

Pages fixed: `/2d-animation-services-in-canberra/`, `/2d-animation-studio/`, `/anime-vs-2d-animation/`, `/best-anime-animation-studios-usa/`, `/contact/`, `/how-much-does-an-anime-opening-cost/`, `/how-to-brief-an-anime-studio/`, `/how-to-commission-anime-animation/`, `/how-to-make-an-anime-pilot/`, `/how-to-write-an-explainer-video-script/`, `/what-is-frame-by-frame-animation/`. A sweep of all 155 URLs now finds 0 pages with a skipped level. No heading text changed, and `seo:parity` records no heading difference (the baseline holds H1 to H3 text, and every heading text is still present).

### 4. Tap targets (owner-approved)
A stand-alone link in live markup sits alone in a plain `div`, so its box was only the 18 to 21px line height, under the 24px minimum. `app/globals.css` adds 4px of vertical padding to those links inside `.post-prose` and `.cs-live`. Inline links inside a paragraph, list item, heading or table cell are exempt from the rule and were left alone, so no line spacing changes.

### 5. Loading hints only, no markup or words changed
| Change | Where | Why |
|---|---|---|
| Live images get a `srcset` and `sizes` through Next's image route (`responsiveLive`) | case studies, blog posts, raw live service sections | The live copy carries the original WordPress uploads: the widest is 3271px and 635 KB, shown at 380px. The same file now arrives as AVIF at the width the layout asks for: 635 KB becomes 17 KB. `src`, `alt`, `title`, `width` and `height` are untouched, and `seo:parity` reads `/_next/image?url=` back to the original path. |
| `images.formats = ["image/avif", "image/webp"]` | `next.config.ts` | CLAUDE.md Phase 5 ("AVIF/WebP"). |
| Case-study hero poster gets a `srcset` | `components/CaseStudy.tsx`, `components/YouTubeFacade.tsx` (new `posterSet` prop) | It is the LCP image on all 7 case studies. |
| Live YouTube embeds become the no-JS facade (`ytFacade`) | raw live sections, posts, case studies | `/animation-video-cost/` held a real `<iframe src="youtube.com/embed/...">`, so every visitor downloaded the YouTube player: 1.6 MB of script, 0.5 MB of CSS and about 200 ms of blocking time, play or no play. `srcdoc` now holds the poster and a play link, and a browser ignores `src` while `srcdoc` is set, so the player loads on the first click. Same element, same place, same title, same video, and no JavaScript of ours. |
| Live `<video>` gets `preload="none"` (`deferVideo`) | case studies, posts | The Dolan page downloaded 1.1 MB of animatic and film before the hero had painted. The element, its sources and its controls are unchanged; the file downloads on play. |

## Batch B-FIX: media that will not exist after the domain switch (owner, 2026-11-24)
Every upload is served from the deployment's own `public/`; after the switch there is no WordPress behind `/wp-content/uploads/`. `npm run uploads` found 22 referenced upload URLs that do not return 200. The lists live in `content/media-fixes.json`; the structured-data change is applied by `lib/schema.ts` and the live-copy change by `lib/render.ts`.

| Change | Where | Before | After |
|---|---|---|---|
| Dead schema `logo` URL repointed | 95 pages (`mms-logo.png`), 20 pages (`2024/01/magic-motion-studio-logo.png`), 7 pages (`logo.png`), `/motion-graphics-services/` (`2023/07/magic-motion-studio-logo.svg`) | `…/wp-content/uploads/mms-logo.png` and the three others, all 404 on live WordPress as well | `…/wp-content/uploads/2020/06/Magicmotionstudiologo.png`, the logo in `content/site.json` |
| Dead schema `image` URL repointed | `/animation-video-cost/` | `…/uploads/animation-video-cost-guide-2026.jpg` (404 on live) | the page's own featured image, `…/uploads/2026/05/2d-animated-mascot-character-childrens-animation-magic-motion-studio.jpg` |
| Dead schema `image` URL repointed | `/how-much-does-an-explainer-video-really-cost-in-2026/`, `/how-long-should-an-explainer-video-be/` | `…/uploads/explainer-video-cost.jpg`, `…/uploads/how-long-explainer-video.jpg` (404 on live) | each post's own featured image, `/blog/explainer-video-pricing.webp` and `/blog/explainer-video-length.webp` |
| Dead schema `thumbnailUrl` / `image` repointed | `/` and `/homes-by-westbay-real-estate-explainer-video/` | `…/uploads/2026/06/homes-by-westbay-mortgage-tips-animation-scene-01-magic-motion-studio.jpg` (404 on live) | `…/uploads/2026/07/HOMES-BY-WESTBAY-EXPLAINER-1024x575.png`, the case study's own poster |
| 5 `VideoObject` nodes removed | `/` | `contentUrl` pointed at `EP-01.mp4`, `Japan-Style-Anime.mp4`, `Story-animation-Final.mp4`, `videoplayback_3.mp4` and `2025/12/Meme4_Animation-1223.mp4`: served by WordPress today, gone after the switch | removed. None of the five is on YouTube yet (`content/youtube-uploads.md` rows 5, 9, 10, 13, 14), and two of them, Story Animation and the Meme4 clip, are on the owner's hold list, so there was nothing to point them at. The homepage keeps its other 7 VideoObjects |
| 8 `VideoObject` nodes removed, and the `ItemList` holding them | `/educational-animation-series/` | an ItemList of the 8 Enter Tech episodes, each `contentUrl` a `…/uploads/2026/06/enter-tech-*.mp4` that 404s on live today | removed; the page keeps its own VideoObject and CreativeWork. The episode previews and posters on the page are unchanged |
| Live `<iframe>` playing an upload becomes the YouTube facade (`uploadEmbeds`) | `/bee-bot-educational-animation/` | `<iframe src="https://magicmotionstudio.com/wp-content/uploads/2026/06/beebot-session1-animation.mp4">`: the browser's own player, loading a 62 MB file from WordPress | the same element, pointed at the Bee Bot video on YouTube (`xNGYuMAsJ7k`, owner-confirmed) and rendered as the site's click-to-play facade |
| Absolute upload URLs in live copy become root-relative (`localUploads`) | `/dolan-christmas-animation/` (the film and the animatic) | `https://magicmotionstudio.com/wp-content/uploads/…` fetched from WordPress | `/wp-content/uploads/…`, the copies already in `public/`, which is what the other 558 upload tags do |
| 4 live-referenced favicon files copied into the repo | `public/wp-content/uploads/2026/07/cropped-Magicmotion-Favicon-{32,180,192,270}.png` | served by WordPress only | 32 KB in the repo, same paths, so old references keep working |
| `content/media-cdn.txt` deleted | - | listed the videos as "served from the media CDN at the same path" | the owner decided against a CDN on 2026-11-02 (`content/video-manifest.md`); the file described a setup that does not exist |

## Owner confirmations, 2026-11-25 (no text changed)
The owner confirmed these as true, so nothing about them is held or rewritten. Listed here because the earlier batches recorded them as unconfirmed:

| Confirmed | Where it renders |
|---|---|
| "47+ anime projects", "10+ years in animation", "30+ countries served", "100% client satisfaction", "Verified Studio" | the stat tiles on /anime-animation-studio/ and the anime city pages |
| A.B. (Manga Creator, United States), Dr. Myke Merrill (Author, Consultant & Speaker), S.K. (VTuber Debut Client, United Kingdom) | the review cards on /anime-animation-studio/, now listed in `content/reviews-confirmed.json` |
| Founded in 2016, and the Usman Masood founder quote | the founder block on /anime-animation-studio/ |

Two display fixes are approved with them, and neither changes a value or a word:

| Fix | Before | After |
|---|---|---|
| A stat tile shows one value | the live counter badge and the value, side by side: "1K" then "1000+ Videos Delivered" | "1000+ Videos Delivered" |
| A review shows one name | the avatar initials repeated as the role: name "A.B", role "A.B." | name "A.B.", role "Manga Creator, United States" |

## /anime-animation-studio/: trust mosaic removed (owner, 2026-11-25)
| Change | Where | Before | After |
|---|---|---|---|
| The trust mosaic under the hero is removed | /anime-animation-studio/ only | "Our Promise · Every style, beautifully. · Anime · Explainer · Sitcom · All animation. One studio.", the six stat tiles ("1000+ Videos Delivered", "4.9 from 100+ Google reviews", "100% Client Satisfaction", "50+ Industries Served", "10yrs+ In Animation", "Every Style & Industry") and the wall of 18 stills behind them | removed; the page goes from the hero and trust band straight to the showreel. The same block stays on the other 22 pages that carry it |

Parity: the 18 stills are an approved `image-missing` difference on this page (`baseline/approved-diffs.json`). No other page changes.

## /anime-animation-studio/: the live lines above the closing form removed (owner, 2026-11-25)
| Change | Where | Before | After |
|---|---|---|---|
| The live block above the quote form is dropped | /anime-animation-studio/ (config `closingExtras: false`) | the old form's strapline and chips sat above the new form and repeated it: "Tell us about your project", "Anime animation studio production from Magic Motion Studio, New York", "We respond within 1 business day. No obligation.", "Quote within 1 business day", "Frame-by-frame, no AI", "100% IP ownership on delivery", "Worldwide clients welcome" | the section's own heading, intro and the quote form. "Tell us about your project" still appears once, as the form's own field label |
| The old form's success message no longer renders anywhere | site-wide (`STATUS` in `lib/render.ts`) | "Thanks! We will be in touch within one business day with your quote and pipeline recommendation." rendered as body copy on the page, a hidden state of the WordPress form | removed, like "You're all set!" and "Something went wrong" already were |

## /anime-animation-studio/: delivery chip on the Character Animation card (owner-approved copy addition, 2026-11-26)
| Change | Where | Before | After |
|---|---|---|---|
| New chip text on the third package card | /anime-animation-studio/ only (config `packageTiming`); no other page carries this card | "Anime Character Animation" had no delivery line, so its card had no chip and sat out of line with the other two | chip reads "Timeline based on scope" (owner: no fixed turnaround, it depends on requirements) |

Owner-approved wording. It is not a duration and must not be reused as one; the other two cards keep their live lines ("7 to 10 day delivery", "4 to 6 week delivery"). Display fix alongside it: package card titles reserve two lines from 1024px up, so a one-line name no longer lifts that card's chip and checklist. At 1440 all three chips and buttons now sit on the same line.

## Rollout batch A (owner, 2026-12-01): no copy changes
| Change | Where | Before | After |
|---|---|---|---|
| Not-included marker restored | /animation-video-cost/ budget tiers | four live `li.missing` items (Starter: "Custom character design", "Complex scene changes or multiple environments", "Source file handover"; Mid-Tier: "Source file handover") lost their class at import | shown crossed out with "Not included" for screen readers, as on the live page. Words unchanged |
| Hidden form state removed | /2d-animation-studio/ hero, and city pages where the state leads with an icon | "🎬 Got it / You will hear back within one business day…" and similar old-form states rendered as copy | removed, like "Thanks!" already was |
| Carousel counters removed | site-wide | "01 / 06" slider position labels | removed (controls, not copy) |

## /2d-animation-studio/: hero chips and quote card removed (owner, 2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Hero proof chips removed | /2d-animation-studio/ only (config `heroExtras: false`) | "1,000+ videos delivered", "10+ years in production", "5-star rated studio", "Animated in house", "Voiceover in 20+ languages" | removed |
| Old quote card removed | same | "Get a quote in 24 hours" / "Tell us about your project. You will get a real answer from the team that would animate it, not a sales sequence." / "Free quote. No obligation. Reply within one business day." | removed; the hero keeps its "Get a price in 24h" button |
| Trust mosaic removed | /2d-animation-studio/ only (config `skip: what`) | "Our Promise · Every style, beautifully. · Anime · Explainer · Sitcom · All animation. One studio.", the six stat tiles and the wall of stills | removed; the hero and trust band lead straight into the portfolio, as on /anime-animation-studio/ |

## Batch A follow-ups (owner answers, 2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Founding year | /about-us/: meta, OG and Twitter descriptions, story, timeline, numbers card, schema description and `foundingDate` (`content/edits.json`) | "since 2014", "founded in 2014", "founded in New York in 2014", timeline "2014 · Founded in New York", "Operating continuously since 2014", `foundingDate` "2014" | the same lines with 2016. The timeline's "2016 · Adopted Toon Boom Harmony" entry is unchanged, so 2016 now appears twice there |
| Trust mosaic removed | /frame-by-frame-anime-animation/ only (config `skip: what`) | "Our Promise · Every style, beautifully. …", the six stat tiles and the wall of stills | removed, as on /2d-animation-studio/ |
| Pricing card title | /2d-animation-studio/ (config `pricingTitle`) | "Explainer video cost" | "2D animation cost" (prices unchanged: $2,950 / $4,450) |
| Cost page table | /animation-video-cost/ | "Cost at a Glance" under the portfolio | kept there (no change) |

## Rollout batch B: display changes, no words changed (2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Place-name rows shown once | "Areas We Serve" on 7 /animation-studio-{city}/ pages | the live marquee printed every place name twice to loop | each name once, as chips under its label |
| Buyer's-guide counter removed | 7 city pages | "Question 01 of 06" under the tab panels | removed (slider chrome, like "01 / 06") |
| Buyer's-guide tabs shown as cards | 7 city pages | one question visible at a time behind tab buttons | every question visible, each under its own tab label |
| Plan switcher shown side by side | /explainer-video-pricing/ | Launch / Growth tab buttons over one card at a time | both cards side by side, each with its tab label |

## Step 0b: Batch B browser-review fixes (owner, 2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Revision rounds (accuracy rule) | city cost tables, Growth row: Austin, Chicago, LA, NY, Philadelphia, SF, DC | "plus 60 to 90 second runtime, five revision rounds," | "plus 60 to 90 second runtime, up to 3 revision rounds per stage," |
| Revision rounds | /explainer-video-pricing/ Launch card | "2 revision rounds" | "Up to 3 revision rounds per stage" |
| Revision rounds | /explainer-video-pricing/ Growth card | "5 revision rounds" + struck-through "was 2" | "Up to 3 revision rounds per stage" (strikethrough removed) |
| Revision rounds | /explainer-video-pricing/ FAQ | "The Launch plan includes 2 revision rounds and the Growth plan includes 5 revision rounds" | "The Launch plan includes up to 3 revision rounds per stage and the Growth plan includes up to 3 revision rounds per stage" |
| Revision rounds | /explainer-video-pricing/ | "…music composition, 2 revision rounds at every production stage," | "…music composition, up to 3 revision rounds per stage," |
| Hero proof chips removed | /explainer-video-pricing/ (`heroExtras: false`) | "1,000+ videos delivered", "10+ years in production", "Revisions included", "You own every file" | removed: they repeated the stats band and rendered with large empty gaps |
| Reviews at the foot | 13 city pages + pricing page | pricing: second section; LA and others without a review block: before the FAQ | after the FAQ, directly before the closing form |

## Rollout batch C: display changes, no words changed (2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Reviews at the foot | /3d-animation/, /anime-music-video-production/, 6 /anime-animation-studio-{city}/ pages | before the FAQ | after the FAQ, before the closing form |
| Tool rows | anime LA, NY, SF "Production software" | emoji + name + line as loose text | name and line as a feature list (emoji dropped as decoration) |
| Case-card figures | /anime-music-video-production/ "How the world's best artists commission…" | raw markup | four case cards in two columns, each with its own figures |

## Owner review of d9485fd + 259f0d4 (2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Sweden Rock Festival on hold | video tiles on 14 pages (/anime-animation-studio/, the 6 anime city pages, /anime-music-video-production/, /anime-opening-animation-studio/, /anime-pilot-production-studio/, /anime-style-marketing-video/, /anime-trailer-production/, /frame-by-frame-anime-animation/, /manga-animation-studio/) | "Sweden Rock Festival 2025" YouTube tile (ryG9mj3Wn9g) with its "Motion Animation" label | removed (`content/blocked-media.json` `onHold`, stripped at render); also removed from the anime and frame-by-frame row config (`videoWork`, `videoOrder`), from `related` on 5 case studies (bitbrawl, larry-n-leonard, 3d-character-animation-reel, hyper-episode-2, anime-style-ad) and from the unused ProofStrip name list. No share image used it. `content/work/sweden-rock-festival.json` stays unpublished (404) |
| AMV portfolio as video rows | /anime-music-video-production/ | tile grid | portfolio rows, order: BitBrawl Animation Teaser, Patchy, Meme Coin Anime, Japanese Style 2D Animation |
| Duplicate stats block removed | 13 /animation-studio-{city}/ + 6 /anime-animation-studio-{city}/ | wall of stills + six figure tiles under the trust band | removed |
| Growth card | /explainer-video-pricing/ | "+7 Only on Growth" incl. the revision line | "+6 Only on Growth", revision line removed |
| Pricing intro | /explainer-video-pricing/ | "adds the longer runtime, extra revision rounds and the full campaign asset suite." | "adds the longer runtime and the full campaign asset suite." |
| Anime step timings | every anime service page's process steps | duration chips ("1-2 weeks", "2-8 weeks", "Day 3") | "Timeline based on scope" (quote chips such as "24hr quote" unchanged) |
| Related-card prices on quote-only pages | anime, manga, VTuber, 3D pages (e.g. /anime-animation-studio-chicago/, /vtuber-animation-studio-usa/) | "VTuber animation cost estimates: debut animations ($1,200–$4,000), …" | "Quoted on the brief within 24 hours" |
| Revision rounds (accuracy rule) | /2d-animation-studio/ (script approval, 2×), /animation-video-cost/ (Starter tier), /anime-animation-studio-texas/, /bitzer-ag-animated-explainer-video/, /2d-animation-services-in-{canberra,melbourne,miami}/, /explainer-video-company-in-{austin,miami,melbourne,sydney,canberra,perth,new-york}/, /explainer-video-examples-that-convert/, /how-to-explain-a-complex-saas-product/ (H3 + body) | "two revision rounds" / "Two revision rounds" | "up to 3 revision rounds per stage" (wording per sentence in `content/edits.json` and the service configs) |

Left as written (owner 2026-12-01): James L.'s review project line "2 revision rounds"; /animation-video-cost/ item "6 · Revision Rounds" (a numbered heading) and "two to three structured revision rounds" (industry); /anime-animation-studio-pricing-breakdown/ "unlimited revision rounds" (listed as not included); industry statements on /2d-animation-services-in-{los-angeles,san-francisco}/, /explainer-video-company-in-san-francisco/, /best-explainer-video-examples-2026/, /explainer-video-storyboard/, /how-long-does-2d-animation-take/, /how-much-does-an-explainer-video-really-cost-in-2026/, /how-to-get-your-manga-animated/.

R7 check: on anime, manga, VTuber and 3D service pages every remaining dollar figure outside the quote form is a market or funding figure (market size, Kickstarter totals, economic impact), not a price. The form's budget options ("$2,500–5k" …) are the shared quote form.
Parity: stale text-overlap rules for /explainer-video-company-in-miami/ and the duplicate one for /corporate-explainer-video/ deleted.

## Design tracker row 3: /explainer-video-pricing/ to DESIGN-LOCK.md (2026-12-01)
No words changed. Section order now follows the locked reference: hero → trust band → "Turn Viewers into Customers with Explainer Videos" (before/after, in the locked "What changes" design) → process → plans + AU line → reviews → cost guide intro (panel) → chapters 01–06 (white / panel alternating) → FAQ → related → form. Before: plans second, reviews after the FAQ.

## Design tracker row 3 fixes (owner, 2026-12-01)
| Change | Where | Before | After |
|---|---|---|---|
| Unsourced stat held | /explainer-video-pricing/ before/after, "The Magic Motion Way" subhead | "84% of people say video convinced them to buy." | "No obligations, no hourly rates, no surprises." (this page's own closing-section line) |
| Plan-block figure tiles removed | /explainer-video-pricing/ plans | "1,000+ Animated videos produced", "10+ Years running the studio", "3M+ Views across client videos" | removed: the trust band directly above shows the same figures |
| Order | /explainer-video-pricing/ | compare, process, plans, reviews | plans directly after the trust band (page exception in DESIGN-LOCK.md), then compare, process, reviews |
| Hero eyebrow and paragraph removed (owner) | /explainer-video-pricing/ hero | "Explainer Video Pricing" eyebrow; "Every price on this page is the price you pay. … animation studio in Boston, Seattle, or Dallas." | removed. Boston, Seattle and Dallas stay linked from the related cards |
| Closing lines removed, heading centred (owner) | /explainer-video-pricing/ closing | ticks "No obligations", "Fixed price before we start", "Revisions included", "You own all files"; "Get a price in 24h" button; links "Book a Free Strategy Call", "View Our Portfolio" | removed; "Free Strategy Call · Ready to get your video produced? · Book a free 30-minute strategy call…" centred above the form (slim closing) |
| Pricing section in the locked design (owner) | /explainer-video-pricing/ | live plan block: intro "Two fixed plans, both published in full. Launch is $2,500 … invoiced separately."; "Book a free strategy call → / Walk away with a scope…"; "Need something custom? … Get a custom quote"; "Choose your plan" with both Launch/Growth cards side by side | the explainer page's pricing section (Pricing pill, link cards, Launch/Growth switcher, same plans and prices from content/pricing.json) under the page's own H2 "How much does an animated explainer video cost?"; "See the full cost breakdown" now jumps to the on-page cost guide |
| AU pricing line removed (owner) | /explainer-video-pricing/ | "Australian pricing: Launch AU$3,950 / Growth AU$7,900 · No GST applies. See Sydney, Melbourne, Brisbane, Perth, Adelaide and Canberra." | removed. The six AU city pages keep their AU$ prices and "No GST applies" |

## 2026-12-01: Pricing switcher mobile wrapping (owner-approved change to the locked component)
- `components/service/PricingPanel.tsx`: the "Best for ads" badge no longer wraps. Below 480px it shows on its own line above the switcher (right-aligned); in the tab it stays for screen readers. Tabs nowrap, one row, equal height at 360/390/430.
- "USD · fixed price" kept on one line (drops under the price as a group when needed).
- Desktop unchanged (1440 diff 0.0075%). Design lock re-baselined with owner written approval; recorded in docs/DESIGN-LOCK.md.

## 2026-12-01: Tracker row 4 /about-us/ to the design lock
- Founder block rebuilt on locked tokens (`components/service/sections/Founder.tsx`, `parseFounder` in lib/liveSections.ts): photo + facts + LinkedIn left (sticky on lg), story, figures, tool chips and quote card right. Fixes run-together tool names, duplicated figures and the loose quote attribution. No copy changed.
- Section backgrounds follow the lock rhythm (content/services/about-us.json).
- Removed the now-unused /about-us/ text-overlap approval from baseline/approved-diffs.json (page passes without it).

## 2026-12-01: /2d-animation-studio/ owner SEO/design update (Service group sample)
Design (docs/DESIGN-LOCK.md order): hero, trust band, "What makes us different" as the locked CompareChanges (live card titles as the MMS list with their full live text under each, the "Most studios" lines on the left), portfolio = the homepage "Work that did a job" rows (BitBrawl, Bee-Bot, Hyper, Larry N' Leonard; shared via lib/homeWork.ts; the "2D Animation Reel" row is gone), process, pricing (2D animation cost card), ONE reviews section (homepage set, then the confirmed 2D reviews, duplicates removed), lemon band (now "Fixed price from $2,950.", the 2D Launch price), six styles (panel scroller, 2-line teasers), ROI use cases, industries, software stack (scroller, 2-line teaser + Read more), "What is 2D animation" as the dark band (clamped + Read more), FAQ, related, form. The empty "Get in touch" strip is skipped.
SEO:
- Title "2D Animation Studio & Services | Magic Motion Studio" (was "2D Animation Studio | Character Animation & Video Production | Magic Motion Studio"); OG/Twitter title match.
- Meta "2D animation studio for brands: character animation, explainers and series made in Toon Boom Harmony. Fixed-price quote within 24 hours." (was "Professional 2D animation studio delivering character animation, explainer videos, and brand stories. Toon Boom Harmony studio. Free quote in 24 hours."); OG/Twitter match.
- H1 "The 2D animation studio built for your brand." (was "2D animation company built for your brand."), accent script on "2D animation studio".
- Hero eyebrow "Professional 2D Animation" (was "... Studio") so "2D animation studio" appears once in the first 100 words.
- H2 "Six styles of 2D animation services. One company."; H3 "2D character animation services" (was "2D Character Animation").
- FAQ cost answer: added "For typical budgets by project type, see our 2D animation cost guide." linking /2d-animation-cost/.
- Schema: Article and its Person author removed; VideoObject now describes the visible BitBrawl film (mxRJSxHpsD4, PT26S, uploaded 2024-04-17 per YouTube) instead of the old teaser with a wrong 2026 date.
- Alt text: hero wall stills and portfolio posters get descriptive alts.
Inbound links (content/edits.json, frame-by-frame config, content/copy/home.json):
- Homepage "What we do": item title "2D animation studio" (link "Explore 2D animation studio").
- /2d-animation-cost/: "Magic Motion Studio is a 2D animation studio producing work for clients in Australia, the US, and internationally."
- /what-is-2d-animation/, /how-long-does-2d-animation-take/, /2d-animation-styles/: anchor "2D animation services" by light rewording.
- /animation-portfolio/ hero: "...across every animation style, from 2D animation to anime."
- /frame-by-frame-anime-animation/: "2D character animation" linked.
- Three "motion graphics" anchors that pointed at the 2D page (/2d-animation-cost/, /how-long-does-2d-animation-take/, /2d-animation-vs-3d-animation/) now point at /motion-graphics-services/.
Shared code (reference page unchanged, design lock 0%): CompareChanges optional subheads + item details; PricingPanel untouched; WorkWall optional alt; HomeReviews `extraLast`; live template `band`, `reviewsMerge`, `homeWork`, `teaser`, `changes`, `schemaDrop`, `videoSchema`; content edits `in: "h1"`.

## 2026-12-01: /2d-animation-studio/ hide-text pass (owner review of cc754c9)
- "What is 2D animation and why does it work?": the first paragraph and a link ("Read the full guide: what 2D animation is and why it works") stay; the live-action paragraph, the versatility paragraph and the six advantages moved to /what-is-2d-animation/ as "Where 2D animation beats live action" (before "How Magic Motion Studio Approaches 2D Animation"). The strategy paragraph, the "widely used" paragraph and the 72% Wyzowl tile are not carried over (the guide already covers strategy, the format's reach and Wyzowl).
- Use cases: 2-line teasers, notes and chips behind "Read more". Industries and the software stack are accordion rows (H2 visible, content in the HTML). FAQ: 8 visible, rest behind "Show more".
- Closing: old proof block removed (intro paragraph, links, ✓ list, button); site-wide rule in docs/DESIGN-LOCK.md.
- CompareChanges: right column shows headlines; each description opens on tap (reference page unchanged).
- "Published pricing, no quote wall" detail now accurate for 2D: "Our 2D animation prices are on this page: Launch $2,950, Growth $4,450. Other formats get a fixed-price quote within 24 hours." (prices from content/pricing.json "2d"; was "We publish everything on the pricing page", which linked the explainer prices).
- Pricing heading: "Every 2D animation price, published" (was the explainer heading).
- FAQ added: "What's the difference between a 2D animation studio and a freelancer?", answer built only from the "A specialist team, not one freelancer" card.

## 2026-12-02: /2d-animation-studio/ repeated facts (owner)
- "1,000+ videos": visible twice (trust band stat, portfolio H2 "Over 1,000 videos."). Removed: the two Related cards that repeated it (portfolio, explainer production); Related is now "Related articles" with four 2D guides (/what-is-2d-animation/, /2d-animation-cost/, /2d-animation-styles/, /how-long-does-2d-animation-take/).
- "3 to 4 weeks": visible twice (trust band stat, "3 to 4 week delivery, not 6 to 12 weeks" in What makes us different). Removed: the trust band's explainer summary ("Custom animated explainer videos from $2,500, delivered in 3–4 weeks…", also the explainer price on a 2D page) with its explainer label, the form's "3–4 weeks, brief to final" tick, the motion graphics Related card. FAQ answers keep it (collapsed). Left: the confirmed review's project line "…delivered in 3 to 4 weeks" (owner rule 2026-11-23 keeps project lines verbatim).
- The process heading here is "From brief to broadcast-ready in 5 steps" (no timeline).

## 2026-12-02: Design lock order change (owner written approval)
- Process moved directly below Pricing on /explainer-video-production/ (components/service/ServiceTemplate.tsx) and /2d-animation-studio/ (config order). Design lock re-baselined; docs/DESIGN-LOCK.md order table, rhythm and re-baseline log updated. /explainer-video-pricing/ keeps its exception. Pricing (grey panel card) and process (white) read as separate sections, so process stays white.

## 2026-12-02: Portfolio heading centred; anime Japanese Style row details (owner)
- Live video-row portfolios (anime, 2D and other `videosAsRows` pages): eyebrow, H2, intro and the note under it are centred, as on the reference page.
- /anime-animation-studio/: "Japanese Style 2D Animation" row NOT linked: its case study /work/anime-style-ad/ is held (not owner-approved), so its facts cannot be shown (mapping reverted 2026-12-02). Patchy left as is: no confirmed project facts (only the pending "21.2K views on X" in content/claims-sources.md).

## 2026-12-02: 2D page design follow-ups (owner)
- Process cards use the reference step illustrations (strategy, storyboard, voiceover/animation, delivery); copy unchanged.
- "What is 2D animation" band: faint Hyper still behind the text (fixed on desktop), guide link as an outline pill.
- Related articles: the reference page's locked block (now `components/service/sections/RelatedArticles.tsx`, shared; reference renders identically, design lock passes): /what-is-2d-animation/, /2d-animation-cost/, /2d-animation-styles/.

## 2026-12-02: 2D page stacked cards and backdrop (owner)
- Six styles (ash grey panel), use cases (blue #59B2FD; eyebrow and accent in ink for contrast) and the industries + software rows (panel) are stacked rounded cards: from lg each sticks and the next slides over it (cards taller than the screen stick so their whole content still scrolls into view); below lg they overlap by the rounded edge. One wrapper holds the run so nothing stays stuck past it. `components/service/StackCard.tsx`, block config `stack`. Copy unchanged.
- "What is 2D animation" band: BitBrawl skyline still at higher opacity, layered gradients, lemon glow, darker overlay on mobile.

## 2026-12-02: 2D prices (owner)
- content/pricing.json "2d": Launch $2,950 → $2,999, Growth $4,450 → $4,499. Flows to the 2D pricing card, the "Published pricing" comparison line, the lemon band ("Fixed price from $2,999."), the price quiz and the Service Offer schema.
- /2d-animation-cost/ FAQ "Does Magic Motion Studio publish its 2D animation cost upfront?": added "Our 2D character animation is $2,999 (Launch) or $4,499 (Growth), published on our 2D animation page." (link to /2d-animation-studio/).
- docs/TEMPLATE.md example updated.

## 2026-12-02: /motion-graphics-services/ order (owner)
- Pricing moved above "Why Magic Motion Studio / Full-service production", process ("From brief to final file, every step covered.") directly below pricing. Order now: hero, trust, work, pricing, process, why, styles, reviews, FAQ, closing (matches the locked order: pricing then process). Copy unchanged.

## 2026-12-02: Pricing card, motion graphics clean-up (owner)
- "Custom projects from $8,000" link card removed from the pricing section on every page (PricingSection). Design lock re-baselined (owner: "remove this from pricing from everywhere"). The copy sentences that mention custom projects from $8,000 (explainer "In short", FAQ) are unchanged.
- /motion-graphics-services/: hero wall now 8 different projects (was 5 projects repeated: Bee-Bot ×3, LLC Booster ×3, Bitzer ×2); the project tiles under the portfolio rows removed; review stats row under the reviews removed (4.9 / 98% / 500+ / 85%); Related is the locked Related articles block (/what-are-motion-graphics/, /how-much-do-motion-graphics-cost/, /motion-graphics-vs-animation/).
- /motion-graphics-services/ "What we bring to every project": frosted glass cards over soft lemon/pink glows (block config `glass`, panel tone). Copy unchanged.
- Pricing plan button: "Start with {plan}" uses the short plan name ("Start with Launch" / "Start with Growth"), so it no longer wraps as "Start with Motion graphics, Launch". Explainer pages unchanged.

## 2026-12-02: Anime page and quote card (owner)
- /anime-animation-studio/: removed "Not sure which service fits your project? …", "Not sure which pipeline is right for your project? …" and "Still not sure? …" (config edits). Related is the locked Related articles block: /what-is-anime-animation/, /how-to-commission-anime-animation/, /how-to-get-your-manga-animated/ (the timeline post was left out: its blurb lists durations, and anime pages say "Timeline based on scope").
- Light quote cards (founder quote on the anime page and any live "name, role, quote" card): frosted glass with soft lemon/pink glows (`QuoteCard`).

## 2026-12-02: $8,000 copy and anime rows (owner)
- Removed "Series, 3D or longer runtimes are custom projects from $8,000." from the explainer "In short" and FAQ answer (content/services/explainer-video-production.json). Other "$8,000" mentions on the site are market price ranges in guides, not our offer, and stay.
- /anime-animation-studio/ portfolio rows (owner: "fill it in"), config `videoDetails`:
  - Patchy, Meme Coin Anime: "Anime character animation for Patchy, a meme coin: an original cast of characters in a full anime scene." · 0:59 anime film (YouTube SRclhWbuwIM) · Anime character animation · Original character cast and backgrounds.
  - Japanese Style 2D Animation: "An anime-style 2D animation sample: character design, backgrounds and effects." (the approved YouTube description, content/youtube-uploads.md) · 1:13 anime film (YouTube 8AusteXObgw) · 1080p 16:9 (content/video-manifest.md) · Japanese-style character design · Backgrounds and effects animation.
  - Not used: the held /work/anime-style-ad/ case study and the pending "21.2K views on X".

## 2026-12-02: /3d-animation/ portfolio rows (owner)
- "3D animation we produced in-house." (right after the trust band) now uses the locked portfolio rows (block config `rows`): SYYX, Kids Cartoon, Forest Sequence, Kids Series Sequence, each with its live description and category chip, linking to /animation-portfolio/.
- Media: SYYX = 3D-Animation still + clip (/video/3D-Animation-preview.mp4, slate-cropped), Kids Series Sequence = 3D reel still + clip (/video/3d-reel-final-preview.mp4), Kids Cartoon = ice-cave still, Forest Sequence = forest still. The four live films (/wp-content/uploads/2024/03/videoplayback*.mp4) are not in the project and not on YouTube yet (content/youtube-uploads.md rows 7–9), so the two still-only rows show no play button (WorkRows: no play button when a row has no film).
- /3d-animation/ rows filled (owner): each row shows two figures (In-house: modelled, rigged, lit and rendered, from the section intro; plus Narrative / Kids / Environment / Episodic from the row's own description) and two facts in the right card, all taken from the live descriptions.

## 2026-12-02: 3D and anime card sections (owner)
- /3d-animation/: "Six kinds of 3D animation" (grey) and "Studio expertise" (blue #59B2FD) are stacked cards with 2-line teasers; "The 3D animation stack we actually run" is a grey stacked card and a carousel; "Should your project be 2D or 3D?" tiles are a carousel, with each 2D / 3D line shown as a label chip then the text (was "2DLimited…" run together; TileCards). "3D explainer video for products…" is a centred backdrop band (3D reel still; the Sweden Rock image was asked for but Sweden Rock is on hold site-wide) with the two "Choose…" boxes as glass panels.
- Removed from /3d-animation/: the Studio expertise feature cards (technical director, on time, end-to-end in-house, full file ownership) and the "Your happiness, our guarantee" strip with Start a Project; "Because those variables swing so widely… explainer video pricing." and Get a 3D Quote. Two earlier text edits that only touched the removed cards were dropped with them.
- /anime-animation-studio/: "Why creators choose…" (grey) and "Anime animation for every creator type." (blue) as stacked cards with carousels and 2-line teasers.
- Stacked cards: each run of neighbouring stacked sections now gets its own wrapper (was one per page).

## 2026-12-02: /3d-animation/ "When dimension is the argument" redesign (owner)
- Solid ink background with a faint lemon glow (no image behind text). Two columns at 1440: eyebrow, H2 (accent script on "3D explainer video") and intro left (max 52ch); the 3D reel still right as a sharp image card (rounded 24px, lemon border glow, 1280×720, alt text, lazy) with a play overlay opening the existing clip (/video/3d-reel-final-preview.mp4, VideoLightboxButton).
- Below: 2-up comparison. "Choose 3D explainer video when" (lemon 2px border, lemon check bullets) and "Choose 2D instead when" (white/20 border, neutral bullets); each card's existing sentences split into 4 bullets. No label added (no existing copy for one).
- Closing paragraphs: "If your product is software or a service…" as one line with its link; "A 3D explainer video lets a camera move…" and "Done well…" behind Read more (in the HTML). Copy unchanged.
- 390: H2 → intro → image → 3D card → 2D card → link line; no horizontal scroll; Read more 48px, link 44px.
- Follow-up (owner): "A 3D explainer video lets a camera move…" and "Done well…" removed, so Read more is gone; only the "If your product is software or a service…" line stays under the cards.

## 2026-12-02: /3d-animation/ redesign of 5 sections (owner 3D redesign 2026-12-02)
Copy unchanged; only re-arranged, split into bullets or behind Read more (all in the HTML). Components: components/service/sections/ThreeD.tsx (block config `three`).
1. "When dimension is the argument" + "Should your project be 2D or 3D?" merged (in the "When dimension" slot): ink, head + intro left, 3D reel image card right (play overlay), 2-up "Choose 3D / Choose 2D" bullets, then "Should your project be 2D or 3D?" as an H3 over a real comparison table (Factor | 2D | 3D, 3D column lemon top border; first sentence per cell, rest behind More; at 390 one card per factor with 2D/3D pills). The empty "Factor / 2D animation / 3D animation" header card is gone. Shown line: "If your product is software or a service…". Behind Read more: "We produce both…" and "The short version…". ("A 3D explainer video lets a camera move…" and "Done well…" stay removed per the owner's earlier message.)
2. "3D character animation that performs": the three yellow cards (Blocking / Performance pass / Facial and lip sync) removed (same words as timeline steps 03–05). Left: H2, "Most 3D animation that falls flat…" (3 lines + Read more, the other paragraphs behind it), SYYX media card with the owner's caption. Right: the 01–05 timeline (sticky at xl), then "Already have a character?" callout (lemon border) + "Send us your model →" to #book.
3. "The 3D animation stack we actually run": 2-column grid at ≥1024 (6 groups, so 3 rows), icon + title + tool chips + 2-line teaser + Read more, panel background; no carousel, no logos.
4. "What drives the cost of 3D animation": 3×2 grid (2 at 768, 1 at 390), icon + title + first sentence, rest behind Read more; "Lowers cost" tag on Existing assets and Reuse across a series; "Get a 3D quote in 24h" lemon pill (EstimateButton). Panel background (neighbours white). No prices.
Page height 1440: 14,190 → 14,900px (the comparison table is now always visible); 390: 19,077 → 21,573px.
- /3d-animation/ follow-ups (owner): the "software or a service" line and the Read more under the 2D/3D table removed ("We produce both…", "The short version…" no longer shown); stack cards show their full text (no Read more); Related is the locked Related articles block (/2d-animation-vs-3d-animation/, /what-is-an-explainer-video/, /motion-graphics-vs-animation/).

## 2026-12-02: Delivery dates, 3D table and character section (owner)
- No delivery dates on quote-only pages: package-card timing chips with a number now read "Timeline based on scope" (PackageCards, all anime/manga/3D pages); /anime-animation-studio/ checklist lines "7 to 10 day delivery", "4 to 6 week delivery", "4 to 5 week timeline", "5 to 6 week timeline" → "Timeline based on scope" (config edits).
- /3d-animation/: "3D character animation that performs, not just moves." section removed completely (the 3D pipeline section stays, owner's choice). Parity rule added.
- /3d-animation/ 2D vs 3D table: glass panel (frosted, soft lemon/pink glow, 3D column tinted lemon) and every cell shows its full text (no More).

## 2026-12-03: /corporate-explainer-video/ (owner: "similar changes") + centred section heads
- Order per the lock: hero, trust, what changes, portfolio, pricing, process, reviews, lemon band, then "Why companies choose…" (grey), "Every type of animated corporate video…" (blue) and "What drives the cost…" (grey) as stacked cards with 2-line teasers; "What an animated corporate video is…" (ink, clamped); "Ten years of animation…"; the six accordion rows (style, measuring, after the brief, vs live action, use cases, objections) in one grey stacked card; FAQ; Related articles (locked block: explainer cost, length, script); slim closing (old proof block removed, site-wide rule). Review stats row hidden. Copy unchanged.
- Live section heads (eyebrow, H2, intro) are centred on all live pages unless the head is split (SectionHead default); the process head and its note under it centred too.
- Process step images load immediately (no lazy-load), so the last carousel card ("Sound and delivery" 05-final-delivery, 3D rigging) can no longer show a broken image if a request fails mid-scroll.
- /corporate-explainer-video/ hero: removed "Most corporate video never gets watched to the end…" and the See the Work link (owner).
- /corporate-explainer-video/ process header (owner): left-aligned like the reference (eyebrow + H2 with "gets made"), intro shows "Corporate projects fail on approvals far more often than on craft." with the rest behind Read more; "What slows corporate projects down." as a callout card (panel, lemon left border) to the right at 1440 / below at 390: "Not animation time. The delays come from:" + 3 bullets in the note's own words + "Naming one decision-maker at the start removes most of this." with a lemon check (ProcessHead, config `processCallout`).
- Site-wide rule added to docs/DESIGN-LOCK.md: section intros left-aligned, max 2 lines, longer copy behind Read more or in a callout/bullets, no long centred paragraphs. The centred-heads default from earlier today is reverted (SectionHead defaults to left again).

## 2026-12-03: /corporate-explainer-video/ sections from "Why us" down (owner)
- Why us: left header, intro "Most animated corporate video is not made by the company you hire." (rest behind Read more), lead-in "Corporate animation is not one skill. Four distinct disciplines sit on every project, and all four are in house." above a 4-card grid with icons (compass, pen, layers, calendar); first card "The disciplines on your project" removed (it repeated the paragraph); "One team across the whole programme" and "Built on a professional pipeline" removed (owner).
- Types: blue stacked card removed; white section, left header, first sentence + Read more, scroller kept.
- Cost: panel, left header, first sentence + Read more, the pricing-guide sentence kept visible; accuracy fix "The bars below show relative impact, not price." → "The cards below show what moves the number." (the cards have no bars); 4-card grid with icons, first sentence + Read more.
- What an animated corporate video is: left header with the definition card beside it (first 2 sentences + Read more); "Where it sits against adjacent formats" with the 3 format cards (name, pill, 2-line teaser + Read more); Reason one / Reason two as accordion rows; the history paragraph behind Read more. 1,664 → 1,114px.
- Ten years: Dolan removed from the client list (Dolan rule), the 1,000+ and 10+ tiles removed (they repeat the trust band), loose "Corporate and brand work" label removed; heading left.
- Rhythm after the lemon band: panel (why) → white (types) → panel (cost) → dark (explained) → white (ten years) → grey accordion card → FAQ.
- Page height 1440: 16,948 → 15,674px; 390: 23,538 → 22,392px.
- Off-palette section backgrounds left on the site: the blue #59B2FD stacked card on /2d-animation-studio/ (use cases), /3d-animation/ (Studio expertise) and /anime-animation-studio/ (creator types), added on the owner's request 2026-12-02; footer bottom strip #07070f (near-ink).
- /corporate-explainer-video/: "Ten years of animation for business audiences" section removed completely (owner); its three text edits (Dolan, repeated tiles, label) dropped with it. Rhythm now: … dark (explained) → grey accordion card → FAQ.

## 2026-12-03: /saas-explainer-video/ layout (owner)
- Horizontal scroll at 390 fixed: the "One video. Four channels." card carousel widened the page to 1,084px. Carousels in content and tile sections now contain their paint (`[contain:paint]`), which fixes it on every page (2D/3D/anime hid it inside clipped stack cards).
- Rhythm: "Why SaaS companies choose…" on panel (CompareSection now takes the page tone), use cases on panel as a carousel with 2-line teasers; no more three white sections in a row.
- Slim closing (old proof block removed), review stats hidden, Related is the locked Related articles block (/how-to-explain-a-complex-saas-product/, /saas-onboarding-vs-explainer-video/, /explainer-videos-for-saas-companies/). Copy unchanged.
- Comparison tables (CompareSection: SaaS "What matters to you…" and the same table on other live pages): glass panel (frosted white, soft lemon/pink glows behind), header cells semi-transparent, row lines white; Magic Motion Studio column stays lemon. Copy unchanged.
- Glass panels (owner 2026-12-03): the coloured lemon/pink glows behind them are removed everywhere (comparison table, "What we bring" cards, light quote card, 3D 2D-vs-3D table; also in the pending pricing column and portfolio cards). The frosted white glass itself stays.
- /saas-explainer-video/ section order matches the locked reference (owner): hero, trust, what changes, portfolio, pricing, process, reviews, lemon band (added, as on the reference), use cases (types slot, panel), "Why SaaS companies choose…" (white, glass table), "The clearest 60 seconds…" as the dark band (why-band slot), FAQ, related articles, form. Copy unchanged.

## 2026-12-03: /startup-explainer-video/ (owner: "same as SaaS")
- Order per the locked reference: hero, trust, what changes, portfolio, pricing, process, reviews, lemon band (added), "Every startup gets 60 seconds…" (white), "7 places your startup explainer video works hardest" (panel, carousel, 2-line teasers), "2D animation vs every alternative…" (white, glass table), "Six reasons why 2D animation wins…" (panel), "The 60-second video that does the work of 20 slides" (dark band), FAQ, related articles, form.
- Slim closing (old proof block removed), review stats hidden, Related is the locked Related articles block (/explainer-videos-for-startups-and-investors/, /startup-explainer-video-examples/, /how-long-should-an-explainer-video-be/). Copy unchanged. No horizontal scroll at 390 or 1440.

## 2026-12-03: /saas-explainer-video/ design pass (owner)
- Pricing heading "SaaS explainer video pricing, published." is now a real H2 on every live-template page that shows the locked pricing section (was a `<p>`). Same look: `!leading-[1.05]` holds the old line height against the unlayered `main h2` rule (computed 49.35px at 47px, as before); /explainer-video-pricing/ keeps its approved H2. Reference page untouched (ServiceTemplate; design-lock 0.0086% / 0%).
- Heading word spacing (all pages): live heading markup like `explainer</span><br><span>videos.` or `</span><span>` read as "explainervideos." in textContent (what crawlers index). `lib/content.ts` `headingSpace` adds a space before `<br>` and between adjacent inline tags inside H1–H3; visual output unchanged. Service-config edits match through the same normalisation. Pages that had joined words in an H1/H2 (31): /saas-explainer-video/ (H1 "SaaS explainervideos."), /startup-explainer-video/, /fintech-explainer-video/, /healthcare-explainer-video/, /real-estate-explainer-video/, /motion-graphics-services/, /anime-opening-animation-studio/, /anime-trailer-production/, the 6 /anime-animation-studio-{city}/ pages, /explainer-video-production-{adelaide, austin, brisbane, canberra, chicago, los-angeles, melbourne, new-york, perth, san-francisco, sydney}/, /bee-bot-educational-animation/, /dolan-christmas-animation/, /anime-vs-cartoon-animation/, /best-anime-animation-studios-usa/, /how-much-does-an-explainer-video-really-cost-in-2026/, /what-is-anime-animation/. Now 0. seo:parity: one new approved-diffs rule (Adelaide text-overlap 0.939; the baseline's own joined tokens "adelaidebacked", "foradelaide's" no longer exist).
- "One video. Four channels.": intro shows its first sentence, the rest behind Read more. Cards unchanged.
- "Why SaaS companies choose…": intro first sentence visible, the rest (with both links) behind Read more; table shows 6 rows, the other 2 behind "Show full comparison" (all rows in the HTML); header no longer sticky on every comparison table (it slid under the floating nav); 390 keeps the stacked row cards with the Magic Motion Studio cell highlighted. The 6 reason cards are a 3×2 grid, same style for all: lucide icon (tag, clock, briefcase, layers, mail, wallet) + number + H3 + body clamped to one line, full text behind Read more. 2,097 → 1,711px at 1440.
- "The clearest 60 seconds…": intro clamped to 3 lines + Read more; the 4-step formula unchanged. 708 → 667px (1440), 1,526 → 990px (390).
- Accuracy: comparison cell "10+ years, 1,000+ SaaS videos" → "10+ years, 1,000+ videos delivered" (1,000+ is the studio total). Left for the owner (not changed): H3 "B2B SaaS specialists for 10+ years"; "1,000+ videos produced for US SaaS and tech companies over 10+ years"; "1,000+ videos produced for B2B SaaS and tech companies over 10+ years" (hero/closing/schema copy).
- Old proof block: already absent (slim closing). Rhythm unchanged and valid: … reviews (dark) → lemon band → uses (panel) → why (white) → what (dark) → FAQ (white) → related (panel) → form (dark).
- Page height: 1440 14,159 → 13,716px (119% of /explainer-video-production/ 11,499; target 110% not reached); 390 20,319 → 19,597px.
- Follow-up (owner, 2026-12-03): "The clearest 60 seconds…" intro shown in full again (3-line clamp and Read more removed). Pricing panel filled with a glass effect on this page only (`pricingGlass`): four frosted plan-fact tiles with lucide icons ("Full rights to your video", "Up to 3 revision rounds per stage", "3–4 weeks, brief to final", "One team, no handoffs": the quote form's existing guarantees) and frosted link cards. Off by default, so the reference page and other pages are unchanged (design-lock 0% / 0%). Page height 1440 13,866px, 390 20,444px.
- Follow-up 2 (owner, 2026-12-03, "not liking this design"): the four plan-fact tiles removed (their wording appears nowhere new). Owner chose "Bigger link cards": with `pricingGlass` the two link cards grow to fill the left column, frosted glass, each with a lucide icon (calendar, file) above a larger title; copy unchanged. Reference page unchanged (design-lock 0% / 0%).

## 2026-12-03: /startup-explainer-video/ "The 60-second video that does the work of 20 slides" (owner: "fix this design")
- Dark band: heading + intro on the left with the first sentence visible and the rest (3 paragraphs, both links) behind Read more; the Quick answer card moved beside it on the right (glass edge, lemon left border) at 1440, below the intro at 390; the 4 stat cards unchanged. New opt-in block options `intro` / `calloutSide` now reach every ContentSection layout. Copy unchanged. 1,372 → 752px (1440), 2,465 → 1,731px (390). Reference page unchanged.

## 2026-12-03: /healthcare-explainer-video/ (owner: "just like startup")
- Order per the locked reference: hero, trust, what changes, portfolio, pricing, process, reviews, lemon band (added), "Healthcare brands that use explainer video" (panel, carousel, 2-line teasers, intro first sentence + Read more), "Clinical clarity. Without compromise." (white, intro first sentence + Read more), "What is a healthcare explainer video?" (dark band: first sentence visible, the other 4 paragraphs with the pricing link behind Read more; the four-formats panel unchanged), FAQ, related articles (/explainer-videos-for-healthcare/, /healthcare-explainer-video-examples/, /medical-device-explainer-videos/), slim closing (old proof block removed), review stats hidden. Copy unchanged.
- Rhythm: reviews (dark) → lemon → panel → white → dark → FAQ (white) → related (panel) → form (dark).
- `Extras` and the article layout honour the block `intro` option (first sentence + Read more). Page height 1440 13,859 → 13,549px; 390 19,233 → 18,195px (dark band 1,039 → 728 / 2,054 → 1,017). gates: parity 0 failing, design-lock 0%, unstyled 0 on this page.
- Follow-up (owner, "improve this section"): healthcare dark band "What is a healthcare explainer video?" re-laid: heading, first sentence + Read more across the top, the four formats as a full-width row of 4 dark glass cards (lucide icons heart, pill, monitor, shield; titles as H3) instead of the side list. Block option `featuresRow`. Copy unchanged.

## 2026-12-03: /fintech-explainer-video/ (owner: "same as healthcare and SaaS")
- Order per the locked reference: hero, trust, what changes, portfolio, pricing, process, reviews, lemon band (added), "Fintech brands that use explainer video" (panel, carousel, 2-line teasers, intro first sentence + Read more), "Complex products. Made simple." (white, intro first sentence + Read more), "What is a fintech explainer video?" (dark band: first sentence + Read more, four formats as a row of glass cards with icons), FAQ, related articles (/explainer-videos-for-fintech-and-financial-services/, /how-to-explain-a-complex-saas-product/, /how-much-does-an-explainer-video-really-cost-in-2026/), slim closing, review stats hidden. Copy unchanged.
- The live section that held only a "Get in touch →" link to /contact/ is skipped (the page already links /contact/; seo:parity 0 failing).
- Page height 1440 → 13,471px; 390 → 18,311px. gates: parity 0, design-lock pass, unstyled 0 on this page.

## 2026-12-03: /real-estate-explainer-video/ (owner: "now fix this", same pattern)
- Order per the locked reference: hero, trust, what changes, portfolio, pricing, process, reviews, lemon band (added), "Six types of real estate explainer video…" (panel carousel, 2-line teasers, intro first sentence + Read more), "Real estate explainer video expertise…" (white), "What is a real estate explainer video and why does it work?" (dark band), FAQ, related articles (/animated-real-estate-video/, /explainer-videos-for-property-developers/, /residential-vs-commercial-real-estate-video/), slim closing, review stats hidden. The section holding only a "Get in touch →" link is skipped (as on fintech). Copy unchanged.
- Dark band re-laid as rows (LongFormBlock `rows`): "Defining the format" text clamped to 5 lines + Read more; the four formats as one row of glass cards; "How long should…" left, "Real Estate Video Guides" links + CTA box right. 2,167 → 1,471px. Page 1440 15,403 → 14,707px. gates: parity 0, design-lock 0%, unstyled 0 on this page.

## 2026-12-03: "Source files available on request for an additional fee" removed from all packages (owner)
- content/pricing.json: the note line under the Growth plan card and the closing sentence of the plan summary removed for explainer Growth and motion graphics Growth (every page that shows those plans: pricing panels, pricing page cards). Estimate quiz Growth bullet "Source files + licensed music" → "Licensed music" (content/services/explainer-video-production.json `quiz.proIncludes`). Reference page pixels unchanged (the note only showed on the Growth tab; design-lock 0% / 0%).
- Body copy (owner: "remove all 3"): the sentence also removed from the /explainer-video-production/ FAQ answer on price (and its FAQ schema), from /how-much-does-an-explainer-video-really-cost-in-2026/ ("None of these apply to Magic Motion Studio. All pricing published online. Revisions…"; content/edits.json) and from the /saas-explainer-video/ process step "Final Files Delivered". The sentence now appears nowhere on the site. Reference page pixels unchanged (FAQ answer closed); seo:parity 0 failing.

## 2026-12-03: /about-us/ fix (owner)
- Slim closing per the site-wide rule: old proof block removed (intro, pricing line, "Get a price in 24h" / "Start a Project" / "View Our Work" links); eyebrow-less centred H2 then the form, as on the reference.
- The section holding only a "Get in touch →" link skipped (as on fintech and real estate).
- Intros first sentence + Read more: "Built on one belief: animation sells." (Our Story; the 4 paragraphs now 1 visible + Read more, timeline cards unchanged), "Principles that shape every frame.", "The people behind the pixels." (already one sentence). `Prose` takes the same `more` option (GuideBlock, TileCardsBlock).
- Page height 1440 10,166 → 9,432px; 390 → 15,051px. seo:parity: one approved-diffs rule (about-us text-overlap 0.928, the removed closing words). design-lock 0%.
- Left for the owner: "The Numbers / A decade of doing it right." repeats figures from the trust band (10+ years, 1,000+ videos); the standing rule says no duplicate stats block, but removing it drops a live H2, so it stays until you decide.
- Clean hero (owner, "Clean hero"): hero stats (10+ / 1,000+ / 50+, repeat the trust band) and the founded card with its ticks ("Founded in New York", "Toon Boom Harmony workflow", "Delivery in 3 to 4 weeks", "100% file ownership transferred", "Starting at view our pricing per video") removed via page edits. Eyebrow, H1, intro paragraph, button and video wall kept. Hero 1,061 → 744px.
- Related block (owner, "like others"): the two service cards replaced by the locked Related articles block (/2d-animation-for-marketing/, /toon-boom-harmony-vs-clip-studio-paint/, /how-much-does-an-explainer-video-really-cost-in-2026/). seo:parity 0 failing; design-lock pass.

## 2026-12-03: /blogs/ as cards (owner)
- The blog index (and /blogs/page/N/ and the category archives, which share `ArchiveList`) now shows every post as the Related-articles card (image, chip, title, read time + teaser, "Read article →") in a 3-column grid on panel, 2 at sm, 1 at 390. Titles stay H2 with the archive labels (parity and heading order unchanged; `BlogCard` takes `as` and `title`). All 87 posts on /blogs/ as before. gates: parity 0, headings pass, design-lock pass.

## 2026-12-03: /contact/ design (owner: "fix contact design")
- Left column rebuilt in the locked style: eyebrow "Get in Touch" (pink), H1, intro, then the four live contact details as icon rows (lucide mail, calendar, clock, map pin): label, value (email / Calendly links kept), sub line. Quote form on the right unchanged. The live form's own status lines ("Message sent!" and its line, the hint lines, the error line) were printing on the page; they stay in the HTML as hidden form states (QuotePanel shows its own). Copy unchanged; Woodhaven address unchanged (R8). gates: parity 0, headings, targets, design-lock pass.
- Follow-up (owner, "just give form no calendly"): the booking panel (Calendly embed) removed from /contact/ only (`QuotePanel noCalendar`); the form sits alone in the right column (480px), top-aligned with the heading. Calls stay reachable through the "Book a call" contact row (Calendly link) and the form's thank-you state. Every other page's form unchanged (design-lock pass).

## 2026-12-03: Quote form, budget and project details mandatory (owner)
- Every quote form (shared `QuotePanel`): "Budget" and "Tell us about your project" are required; "(optional)" removed from both labels. Budget opens on "Choose a budget" (not selectable) with "Not sure yet" as a real option; project details need at least 10 characters. The API (`app/api/contact/route.ts`) rejects a request without a budget or details (400). design-lock pass (1440 0.0101%, 390 0.0266%, under the 0.05% limit).
- Follow-up (owner, "align this properly" + "glassy look"): on /contact/ the form is a frosted card (white 55%, blur, white edge) on a panel with soft lemon and pink colour behind it (contact page only; the 2026-12-03 "no coloured glows behind glass" rule still holds elsewhere); the three proof stats (4.9 / 3M+ / 1 day) now align at the top (`QuotePanel glass`). The same alignment fix site-wide would move the reference page's closing form (390: 0.078% > 0.05%), so it is opt-in until the owner approves a re-baseline. design-lock pass.

## 2026-12-03: /explainer-video-production-new-york/ (owner: "fix the design of this page")
- Order per the locked reference: hero, trust, what changes (added), portfolio, pricing, reviews, lemon band (added), "Every major New York industry, in one studio." (panel carousel, 2-line teasers, intro first sentence + Read more), "Why New York businesses need video that converts." (white, intro first sentence + Read more), "Why New York businesses choose Magic Motion Studio." (white; intro first sentence + Read more; table 6 rows + "Show full comparison"; 6 reason cards as the compact icon grid), "Serving all five boroughs and greater NYC." (dark band), FAQ, related articles (cost 2026, length, script; no same-city links added, R11), slim closing, review stats hidden. No live process section on this page, so none shown. The "Get in touch →" link-only section skipped.
- Clean hero: the hero stats (1,000+ / Since '14 / rating) and the "What you get" list with its View Pricing link removed (page edits). Hero 1,210 → 744px.
- Service-area band (new `AreaBand`, block option `area`): was raw live markup (unstyled raw-fallback); now intro first sentence + Read more, the five boroughs as dark glass cards (name, tag pill, line) and "Not in New York City?" as a lemon card with the live "Start a Project" link. Woodhaven address and wording exactly as live (R8). Reusable on the other city pages with the same section.
- Page 1440 15,922 → 14,019px; 390 → 21,151px. gates: parity 0, design-lock pass, unstyled 0 on this page (its raw-fallback finding is gone).
- For the owner (claims on this page, not changed): "12 years in the New York market" and "since 2014" (site rule is "10+ years", founded 2016); comparison row "Source files: Enterprise package includes all" (no Enterprise package; source files removed from packages today); "Social cuts 1:1 and 9:16 included" (they come with Growth).

## 2026-12-03: Explainer city pages to the New York style (owner: "make all these in same style"), batch 1 of the location pages
Pages: /explainer-video-production-{los-angeles, san-francisco, chicago, austin, miami, sydney, melbourne, brisbane, perth, adelaide, canberra}/ (config script `scripts/_citycfg.ts`, untracked helper). Copy unchanged; R8–R11 kept (no address/local claims added, no same-city link blocks added, schema untouched); AU prices and "No GST applies" unchanged.
- Order per the locked reference: hero, trust, what changes (added), portfolio, pricing, process (where live has one), reviews (where live has them), lemon band (added), the page's own sections in live order, FAQ, related articles (cost 2026, length, script).
- Section rhythm after the band: panel, white, panel…, and the last section before the FAQ as the dark band; "Serving …" / "Where in …" sections use the service-area band (`AreaBand`, now also reads the 4-part card shape: tag, name, streets, line). Every section intro: first sentence + Read more. Comparison tables: 6 rows + "Show full comparison", reason cards as the compact icon grid. "Get in touch →" link-only sections skipped. Review stats hidden.
- Clean hero (new config `cleanHero`): the hero stat row and the "What you get" list come out (LA/Chicago/Miami heroes 2,142 → 744px).
- Slim closing on 7 pages. Austin, Miami, San Francisco and Sydney keep their live closing, because their closing sections carry live headings and copy (e.g. "The more detail you share, the better our response.", "Entering the US market or preparing for Demo Day?") that seo:parity requires.
- seo:parity 0 failing: text-overlap floors widened with written reasons on LA (0.88), Miami and Sydney (0.89): review stats hidden, link-only section skipped, clean hero. design-lock pass.
- Still raw (unstyled gate, pre-existing): the live process blocks on Canberra, Melbourne and Perth, the closing CTA on Adelaide and Brisbane, and San Francisco's "We serve the entire Bay Area" prose (different shapes from the area band). Listed for a follow-up.
- For the owner (live claims, not changed): Melbourne's "14 days, script to final delivery" stat tile (R2 says 3–4 weeks); LA's area card naming Warner Bros (market context; standing rule says no Warner Bros claim).
- Hero stat block (owner, "remove this from all the heros"): the "Videos Produced / Standard Delivery / Brands Served / Pricing. No Surprises." stat row removed from the hero on /explainer-video-production-austin/, /healthcare-explainer-video/ and /fintech-explainer-video/ (the only pages that had it); `cleanHero` now also reads span-pair stat tiles. No page renders it any more.
- Old closing block (owner, "remove this text from all the service areas"): Austin, Miami, San Francisco and Sydney now use the slim closing too, so the intro, "What happens next" steps, ✓ list, "Tell Us What You Need" / "See Pricing" links and the "What to include in your brief" card are gone from every explainer city page. seo:parity: approved rules for the two closing H3s ("The more detail you share, the better our response.", "Entering the US market or preparing for Demo Day?") and text-overlap floors 0.87 on the four pages, with the owner's instruction as the reason. gates: parity 0, design-lock pass.

## 2026-12-03: Blog post template with a topics list (owner)
- One template for every post (87 blog posts and the 12 /2d-animation-services-in-{city}/ posts; `components/post/PostTemplate.tsx`): ink header unchanged, then a two-column layout: "On this page" topics list on the left (one numbered entry per section H2, sticky on lg+, scrolls if long) and the article on the right; a collapsible "On this page" dropdown above the article at 390. FAQ, related reading and the closing form stay full width after the article. Section anchors `#s-N`. Copy, headings and structured data unchanged. gates: parity 0, headings, targets, design-lock pass.
- Follow-up (owner): post header centred; the visual breadcrumb line and the category label removed from every post (BreadcrumbList structured data unchanged); H1, author and dates and read time kept. "Quick Answer" label + its paragraph render as one callout card (lemon edge, tinted; `enhanceProse` wraps them, no words changed; 85 posts carry one). The topics list highlights the section in view (`components/post/TocSpy.tsx`, aria-current; plain anchors without JS). gates: parity 0, headings, targets, design-lock pass.
- Industries sections (owner: "remove this text … bg looking very dull … fix the design"): on New York, Chicago, Los Angeles, Miami and Sydney the "Do not see your industry? / Don't see your industry?" box and its "Ask About Your Industry" link are removed (page edits); the section is now the dark band with dark cards, and the emoji above each card are drawn as line icons in a lemon tile (site rule: no emoji icons; `icons.tsx` map extended: 💻 🏦 🏥 🏢 🏠 🎓 ⛓️ 🏗️ 🛍️ 🤖 🏛️ 🌊 ⛏️ 🛸 🏙️ ⚖️ 💳 🔗 🧬 🚂 🍔). Rhythm on those pages: band → (panel) → dark industries → panel/white → dark area band, no two dark sections touching. Miami text-overlap floor 0.86 with the reason.
- /explainer-video-production-san-francisco/ "We serve the entire Bay Area remotely." now uses the service-area band (`AreaBand` reads the SF card shape: name, tag, paragraph, "Anchor companies"/"Coverage" note): intro first sentence + Read more, six dark area cards with their note boxes, the "Based outside San Francisco?" lemon card with "Start a Project". R2 accuracy fix: "same 14-business-day delivery" → "same 3 to 4 week delivery" (Greater Bay Area card). Its unstyled prose-dump finding is gone.
- Follow-up (owner: "no split in blog content, full width" + "all text aligned"): in posts, structured sections no longer split into text + side panel (stats, steps, timelines stack under the text; `ContentSection noSide`), and the first paragraph is body size, not the 21px lead. The article column has one measure (820px) and one left edge for prose and structured sections, one H2 size (28–40px) and one H3 size; intro width caps lifted inside posts. gates: parity 0, headings, targets, design-lock pass.
- Follow-up (owner 2026-12-04: "no side by side boxes in any blog"): every post section (except the FAQ) renders as article prose, top to bottom; the section-library card grids, stat panels and step panels are no longer used inside posts (they also repeated text across cards on the Miami post). Stat tiles in prose stack one per row. Check across all 87 rolled-out posts (incl. the 12 2D city posts): 0 side-by-side blocks in the article column. gates: parity 0 failing (14 fewer diffs), headings, targets, design-lock pass.
- Follow-up (owner 2026-12-04, /explainer-video-company-in-new-york/ "design properly or remove"): live posts that put content after their FAQ (here the "Start your project" block and the "Animation studios in New York: how the market actually breaks down" guide with types 01–06) used to fall outside the article column as loose full-width blocks with no topics entry. Every section but the FAQ now reads in the article column and appears in "On this page"; the FAQ closes the article. Sections without their own H2 (the 01–06 items) get tight spacing instead of full section padding. Content kept (live copy, SEO). gates: parity 0, headings 0 skipped.


## 2026-12-08: Animation-studio city pages to the locked explainer pattern (13 pages), batch 2 of the location pages
Pages: /animation-studio-{new-york, los-angeles, san-francisco, chicago, atlanta, austin, boston, dallas, houston, philadelphia, portland, seattle, washington-dc}/. Copy, headings, internal links and structured data unchanged (0 new approved-diffs rules needed); R8-R11 kept.
- Order per the locked reference: hero (`heroExtras: false`), trust, what changes (added), dark portfolio showcase (`content3`, `layout: "videos"`, `videosAsRows: true`), published fixed pricing (`pricingTitle` / `pricingHeading` per city), illustrated 5-step process (`why2`, `layout: "process"` + 5 process illustrations), reviews (`reviewStats: false`), lemon CTA band (added), page-specific city sections in alternating panel/white rhythm ending on a dark (`ink`) band before FAQ, FAQ, 3 related articles (`relatedHeading: "Related articles"`), slim dark closing (`closingExtras: false`, `closingIntro: false`).
- `lib/liveSections.ts` `parseVideos` extended to read standalone YouTube facade thumbnails (preserving live `alt`), `<p>` tile captions, and section `<button>` labels; `components/service/LiveServiceTemplate.tsx` passes `posterAlt` on showreel rows so all 13 city work sections render as the locked dark `PortfolioSection` with 100% live image/alt/link parity.
- Progressive disclosure: every middle section uses `intro: "sentence"` (first sentence + Read more); industry (`content4`) and format (`why`) sections use horizontal snap carousels with 2-line teasers (`carousel: true, teaser: 2`); pricing comparison sections (`why3`) use `compareRows: 6` + `reasonIcons`; district marquee bands keep `scrollX: true`; bare "Get in touch →" marquee sections (`content10` on Atlanta, Boston, Dallas, Houston, Portland, Seattle) skipped.
- Verification gates on `http://localhost:3100`: `seo:parity` 0 failing (1,148 URLs, 4,351 approved), `unstyled` 0 findings on all 13 pages, `headings` 0 skipped, `targets` 0 under 24px, `uploads` 0 missing, `tokens` 0 unfilled, `design-lock` PASS (1440: 0.0190%, 390: 0.0266%), 390px horizontal overflow 0.
- Follow-up (owner 2026-12-08, "remove this from all also make heros like home page"): added `heroStyle: "home"` to `LiveHero.tsx` (reusing homepage `LivingWall` + `ReelButton`, centered layout, dark vignette, lemon "Get a price in 24h" + outline "Watch showreel", "Explainers from $2,500", rating + delivery line) and enabled it on all 13 `/animation-studio-{city}/` pages; drops the hero `extraHtml` lines ("Serving {City}...", duplicate 2nd paragraph) and stray "See pricing" link. `seo:parity` 0 failing (1,148 URLs), `design-lock` PASS, 390px overflow 0.


## 2026-12-08: Site-wide agency design pass (7 case studies, 13 anime pages, /animation-video-cost/, AU raw blocks, /blogs/, legal & portfolio headers)
- **7 Case Studies** (`/bitbrawl/`, `/bee-bot-educational-animation/`, `/bitzer-ag-animated-explainer-video/`, `/dolan-christmas-animation/`, `/educational-animation-series/`, `/homes-by-westbay-real-estate-explainer-video/`, `/larry-n-leonard-adult-animated-comedy-pilot/`): added `lib/caseStudyHtml.ts` and `.cs-editorial` rules in `app/globals.css`; rebuilt raw `.cs-live` WordPress markup into pill badges (`.cs-pills`), spec grids (`.cs-specs`), numbered scene-breakdown cards (`.cs-steps`), clean accent dots replacing raw emojis, and fixed `<br>` heading spacing; aligned `components/CaseStudy.tsx` to `1200px` (`WRAP`), upgraded metrics/quotes to locked `bg-panel`/`bg-ink` cards, and added the verified Trust Band (`ProofBand compact`) before "More work". All 14 unstyled findings across the 7 case studies cleared (`0` findings).
- **13 Anime pages (6 anime cities + 7 anime services) + `/animation-video-cost/`**: upgraded to the homepage Living Wall hero (`heroStyle: "home"`, `heroExtras: false`), verified Trust Band, dark video portfolio rows (`videosAsRows: true`), dark reviews carousel (`reviewStats: false`), strictly alternating `panel`/`white`/`ink` rhythm with `intro: "sentence"` and `carousel: true, teaser: 2`, 3 related articles, and slim dark closing (`closingExtras: false`, `closingIntro: false`). R7 strictly preserved on all 13 anime pages (custom quote only, no prices or timeline promises in hero/body/form); `/animation-video-cost/` gets the full explainer compare/pricing/lemon band + `scrollX: true` on `why2`. `baseline/approved-diffs.json` `/anime-pilot-production-studio/` regex extended for 3-decimal `0.899`.
- **AU explainer raw blocks + reviews placement + city guide polish**: extended `parseProcess` in `lib/liveSections.ts` (sequential `[div num, h3, p]` process fallback + trailing non-step `<h3>` preservation rendered cleanly in `Extras`) and `LiveServiceTemplate.tsx` slim `closingOk` check; Canberra, Melbourne, and Perth process blocks now render as illustrated `ProcessSteps` and Adelaide/Brisbane render as slim dark `ClosingSection` (all 5 AU raw-fallback findings cleared). Moved `reviews` above `band` on all 9 remaining explainer city pages. Rebuilt half-width "Most studios" box in `ContentSection.tsx` `Extras` into a balanced full-width 2-column strip; collapsed long buyer-guide sections (`collapse: true`) on all 13 `/animation-studio-{city}/` pages. Added owner-approved `/2d-animation-studio/` `content13` dark backdrop entry to `baseline/approved-raw.json`.
- **`/blogs/`, `/privacy-policy/`, `/terms/`, `/animation-portfolio/`, `/case-studies/`**: added compact dark ink studio headers to `ArchiveList.tsx` and `LegalPage.tsx`; added client-side topic filter tabs + "Show more" (`components/ArchiveFilter.tsx`, initial 12 cards visible, all 87 links preserved in SSR DOM; `/blogs/` mobile height reduced from ~45,700px to 8,621px); enabled `heroStyle="home"` on `/animation-portfolio/` and `/case-studies/`.
- **Verification gates (`npm run gates -- http://localhost:3100`):** **ALL 7/7 PASS** (`seo:parity` 0 failing across 1,148 URLs, `unstyled` 0 findings on 155 pages, `headings` 0 skipped, `targets` 0 under 24px, `uploads` 0 missing, `tokens` 0 unfilled, `design-lock` PASS 0.0101% / 0.0266%).


## 2026-12-08: Awwwards Case Study System + /bee-bot-educational-animation/ redesign
- Recorded brand system tokens and reusable components from `/` in `DESIGN_SYSTEM.md`, and logged site-wide baseline metrics/issues in `DESIGN_AUDIT.md`.
- Built reusable case study component library under `components/case-study/`: `HeroVideoStage` (16:9 cinema player with media-selected mobile WebP poster, hover preview loop, connected `WatchFilmButton`), `Reveal` (GPU transform/opacity scroll entrances respecting reduced-motion), `ParallaxArt` (scroll-linked character parallax), `LightboxGallery` (asymmetric production art gallery + keyboard-accessible zoom lightbox), `HoverWorkCards` (3-up hover-play related case study cards), `CraftGrid` (Lucide icon cards, zero emojis), `SeoDeepDive` (in-DOM `<details>` accordion keeping 100% of WordPress SEO headings, copy, and links in SSR HTML), and `BeeBotStory` (interactive 6-session Treasure Island voyage map + 5-beat Session 1 storyboard scrubber).
- Redesigned `/bee-bot-educational-animation/` into the 8-act cinematic structure: dark Pacifico-accent hero + full-width video, giant 2px-divided proof row, Brief & Approach + parallax explorer character stage, interactive Treasure Island map & beat scrubber, 1+2 storyboard/character/final lightbox gallery, 3-card Craft grid, Pedagogical Payoff + client logos marquee, collapsed in-DOM Curriculum & Studio Guide accordion (5 long-form SEO essays + 6 `<h3>` cards + all internal/external links preserved verbatim), dark hover-play related case studies (`Enter Tech`, `BitBrawl`, `Bitzer AG`), and slim closing quote form.
- Self-critique pass fixed 5 issues: 390px horizontal overflow in `LightboxGallery` (`min-w-0`), mobile eyebrow pill wrapping, `"Ages 3–7"` line break in proof row, Bee-Bot character scale inside parallax spotlight, and asymmetric 1+2 gallery alignment.
- Verification on `/bee-bot-educational-animation/`: 4-viewport screenshots (`1440/1024/768/390`, 0 overflow, 0 broken images, 0 console errors), Lighthouse mobile median **Perf 91 (`LCP 2.36s`, `CLS 0.000`), A11y 100, BP 100, SEO 100** (up from Perf 85 / LCP 3.18s), and **ALL 7/7 gates PASS** (`seo:parity` 0 failing across 1,148 URLs, `design-lock` 0.0101% / 0.0266%).


## 2026-12-08: Awwwards Case Study Redesign — /bitbrawl/
- Built `components/case-study/BitBrawlStory.tsx`: interactive **Animatic -> Final 2D wipe scrubber** (draggable comparison handle + inline Animatic 1:10 / Final 1:15 switcher) and **interactive 3-fighter turnaround switcher** (`Nedunia Leader`, `Ghule Leader`, `Punk Leader`, all 3 images kept in SSR DOM).
- Extended `LightboxGallery.tsx` with `initialVisible` progressive disclosure (`Show all 16 frames`) so all 16 painted arena backgrounds stay in SSR DOM while showing 6 hero plates initially.
- Enforced R7 quote-only compliance on anime case studies (`Custom quote in 24h →`, no fixed explainer pricing links).
- Self-critique pass fixed 4 issues across all case studies: removed `content-visibility: auto` that left offscreen sections blank in full-page renders, added `shortDuration()` (`Watch the film 1 min`), cleaned mobile cinema bar pill layout, and tightened mobile quote sublink to a single line.
- Verification on `/bitbrawl/`: 4-viewport screenshots (`1440/1024/768/390`, `0` overflow, `0` broken images, `0` console errors), `seo:parity` `0` failing across `1,148` URLs, `headings` `0` skipped, `unstyled` `0` findings, Lighthouse mobile median **Perf 90, A11y 100, BP 100, SEO 100, CLS 0.000, TBT 190ms**.


## 2026-12-08: Awwwards Case Study Redesign — /larry-n-leonard-adult-animated-comedy-pilot/
- Built `components/case-study/LarryStory.tsx`: interactive **7-character Cast Turnaround Explorer** (`Larry`, `Leonard`, `Ms. Gilfy`, `Erica`, `Rodrigo`, `Tommy the Hamster`, `Leroy the Spider`, all 7 model sheets kept in SSR DOM) paired with a full-width **Character Size Lineup** showcase.
- Built **The Pitch Deck + 7 California Location Backgrounds Lightbox Gallery** (`initialVisible={6}` expanding to all 13 sheets), 4 `Built for broadcast.` Craft cards, oversized dark-navy 5-star Google Creator Review quote card (Angelo C.), and collapsed in-DOM adult animation & streaming SEO accordion.
- Verification on `/larry-n-leonard-adult-animated-comedy-pilot/`: desktop height reduced `14,404px -> 10,811px`, mobile `26,481px -> 16,147px`, `0` overflow across all 4 viewports (`1440/1024/768/390`), `0` broken images, `0` console errors, `seo:parity` `0` failing across `1,148` URLs, `headings` `0` skipped, `unstyled` `0` findings.


## 2026-12-08: Awwwards Case Study Redesign — Enter Tech, Bitzer AG, Homes by WestBay, Dolan
- Built `components/case-study/EnterTechStory.tsx` (interactive 7-episode IT career reel explorer with inline video clip switching), `components/case-study/SceneStoryboardScrubber.tsx` (reusable interactive 8-scene visual storyboard scrubber with sticky kinetic monitor, progress rail, and optional per-scene artwork), and `components/case-study/ProjectActs.tsx` (`EnterTechActs`, `BitzerActs`, `WestBayActs`, `DolanActs`).
- Extended `lib/caseStudyHtml.ts` with `extractCards`, `extractParagraphs`, and `\u2300-\u23FF` emoji stripping so Enter Tech's `Episode 07` (`⌨️`) parses cleanly alongside all other episodes and craft cards.
- Updated `baseline/approved-diffs.json` with two documented run-together `text-overlap` rules (`/educational-animation-series/` `0.935` and `/homes-by-westbay-real-estate-explainer-video/` `0.915`) where 100% of live words, headings, images, and links render cleanly without Elementor tag-glued tokens.
- Dolan rule preserved (`notFeatured: true`, never featured on homepage hero, service pages, ads, or related carousels).
- Verification: `0` horizontal overflow across `1440/1024/768/390` on all 8 published case studies, `0` broken images, `0` console errors, and **ALL 7/7 site-wide gates PASS** (`seo:parity` `0` failing across `1,148` URLs, `unstyled` `0`, `headings` `0`, `targets` `0`, `uploads` `0`, `tokens` `0`, `design-lock` PASS `0.0186%` / `0.0266%`).


## 2026-12-08: Full-Site Awwwards Upgrade (/case-studies/, /animation-portfolio/, /work/hyper-episode-2/, /contact/, /about-us/, 23 service & city heroes, /blogs/ + 87 posts)
- **`/case-studies/` (`components/portfolio/CaseStudiesShowcase.tsx`, `PortfolioPages.tsx`)**: Upgraded to an interactive filterable hover-play showcase with a wide Featured Case Study spotlight banner, muted MP4 previews on hover/focus, and full SSR DOM preservation of live cards, links, images, and alts.
- **`/animation-portfolio/` (`components/portfolio/WorkGrid.tsx`, `PortfolioPages.tsx`)**: Upgraded portfolio tiles to bordered dark-stage cinema frames with hover elevation, smooth preview transitions, and ambient `stage-glow`.
- **`/work/hyper-episode-2/` (`components/case-study/ProjectActs.tsx`, `CaseStudy.tsx`)**: Added bespoke `HyperActs` featuring an interactive 4-shot Neon Night-City Art Direction lighting scrubber, even 4-frame Lightbox gallery, and 3-card series pipeline craft band.
- **`/contact/` (`components/ContactPage.tsx`)**: Redesigned into a dark-stage studio hero (`#0d0d1e` with `stage-glow`, Pacifico pink accent + sky-blue draw-on underline), 4 elevated dark contact cards, white studio `QuotePanel`, giant 2px-divided proof stats (`24h · 4.9 ★ · 1,000+ · 3–4 wks`), and `ClientLogos` marquee.
- **`/about-us/` + 23 remaining non-locked service, industry, and explainer city pages (`content/services/*.json`, `LiveHero.tsx`)**: Upgraded all 24 non-locked pages to the homepage Living Wall hero (`heroStyle: "home"`, leaving `/` and locked `/explainer-video-production/` untouched), preserving hero trust chips and `hero.card.title` headings cleanly while enforcing R7 quote-only rules on anime & 3D.
- **`/blogs/` + all 87 blog posts (`ArchiveList.tsx`, `PostTemplate.tsx`)**: Upgraded dark studio headers with ambient `stage-glow`, lemon eyebrow pills, and Pacifico script accent polish.
- **Verification**: `0` horizontal overflow across `1440` and `390` on all upgraded templates, `0` broken images, `0` console errors, and **ALL 7/7 site-wide gates PASS** (`seo:parity` `0` failing across `1,148` URLs, `unstyled` `0`, `headings` `0`, `targets` `0`, `uploads` `0`, `tokens` `0`, `design-lock` PASS `0.0176%` / `0.0266%`).


## 2026-12-09: Owner-approved final polish (/explainer-video-production/ Living Wall hero, branded 404, 5 published /work/ case studies)
- **`/explainer-video-production/` (`components/service/ServiceTemplate.tsx`)**: Upgraded hero to the homepage Living Wall hero (`LivingWall` + `HOME_COLUMNS`), centered `"Explainer Video Production Studio"` eyebrow, pink Pacifico `convert.` + sky-blue `.draw-on` underline, non-breaking `3–4\u00A0weeks` preventing awkward mobile wrapping, `"Get my estimate →"` + circular play `"Watch an example"`, microcopy, and Google rating. Kept AA `text-pink-ink` accents on `bg-panel` sections (`Pricing`, `Types`). Re-baselined `baseline/design-lock/explainer-video-production-{1440,390}.png` and `docs/review/design-lock/` copies; documented in `docs/DESIGN-LOCK.md`.
- **Branded 404 page (`app/not-found.tsx`)**: Created a dark-stage `#0d0d1e` `stage stage-glow` 404 experience (`Error 404 · Scene Not Found`, `"This frame went missing."` with pink Pacifico + sky-blue draw-on underline, `"Back to home"` + `"Watch our portfolio"` CTAs, and 3 quick-link cards to `/case-studies/`, `/explainer-video-pricing/`, `/contact/`).
- **Published 5 held `/work/` case studies (`content/work/{3d-character-animation-reel,anime-style-ad,character-animator-promo,young-lyre-animated-series,sweden-rock-festival}.json`)**: Removed `"held": true` across all 5 projects (all local previews, WebP posters, and artwork verified present in `public/`; `CaseStudy.tsx` proof row handles longer metric values without overflow; R7 quote-only CTA enforced on 3D and anime case studies).


## 2026-12-09 (2): Hero alignment, Dark-Stage Mega Menu, Conversion Audit & Hash Anchor Repair
- **Hero alignment (`components/service/ServiceTemplate.tsx`, `components/service/sections/LiveHero.tsx`, `components/service/LiveServiceTemplate.tsx`)**: Aligned `/explainer-video-production/` hero 1:1 with the homepage Living Wall hero (pink `Explainer` + sky-blue `convert.` with matching sky-blue underline, `"Get a price in 24h"` + `"Watch the reel"`, `"Explainers from $2,500"`, `"★ 4.9 from 100+ Google reviews · Delivered in 3–4 weeks"`). Auto-accented WordPress H1s lacking a `<span>` (e.g. `/anime-animation-studio/`) and rendered accurate localized per-category starting prices (e.g. `2D animation from $2,999`, `Explainers from AU$3,950`) across service and city heroes.
- **Themed Mega Menu (`components/Header.tsx`, `components/MenuPanel.tsx`)**: Built a dark-stage (`#0d0d1e`) floating Mega Menu with 4 rich panels (`Services` with upfront pricing badges + conversion spotlight, `Industries` + top US/AU location pills, `Work` with featured case study visual cards, `Studio` + direct Calendly card), smart hover-intent + click + Escape + outside-click closing, and a matching dark-stage mobile/compact drawer with a sticky bottom conversion bar. Replaced the header's hardcoded `/#book` link with a smart on-page conversion action (opens `EstimateQuiz` or smooth-scrolls to `#book`, falling back to `/contact/`).
- **Conversion fixes (`components/CaseStudy.tsx`, `components/EstimateQuiz.tsx`, `components/service/QuoteRedirect.tsx`, `components/StickyCta.tsx`)**: Fixed dead `"Get a price in 24h"` buttons on all 13 case studies by mounting `EstimateQuiz` (explainer/2D/motion) or `QuoteRedirect` (R7 quote-only anime/3D), added fail-safe scroll/contact fallback inside `EstimateButton`, made `StickyCta` stay on-page when `#book` exists, and removed rush-timing copy from `EstimateQuiz` (R1).
- **In-page hash anchor repair (`lib/tocAnchors.ts`, `components/post/PostTemplate.tsx`, `components/LegalPage.tsx`, `components/service/ServiceTemplate.tsx`, `components/service/sections/ClosingSection.tsx`)**: Restored stripped WordPress heading IDs for TOC jump links and added `#contact` aliases on closing quote bands (reducing broken in-page anchors from 138 to 5 across 155 sitemap URLs, with 0 broken internal URLs across 16,164 links).


## 2026-12-09 (3): Enrich all sparse portfolio WorkRows across 27 service and city pages
- **`components/service/LiveServiceTemplate.tsx`**: Added verified case-study auto-matching (by slug/YouTube ID) and shared owner-approved `DEFAULT_VIDEO_DETAILS` for `BitBrawl Animation Teaser`, `Patchy, Meme Coin Anime`, `Japanese Style 2D Animation`, `Studio Showreel`, and `2D Animation Reel` so all 102 portfolio rows across all 27 `videosAsRows` pages render full story copy, 2 bordered stat boxes, and 2 yellow-dot production bullets (0 sparse rows site-wide).
- **`components/Header.tsx`**: Cleared the 2 remaining `react-hooks/exhaustive-deps` warnings (`eslint`: 0 errors, 0 warnings).


## 2026-12-09 (4): Frictionless 1-screen quote modal & streamlined inline QuotePanel
- **`components/EstimateQuiz.tsx`**: Replaced the 5-step multi-screen quiz modal with a fast **1-screen instant quote modal**: live dark-navy price card updating on 1-tap Style & Length chips (pre-selected from pricing card presets via `PricingPanel.tsx`), side-by-side Name & Work email (auto-focused on open), optional 1-line note, yellow `"Get my fixed quote in 24h →"` CTA, Google rating trust line, and direct `"Or book a 30-min call ↗"` Calendly link. Removed `"How did you hear about us?"` from the popup.
- **`components/QuotePanel.tsx` & `app/api/contact/route.ts`**: Placed Name & Work email side by side on desktop, made Budget (defaulted to `"Not sure yet"`) and project description (2 compact rows) optional so warm leads only need Name + Email to submit without getting blocked by 10-character or required-dropdown validation.
- **Re-baseline**: Updated `baseline/design-lock/explainer-video-production-{1440,390}.png` and `docs/review/design-lock/` copies; documented in `docs/DESIGN-LOCK.md`.


## 2026-12-09 (5): US SEMrush Money-Page SEO Pass (Schema, Internal Linking, Cannibalization, SERP Snippets)
- **Global & Money-Page Structured Data (`app/layout.tsx`, `lib/schema.ts`, `app/[...slug]/page.tsx`)**:
  - Added owner-confirmed `AggregateRating` (`4.9` / `100` Google reviews), `priceRange`, and studio description to the global `Organization` / `ProfessionalService` JSON-LD.
  - Built `enrichSchema()` ensuring every money page, archive, and blog post carries valid `BreadcrumbList` (fixing `/anime-animation-studio/`, `/explainer-video-production-los-angeles/`, `/animation-studio-washington-dc/`, `/blogs/`), US/AU + city `Service` schema with verified Launch/Growth `Offer` prices on all non-custom-quote service/industry/city pages (R7 compliant on anime & 3D), and `FAQPage` schema wherever visible FAQs exist (fixing `/animation-studio-washington-dc/`, currently US pos #6).
- **Internal Linking & Anti-Cannibalization (`content/services/explainer-video-pricing.json`, `components/ArchiveList.tsx`, `components/service/LiveServiceTemplate.tsx`, `components/post/PostTemplate.tsx`)**:
  - Prepended `/explainer-video-production/`, `/2d-animation-studio/`, `/anime-animation-studio/`, and `/saas-explainer-video/` to `/explainer-video-pricing/`'s `related` grid so the #1 US traffic page (24% traffic, 9 referring domains) passes equity directly to core money pages while retaining all 4 live links.
  - Added a studio services navigation bar inside `/blogs/` linking to `/explainer-video-production/` (`Explainer video services`), `/explainer-video-pricing/`, `/2d-animation-studio/`, and `/anime-animation-studio/` to resolve `/blogs/` cannibalizing `explainer video services` (#21, Vol 1K).
  - Prepended `/explainer-video-production/` to `industryLinks` across all industry & US city spokes in `LiveServiceTemplate` (leaving `/explainer-video-production/`'s own `design-lock` untouched).
  - Added a sticky dark-navy sidebar conversion & money-page link card in `PostTemplate.tsx` on every blog post pointing directly to its matching service pillar (`svc.href`) and `#book` (R7 compliant on anime & 3D posts).
- **SERP Title & Description Optimization (`content/pages/{saas-explainer-video,startup-explainer-video,motion-graphics-services,3d-animation}.json`, `content/posts/what-is-anime-animation.json`, `baseline/approved-diffs.json`)**: Shortened truncated titles and meta descriptions into optimal Google US display lengths (`46–57ch` titles, `139–150ch` descriptions) with clear `$2,500` / `3 to 4 weeks` / `US` hooks (and R7 quote-only copy on 3D).


## 2026-12-09 (6): 90-Day GSC Export SEO Pass (6 Legacy/Typo 301 Redirects + 6 Page-1 CTR Snippet Fixes)
- **Single-hop 301 Redirects (`content/redirects.json`, `proxy.ts`)**: Added single-hop 301 redirects for 6 indexed 404 / typo URLs found in the 90-day GSC `Pages` export (`/magic-motion-studio/` -> `/`, `/magic-motion-studio-explainer-video-pricing/` -> `/explainer-video-pricing/`, `/explainer-video-new-york/` -> `/explainer-video-production-new-york/`, `/magicmotionstudio.com/` -> `/`, `/magicmotionstudio.com/how-long-does-2d-animation-take/` -> `/how-long-does-2d-animation-take/`, `/magicmotionstudio.com/how-much-does-anime-animation-cost/` -> `/how-much-does-anime-animation-cost/`), and updated `proxy.ts` so `/magicmotionstudio.com` (without trailing slash) is not skipped by `isFile`.
- **High-Impression / Low-CTR Page-1 Snippets (`content/edits.json`, `baseline/approved-diffs.json`)**:
  - `/startup-explainer-video/` (1,981 impr, Pos 7.7, 0.05% CTR): title -> `Startup Explainer Videos From $2,500 | 3–4 Week Delivery` (`56ch`).
  - `/explainer-video-production-new-york/` (2,150 impr, Pos 10.9, 0.33% CTR; Pos 2.8–4.3 for NY/NYC queries): title -> `Explainer Video Production New York (NYC) | From $2,500` (`55ch`), desc -> `NYC explainer video production for New York startups, SaaS & fintech brands. Fixed pricing from $2,500, delivered in 3 to 4 weeks. No quote wall.` (`145ch`).
  - `/explainer-video-pricing/` (8,370 impr, Pos 12.5, 0.13% CTR): kept winning title; desc -> `Flat-rate explainer video pricing: $2,500 Launch or $5,000 Growth. No hourly billing, script to 4K delivery in 3 to 4 weeks. See full cost breakdown.` (`149ch`).
  - `/animation-video-cost/` (13,864 impr, Pos 7.7, 0.46% CTR): title -> `Animation Video Cost (2026): Real Prices From $2,500` (`52ch`).
  - `/2d-animation-styles/` (12,814 impr, Pos 8.8): fixed live grammar typo `Every major 2D animation styles explained` -> `style` (`151ch`).
  - `/explainer-video-production/` (3,229 impr, 0.12% CTR): desc -> `Custom animated explainer video production for US startups, SaaS & enterprise brands. Fixed pricing from $2,500, 1,000+ delivered in 3 to 4 weeks.` (`146ch`).


## 2026-12-09 (7): Core Web Vitals & Mobile Speed Optimization Pass
- **Zero Render-Blocking CSS & 1-Year Immutable Media Caching (`next.config.ts`)**: Enabled `experimental: { inlineCss: true }` (eliminating ~1,000 ms of external stylesheet round-trips on mobile), set `images.minimumCacheTTL: 31536000`, and added `Cache-Control: public, max-age=31536000, immutable` headers across `/wall`, `/video`, `/work`, `/work-assets`, `/process`, `/brand`, `/blog-img`, and `/wp-content/uploads`.
- **Zero Forced Reflows on Initial Load (`components/home/ReviewCarousel.tsx`, `components/home/LivingWall.tsx`, `components/service/Scroller.tsx`)**: Deferred off-screen `fitWords()` and carousel width math behind `IntersectionObserver` (`rootMargin: "300px"`), and deferred + batched `LivingWall` `scrollHeight` reads until `requestIdleCallback` after `window.load` (eliminating ~880 ms of initial forced reflows).
- **Eliminated Off-Screen Animation & Polling Waste (`components/home/MakingOf.tsx`, `components/service/ProcessSteps.tsx`, `components/home/WorkRows.tsx`, `components/home/BlogFeature.tsx`, `app/globals.css`)**: Replaced `MakingOf`'s infinite 60fps desktop `requestAnimationFrame` loop with passive rAF-throttled scroll/resize listeners, gated the 48-bar CSS waveform animation behind `IntersectionObserver`, added `loading="lazy"` to `ProcessSteps` illustrations, and applied `content-visibility: auto` to below-the-fold sections (`WorkRows`, mobile `MakingOf`, `BlogFeature`, `footer`).
- **Mega Menu Code-Splitting (`components/MegaMenu.tsx`, `components/Header.tsx`)**: Dynamically loaded the desktop Mega Menu panel and its 20 Lucide icons via `next/dynamic(..., { ssr: false })` only when a desktop dropdown opens, cutting initial JS payload across all 155 pages.


## 2026-12-09 (8): Live Analytics (GT-MRMRHF57), GSC Verification Meta Tag, and Default Lead Email Routing
- **Google Search Console verification (`app/layout.tsx`)**: Added `metadata.verification.google = "lyzuIMcy27zjH9-XLIgirx0s_iRZw0C6L25Tty3kWKk"` (extracted from live `magicmotionstudio.com` Site Kit output) so GSC property verification survives the WordPress -> Next.js DNS cutover.
- **Google Tag / GA4 (`components/GoogleAnalytics.tsx`, `app/layout.tsx`, `lib/track.ts`, `.env.example`)**: Wired live Google Tag `GT-MRMRHF57` (overridable via `NEXT_PUBLIC_GA_ID`) in production only (`isProduction`) using `next/script` `strategy="lazyOnload"` so it never delays LCP or inflates TBT. Updated `lib/track.ts` to queue `video_play`, `cta_click`, `form_start`, and `generate_lead` through `window.gtag` into `window.dataLayer`.
- **Lead email default (`app/api/contact/route.ts`)**: Defaulted `CONTACT_TO` to `info@magicmotionstudio.com` (and made `CONTACT_FROM` overridable via env var, defaulting to `Magic Motion Studio <quotes@magicmotionstudio.com>`).


## 2026-12-09 (9): Footer Locations Directory Cleanup
- **`components/Footer.tsx`**: Removed the nested `More locations` overflow accordion and the 6-city truncation that split US Animation Studio cities across two lists mixed with Australian links. Grouped all 41 city links cleanly into **United States** (4 balanced 6-row columns: Explainer Video Production, 2D Animation, Anime Animation, and Animation Studio with all 11 cities in a 2-column subgrid) and **Australia** (2 columns: Explainer Video Production and 2D Animation with clean city labels). Closed `<details>` state unchanged (`design-lock` unaffected).


## 2026-12-09 (10): Full Security Hardening Pass
- **Open Redirect Fix & Timing-Safe Auth (`proxy.ts`)**: Normalized leading slashes/backslashes and enforced strict same-origin redirect verification (closing a `//evil.com/path` protocol-relative open redirect vulnerability). Upgraded staging basic auth comparison to constant-time `safeEqual`.
- **Enterprise HTTP Security Headers & Strict CSP (`next.config.ts`)**: Added `Content-Security-Policy` (strict host allowlist for GA4/YouTube/Calendly/Turnstile, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`, `upgrade-insecure-requests` on Vercel), `Strict-Transport-Security` (2-year HSTS + preload), `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and `Cross-Origin-Opener-Policy: same-origin-allow-popups`.
- **Quote API Hardening (`app/api/contact/route.ts`)**: Added CSRF `Origin`/`Referer` host verification (`403`), 16 KB payload limit (`413`), bounded per-IP rate limiting (5 requests per 10 min -> `429` + `Retry-After`), CR/LF & control-character sanitization against email header injection, optional Cloudflare Turnstile server-side verification, and `Cache-Control: no-store`.
- **RFC 9116 Security Policy (`public/.well-known/security.txt`)**: Published standard vulnerability disclosure contact for `info@magicmotionstudio.com`.


## 2026-12-09 (11): Edge Geo-Blocking for India (IN), Bangladesh (BD), and Sri Lanka (LK)
- **`proxy.ts`, `.env.example`**: Added Vercel Edge country blocking via the verified `x-vercel-ip-country` header defaulting to `IN,BD,LK` (overridable via `GEO_BLOCK_COUNTRIES`). Returns HTTP `403` with `Cache-Control: private, no-store`, `Vary: x-vercel-ip-country`, and `X-Robots-Tag: noindex, nofollow` for pages and `/api/contact`, while keeping `/robots.txt` and XML sitemaps accessible so US Googlebot crawling is never impacted.


## 2026-12-09 (12): Hostinger + Cloudflare Compatibility
- **`proxy.ts`, `package.json`**: Added Cloudflare/Hostinger CDN country header support (`cf-ipcountry`, `x-country-code`, `geoip-country-code`) alongside `x-vercel-ip-country` with `Vary: cf-ipcountry, x-vercel-ip-country`, and added `"engines": { "node": ">=20.9.0" }` so Hostinger Node.js Web Apps auto-select Node 20/22.


## 2026-12-09 (13): Force Single-Hop www -> Apex 301 Redirect & Dev Audit Fix
- **`proxy.ts`**: Added single-hop `www.magicmotionstudio.com` -> `https://magicmotionstudio.com` 301 canonical host redirect (including combining path redirects into a single hop so no redirect chains occur).
- **`package-lock.json`**: Ran `npm audit fix` (non-breaking) to clear dev-dependency audit notices.


## 2026-12-10 (1): SEO_FIXES §1, Organization schema
- **`app/layout.tsx`**: Sitewide `#organization` node is now `"@type": "Organization"` (was `["Organization", "ProfessionalService"]`) and `priceRange` is removed. ProfessionalService is a LocalBusiness subtype, so Semrush flagged the missing `address` on every page (159 errors). Same `@id`, every other field (incl. `aggregateRating`) unchanged. Page-level LocalBusiness/ProfessionalService nodes were already stripped by `lib/schema.ts` (`SITEWIDE`).


## 2026-12-10 (2): SEO_FIXES §2, internal links that passed through redirects
- **`content/pages/*.json`, `content/posts/*.json`, `content/services/*.json` (40 files, 119 hrefs)**: Every in-content `href` to one of the 23 legacy paths in SEO_FIXES §2 now points straight at its final page (e.g. `/explainer-video/` -> `/explainer-video-production/`, `/portfolio/bitbrawl/` -> `/bitbrawl/`). Fragments kept. Redirects themselves unchanged. Schema `url`/`@id`/breadcrumb values imported from live were not touched.


## 2026-12-10 (3): SEO_FIXES §3, redirects corrected and added
- **`content/redirects.json`, `scripts/build-redirects.ts`, `content/redirects-changes.md`**: `/how-to-use-explainer-video-on-a-landing-page/` now 301s to `/how-to-use-an-explainer-video-on-a-landing-page/` and `/animated-real-estate-video-vs-property-walkthrough/` to `/animated-real-estate-video/`. Five new single-hop 301s for 404 URLs with a close match (see redirects-changes.md). `redirects.json` was patched by hand: re-running `redirects:build` today would drop 13 hand-added entries (`/category/uncategorized/*`, `/magicmotionstudio.com/*`, `/explainer-video-new-york/`, etc.), so do not regenerate without merging those into the builder first.


## 2026-12-10 (4): SEO_FIXES §4, broken external links
- **Canberra (`explainer-video-company-in-canberra`, `2d-animation-services-in-canberra`)**: ACT health budget link -> ACT Government media release "Largest health investment in the Territory's history" (cmtedd.act.gov.au, 2025). Defence link -> same CMTEDD "Economic opportunities" page at its new path (`/business-and-innovation/` replaced `/innovation-industry-investment/`), which carries the KPMG $4.3 billion GSP / 25,300 jobs figure. Claims unchanged. Both ACT sites block automated fetches: confirmed via search index, owner to click-check.
- **Perth (`explainer-video-company-in-perth`)**: `$226 billion` link -> WA Government announcement "WA's world-leading resources sector continues to drive economy" (wa.gov.au, 28 May 2026), which states $226 billion in mineral and petroleum sales, iron ore sales of $126 billion and record gold sales of $36 billion. Removed "a decade-high result" (contradicted: 2022-23 was $254 billion) and reworded "Iron ore exports set new volume records at $126 billion" to "Iron ore sales reached $126 billion", in both places on the page.
- **Sydney (`explainer-video-production-sydney`)**: No live source for "3,500+ startups across Greater Sydney" (StartupAUS Crossroads page is gone; no edition found with that figure). Removed the link, the claim in the intro, and both "3,500+ startups" stat tiles.
- **`best-explainer-video-examples-2026`**: Vidyard report link 404s and no Vidyard report supports "explainer videos are the most commonly produced video type ... 72% of marketers saying video has directly improved their conversion rate". Removed the sentence and link (this also removes one in-sentence internal link to `/explainer-video-production/`).


## 2026-12-10 (5): SEO_FIXES §5, long titles on the 12 explainer city guides
- **`content/edits.json` (`"in": "head"`)**: `/explainer-video-company-in-[city]/` titles changed from `How to Choose an Explainer Video Company in [City] (2026 Guide) - Magic Motion Studio` (84-92 chars) to `Explainer Video Company in [City]: How to Choose (2026)` (54-62 chars), no brand suffix. Same text applied to `og:title` and `twitter:title`. Cities: Adelaide, Austin, Brisbane, Canberra, Chicago, Los Angeles, Melbourne, Miami, New York, Perth, San Francisco, Sydney. H1s and URLs unchanged.


## 2026-12-10 (6): SEO_FIXES §6, internal nofollow
- **`content/posts/2d-animation-services-in-{austin,miami,san-francisco}.json`**: Removed `nofollow` from the 4 internal links (`/animation-video-cost/` x3, `/how-long-does-2d-animation-take/` x1); `rel="noopener"` kept. A scan of all content and components found no other internal nofollow. External nofollow links untouched.


## 2026-12-10 (7): SEO_FIXES §7, sitemap and orphan category pages
- **`lib/sitemap.ts`**: `/page-sitemap.xml` and `/sitemap.xml` now list every published (not `held`) case study under `/work/` from `content/work/*.json`: hyper-episode-2, 3d-character-animation-reel, anime-style-ad, character-animator-promo, sweden-rock-festival, young-lyre-animated-series. No `<lastmod>` (the data has no modified date).
- **`components/ArchiveList.tsx`, `app/[...slug]/page.tsx`, `app/blogs/page/[n]/page.tsx`**: `/blogs/` and its paginated pages get a "Browse by topic" link row in the hero linking `/category/anime/` and `/category/explainer/` (same pill style as the services row). Category pages themselves unchanged.


## 2026-12-10 (8): SEO_FIXES §8, pricing wording and founding year
- **Growth = $5,000, up to 90 seconds, full source files included (owner 2026-12-10)**:
  - `content/pricing.json` (explainer Growth plan, feeds every PlanCards/PricingTable/schema offer): headline `One explainer up to 90 seconds + 4 ad-ready versions`, summary now ends `licensed music and full source files`, new include `Full source files`.
  - `content/services/explainer-video-production.json` `quiz.proIncludes` (quick-quote modal, Growth bullets): + `Full source files`.
  - `content/edits.json` `/explainer-video-pricing/`: FAQ "Do I own the video files?" (visible + FAQ schema) now `Full source project files are included with the Growth plan; on other plans they are available on request for an additional fee.`; FAQ schema `plus a 90-second video` -> `plus a video up to 90 seconds`; Growth Service/Offer schema descriptions `60 to 90 second` -> `up to 90 seconds`.
  - `content/edits.json` `/`: homepage FAQ "Do I own the files…?" (visible + schema) same Growth wording.
  - `content/services/startup-explainer-video.json` edits 15 and 17: Growth includes full source files (was "on request for an additional fee").
  - The rule for Launch and other plans ("on request for an additional fee") is unchanged everywhere, pending owner confirmation.
  - Quote widgets already map 30s/60s to Launch and 60-90s/90s to Growth (`components/Pricing.tsx` Estimator, `components/EstimateQuiz.tsx`): no change needed.
- **Founding year 2016 everywhere**: `lib/founding.ts` rules turn the studio's own `founded (in New York) in 2014` / `since 2014` into 2016. They run when content loads, on every doc after `content/edits.json` (`lib/content.ts`) and on every `content/services/*.json` (`lib/service.ts`, so service edit finds still match). That covers body, FAQ, head tags and JSON-LD on every render path. `lib/render.ts` `REWRITE` also turns the standalone timeline tile `2014` into 2016. `lib/schema.ts` sets every page-level `foundingDate` to `2016`. Third-party dates (Under the Dog Kickstarter 2014, England curriculum since 2014, Brightcove 2014, survey 2014, video uploadDate) are untouched. Verified on the production build: no studio 2014 claim left on any sitemap URL. Parity approvals for the text-overlap dip on the NY, Chicago, Perth and Sydney explainer pages.
- Number of countries served: left as is (20+, 30, 30+ in different places), pending owner.


## 2026-12-10 (9): SEO_FIXES §10, H1 identical to title
- **`content/edits.json` (`"in": "h1"`)**: 22 posts whose H1 matched the title word for word get a reworded H1; the keyword phrase before the colon is unchanged and titles are untouched. The 10 `/2d-animation-services-in-[city]/` guides now read `2D Animation Services in [City]: What to Know Before You Hire in 2026`; also 2d-animation-vs-3d-animation, explainer-video-storyboard, explainer-videos-for-saas-companies, explainer-videos-for-startups-and-investors, how-to-commission-anime-animation, how-to-make-an-anime-pilot, how-to-measure-explainer-video-roi, how-to-use-explainer-videos-in-a-sales-funnel, how-to-write-an-explainer-video-script, motion-graphics-vs-animation, what-is-2d-animation, what-is-an-explainer-video.
- **Not changed (GSC top-20 by clicks, CLAUDE.md batch rule)**: /2d-animation-cost/, /anime-vs-cartoon-animation/, /best-explainer-video-examples-2026/, /vtuber-animation-cost/, /what-is-frame-by-frame-animation/.


## 2026-12-10 (10): Broken image markup from the WordPress import
- **`content/posts/{what-is-2d-animation, how-to-explain-a-complex-saas-product, how-to-write-an-explainer-video-script, best-explainer-video-examples-2026 (x2)}.json`**: An auto-linker had put `<a href=" title="...">` inside five `<img alt="...">` attributes. That broke each tag and printed `motion graphics" width="900" height="500" loading="lazy" />` as visible text under the image. The alt is now the intended plain text and the tag closes properly. Found by the SEO_FIXES internal-link crawl (it showed up as a link to `/title=`). Parity approvals added (`image-alt`, plus text overlap on best-explainer-video-examples-2026).


## 2026-12-10 (11): Owner decisions: 30+ countries, source files on Launch and Growth
- **Countries served = 30+ (owner 2026-12-10)**: `content/pages/about-us.json` (founder card "20+ countries"), `content/pages/anime-animation-studio.json` ("over 20 countries", FAQ + FAQ schema), `content/pages/educational-animation-series.json` and `content/posts/how-much-does-an-explainer-video-really-cost-in-2026.json` ("30 countries") now say 30+. "20+ languages" and third-party counts (Bluey, festivals, METS exports) untouched.
- **Full source files included on both Launch ($2,500) and Growth ($5,000) (owner 2026-12-10)**:
  - `content/pricing.json`: explainer Launch summary + includes gain full source files; "Included in every video" item `Full ownership` → `Full ownership + source files`.
  - `content/services/explainer-video-production.json`: inShort, FAQ "Do I own…", `quiz.standardIncludes` + `Full source files`.
  - `content/edits.json`: pricing FAQ, homepage FAQ (visible + schema) and the cost-guide "None of these apply" box now say source files are included on both plans.
  - `content/pages/explainer-video-pricing.json`: Launch Offer schema description and the two FAQ answers listing Launch deliverables now include full source project files.
  - Service edits now say included on both plans: `startup-explainer-video` (2), `corporate-explainer-video`, `real-estate-explainer-video` (2), `saas-explainer-video`.
  - `content/posts/explainer-video-company-in-canberra.json` and `content/pages/terms.json` (included with Launch and Growth explainer plans; other projects keep the transfer-for-a-fee clause).
  - **Not changed, pending owner**: anime, manga, 3D, 2D-studio and motion graphics pages. They are priced per minute or on separate plans, not Launch/Growth, so the owner rule does not clearly cover them.
- **Redirects**: the 11 hand-added rules (`/category/uncategorized/` + pages 2-5, `/explainer-video-new-york/`, `/magic-motion-studio-explainer-video-pricing/`, `/magic-motion-studio/`, `/magicmotionstudio.com/*` x3) now live in a `manual` map in `scripts/build-redirects.ts`, applied last. `npm run redirects:build` reproduces all 536 exact rules, the 410 list and the patterns with zero loss.
- **JSON-LD URLs**: `lib/schema.ts` rewrites every own-site URL whose path is a redirect source to its final URL (query and #fragment kept), including the re-attached Service catalog (`/2d-animation/`, `/anime-animation/`, `/motion-graphics/`, `/animated-explainer-video/` on the homepage). Content fixes for self-URLs that 404: 7 posts with `/blog/<slug>/` @ids, `investor-relations-video`, 3 case studies with `/portfolio/...` urls, the healthcare + fintech "Services" crumb (`/services/` is 410 → Explainer Video Production), and the Amoeboids CreativeWork url (no page exists; url removed, name kept). aggregateRating untouched. Result: 0 non-200 URLs in 329 JSON-LD blocks.
- **Design lock re-baselined** (owner approved the updated Launch and Growth cards on `/explainer-video-production/`): `baseline/design-lock/explainer-video-production-{1440,390}.png`.


## 2026-12-10 (12): Full source files included on every service, no additional fee (owner 2026-12-10)
- **Anime, manga, 3D (`content/services/{anime-*,manga-animation-studio,3d-animation}.json`)**: dropped the 10 edits (owner plan 2026-11-20) that rewrote "transferred on request" / "all source files" into "available on request for an additional fee". Page text in `content/pages/{anime-*,manga-animation-studio,frame-by-frame-anime-animation,3d-animation}.json` now says source files "are included at no additional fee".
- **2D studio**: "add-on for the Starter package" / "Pro package includes" → included in every package (page text + `content/services/2d-animation-studio.json`; the stale Starter/Pro plan-name edit removed).
- **Motion graphics (`content/pricing.json`)**: Launch and Growth motion plans include "Full source files" (includes + summary).
- **Other MMS statements**: corporate explainer FAQ ("handed over at no additional fee"), `/animation-video-cost/` (both plans include source files; the "Pro package adds" plan-name edit now matches lower case), `/anime-animation-studio-pricing-breakdown/`, `/how-much-does-anime-animation-cost/`, `/how-to-get-your-manga-animated/`, `/2d-animation-services-in-{adelaide,canberra}/`, `/best-explainer-video-companies-in-australia/` (edits.json: "with every plan").
- **`/terms/`**: full project source files are included with every project at no additional fee and transferred on final payment.
- Not changed: buyer advice about other studios (e.g. "confirm whether source files are included or available at an additional fee").

## 2026-12-10: case studies branch (pending owner approval)
- New standard case studies (content/work/*.json, `layout: "standard"`, `approved: false`): /cataract-patient-education-video/, /atrial-fibrillation-explainer-video/, /saas-platform-explainer-video/, /google-workspace-security-video/, /ideaboard-product-demo-video/. Hidden (404, not in sitemap) until approved.
- New service page /product-demo-video-production/ (content/services + content/pages).
- /healthcare-explainer-video/ and /saas-explainer-video/: `caseRows` put the new projects first once approved; current rows unchanged until then.
- Internal links to /healthcare-explainer-video/ added in /what-is-an-explainer-video/, /2d-animation-vs-3d-animation/, /motion-graphics-vs-animation/ (content/edits.json).
- 2026-12-11: internal links to /product-demo-video-production/ from /how-to-use-explainer-videos-in-a-sales-funnel/, /what-are-motion-graphics/, /explainer-video-company-in-san-francisco/ (content/edits.json). Verified: an approved case study builds as index, follow with sitemap entry; unapproved stay 404.

## 2026-12-11: internal linking (branch internal-linking, off origin/main)
- Blog posts with a clear commercial topic get one mid-article callout (lib/linkClusters.ts, components/post/PostCallout.tsx): money page, pricing page where one exists, and one matching published case study, 3 wordings per cluster. No callout on general anime, software comparison or Australian posts. Their sidebar and closing "Related service" now point at the cluster's money page; same-cluster posts lead "Related reading".
- Live service pages: "Case studies for this service" block, from each case study's own `services` list (published work only).
- /case-studies/: every published case study now has a card (7 added after the live cards).
- US city pages: in-text links up to the national pillar on /anime-animation-studio-chicago/, -seattle/, -texas/, /explainer-video-production-austin/, -miami/, -san-francisco/ (content/services edits). No Australian page changed.
- New audit: `npx tsx scripts/link-audit.mts <base> [--out=f.json] [--compare=before.json]`.

- 2026-12-11: owner approved all five new case studies (cataract, AFib, SaaS platform, cybersecurity/Google Workspace, IdeaBoard). `approved: true`, media published to public/work-assets/.

## 2026-12-11: case studies confirmed live, cybersecurity URL renamed
- Owner keeps all five case studies approved and live. Owner confirms permission from the AFib client and the doctor shown, and the AFib stock footage licence.
- Cataract: the published films still carry a faint "Preview" watermark. Owner says a clean master is coming; it will replace part-1/2/3.mp4 and the posters in public/work-assets/cataract-explainer/ at the same URL.
- /google-workspace-security-video/ renamed to /cybersecurity-explainer-video/ (Google was not the client). 301 from the old URL (content/redirects.json + scripts/build-redirects.ts manual list); links, sitemap, canonical and schema follow the new path.

## 2026-12-12: Plan-card section redesign, round 4 (owner brief; design-lock re-baseline pending approval)
- Shared component (pricing page, /explainer-video-production/, every non-AU page with the three cards): grey panel removed, cards row about 1280px (`WIDE`), intro and link boxes aligned to the card edges, toggle centred.
- Cards: name, short line, price + "First 60 sec, +$500 per extra 30 sec (pro-rated)", description in a tinted box, tick list without "not included" lines (each card lists everything it includes in short labels, `card` in the pricing.json feature rows), clock + delivery for 60 sec, button at the bottom, equal heights. Tick lists come from `cardTicks()` in lib/pricing.ts.
- Growth: ink card, white text, 16px taller top and bottom, "Best value" badge on the edge, solid yellow button. All text on it meets WCAG AA (lowest 9.2:1).
- The two note lines and the custom-quote bar merged into one dark band (`PlanNotes`): +10 seconds free, motion graphics $500 less (link to /motion-graphics-services/), never extra, custom quote.
- Pricing page: new "Every feature, plan by plan" table in the Included section keeps the full feature list (incl. "full rights", which the card line drops). Included row fixed to "Social cutdowns and aspect ratios: Included with Growth and Premium".
- check-plan-consistency: retired "Everything in Launch" rule removed (the card now uses that wording correctly).

## 2026-12-12: First plan renamed "Animate Only", strategy call moved to Growth and Premium (owner)
- The first plan, "Launch", is now **Animate Only** (button "Animate my script"). The name comes from `tiers[0].name` in content/pricing.json; code and the checkers read it from there. AU pages keep "Launch" until the AU phase.
- The strategy call is no longer in the first plan (pricing.json features row, cards, plan table, FAQ, notes band: "Editable source files and 4K master on every plan. Strategy call, ad cutdowns and vertical versions come with Growth and Premium.").
- Service-page copy and edits that named the plan were renamed (content/services/*.json, content/edits.json; `find` texts kept). planWording two-plan rules accept both names.
- check-plan-consistency fails on the old name used as a plan, and on a strategy call claimed for the first plan. check-pro-price reads plan names from pricing.json.
- Plan cards made compact so the row fits one screen (owner, same day): row 1140px, card padding 28/32px, price 40–46px with the upfront strike-through beside it, tighter list and timeline. Cards 756px tall (Growth 780px), down from 910/942px.
- Pricing page dark notes band: each note has a proper H3 heading with an icon tile; "Premium styles, longer videos or a series?" is an H3 too (owner, same day).
- Pricing page jump links redesigned as a "Jump straight to it" panel: 6 numbered tiles (Plans, By length, Rush, Included, Compare, FAQs), each with a short line read from the price file, and "Every plan: editable source files + 4K master". 2 columns on mobile, 3 on tablet, 6 from 1280px.
- Pricing hero lead rearranged: answer line, three price chips ($3,500 / $4,000 / $5,500 with what each means), then one smaller line with what every plan includes and the industry range. Shared hero design unchanged (owner, same day).
- 2026-12-12: design lock re-baselined for the plan-card redesign (owner approved).

## 2026-12-15: Mobile fixes + pricing FAQ (owner, branch mobile-fixes; design-lock 390 re-baseline pending approval)
- Plan cards under 768px: Growth, Premium, Animate Only (CSS order, `MOBILE_ORDER` in PricingClient). Plan order from 768px.
- Every table that scrolls sideways under 768px gets a right-edge fade (gone at the last column) and "Swipe to see more →": `SwipeTable` on /explainer-video-pricing/ and /animation-video-cost/, `.swipe` + `SwipeWatch` on posts. Tables on /animation-video-cost/ now scroll inside their cards.
- Tap height: text links in copy and footer links are 44px tall on phones and touch screens (padding / min-height, text size unchanged).
- Footer column titles are plain text, not H2.
- Pricing FAQ added (page + FAQPage schema): "Why is your price lower than many US studios?". "Strategy call, script" is scoped to Growth and Premium, because Animate Only has neither.

## 2026-12-16: SEO batch (owner, branch seo-dec16)
- **Facts**: no page stated an explainer price of $2,500 or offered unlimited revisions or a money-back guarantee. Old repo drafts that still gave $2,500 as our price now use `{{price.launch}}`. One revision sentence (`revisionLine()` in lib/pricing.ts, wording and round counts from content/pricing.json) shows under the plan cards and in /pricing.md and /llms.txt; /llms.txt also gets rounds per plan and the no-refund line.
- **/explainer-video-pricing/** hero: two-sentence direct answer. **/animation-video-cost/** hero: two-sentence answer box with a link to the pricing page, in place of "From simple motion graphics to full 2D character animation, here is what you will actually pay...".
- **Titles and meta descriptions** (URLs and H1s unchanged):
  - /explainer-video-production-new-york/: "Explainer Video Production New York (NYC) | From $3,500" → "Explainer Video Production Company NYC | Fixed Price From $3,500"
  - /startup-explainer-video/: "Startup Explainer Videos From $3,500 | 3–4 Week Delivery" → "Startup Explainer Video | Fixed Price From $3,500, Ready in 3 Weeks"
  - /2d-animation-services-in-miami/: "2D Animation Services in Miami: The Complete 2026 Guide" → "2D Animation Services in Miami | Fixed Prices From $3,500"
  - /animation-video-cost/: "Animation Video Cost (2026): Real Prices From $3,000" → "Animation Video Cost in 2027: Real Prices Per Minute"
  - /2d-animation-studio/: "2D Animation Studio & Services | Magic Motion Studio" → "2D Animation Studio | Custom Explainers From $3,500 | Magic Motion"
- **Internal links**: light "Need an animated video for your business?" box (components/post/VideoBox.tsx, `VIDEO_BOX_POSTS`) about a third of the way into the owner's 8 pages, plus 9 posts that mention explainer cost but had no link to /explainer-video-pricing/. Where a post also has the service callout, the callout moves to about two thirds.
- **Redirect**: /explainer-video-cost-usa/ → 301 → /how-much-does-an-explainer-video-really-cost-in-2026/. Post removed, 17 files relinked, old /blog/ URL retargeted (single hop).

## 2026-12-16 (2): owner answers (branch seo-dec16)
- **Anime and VTuber prices**: service pages show no dollar figure for our work (custom quote). In the blog guides every price section, quick answer and FAQ answer (page and FAQPage schema) carries "Typical market range for anime-style animation (not our explainer pricing)." (lib/animeRange.ts). /anime-animation-studio-pricing-breakdown/ no longer calls the ranges our published rates. Meta descriptions of 4 guides reworded.
- **Address**: Organization schema and /llms.txt: New York, NY, US (no street line). Footer and menu: "Main office: New York, NY". /locations.kml: "New York, NY". "Our studios in Melbourne" removed from /best-explainer-video-companies-in-australia/.
- **H1s**: /animation-video-cost/ 2026 → 2027; /best-explainer-video-companies-in-australia/ → "Best Explainer Video Companies in Australia (2026 Guide)". The article body there is still the government and education guide (so on live before the rebuild), and /explainer-videos-for-government-and-education/ carries the fintech guide.
- **Title**: /startup-explainer-video/ → "Startup Explainer Video | From $3,500, Ready in 2–4 Weeks".
- **Design lock**: 390px baseline re-saved (owner approved); 1440px unchanged.

## 2026-12-17: Pricing cannibalization split + startup CTR (owner, branch seo-ctr-dec17)
- **Who owns which search** (no URL changes): /explainer-video-pricing/ = fixed explainer packages (title, H1, meta unchanged); /animation-video-cost/ = multi-style comparison; /how-much-does-an-explainer-video-really-cost-in-2026/ = cost per minute and length benchmarks (title unchanged).
- **Title**: /animation-video-cost/ "Animation Video Cost in 2027: Real Prices Per Minute" → "Animation Video Cost 2027: 2D, 3D, Motion & Whiteboard".
- **/startup-explainer-video/**: H1 "Get funded. Get understood. Get customers." → "Startup Explainer Video Production"; the tagline stays directly under it as the first, bold line of the hero lead. Meta → "Startup explainer videos from $3,500, ready in 2–4 weeks. Fixed-price scope within one business day. Voiceover and source files included." (price from `{{price.launch}}`).
- **Internal links** (distinct anchors): pricing page cost-per-minute section → "explainer video cost per minute breakdown" and "comparing 2D, 3D, motion graphics and whiteboard animation costs"; /animation-video-cost/ answer box → "See our fixed explainer video pricing", by-length section → "explainer video cost per minute breakdown"; cost-per-minute post's existing /animation-video-cost/ link re-anchored to "comparing 2D, 3D, motion graphics and whiteboard animation costs".
- **Pricing page**: calculator section id `estimate` → `calculator` (/explainer-video-pricing/#calculator); "Copy my estimate" button (plan, style, length, payment, price, link) with "Copied!" feedback; new "2027 Explainer Video Pricing" SVG chart + "Embed this chart" box with "Copy embed code" (credit link to the pricing page). Every chart number comes from content/pricing.json (lib/pricingChart.ts).
- Parity approval added: H1 on /startup-explainer-video/. Title/description diffs were already covered by existing rules.

## 2026-12-17 (2): Internal links + brand sameAs (owner, branch internal-links-dec17)
- **Links to /explainer-video-production-new-york/** (body text, varied anchors): homepage FAQ, /explainer-video-pricing/ FAQ, /healthcare-explainer-video/, /saas-explainer-video/, /explainer-video-production-companies/, /how-to-choose-an-explainer-video-company/. /explainer-video-production/ skipped (design-lock reference).
- **Links to /startup-explainer-video/**: /saas-explainer-video/, /how-to-explain-a-complex-saas-product/, /saas-onboarding-vs-explainer-video/, /best-saas-explainer-videos/, /saas-explainer-video-cost/, /product-demo-video-brief/.
- **Links to /explainer-video-pricing/**: /how-much-do-motion-graphics-cost/ (the only non-anime cost post without one in its copy). Anime/VTuber cost posts left alone (custom-quote rule).
- **sameAs**: Organization adds Clutch and Substack (`site.profiles`, schema only, not in the footer). ProvenExpert, Trustpilot, Pinterest and G2 held: no profile URL in the repo.

## 2026-12-22: AI Overview answers + new B2B explainer service page (owner, branch ai-overview-and-b2b, PR C)
- **/2d-animation-cost/**: added H2 "How much does 2D animation cost per minute?" near the top with a 52-word direct answer and 3-column style/price/deliverables table using only existing page figures.
- **/animation-video-cost/**: moved the existing price table section directly below the hero and added H2 "How much does an animated video cost?" with a 51-word direct answer (2D from `{{price.launch}}`, motion from `{{price.motionLaunch}}`, +$500/30s, custom quote for 3D/anime/over 3 min). Parity approval added for renamed H2 `Animation Video Cost at a Glance`.
- **/how-much-does-an-explainer-video-really-cost-in-2026/**: added H2 "How much does an explainer video cost per minute?" with a 51-word direct answer and short cost-per-minute table using existing page figures (title and H1 already contained "Explainer Video Cost Per Minute").
- **/explainer-video-production-companies/**: title "9 Explainer Video Production Companies in the US (2027)" -> "Best Explainer Video Production Companies in the US (2027)"; H2 renamed to "Compare the 9 best explainer video companies in the US (2027)".
- **/explainer-video-production/**: added "explainer video creation service", "animated explainer video", and a link to `/b2b-explainer-video/` naturally inside `faq.items[1].a` (FAQPage schema synced; hero, H1, title, "How to choose" and design-lock untouched).
- **New page `/b2b-explainer-video/`**: created using `ServiceTemplate` (`Title: B2B Explainer Videos | From $3,500`, `H1: B2B explainer videos that shorten your sales cycle.`), added to sitemap and `lib/linkClusters.ts`, linked to `/saas-explainer-video/`, `/fintech-explainer-video/`, `/corporate-explainer-video/`, `/healthcare-explainer-video/`, `/explainer-video-production/`, and `/explainer-video-pricing/`. Added one incoming link each from `/saas-explainer-video/`, `/fintech-explainer-video/`, `/corporate-explainer-video/`, and `/explainer-video-production/`.

## 2026-12-24: Wave 1 GEO + cost pages + cluster links (owner, branch wave1-geo-cluster)
- **Price tokens**: added `{{price.launch90}}`, `{{price.growth90}}`, `{{price.premium90}}`, `{{price.launch120}}`, `{{price.growth120}}`, `{{price.premium120}}`, and `{{price.motionDelta}}` to `lib/pricing.ts` and enabled `fillPrices()` for `content/posts/*.json`.
- **/explainer-video-pricing/**: updated Plans H2 to "How much does an explainer video cost?" with the exact placeholder-driven direct answer; added "Is the price fixed?" and "What is included in every plan?" FAQs (synced to `FAQPage` schema) and Link 20 (`startup explainer video` -> `/startup-explainer-video/`).
- **/how-much-does-an-explainer-video-really-cost-in-2026/**: updated "How much does an explainer video cost per minute?" answer and replaced its top table with the 60s / 90s / 120s length table (all via `{{price.*}}`).
- **/2d-animation-studio/**: added structured `geoBlock` near top ("How much do 2D animation services cost?" + services table) and 3 FAQs synced to `FAQPage` schema.
- **/animation-video-cost/**: added structured `geoBlock` with "Our prices by style" table and "How much does whiteboard animation cost?" H3 using existing page figures.
- **/healthcare-explainer-video/**: added structured `geoBlock` near top ("How much does a healthcare explainer video cost?", accurate plan wording for Animate Only vs Growth/Premium, use-case table with approved `cataract-patient-education` and `atrial-fibrillation-explainer` cases, verified CDC health-literacy source logged in `content/claims-sources.md`, and Link 15 `educational video production` -> `/educational-video-production/`).
- **/educational-video-production/**: added Link 14 (`patient education videos` -> `/healthcare-explainer-video/`) in `faq.introHtml`.

## 2026-12-24 (2): Wave 2 accuracy fixes on /animation-video-cost/ (owner, branch wave2-fixes)
- **Removed `$9,680` median stat**: came from a competitor survey (Yum Yum Videos), so removed from the `why` stat strip, FAQ #1 ("How much does a 60-second animated video cost?"), and `FAQPage` JSON-LD.
- **Confirmed turnaround wording**: FAQ #3 ("How long does it take to produce an animated video?") already renders "Magic Motion Studio's standard turnaround is 3 to 4 weeks for approved projects" in both visible HTML and `FAQPage` JSON-LD (0 occurrences of "14 business days").
- **Removed unconfirmed AU claim**: removed "local account management, Australian voiceover options, and GST-compliant invoicing" from the Australia FAQ (+ `FAQPage` schema) and the `why5` Australia body section while keeping the AUD market ranges.




## 2026-12-27: Explainer SEO fixes, keyword split (owner, PR #73)
- **/explainer-video-production-companies/** owns "explainer video company / agency USA". Title "9 Best Explainer Video Companies in the USA (2027 Price Comparison)", meta fixed (was $3,000, now $3,500 to $5,500), H1 "Best Explainer Video Companies in the USA: 2027 Comparison by Price, Style and Turnaround". Quick answer, Price Index line, "explainer video production services" anchor, FAQ "What is the best explainer video company in the USA?" (+ FAQPage schema), table markdown fix, "within 1 business day".
- **/explainer-video-production/** retargeted to "services": title "Animated Explainer Video Production Services | From $3,500", new meta, H1 "Animated explainer video production services.", trust H2 "Why teams choose our explainer video production" + companies link, Price Index line in pricing. Design lock re-baselined (owner approved).
- **/startup-explainer-video/**: title "Startup Explainer Videos: Examples + Fixed Price From $3,500", new meta, work H2 "Startup explainer video examples.", Price Index line.
- **/saas-explainer-video-cost/** is the cost breakdown: title "SaaS Explainer Video Cost Breakdown: What Each Plan Includes", new meta, H1 "SaaS explainer video cost breakdown: what each plan includes", 54-word direct answer, link to /saas-explainer-video/, Price Index stat ($2,700 median, 8 of 39 publish).
- **/saas-explainer-video/** PROTECTED (pos 2.1 "saas explainer video cost"): only one link under pricing to /saas-explainer-video-cost/. Title, meta, H1, pricing section unchanged.
- **NY, LA, SF, Chicago**: companies comparison link (LA/Chicago behind "Read more", owner OK). Heads and H1s unchanged.
- **/explainer-video-price-index-2027/**: "or a price in another currency" removed.

## 2026-12-27 (2): /explainer-video-pricing/ owns "explainer video cost per minute" (owner, branch pricing-cost-per-minute)
- **Title and meta unchanged** (title test running since 2026-12-25).
- **Cost per minute section** rebuilt as `#cost-per-minute` (was `#compare`; the jump card follows): 53-word answer ($1,833 to $5,500 per finished minute, longer is cheaper per minute, 10% off upfront), per-minute table derived from the by-length prices (price / minutes, 50/50), "why longer costs less" paragraph, Price Index sentence. Removed: the unsourced market table (Freelancer / Boutique / Established / Agency) and the link to the cost-per-minute blog post. Kept: style comparison and AI pricing links.
- **Answer block** ("How much does an explainer video cost?"): one Price Index sentence + link.
- **FAQ** "How much does an explainer video cost per minute?" already existed: unsourced market ranges replaced with a link to `#cost-per-minute` (FAQPage schema follows).
- **content/pricing.json** `costPerMinute.min` 1800 → 1833 ($5,500 / 3 min). Also changes /pricing.md and /llms.txt.
- **/how-much-does-an-explainer-video-really-cost-in-2026/**: two links "explainer video cost per minute" → /explainer-video-pricing/#cost-per-minute (per-minute H2 and FAQ).; "$1,800 to $5,500" → "$1,833 to $5,500" in the intro, the FAQ answer and its FAQPage text (owner 2026-12-27). Meta description and the comparison table row still say $1,800 (not in scope).

## 2026-12-28: cost-per-minute post, $1,833 everywhere (owner)
- **/how-much-does-an-explainer-video-really-cost-in-2026/**: "$1,800 to $5,500" → "$1,833 to $5,500" in the title ("Explainer Video Cost Per Minute (2027): $1,833 to $5,500"), meta description, OG/Twitter copies, schema WebPage/BlogPosting name and description, and the "Magic Motion Studio (Our studio)" table row. No other edits. URL unchanged.

## 2026-12-29: /2d-animation-cost/ per-minute figure $1,833 (owner, PR #79)
- **/2d-animation-cost/**: "$1,800 to $5,500" → "$1,833 to $5,500" (per finished minute) in the meta description, OG/Twitter copies, schema description, and the body: intro, "How much does 2D animation cost per minute?" answer and table row, style table, and the "Magic Motion Studio (Our studio)" comparison row. Only the figure changed. URL unchanged.
- **/healthcare-animation-cost/** and **/educational-video-production-companies/**: the same figure in one body sentence each (our plans' per-minute range). Only the figure changed.
- Left as is (not our per-minute price): /2d-animation-services-in-austin/ market ranges ($1,800 – $5,000), /anime-animation-studio-pricing-breakdown/ "$400 to $1,800 per character".

## 2026-12-29 (2): Claims cleanup batch 1, unsourced market price ranges (owner, branch claims-cleanup-batch-1)
Rule: an unsourced market or competitor price range is replaced with our 2027 Price Index figure when the Price Index covers it (US, 60-second explainer starting prices: "$497 to $15,000 (median $2,700)", linked to /explainer-video-price-index-2027/), removed otherwise (range, table column or price label), and our own prices are checked against pricing.json. No title, meta, H1 or URL changes. Competitor-named source lines under the removed price tables were removed with them.
- **/2d-animation-services-in-austin/**: quick answer and FAQ 60-second range → Price Index; 6 style-card "/min" prices, the table's 2 price columns, the "Source: Pixune, Austin Visuals, Vidico" line, the "Austin vs. San Francisco pricing" callout and the FAQ per-minute ranges removed; "with verified pricing" / "verified Austin pricing" dropped; table note (edits.json) now says "The timelines in the table below are typical market ranges."
- **/2d-animation-services-in-miami/**: intro and FAQ ranges → Price Index; 6 card prices, 2 table price columns (H3 "Pricing by Animation Style" → "Timeline by Animation Style"), "Source: Pixune, BuzzFlick, Vidico" line, offshore per-minute rates removed; "verified pricing" / "verified breakdown" wording dropped.
- **/2d-animation-services-in-san-francisco/**: intro and FAQ ranges → Price Index; 6 card prices, 2 table price columns, "Source: Pixune, Clutch, Vidico" line, "save $3,000 to $8,000" removed.
- **/2d-animation-services-in-chicago/**: table's 2 price columns, "Source: Pixune, Clutch (named studios and their rates)" line removed; Pixune-attributed FAQ answer → Price Index.
- **/2d-animation-services-in-los-angeles/**: table's 2 price columns and "Source: Pixune, Clutch" line removed; FAQ ranges → Price Index.
- **/2d-animation-services-in-perth/**, **/2d-animation-services-in-melbourne/**: FAQ freelancer, boutique and agency ranges removed.
- **/2d-animation-services-in-new-york/**: FAQ "$3,000 to $15,000" → Price Index.
- **/explainer-video-company-in-san-francisco/**: intro and FAQ ranges → Price Index; 5 card prices, 2 table price columns, "Source: Vidico, LV Productions, 175 Productions" line, "$3,000 to $8,000" live-action add-on and "above $15,000" removed.
- **/explainer-video-company-in-miami/**, **/explainer-video-company-in-austin/**: FAQ boutique and agency ranges → Price Index.
- **/2d-animation-styles/**: "Cost per Min (Studio)" column and 8 "Cost tier" rows removed.
- **/animation-video-cost/**: 5 price columns, the whiteboard price table, 3D and "Key comparison" ranges, voiceover/music/revision/sound ranges, goal-card and budget-tier price labels, AU market ranges and the $2.5K / $150K+ stat tiles (edits.json) removed; 60-second FAQ and the length table → Price Index; AU box and AU FAQ now give our published AU$3,950 (pricing.json `currencies.AUD`); whiteboard sub-block range (content/services) removed; hero answer (lib/pricingPage.ts `costAnswerHtml`) market range → Price Index (computed from price-index/data.csv).
- **/2d-animation-cost/**: market ranges in intro, style table and comparison table removed (market cells now "Varies"); "$12,700" study → Price Index. Our figures unchanged and matching pricing.json.
- **/healthcare-animation-cost/**, **/medical-device-explainer-videos/**: "$15,000 to $50,000+" 3D agency ranges and the "Broader US Market Range" column removed.
- **/best-training-video-production-companies/**: boutique and agency ranges removed from the comparison table.
- **/educational-video-production-companies/**: intro ranges → Price Index; market cells "Varies" (H3 "Market cost comparison" → "Cost comparison", column "60-Second Cost").
- **/explainer-video-freelancer-vs-studio/**: intro and "$12,700" study → Price Index; market cells "Varies"; agency ranges removed (FAQ question now "Why do agencies charge more for an explainer video?").
- **/how-much-does-an-explainer-video-really-cost-in-2026/**: intro, market section and FAQ ranges and "$12,700" study → Price Index; market cells and DIY subscription range "Varies"; "$1,000 to $50,000" example removed.
- **/what-is-an-explainer-video/**: AU cost column, "Sources: Global Pictures AU, Vidico AU" line and AUD tier prices removed; AU FAQ now gives our published AU$3,950.
- **/how-much-does-anime-animation-cost/** (owner review 2026-12-29, edits.json): every anime price range removed (quick answer, the project-type table's cost column, the TV episode and motion comic figures, the 4 "who you hire" H3 ranges and tier prices, character design, background, voiceover and emote add-on ranges, the ROI example prices, FAQ answers and 3 schema descriptions), plus the paragraph citing Anime News Network for the TV episode figure. Only our custom-quote starting prices are shown: rigged or puppet anime (Moho or Toon Boom Harmony) from $4,500 per 60 seconds, frame-by-frame anime from $8,000 per 60 seconds ("Magic Motion Studio quote, Dec 2026", content/claims-sources.md). H3s now "Template and AI Tools", "Freelancers", "Independent Studios", "Professional Anime Animation Studios".
- **/anime-animation-studio-pricing-breakdown/** (owner review 2026-12-29, edits.json): Moho, Clip Studio Paint and Toon Boom Harmony per-minute ranges (both card sets and the FAQ) now show the starting prices (Moho from $4,500, Clip Studio Paint from $8,000, Toon Boom Harmony from $4,500 rigged or $8,000 frame by frame, all "custom quote, per 60 seconds"); the 9 line-item phase prices and their totals, "$500 to $15,000 from five studios", "$400 to $1,200 per environment", "$400 to $1,800 per character" and the VTuber/trailer FAQ ranges removed; "close to double" Harmony vs Clip Studio Paint claims removed (they contradicted the starting prices). H2 "Anime animation studio pricing: typical market ranges" → "Anime animation studio pricing: custom quotes and starting prices"; eyebrow "Starting prices"; "These are estimates, not quotes" → "These are starting prices, not quotes" (the "can land below the rate shown" sentence removed).
- Both anime guides: the "Typical industry ranges" banner (components/PostPage.tsx, components/post/PostTemplate.tsx) now shows only on /vtuber-animation-cost/. Starting prices live in content/pricing.json `animeFrom` and render through `{{price.anime.rigged}}` / `{{price.anime.frameByFrame}}`; scripts/check-plan-consistency.ts accepts exactly those two amounts in a sentence about anime.
- **/2d-animation-services-in-miami/**: "Source: Pixune Animation Timeline Guide" removed from the timeline table note (the page keeps its other link to /how-long-does-2d-animation-take/).
- **Wistia stat** ("almost 40% of companies spent under $5,000…", 6 pages): source verified and logged in content/claims-sources.md; copy unchanged.
- Meta changes (owner review 2026-12-29; source text, OG/Twitter and schema copies):

| Page | Field | Before | After |
|---|---|---|---|
| /2d-animation-services-in-austin/ | Meta description | Looking for 2D animation services in Austin? This guide covers every style, verified Austin pricing, the 8-step process, how hardware and software companies use 2D differently, and how to choose the right studio. | Looking for 2D animation services in Austin? This guide covers every style, the 8-step process, how hardware and software companies use 2D differently, and how to choose the right studio. |
| /2d-animation-services-in-miami/ | Meta source + schema description (rendered meta already overridden by the 2026-12-16 edit) | …covers every animation style, verified pricing, the full production process… | …covers every animation style, the full production process… |
| /how-much-does-anime-animation-cost/ | Meta description (owner 2026-12-29, #82 decisions) | Estimated anime prices: motion manga PVs $800 to $3,500, trailers $2,500 to $12,000. Compare studio vs freelancer costs in our per-project table. | Anime animation cost at our studio is a custom quote: from $4,500 per 60 seconds for rigged or puppet anime, from $8,000 frame by frame. |
| /how-much-does-anime-animation-cost/ | OG + Twitter description (#82 decisions) | How Much Does Anime Animation Cost? A Studio's Direct Answer (2027) Quick Answer Anime animation cost ranges from $800 to $3,500 for a professional motion manga PV… | Same as the new meta description |
| /anime-animation-studio-pricing-breakdown/ | Meta description (#82 decisions) | Anime animation studio pricing by stage: pre-production, key animation, compositing and sound. Typical market ranges, with a custom quote for your project. | Anime animation studio pricing by stage, from pre-production to sound. Custom quote, from $4,500 per 60 seconds rigged or $8,000 frame by frame. |
| /2d-animation-styles/ | Meta description | …whiteboard and more. Includes cost tiers and timelines. | …whiteboard and more. Includes timelines. |
| /how-much-does-an-explainer-video-really-cost-in-2026/ | Meta description (also its post cards) | Explainer video cost per minute in 2027: $1,833 to $5,500 at our studio, or $4,000 to $15,000+ across US studios. See real fixed prices by length. | Explainer videos cost $1,833 to $5,500 per minute at our studio. The median published 60-second starting price at US studios is $2,700. (owner 2026-12-29, #82 decisions, shortened to 135 characters) |

- /anime-animation-studio-pricing-breakdown/: unsourced "Most chosen" badge removed from the Clip Studio Paint card (owner 2026-12-29, #82 decisions). Toon Boom card wording approved as is.
- Not changed: /saas-explainer-video-cost/ and /explainer-video-pricing/ (CTR waiting period until about 8 Feb, batch 2; the pricing page's lib/pricingPage.ts lines were reverted, so it matches the last release). /saas-explainer-video-cost/ only shows the cost-per-minute post card with its new meta. Left for a later batch: percentage modifiers ("adds 15 to 25%") and competitor names in /best-training-video-production-companies/.

## 2026-12-29 (3): Schema descriptions vs visible page (owner, branch snapshot-refresh-99450c4)

- Page-text snapshot refreshed from release 99450c4 (approvals cleared).
- Structured data only. No title, meta, H1, body or URL changes.

| Page | Field | Before | After |
|---|---|---|---|
| /animation-video-cost/ | Article + VideoObject schema description | How much does animation video cost? From $3,000 motion graphics to $50,000+ custom 2D animation. Full 2026 pricing by style, length, and studio type. | Compare 2027 animated video costs in one guide: 2D from $3,500 for 60 seconds, motion graphics from $3,000, plus whiteboard and 3D prices by length and style. (prices from content/pricing.json tokens; rule in content/services/animation-video-cost.json edits) |
| /explainer-video-freelancer-vs-studio/ | Schema description | …compare 2027 costs ($1,000–$50,000+), speed, risk… | …compare 2027 costs, speed, risk… (unsourced range; the page body no longer shows it) |

- Sweep of every JSON-LD block on the site (price ranges and "2026" that do not match the visible page):
  - Our own prices, consistent with pricing.json, kept: /animated-product-demo-vs-screen-recording/, /educational-video-production-companies/, /explainer-video-production-companies/, /healthcare-animation-cost/, /medical-device-explainer-videos/, /patient-education-videos-animated-vs-live-action/.
  - Market ranges that match the visible page and meta (labelled "Typical market range"), kept: /motion-manga-pv-vs-full-anime-trailer-cost/, /vtuber-animation-cost/.
  - Year only, not changed (listed for the owner): schema says 2026 while the title or H1 says 2027 on /2d-animation-styles/, /best-anime-animation-studios-usa/, /best-explainer-video-examples-2026/, /explainer-video-company-in-chicago/, /explainer-video-company-in-los-angeles/, /explainer-video-company-in-new-york/, /explainer-video-company-in-san-francisco/, /how-long-should-an-explainer-video-be/, /how-much-does-anime-animation-cost/. AU pages still say 2026 on the page too (AU phase).
- Still open (needs owner OK, meta rule): /explainer-video-freelancer-vs-studio/ meta, OG and Twitter description still say "($1,000–$50,000+)".

## 2026-12-30: PR A2 cleanup (owner, branch cleanup-a2)

No title or H1 changes and no URL changes. Protected pages (/explainer-video-pricing/, /explainer-video-production/, /explainer-video-production-companies/, /startup-explainer-video/, /saas-explainer-video-cost/, /saas-explainer-video/): 0 page-text changes, and title, meta, OG, Twitter and JSON-LD identical to the live site.

**1. /explainer-video-freelancer-vs-studio/ meta, OG and Twitter description** (content/edits.json, `in: head`; the schema copy was already fixed in #84):

| Before | After |
|---|---|
| Explainer video freelancer vs studio vs agency: compare 2027 costs ($1,000–$50,000+), speed, risk, revisions, and source files to choose cleanly. | Explainer video freelancer vs studio vs agency: compare 2027 costs, speed, risk, revisions, and source files to choose cleanly. |

Its post card shows the new text on /blogs/, /blogs/page/11/, /category/explainer/, /explainer-video-source-files/, /hiring-a-healthcare-animation-studio/ and /how-long-does-an-explainer-video-take/ (card only, checked against the release snapshot).

**2. Year mismatch, structured data only** (content/edits.json, new `in: schema` scope in lib/content.ts: the edit applies to the JSON-LD and never to visible copy). 2026 → 2027 only where a schema description repeats the page title or H1:

| Page | Field | Before | After |
|---|---|---|---|
| /best-anime-animation-studios-usa/ | BlogPosting description | …Best Anime AnimationStudios USA: The 2026 Guide… | …The 2027 Guide… |
| /best-explainer-video-examples-2026/ | BlogPosting description | The best explainer video examples of 2026, broken down… | …of 2027… (old copy of the meta, which says 2027) |
| /explainer-video-company-in-chicago/ | BlogPosting description | …in Chicago: The Complete 2026 Buyer's Guide… | …The Complete 2027 Buyer's Guide… |
| /explainer-video-company-in-los-angeles/ | BlogPosting description | …The Complete Buyer's Guide (2026)… | …(2027)… |
| /explainer-video-company-in-new-york/ | BlogPosting description | …The Complete Buyer's Guide (2026)… | …(2027)… |
| /explainer-video-company-in-san-francisco/ | BlogPosting descriptions (2) | Looking for an explainer video company in San Francisco? This 2026 guide covers… | …This 2027 guide covers… (copies of the meta, which says 2027; its third, scraped description is replaced under item 3) |
| /how-long-should-an-explainer-video-be/ | BlogPosting description | How Long Should an Explainer Video Be? (2026 Data and Platform Guide)… | …(2027 Data and Platform Guide)… |
| /how-much-does-anime-animation-cost/ | BlogPosting description | …A Studio's Direct Answer (2026)… | …(2027)… |

Left as 2026 on purpose: /2d-animation-styles/ (only the date "📅 August 2026" and an FAQ question; nothing repeats the title), /best-anime-animation-studios-usa/ "Studio Guide 2026" (the eyebrow says this on the page) and its Article description "for 2026" (not the title), /how-long-should-an-explainer-video-be/ Article description "Full 2026 breakdown" (not the title).

**3. Future "Updated … 2027" dates in OG/Twitter** (content/social-descriptions.json, applied in lib/content.ts): on 18 pages the og:description was a scraped page excerpt starting "Updated <month> 2026", which earlier year edits had turned into a 2027 date. og:description and twitter:description now repeat the page's own meta description, and every JSON-LD description that was the same scraped "Updated / read time" excerpt is replaced with the meta description too. Pages: /2d-animation-services-in-austin/, /2d-animation-services-in-miami/, /2d-animation-services-in-san-francisco/, /explainer-video-company-in-austin/, /explainer-video-company-in-miami/, /explainer-video-company-in-san-francisco/, /animation-video-cost/, /anime-animation-studio-pricing-breakdown/, /what-is-anime-animation/, /what-is-an-explainer-video/, /explainer-video-storyboard/, /how-to-measure-explainer-video-roi/, /how-to-use-explainer-videos-in-a-sales-funnel/, /explainer-videos-for-fintech-and-financial-services/, /explainer-videos-for-government-and-education/, /explainer-videos-for-healthcare/, /explainer-videos-for-saas-companies/, /explainer-videos-for-startups-and-investors/. The "Updated" dates shown on the pages are unchanged.
- New postbuild gate `scripts/check-updated-dates.ts` (`npm run updated-dates`): fails the build when any built page (text, head, JSON-LD, flight data) shows an "Updated" date later than the build date.

**4. Unsourced prices** (visible text and FAQ schema; Price Index line = "In our 2027 Price Index, published starting prices for a 60-second video at US studios ran from $497 to $15,000 (median $2,700).", linked to /explainer-video-price-index-2027/ in visible text):

| Page | Where | Before | After |
|---|---|---|---|
| / | Cost FAQ answer + FAQ schema (content/edits.json) | Mid-market studios like Yum Yum and Vidico typically charge $7,500 to $15,000 per video. Premium agencies charge $15,000 to $50,000 or more. We offer the same broadcast quality at a significantly lower price point. | Mid-market studios like Yum Yum and Vidico typically charge $7,500 to $15,000 per video. We offer the same broadcast quality at a significantly lower price point. |
| /explainer-video-production-new-york/ | Compare intro (content/services) | The average New York City explainer video agency charges $10,000 to $50,000 and takes 6 to 10 weeks to deliver. Magic Motion Studio gives NYC businesses… | [Price Index line] Magic Motion Studio gives NYC businesses… |
| same | Compare table, Typical NYC Agency / NYC Freelancer | Delivery timeline: 6 to 10 weeks / 4 to 8 weeks, often slips; Starting price: $10,000 to $50,000+ / $500 to $3,000 (but re-costs) | Delivery timeline: Varies / 4 to 8 weeks, often slips; Starting price: Varies / Varies |
| same | Cost FAQ answer + FAQ schema | …for a 60-second custom 2D animated video. The average NYC agency charges $10,000 to $50,000 and takes 6 to 10 weeks. Magic Motion Studio starts from… | …for a 60-second custom 2D animated video. Magic Motion Studio starts from… |
| /explainer-video-production-san-francisco/ | Compare intro | Every studio offering explainer video production San Francisco charges $15,000 to $50,000 and quotes 8 to 12 weeks. Sandwich Video and Thinkmojo are the market leaders at that price point. Magic Motion Studio publishes full pricing upfront… | [Price Index line] Magic Motion Studio publishes full pricing upfront… |
| same | Compare table column | Sandwich Video / Thinkmojo: 8 to 12 weeks standard; $15,000 to $50,000+; Hidden, contact required; Yes (at premium price); Usually charged extra (social cuts); Too slow for Demo Day sprint | Typical SF Studio: Varies; Varies; Varies; Yes; Varies; Varies (script and portfolio rows unchanged) |
| same | Compare table, SF Freelancer price | $1,000 to $5,000 (re-costs) | Varies |
| same | Card 01 "Published pricing, no quote wall" | Sandwich Video, Thinkmojo, and Lemonlight all operate behind a contact form. Magic Motion Studio publishes pricing at… | Magic Motion Studio publishes pricing at… |
| same | Card 02 "3 to 4 weeks, no SoMa or Mission District overhead" | Sandwich Video operates a full production house in San Francisco. Thinkmojo runs an SF studio. All of that overhead (expensive real estate, large teams, long approval chains) lands directly on client invoices. Magic Motion Studio carries less overhead… | Magic Motion Studio carries less overhead… |
| same | FAQ "How much does an explainer video cost in San Francisco?" + schema | Most explainer video production San Francisco studios charge between $10,000 and $50,000 for a 60-second animated video. Sandwich Video and Thinkmojo, both SF-based, operate at the premium end and require 8 to 12 weeks. Magic Motion Studio produces… | [Price Index line] Magic Motion Studio produces… |
| same | FAQ "How long does it take…?" + schema | A typical San Francisco explainer video studio takes 8 to 12 weeks. Sandwich Video and Thinkmojo have publicly quoted this range. Magic Motion Studio delivers in 3 to 4 weeks… | Magic Motion Studio delivers in 3 to 4 weeks… |
| same | FAQ "…ready for Y Combinator Demo Day?" + schema | …for the YC Demo Day window. Most SF studios (Sandwich Video, Thinkmojo) take 8 to 12 weeks and charge $15,000 to $50,000, making them unusable for founders in a Demo Day sprint. Magic Motion Studio delivers… | …for the YC Demo Day window. Magic Motion Studio delivers… |
| same | FAQ "How do I choose…?" + schema | …clear revision policies. Most SF studios (Sandwich Video, Thinkmojo, Lemonlight) hide pricing and give no timeline upfront. Magic Motion Studio publishes… | …clear revision policies. Magic Motion Studio publishes… |

- seo:parity text overlap after these removals and the owner-review fixes below: /explainer-video-production-new-york/ 0.877, /explainer-video-production-san-francisco/ 0.821 (allowances in baseline/approved-diffs.json). No headings, titles, metas or links lost; the homepage gains a link to /explainer-video-price-index-2027/.

**Owner review of #85 (2026-12-30)**: the "Typical SF Studio" column and the San Francisco "2027 guide" schema approved. Further fixes, visible text and the FAQ schema built from it:

| Page | Where | Before | After |
|---|---|---|---|
| / | Cost FAQ + schema | Mid-market studios like Yum Yum and Vidico typically charge $7,500 to $15,000 per video. We offer the same broadcast quality at a significantly lower price point. | [Price Index line] |
| / | Timeline FAQ + schema | …from approved brief to final file delivery. Most other studios quote 6 to 10 weeks for the same scope of work. Based in the city? See our… | …from approved brief to final file delivery. Based in the city? See our… (New York link kept) |
| /explainer-video-production-new-york/ | Cost FAQ + schema | Professional explainer video production in New York typically costs between $3,000 and $10,000 for a 60-second custom 2D animated video. | [Price Index line] |
| same | Stat tile | from brief to final delivery, vs 6 to 10 weeks at the average NYC agency | from brief to final delivery |
| same | Timeline FAQ + schema | Most explainer video New York studios take 6 to 10 weeks from contract to final delivery. Magic Motion Studio delivers… | Magic Motion Studio delivers… |
| same | Compare table, agency column | Source files: Often $500 to $2,000 extra; Custom animation: Yes (at premium price) | Source files: Varies; Custom animation: Yes |
| /explainer-video-production-san-francisco/ | Stat tile | MMS delivery vs. 6 to 10 weeks at a typical SF studio | MMS delivery |
| same | Card 03 "Built for YC Demo Day timelines" | …Founders in the batch have a defined window. No SF studio quotes a timeline that fits it. Magic Motion Studio's… | …Founders in the batch have a defined window. Magic Motion Studio's… |
| same | YC use-case card | …14-business-day timeline is the only production window that fits Demo Day… | …14-business-day timeline is a production window that fits Demo Day… |
| same | Timeline FAQ + schema | …the 3 to 4 week turnaround is the only timeline that actually fits. | …the 3 to 4 week turnaround is built to fit. |

**5. Listed, not changed (batch 2 after about 8 Feb):** other "typical market range" lines found in visible text (non-AU pages):
- /explainer-video-production-chicago/, /explainer-video-production-los-angeles/, /explainer-video-production-miami/: "Most explainer video production {city} studios charge between $5,000 and $30,000 for a 60-second animated video", and the studio delivery times beside them ("6 to 8 weeks", "4 to 6 weeks") (owner 2026-12-30: batch 2)
- /explainer-video-company-in-los-angeles/: "Local production agencies in Los Angeles typically charge between $5,000 and $30,000…"
- /explainer-video-production/ (protected): "mid-market studio typically runs from $3,000 to $15,000"
- /explainer-video-pricing/ (protected): "about $1,000 with a freelancer to $50,000 or more… between $2,000 and $10,000"
- /explainer-video-production-companies/ (protected): freelancer $1,000 to $4,000, boutique $4,000 to $15,000+, agency $15,000 to $50,000+ (typical market range)
- /saas-explainer-video-cost/ (protected): 4 "typical market range" lines ($1,000 to $4,000, $4,000 to $15,000+, $15,000 to $50,000+, per-minute boutique range)
- /best-product-demo-video-agencies/, /how-to-choose-an-explainer-video-company/, /animated-product-demo-vs-screen-recording/, /best-healthcare-video-production-companies/: boutique $4,000 to $15,000+ (and agency $15,000 to $50,000+) typical market ranges
- /best-explainer-video-examples-2026/: "most high-performing explainer videos are produced in the $1,500 to $10,000 range"
- /what-are-motion-graphics/: "$1,500 to $5,000 for 60 seconds from a freelancer or budget studio"
- Anime and VTuber guides (labelled estimates or typical ranges): /how-much-does-an-anime-opening-cost/ (8 lines), /how-to-make-an-anime-pilot/, /motion-manga-pv-vs-full-anime-trailer-cost/ (2), /vtuber-animation-cost/ (rigger $500 to $3,000+; also its /blogs/ card), /how-to-get-a-vtuber-model-made/ (PNG set $40 to $200)
- Our own delivery as a day count ("14-business-day", against standing rule R2): separate PR A3.
- AU pages (10) also carry market ranges; left for the AU phase.
- Added by owner 2026-12-30 (batch 2): /animation-video-cost/ FAQ "A professional animated video takes 6 to 14 business weeks from brief to final delivery." (odd wording, no source).
- Added by owner 2026-12-30 (batch 2): unsourced studio timelines on city and company pages (24 lines on 14 pages in the 2026-12-30 build), e.g. "Most agencies and production companies quote 6 to 12 weeks from brief to delivery" (/explainer-video-company-in-austin/), "Most 2D studios in LA quote 4 to 8 weeks" (/2d-animation-services-in-los-angeles/), "Every agency offering explainer video production {city} hides their pricing and quotes 6 to 8 weeks" (/explainer-video-production-chicago/, -los-angeles/ "4 to 6 weeks", -miami/, -sydney/). US: /explainer-video-company-in-austin/ (3), /explainer-video-company-in-miami/ (2), /2d-animation-services-in-los-angeles/, /explainer-video-production-chicago/, /explainer-video-production-los-angeles/, /explainer-video-production-miami/. AU: /explainer-video-company-in-brisbane/ (2), -melbourne/ (3), -sydney/ (3), /explainer-video-production-sydney/, /2d-animation-services-in-brisbane/ and -sydney/ (turnaround table rows).

## 2026-12-30: PR A3, delivery day counts (owner, branch day-count-a3)

Standing rule R2: delivery stated as a day count ("14 business days", "14-business-day") becomes "3 to 4 weeks". Searched visible text, metas and JSON-LD on every built page, with and without hyphens: 18 pages carry it in visible text, 0 in titles or metas, 0 on the six protected pages. Each sentence is reworded so it reads naturally and says "3 to 4 weeks" once. FAQ schema follows the visible answers. No title, meta, H1, heading or URL changes.

| Page | Where | Before | After |
|---|---|---|---|
| /2d-animation-services-in-austin/ | FAQ + schema | …deliver a complete 60 to 90-second animated video in 14 business days covering all eight production phases with included revision rounds. For Austin companies working against SXSW appearances, investor meetings, or launch dates, 3 to 4 week delivery is achievable at full professional quality. | Magic Motion Studio delivers a complete 60 to 90-second animated video in 3 to 4 weeks, covering all eight production phases with included revision rounds. For Austin companies working against SXSW appearances, investor meetings, or launch dates, that timeline is achievable at full professional quality. |
| /2d-animation-services-in-chicago/ and /2d-animation-services-in-los-angeles/ | Hero stat tile | 14 / Business Day Delivery | 3 to 4 / Week Delivery |
| /2d-animation-services-in-chicago/ | CTA band | Get Professional 2D Animation Delivered in 14 Business Days | Get Professional 2D Animation Delivered in 3 to 4 Weeks |
| /2d-animation-services-in-los-angeles/ | CTA band | Get Custom 2D Animation in 14 Business Days | Get Custom 2D Animation in 3 to 4 Weeks |
| /2d-animation-services-in-melbourne/ (AU) | FAQ + schema | Specialist boutique studios with dedicated production pipelines deliver in 14 business days. | …deliver in 3 to 4 weeks. |
| /2d-animation-services-in-miami/ | FAQ + schema | …delivers a 60 to 90-second animated explainer in 14 business days covering all eight production phases… | …in 3 to 4 weeks, covering all eight production phases… |
| /2d-animation-services-in-new-york/ | Body | …using Toon Boom Harmony with 14-business-day delivery and voiceover in 20+ languages. | …with 3 to 4 week delivery and voiceover in 20+ languages. |
| /2d-animation-services-in-san-francisco/ | FAQ + schema | …deliver a complete 60 to 90-second animated video in 14 business days, covering all eight production phases with included revision rounds. For SF companies working against Demo Day, board meeting, or product launch deadlines, 3 to 4 week delivery is achievable without quality compromise. | Magic Motion Studio delivers a complete 60 to 90-second animated video in 3 to 4 weeks, covering all eight production phases with included revision rounds. For SF companies working against Demo Day, board meeting, or product launch deadlines, that timeline is achievable without quality compromise. |
| /explainer-video-company-in-austin/ | FAQ + schema | Fast-turnaround specialist studios can deliver in 14 business days. | …can deliver in 3 to 4 weeks. |
| /explainer-video-company-in-brisbane/ (AU) | FAQ + schema | Specialist boutique studios with dedicated animation pipelines deliver in 14 business days without reducing production quality. | …deliver in 3 to 4 weeks without reducing production quality. |
| same | Schema description only | Brisbane explainer video company producing custom 2D animation in 14 business days. … | …producing custom 2D animation in 3 to 4 weeks. … |
| /explainer-video-company-in-melbourne/ (AU) | FAQ + schema | Specialist studios with dedicated production capacity can deliver in 14 business days without sacrificing quality. | …can deliver in 3 to 4 weeks without sacrificing quality. |
| /explainer-video-company-in-sydney/ (AU) | FAQ + schema | Specialist boutique studios with dedicated production capacity can deliver in 14 business days without sacrificing quality. | …can deliver in 3 to 4 weeks without sacrificing quality. |
| /explainer-video-company-in-miami/ | FAQ + schema | Fast-turnaround studios deliver in 14 business days. | …deliver in 3 to 4 weeks. |
| /explainer-video-company-in-san-francisco/ | FAQ + schema | The fastest professional studios deliver in 14 business days without cutting corners on revision rounds. | Magic Motion Studio delivers in 3 to 4 weeks, with revision rounds included. |
| same | FAQ + schema | …deliver a complete 60 to 90-second video in 14 business days without reducing revision rounds or output quality. | Magic Motion Studio delivers a complete 60 to 90-second video in 3 to 4 weeks, with revision rounds included. |
| /explainer-video-production-san-francisco/ | YC use-case card | Magic Motion Studio's 14-business-day timeline is a production window that fits Demo Day… | Magic Motion Studio's 3 to 4 week timeline is a production window that fits Demo Day… |
| same | Card 03 | Magic Motion Studio's 14-business-day production runs inside the Demo Day sprint… | Magic Motion Studio's 3 to 4 week production runs inside the Demo Day sprint… |
| same | Demo Day FAQ + schema | Yes. Magic Motion Studio's 14-business-day production timeline is built precisely for the YC Demo Day window. Magic Motion Studio delivers from brief to final file in 3 to 4 weeks, … | Yes. Magic Motion Studio's production timeline is built precisely for the YC Demo Day window. We deliver from brief to final file in 3 to 4 weeks, … |
| /explainer-videos-for-fintech-and-financial-services/ and /explainer-videos-for-government-and-education/ | Fintech callout | Fixed-price packages, 14-business-day delivery, source files included. | Fixed-price packages, 3 to 4 week delivery, source files included. |
| same two pages | Closing band | Fixed pricing, 14-business-day delivery, source files included as standard. | Fixed pricing, 3 to 4 week delivery, source files included as standard. |
| /what-is-an-explainer-video/ | Body | Specialist studios with streamlined in-house processes can deliver within 14 business days for standard brief types. | …can deliver within 3 to 4 weeks for standard brief types. |
| same | CTA strip | 14-business-day turnaround · All production in-house · … | 3 to 4 week turnaround · All production in-house · … |
| same | FAQ + schema | Specialist in-house studios can deliver within 14 business days for standard briefs. | …can deliver within 3 to 4 weeks for standard briefs. |

- Owner review of #87 (2026-12-30): the four "fastest professional studios" sentences above (2D Austin, 2D San Francisco, two on /explainer-video-company-in-san-francisco/) are now about Magic Motion Studio.
- Not changed (owner 2026-12-30: leave as is): /how-long-does-2d-animation-take/ "10–14 business days" (table, 30-second fast-track column) and "the fastest realistic timeline for a 30-second flat design animation is 10 to 14 business days" (FAQ). It is a market range for 30-second videos, not our delivery, and the same table gives 60-second fast-track as 3–4 weeks; "3 to 4 weeks" here would contradict the table and repeat the next sentence ("Magic Motion Studio's standard delivery for 60-second animations is 3 to 4 weeks").

## 2026-12-30: PR B, speed and technical (owner, branch speed-b)

No title, meta, H1 or visible text changes on any page. Compared with a staging build: visible text, head, JSON-LD, links and headings are identical on all 210 pages. Markup changed only on the 7 pages in item 2, and only by the added width/height attributes. The six protected pages are unchanged.

Measured on a local production build: mobile Lighthouse, devtools throttling, median of 3 runs, empty cache on every run.

**Item 1, `experimental.inlineCss`: kept on.** Turning it off makes HTML much smaller, but first paint and LCP are more than 1 s slower, because the stylesheet becomes an extra request before the page can paint. With it off, the stylesheet finished before first paint in all 24 runs, so there was no flash of unstyled content; it is simply slower.

| Page | On: FCP / LCP | Off: FCP / LCP | Off is slower by | +1.3 s TTFB, on | +1.3 s TTFB, off | Off is slower by |
|---|---|---|---|---|---|---|
| / | 1.46 / 1.46 s | 2.59 / 2.59 s | 1.13 s | 1.82 / 1.92 s | 3.39 / 3.39 s | 1.47 s |
| /explainer-video-production/ | 1.50 / 1.50 s | 2.68 / 2.68 s | 1.18 s | 1.73 / 1.73 s | 3.25 / 3.25 s | 1.52 s |
| /explainer-video-pricing/ | 1.48 / 1.48 s | 2.56 / 2.56 s | 1.08 s | 1.81 / 1.81 s | 3.35 / 3.35 s | 1.54 s |
| /what-is-anime-animation/ | 1.30 / 1.30 s | 2.46 / 2.46 s | 1.16 s | 1.79 / 1.79 s | 3.20 / 3.20 s | 1.41 s |

HTML raw / gzip, on vs off: / 667 / 105 KB vs 279 / 44 KB; /explainer-video-production/ 762 / 125 vs 374 / 64; /explainer-video-pricing/ 833 / 128 vs 445 / 67; /what-is-anime-animation/ 689 / 121 vs 301 / 60. The "+1.3 s" runs hold every HTML response back 1.3 s (measured TTFB 1.32 s); CSS, JS and images get no extra delay.

**Unused CSS (report only, nothing removed).** One global stylesheet of 190.9 KB (179.2 KB main + 11.7 KB font declarations). Chrome coverage at 390 and 1440 px, scrolled to the bottom:

| Page | Mobile (390 px) unused | Desktop (1440 px) unused |
|---|---|---|
| / | 40.4 KB (21%) | 40.4 KB (21%) |
| /explainer-video-production/ | 40.4 KB (21%) | 40.4 KB (21%) |
| /explainer-video-pricing/ | 40.5 KB (21%) | 40.6 KB (21%) |
| /what-is-anime-animation/ | 37.9 KB (20%) | 37.7 KB (20%) |

Site median 21% (range 19 to 22%) at both widths. Never used on any of the 208 pages at either width: 31.5 KB (16%). Of that:
- Looks safe to remove later (1.2 KB): `.col-up`, `.col-down`, `.grid-intro`, `.grid-outro`. No source file uses them.
- Probably safe after a content check (9.0 KB): rules for elements inside the old imported-content wrappers (`.cs-live img`, `.cs-live iframe`, `.cs-live details.faq`, `.cs-snapshot`, `.cs-showcase`, `.cs-editorial`). The wrappers are used, but nothing inside them matches today. A future content edit could rely on them.
- Not safe (21.3 KB): font declarations generated by next/font (11.3 KB), Tailwind variables (4.7 KB), hover/focus/open states the test does not trigger (1.9 KB), other screen widths (1.9 KB), and keyframes, reduced-motion and print rules (0.7 KB).

**Item 2, images.** A mobile scroll test on the 37 pages with in-text images without width/height (slow 4G, 4x CPU) showed no shift on any page. A second test held each image back until it was on screen, then released it. 14 images on 7 pages had no reserved space and pushed the text below them by 0.15 to 0.22 CLS each. Only those got width/height (content/edits.json; real file size; `.post-prose img` keeps `height: auto`, so the shown size is unchanged at 390 and 1440 px):
- /2d-animation-vs-motion-graphics/ (1), /explainer-video-company-in-new-york/ (1), /explainer-videos-for-property-developers/ (1), /internal-comms-video-animated-vs-talking-head/ (1), /explainer-video-examples-that-convert/ (6 YouTube thumbnails, 480x360).
- AU pages, technical fix only: /explainer-video-company-in-canberra/ (1), /explainer-video-cost-australia/ (3).
- Left alone: 10 images on /bitbrawl/ and /larry-n-leonard-adult-animated-comedy-pilot/. They sit inside fixed-size frames, so they never move anything.
- After the fix: 0 shift on all 7 pages; the box is reserved before the file arrives.

**Items 3, 4, 5, 6 and 9: no change (owner).** Videos already show an image under every poster-less video. /_next/image stays. The Google tag loading stays. CDN headers stay. GA4 already has the page path.

**Item 7, 301s (single hop, 301):** /home/ → /; /portfolio/dolan-christmas-animation/ → /dolan-christmas-animation/; /portfolio/bitbrawl-adult-animated-fight-scene/ → /bitbrawl/. /blog/{slug}/ → /{slug}/ only when that page exists (content/page-paths.json, generated by `npm run page-paths`); the existing exact /blog/ rules still win; any other /blog/ URL stays 404. /404-2/, /animation-3/, /industries/ and /wall/* stay 404. `npm run redirects:check` now tests each of these.

**Item 8, fake URLs.** React keys in the RSC payload no longer start with a URL: VideosSection, ClosingSection (2), CompareSection, LiveHero (2), ContentSection (3), GuideSection, plus MenuPanel and WorkRows. Before: 81 distinct fake keys on 209 pages (e.g. "/contact/Discuss Your Project →0"). After: none; the only remaining key that starts with "/" is the real /sitemap.xml route. The hero wall tiles now pass only the file name ("noir"), and LivingWall adds the /wall/ folder itself. Before: 13 bare "/wall/<name>" strings on 62 pages. After: none. Image URLs on the page are unchanged.

**Before / after** (same conditions as the morning baseline on main 862ef31; TBT varies 150 to 250 ms between runs on this Mac):

| Page | Before LCP / CLS / TBT / HTML | After LCP / CLS / TBT / HTML |
|---|---|---|
| / | 1.37 s / 0 / 660 ms / 667 KB | 1.50 s / 0 / 539 ms / 667 KB |
| /explainer-video-production/ | 1.61 s / 0 / 584 ms / 762 KB | 1.43 s / 0 / 613 ms / 762 KB |
| /explainer-video-pricing/ | 1.53 s / 0 / 655 ms / 833 KB | 1.47 s / 0 / 709 ms / 833 KB |
| /what-is-anime-animation/ | 1.44 s / 0 / 424 ms / 689 KB | 1.42 s / 0 / 422 ms / 689 KB |

Speed on these four pages is unchanged, as expected with inlineCss kept on. The gains in this PR are crawl and stability fixes: no fake URLs, the new 301s, and no late image shifts.

## 2026-12-30: Guide year labels (owner, branch guide-year-labels)

Related-guide link labels "… The Complete 2026 Buyer's Guide" now say 2027 where the page they link to has 2027 in its own title. Only the year in the link label changed; no title, meta, H1 or other text. Labels pointing to AU guides stay 2026. Labels pointing to /2d-animation-services-in-miami/ and /2d-animation-services-in-new-york/ also stay 2026, because those two titles carry no year. No such labels were found on the six protected pages. Archive cards (/blogs/, /category/…) already show the 2027 titles; their "2026" is the publish date, so they were left alone.

28 links on 13 pages:

| Page with the link | Links | Targets (title says 2027) |
|---|---|---|
| /2d-animation-services-in-austin/ | 1 | /explainer-video-company-in-austin/ |
| /2d-animation-services-in-chicago/ | 1 | /explainer-video-company-in-chicago/ |
| /2d-animation-services-in-los-angeles/ | 1 | /explainer-video-company-in-los-angeles/ |
| /2d-animation-services-in-melbourne/ | 2 | /2d-animation-services-in-austin/, /2d-animation-services-in-san-francisco/ |
| /2d-animation-services-in-new-york/ | 1 | /explainer-video-company-in-new-york/ |
| /explainer-video-company-in-austin/ | 4 | /2d-animation-services-in-austin/, /explainer-video-company-in-miami/, /explainer-video-company-in-new-york/, /explainer-video-company-in-san-francisco/ |
| /explainer-video-company-in-chicago/ | 3 | /2d-animation-services-in-chicago/, /explainer-video-company-in-los-angeles/, /explainer-video-company-in-new-york/ |
| /explainer-video-company-in-los-angeles/ | 3 | /2d-animation-services-in-los-angeles/, /explainer-video-company-in-new-york/, /explainer-video-company-in-san-francisco/ |
| /explainer-video-company-in-melbourne/ | 3 | /explainer-video-company-in-austin/, /explainer-video-company-in-miami/, /explainer-video-company-in-san-francisco/ |
| /explainer-video-company-in-miami/ | 3 | /explainer-video-company-in-chicago/, /explainer-video-company-in-los-angeles/, /explainer-video-company-in-new-york/ |
| /explainer-video-company-in-new-york/ | 2 | /explainer-video-company-in-chicago/, /explainer-video-company-in-los-angeles/ |
| /explainer-video-company-in-san-francisco/ | 1 | /2d-animation-services-in-san-francisco/ |
| /explainer-video-company-in-sydney/ | 3 | /explainer-video-company-in-austin/, /explainer-video-company-in-miami/, /explainer-video-company-in-san-francisco/ |

## 2026-12-30: PR C, internal links (owner, branch internal-links-c)

One in-text link per page, added as one new sentence (or clause) in a relevant paragraph. Nothing else on these pages changed: no title, meta, H1 or heading. Six protected pages untouched (they are only link targets).

| Page | Link to | Anchor | Added text |
|---|---|---|---|
| /how-to-choose-an-explainer-video-company/ | /explainer-video-production-companies/ | compare explainer video companies by price | "…deliverable list, then compare explainer video companies by price on the same scope." (billing paragraph) |
| /explainer-video-company-in-new-york/ | /explainer-video-production-companies/ | explainer video companies in the USA | "Comparing us with studios across the country? See our guide to explainer video companies in the USA." (Why Magic Motion Studio section) |
| /explainer-video-company-in-chicago/ | /explainer-video-production-companies/ | best explainer video companies | "If you are also looking outside Chicago, our list of the best explainer video companies in the US compares how each one prices its work." (How to choose section) |
| /explainer-video-company-in-austin/ | /explainer-video-production-companies/ | US explainer video companies compared | "For a national view, see US explainer video companies compared by price." (intro) |
| /explainer-video-freelancer-vs-studio/ | /explainer-video-production-companies/ | explainer video production companies | "To build a shortlist, compare the leading explainer video production companies in the US and how each one prices its work." (when to choose a studio) |
| /explainer-videos-for-saas-companies/ | /saas-explainer-video-cost/ | SaaS video cost breakdown | "Our SaaS video cost breakdown shows what each plan includes, so you can price the gaps." (funnel-stage paragraph) |
| /product-demo-video-production/ | /saas-explainer-video-cost/ | what SaaS videos cost by plan (owner wording "by type" changed: the target is organised by plan) | "Planning a SaaS explainer as well? See what SaaS videos cost by plan." (cost FAQ answer; FAQ schema follows the visible answer) |
| /what-is-an-explainer-video/ | /explainer-video-price-index-2027/ | 2027 Explainer Video Price Index | "Our 2027 Explainer Video Price Index shows the starting prices US studios publish." (types intro) |

`SITE_ENV=production npx tsx scripts/link-audit.mts` before → after (pages linking in): /explainer-video-production-companies/ in-text 5 → 10, all 13 → 17; /saas-explainer-video-cost/ in-text 5 → 6, all 6 → 8; /explainer-video-price-index-2027/ in-text 20 → 21, all 23 → 24. The product demo link sits in an FAQ answer, which the audit counts as a template link: FaqList renders answers in a `<div>`, and the audit counts only links inside p, li, td, dd or blockquote. 0 links to redirects or 404s, 0 nofollow.

Found, not fixed (shared template, design lock): on /product-demo-video-production/ the third "Why" benefit shows raw HTML as visible text ("Our <a href="/saas-explainer-video/">SaaS explainer videos</a> page covers the explainer side."), because ServiceTemplate renders `why.benefits[].body` as plain text.

## 2026-12-30: Raw HTML shown as text, fix + gate (owner, branch fix-visible-html)

/product-demo-video-production/, third "Why" benefit ("Where each one works"): the last sentence printed a raw `<a>` tag as visible text, because `why.benefits[].body` is rendered as plain text by the shared template. In content/services/product-demo-video-production.json it is now plain text, with no HTML. The template is not changed.

| Before (visible text) | After |
|---|---|
| Our <a href="/saas-explainer-video/">SaaS explainer videos</a> page covers the explainer side. | Our SaaS explainer videos page covers the explainer side. |

New postbuild gate `scripts/check-visible-html.ts`: fails the build when an escaped HTML tag (`&lt;tag`) appears in a page's visible text. It skips scripts, styles, noscript and comments. Allowed: the read-only embed code textareas on /explainer-video-price-index-2027/ and /explainer-video-pricing/, and only on those two pages. Before the fix it found 2 hits, both in this sentence. With the allowlist removed it also flags the two embed boxes, so the allowlist is what lets them pass.

## 2026-12-30: Security update, Next.js 16.5.3 (owner, branch security-next-16-5)

No page changes. All 210 pages are identical to staging in visible text, head, JSON-LD, links, headings, images and markup.

- `next` and `eslint-config-next` 16.4.6 → 16.5.3 (latest 16.5.x patch). Brings `@next/swc-*`, `@next/env` 16.5.3, `sharp` 0.35.6 (and its `semver` 7.8.6), `@swc/helpers` 0.5.24 and the new `@next/safe-image-optimization` 0.0.5.
- Indirect, lockfile only: `undici` 6.29.2, `js-yaml` 4.3.3, `flatted` 3.5.0. `domutils` and `parse5` stay on cheerio's majors (3.x, 7.x).
- `app/case-media/[...path]/route.ts`: explicit HEAD handler. Same status and headers as GET, no body, and the file is never opened. The route is still a 404 everywhere except the local case-study preview.

## 2026-12-31: PR E, internal links (owner, branch pr-e-internal-links)

Owner brief: 1 or 2 natural in-text links to each of 18 pages with few or no in-text links: the 10 guides with 0, three case studies (Bitzer, Dolan, 3D character reel) and five service or guide pages. At most 2 new links per source page, varied wording. All 28 links are page-scoped entries in content/edits.json, inside a paragraph or list item. No title, meta, H1, heading, URL or schema changed.

Not used as source pages: the six protected pages, the five unindexed company pages (/explainer-video-company-in-new-york/, -los-angeles/, -austin/, -canberra/, -san-francisco/), every city page, the homepage, the ServiceTemplate pages (edits do not render there), /explainer-videos-for-government-and-education/ (PR D) and the PR F pages (/vtuber-animation-cost/, /motion-manga-pv-vs-full-anime-trailer-cost/, /how-to-get-a-vtuber-model-made/, /blogs/). No links to city pages.

| Page | Link to | Anchor | Added text |
|---|---|---|---|
| /healthcare-animation-cost/ | /atrial-fibrillation-patient-education-video/ | how we made an atrial fibrillation patient education video | "For a worked example, read how we made an atrial fibrillation patient education video." |
| /how-to-choose-an-explainer-video-company/ | /best-explainer-video-examples-2026/ | best explainer video examples | "To see what strong scripts look like in finished work, start with our best explainer video examples." |
| /how-to-choose-an-explainer-video-company/ | /explainer-video-source-files/ | editable source files | (existing words linked, no new text) |
| /2d-animation-cost/ | /explainer-video-source-files/ | explainer video source files | "Our guide to explainer video source files explains what you receive and why it matters." |
| /how-to-brief-an-anime-studio/ | /how-long-does-anime-animation-take/ | how long anime animation takes | "Our guide to how long anime animation takes explains what drives the schedule." |
| /anime-vs-cartoon-animation/ | /how-long-does-anime-animation-take/ | anime production timelines | "Our breakdown of anime production timelines shows where that time goes." |
| /explainer-video-storyboard/ | /how-to-write-an-explainer-video-script/ | how to write an explainer video script | "Our guide on how to write an explainer video script shows how to fit a message into that word count." |
| /what-is-an-explainer-video/ | /how-to-write-an-explainer-video-script/ | explainer video script guide | "For a step-by-step method, see our explainer video script guide." |
| /best-saas-explainer-videos/ | /product-demo-video-brief/ | write a sharper brief | (existing words linked, no new text) |
| /animated-real-estate-video/ | /residential-vs-commercial-real-estate-video/ | residential and commercial real estate video | "Our comparison of residential and commercial real estate video covers how the two briefs differ." |
| /best-explainer-video-examples-2026/ | /startup-explainer-video-examples/ | startup explainer video examples | (existing words linked, no new text) |
| /anime-animation-studio-pricing-breakdown/ | /toon-boom-harmony-vs-clip-studio-paint/ | Toon Boom Harmony vs Clip Studio Paint | "Our Toon Boom Harmony vs Clip Studio Paint comparison covers the trade-offs in detail." |
| /what-software-do-anime-studios-use/ | /toon-boom-harmony-vs-clip-studio-paint/ | Harmony vs Clip Studio Paint | "For how the two drawing tools compare, see Harmony vs Clip Studio Paint." |
| /anime-animation-studio-pricing-breakdown/ | /manga-animation-studio/ | manga animation studio | "If you are adapting a manga, see how our manga animation studio works." |
| /how-to-write-an-explainer-video-script/ | /voiceover-for-explainer-videos/ | Voiceover narration | (existing words linked, no new text) |
| /explainer-video-storyboard/ | /voiceover-for-explainer-videos/ | voiceover recording | (existing words linked, no new text) |
| /2d-animation-for-marketing/ | /dolan-christmas-animation/ | Dolan Christmas animation | "For a short made to be shared on X, Telegram and Discord, see our Dolan Christmas animation." |
| /2d-animation-vs-3d-animation/ | /work/3d-character-animation-reel/ | 3D character animation reel | "Our 3D character animation reel shows shots from the blocking pass to finished, lit scenes." |
| /3d-animation/ | /work/3d-character-animation-reel/ | character animation reel | "See examples in our character animation reel." |
| /2d-animation-for-marketing/ | /product-demo-video-production/ | product demo video production | "Our product demo video production service is built for this kind of UI walkthrough." |
| /2d-animation-studio/ | /product-demo-video-production/ | SaaS product demos | (existing words linked, no new text) |
| /2d-animation-vs-3d-animation/ | /educational-video-production/ | educational video production | "See our educational video production service for course and training content." |
| /explainer-videos-for-employee-onboarding/ | /educational-video-production/ | education and training video | "Our education and training video service delivers LMS-ready video modules with SRT/VTT captions." |
| /2d-animation-styles/ | /cybersecurity-explainer-video/ | cybersecurity explainer video | "For a security product example, see our cybersecurity explainer video." |
| /explainer-videos-for-saas-companies/ | /cybersecurity-explainer-video/ | cybersecurity explainer | "Our cybersecurity explainer does this for end-to-end encryption and zero trust controls." |
| /2d-animation-vs-motion-graphics/ | /saas-onboarding-vs-explainer-video/ | In-app onboarding videos | (existing words linked, no new text) |
| /explainer-videos-for-saas-companies/ | /saas-onboarding-vs-explainer-video/ | SaaS onboarding videos | "Our guide to SaaS onboarding videos covers what to make and what it costs." |
| /what-is-2d-animation/ | /bitzer-ag-animated-explainer-video/ | character-led 2D explainer for Bitzer AG | "For one example, see our character-led 2D explainer for Bitzer AG, made in German." |

In-text links (other pages linking from running text, link-audit on a local production build, main 71d5c6b before):

| Page | Before | After |
|---|---|---|
| /atrial-fibrillation-patient-education-video/ | 0 | 1 |
| /best-explainer-video-examples-2026/ | 0 | 1 |
| /explainer-video-source-files/ | 0 | 2 |
| /how-long-does-anime-animation-take/ | 0 | 2 |
| /how-to-write-an-explainer-video-script/ | 0 | 2 |
| /product-demo-video-brief/ | 0 | 1 |
| /residential-vs-commercial-real-estate-video/ | 0 | 1 |
| /startup-explainer-video-examples/ | 0 | 1 |
| /toon-boom-harmony-vs-clip-studio-paint/ | 0 | 2 |
| /manga-animation-studio/ | 6 | 7 |
| /voiceover-for-explainer-videos/ | 0 | 2 |
| /dolan-christmas-animation/ | 0 | 1 |
| /work/3d-character-animation-reel/ | 0 | 2 |
| /product-demo-video-production/ | 8 | 10 |
| /educational-video-production/ | 4 | 6 |
| /cybersecurity-explainer-video/ | 5 | 7 |
| /saas-onboarding-vs-explainer-video/ | 5 | 7 |
| /bitzer-ag-animated-explainer-video/ | 0 | 1 |

Link audit: 192 pages, 0 links to redirects or 404s, 0 nofollow. No other page's in-text count changed. Template counts fell by 1 on three pages only because a page that already linked them from a card now also links from text.

Notes:
- A Bitzer link added first on /2d-animation-studio/ did not render: that block on the page is drawn from content/services/2d-animation-studio.json, not from the page copy. It was removed and the link moved to /what-is-2d-animation/.
- One sentence on /explainer-videos-for-employee-onboarding/ was corrected before commit: /educational-video-production/ delivers LMS-ready video files and says it does not build SCORM courseware, so the sentence says "LMS-ready video modules".
- Side effect, approved in baseline/approved-text-changes.json: post cards show a reading time from word count. /healthcare-animation-cost/ went from 5 to 6 min and /what-is-an-explainer-video/ from 24 to 25 min, which changes their cards on /blogs/, /blogs/page/5/, /blogs/page/11/, /category/explainer/, /category/explainer/page/4/, /atrial-fibrillation-patient-education-video/, /hiring-a-healthcare-animation-studio/ and /medical-device-explainer-videos/. Nothing else changed on those pages.

### Batch 2 list additions (owner 2026-12-31)

Owner decision on Report 2: every line found outside the batch 2 list joins batch 2 (release after about 8 Feb). Exact text and suggested replacements are in Report 2 (Desktop, MMS Reports 2026-12-31). Added:

- /saas-explainer-video-cost/ (protected): "A 2026 study of 110 studio quotes found US studios averaged about $12,700 for a 60-second explainer." No source on the page or in claims-sources.md. Remove. "Outside rows below reflect typical market ranges, not formal quotes from any company." goes with the rows if they are removed.
- /explainer-video-production/ (protected): "Most of our competitors quote 6 to 12 weeks for the same process." (FAQ and FAQ schema). Remove.
- The "Typical studio" compare row "No fixed timeline, often 6–8 weeks": shared data from /explainer-video-production/, shown on 35 pages. Change to "No fixed timeline".
- /explainer-video-pricing/ (protected): "…why one animated explainer video costs $2,000 and another costs $20,000." Drop the two numbers.
- /explainer-video-production-chicago/ and /explainer-video-production-los-angeles/: compare table, Source files row, "Often $500 to $2,000 extra". Change to "Varies", as done for New York in #85.
- /explainer-video-company-in-los-angeles/: "Most explainer video companies in Los Angeles quote 4 to 8 weeks…" (FAQ and schema). Remove; the next sentence gives our 3 to 4 weeks.
- /best-explainer-video-examples-2026/: "Crazy Egg's conversion-driving video cost an estimated $10,000." (FAQ). Remove unless a dated public source is added.
- /what-are-motion-graphics/: "A 60-second explainer video takes 6 to 8 weeks at standard studio pace." (FAQ and schema) and "Standard studio timelines for 60-second motion graphics run 6 to 8 weeks." Remove both.
- /animation-video-cost/: the stage-by-stage timeline sentence ("1 to 2 weeks for script and storyboard … 3 to 5 weeks for full animation …") and the provider table's Timeline column. Remove.
- /2d-animation-services-in-sydney/: 2D vs 3D table, "14–21 business days for a 60-90 second video with a specialist studio" (a day count, rule R2). Change to "3 to 4 weeks".
- /explainer-video-production-sydney/: the timeline clause "with production taking 6 to 8 weeks" in the FAQ answer.
- AU market price lines ("Freelancers and marketplace … $2,000 to $5,000", "Boutique … $5,000 to $15,000", "Full-service agencies … $15,000 and above") on /explainer-video-company-in-brisbane/, -melbourne/ and -sydney/, /2d-animation-services-in-brisbane/ and -sydney/, and the "$5,000 to $25,000" FAQ line and Starting price row on /explainer-video-production-sydney/. The Price Index is US-only, so the replacement (remove, or our AU$3,950) is to be confirmed when batch 2 is prepared.
- /how-long-does-an-explainer-video-take/: meta description (also its /blogs/ card) ends "vs 4–8 weeks typical across US studios." Remove the clause.
- /best-training-video-production-companies/: the percentage modifiers and competitor names that the earlier changes.md note left "for a later batch".
- The PR F pages' lines (/vtuber-animation-cost/, /motion-manga-pv-vs-full-anime-trailer-cost/, /how-to-get-a-vtuber-model-made/ and the /blogs/ VTuber card) are handled in PR F, not batch 2.

## 2026-12-31: PR F, no unsourced market prices on the anime and VTuber pages (owner, branch pr-f-anime-vtuber-prices) · DRAFT (owner reviewing)

Pages: /vtuber-animation-cost/ (VT), /motion-manga-pv-vs-full-anime-trailer-cost/ (MM), /how-to-get-a-vtuber-model-made/ (Model), and the VTuber card on /blogs/. No URL changes, no protected page touched, titles and H1s unchanged.

Rule used: every market price without a source is removed. The only prices left are ours from content/pricing.json (animeFrom): custom quote, rigged or puppet animation from $4,500 per 60 seconds, frame by frame from $8,000 per 60 seconds. On the Model page no price of ours is used, because a VTuber model or rig is a different product. Timelines: day and week counts removed; "confirmed in your quote" (R2). The "Tell us your deadline" sentence stays.

Where: page = visible text (and the FAQ, whose FAQPage schema is built from it); head = meta, OG and Twitter description; schema = BlogPosting description. Before text is shown with tags stripped (em dashes in the old source shown as " - ").

| # | Page | Where | Before | After |
|---|---|---|---|---|
| 1 | VT | head | Typical market range for VTuber animation: debuts $1,200–$4,000, lore trailers $2,500–$7,000, emote packs $400–$1,200. Not our explainer pricing. | VTuber debuts, lore trailers, emotes and idle loops explained. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 2 | VT | head | VTuber Animation Cost in 2027: Every Project Type Explained Quick Answer VTuber animation cost starts at an estimated $400 to $1,200 for an animated emote pack, $1,200 to $4,000 for a debut animation (60-90 seconds), and $2,500 to $7,000 for a full lore trailer (30 seconds, frame-by-frame). These | VTuber debuts, lore trailers, emotes and idle loops explained. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 3 | VT | schema | VTuber animation cost by project type: debut animations ($1,200–$4,000), lore trailers ($2,500–$7,000), emote packs ($400–$1,200). Professional studio. | VTuber debuts, lore trailers, emotes and idle loops explained. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 4 | VT | schema | VTuber Animation Cost in 2027: Every Project Type Explained Quick Answer VTuber animation cost starts at $400 to $1,200 for an animated emote pack, $1,200 to $4,000 for a debut… | VTuber debuts, lore trailers, emotes and idle loops explained. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 5 | VT | page | VTuber animation cost starts at an estimated $400 to $1,200 for an animated emote pack, $1,200 to $4,000 for a debut animation (60-90 seconds), and $2,500 to $7,000 for a full lore trailer (30 seconds, frame-by-frame). These ranges cover professional studio production. Estimated timeline is 1-2 weeks for emotes, 2-4 weeks for debut animations, and 4-6 weeks for lore trailers. Your exact price and timeline are confirmed in your quote. | VTuber animation at our studio is a custom quote. Debut animations start from $4,500 per 60 seconds for rigged or puppet animation, or $8,000 per 60 seconds frame by frame. Lore trailers are drawn frame by frame, from $8,000 per 60 seconds . Emote packs are priced per expression and idle loops by length. Your exact price and timeline are confirmed in your quote. |
| 6 | VT | page | Prices and timelines below are estimates; your exact price and timeline are confirmed in your quote. | Your exact price and timeline are confirmed in your quote. |
| 7 | VT | page | $1,200 – $4,000 60-90 seconds · 2-4 weeks | From $4,500 per 60 seconds 60-90 seconds · frame by frame from $8,000 |
| 8 | VT | page | $2,500 – $7,000 30 seconds · 4-6 weeks | From $8,000 per 60 seconds 30 seconds · frame by frame |
| 9 | VT | page | $400 – $1,200 6-8 emotes · 1-2 weeks | Priced per expression 6-8 emotes |
| 10 | VT | page | $400 – $1,000 10-30 seconds loop · 1-2 weeks | Priced by loop length 10-30 seconds loop |
| 11 | VT | page | A rigger typically charges $500 to $3,000+ depending on the complexity of the model and the expressiveness of the rigging. | (removed) |
| 12 | VT | page | VTuber debut animation cost ranges from $1,200 to $4,000 at a professional frame-by-frame studio. Here is what that range buys at each level: | At our studio a debut animation is a custom quote, from $4,500 per 60 seconds for rigged or puppet animation, or $8,000 frame by frame. Here is what changes at each level: |
| 13 | VT | page | Entry Level ($1,200 to $2,000) | Entry Level |
| 14 | VT | page | Mid Tier ($2,000 to $3,000) | Mid Tier |
| 15 | VT | page | Premium ($3,000 to $4,000) | Premium |
| 16 | VT | page | VTuber animation cost for a lore trailer runs $2,500 to $7,000, reflecting | Ours start from $8,000 per 60 seconds, reflecting |
| 17 | VT | page | VTuber animation cost for an emote pack starts at $400 for a basic pack of 6 emotes and reaches $1,200 for a pack of 8 with more complex expression animation. | A pack is usually 6 to 8 emotes, and more complex expression animation takes more work. |
| 18 | VT | page | Debut Animation / Lore Trailer | (removed) |
| 19 | VT | page | $200 – $800 / $500 – $2,000 | (removed) |
| 20 | VT | page | $600 – $1,500 / $1,500 – $3,500 | (removed) |
| 21 | VT | page | $1,200 – $4,000 / $2,500 – $7,000 | (removed) |
| 22 | VT | page | $4,000 – $12,000+ / $8,000 – $25,000+ | (removed) |
| 23 | VT | page | Used by Hololive , Nijisanji agencies for major debuts. | (removed) |
| 24 | VT | page | A professional debut animation (60 to 90 seconds, frame-by-frame) costs $1,200 to $4,000. A VTuber lore trailer (30 seconds, frame-by-frame) costs $2,500 to $7,000. An animated emote pack (6 to 8 emotes) costs $400 to $1,200. An idle animation loop costs $400 to $1,000. These ranges apply to professional studio production. They are estimates: your exact price is confirmed in your quote. | At our studio it is a custom quote: debut animations from $4,500 per 60 seconds for rigged or puppet animation or $8,000 frame by frame, and lore trailers from $8,000 per 60 seconds. Emote packs are priced per expression and idle loops by length. Your exact price is confirmed in your quote. |
| 25 | VT | page | A VTuber debut animation (60 to 90 seconds) takes 2 to 4 weeks at a professional studio. A VTuber lore trailer (30 seconds, frame-by-frame) takes 4 to 5 weeks. Animated emote packs take 1 to 2 weeks depending on the number of expressions. These are estimates: your exact timeline is confirmed in your quote. | Timelines depend on length, style and the number of expressions. Your exact timeline is confirmed in your quote. |
| 26 | Model | head | Covers pricing tiers | Covers model tiers |
| 27 | Model | schema | pricing tiers | model tiers |
| 28 | Model | page | $200 Entry price for a basic 2D Live2D commission in 2026 | 4 Paths to a model: commission, DIY, AI-generated or pre-made |
| 29 | Model | page | 2–12 wks Production timeline from commission to delivery | 3 Model formats: PNG Tuber, 2D Live2D and 3D VRM |
| 30 | Model | page | $200 to $5,000+ | (removed) |
| 31 | Model | page | $1,000 to $15,000+ | (removed) |
| 32 | Model | page | $40 to $200 | (removed) |
| 33 | Model | page | , and a commissioned PNG set typically costs $40 to $200 from a character artist. | . |
| 34 | Model | page | Cost $200 – $5,000+ | Cost Varies by artist |
| 35 | Model | page | Timeline 4 – 12 weeks | Timeline Varies by artist |
| 36 | Model | page | Cost Free to $150 | Cost Free tools available |
| 37 | Model | page | Cost $0 – $15 | Cost Varies by tool |
| 38 | Model | page | Cost $30 – $300 | Cost Varies by artist |
| 39 | Model | page | VTuber Model Pricing by Tier Pricing for 2D Live2D VTuber models reflects two separate costs: the illustrator's fee and the rigger's fee. The table below covers the 2026 market across both 2D and 3D formats. Note that illustrator and rigger pricing are additive for custom 2D commissions. | VTuber Model Tiers: What Each Includes Custom 2D Live2D models involve two separate fees: the illustrator's and the rigger's. The table below shows what each tier usually includes, in 2D and 3D. |
| 40 | Model | page | 2D Price Range / 3D Price Range / Timeline | (removed) |
| 41 | Model | page | $40 – $200 / N/A / 1 – 2 weeks | (removed) |
| 42 | Model | page | $200 – $500 / $1,000 – $3,000 / 2 – 4 weeks | (removed) |
| 43 | Model | page | $500 – $1,500 / $3,000 – $7,000 / 4 – 8 weeks | (removed) |
| 44 | Model | page | $2,000 – $5,000+ / $7,000 – $15,000+ / 8 – 12 weeks | (removed) |
| 45 | Model | page | $5,000+ / $15,000+ / 12+ weeks | (removed) |
| 46 | Model | page | A mid-tier commission might cost $400 to $600 for the illustration and $300 to $500 for the rigging, totalling $700 to $1,100 combined. | (removed) |
| 47 | Model | page | A standard 2D Live2D commission takes 2 to 3 weeks once the artist starts work. Premium commissions with detailed art and advanced rigging run 4 to 8 weeks. Pro-tier models with full physics, outfit toggles, and expression sets typically take 8 to 12 weeks. | It depends on the artist, the level of detail and the rig. |
| 48 | Model | page | A basic 2D Live2D VTuber model costs between $200 and $500. Mid-tier commissions with full expression sets and physics run $500 to $1,500. Pro-tier 2D models cost $2,000 to $5,000 or more. 3D VRM models start at $1,000 and can exceed $15,000 for premium full-body rigs. | It depends on the format (a PNG set, a 2D Live2D model or a 3D VRM model), the level of art detail and the complexity of the rig. |
| 49 | Model | page | These tools cost in the range of $8 for a one-time download. | (removed) |
| 50 | MM | head | Motion manga PV ($800–$3,500) or full anime trailer ($2,500–$12,000)? Typical market range for anime-style animation, not our explainer pricing. | Motion manga PV or full anime trailer? What each is and when to use it. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 51 | MM | head | Motion Manga PV vs Full Anime Trailer: Which One Does Your IP Need? The Short Answer A motion manga PV (60-90 seconds) costs $800 to $3,500. A full anime trailer (30 seconds, frame-by-frame) costs $2,500 to $12,000 and takes | Motion manga PV or full anime trailer? What each is and when to use it. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 52 | MM | schema | Motion manga PV costs $800–$3,500 and delivers in 7–14 days. Full anime trailer costs $2,500–$12,000 in 4–6 weeks. Which format is right for your IP stage? | Motion manga PV or full anime trailer? What each is and when to use it. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 53 | MM | schema | Motion Manga PV vs Full Anime Trailer: Which One Does Your IP Need? The Short Answer A motion manga PV (60-90 seconds) costs $800 to $3,500 and delivers in 7… | Motion manga PV or full anime trailer? What each is and when to use it. Ours are a custom quote, from $4,500 rigged or $8,000 frame by frame per 60 seconds. |
| 54 | MM | page | A motion manga PV (60-90 seconds) costs an estimated $800 to $3,500 . A full anime trailer (30 seconds, frame-by-frame) costs an estimated $2,500 to $12,000 . | At our studio both are a custom quote. A motion manga PV is rigged or puppet animation, from $4,500 per 60 seconds . A full anime trailer is drawn frame by frame, from $8,000 per 60 seconds . |
| 55 | MM | page | $800 – $3,500 60-90 seconds | From $4,500 per 60 seconds 60-90 seconds, rigged or puppet animation |
| 56 | MM | page | $2,500 – $12,000 30 seconds | From $8,000 per 60 seconds 30 seconds, frame by frame |
| 57 | MM | page | Starting price (estimated) / $800 / $2,500 | Our starting price / From $4,500 per 60 seconds (rigged) / From $8,000 per 60 seconds (frame by frame) |
| 58 | MM | page | Professional studio range (estimated) / $1,500 – $3,500 / $3,500 – $12,000 | (removed) |
| 59 | MM | page | The cost difference between a motion manga PV and a full anime trailer is 40 to 80 percent, depending on the trailer tier. The timeline difference is 3 to 4 times longer for the full trailer. Both figures reflect the fundamental difference in labor: | Our starting prices are $4,500 per 60 seconds for a motion manga PV, which is rigged or puppet animation, and $8,000 per 60 seconds for a frame-by-frame trailer. The difference reflects the labor involved: |
| 60 | MM | page | The motion manga PV costs 40 to 70 percent less. | The motion manga PV costs less: ours start at $4,500 per 60 seconds for rigged or puppet animation, against $8,000 for a frame-by-frame trailer. |
| 61 | MM | page | The motion manga PV typically costs an estimated $1,500 to $2,500 at this stage and generates | At this stage a motion manga PV generates |
| 62 | MM | page | A professional motion manga PV (60 to 90 seconds) from a dedicated studio costs an estimated $800 to $3,500. | At our studio a motion manga PV is a custom quote, from $4,500 per 60 seconds for rigged or puppet animation. |

**Card side effects (approved in baseline/approved-text-changes.json):** /blogs/ (VTuber card), /blogs/page/2/ (VTuber featured card), /category/anime/page/2/ (VTuber and MM card descriptions), /blogs/page/8/ and /category/anime/ (Model card 18 to 17 min read), /how-to-get-your-manga-animated/ (related cards). MM and VT reading times unchanged (12 and 9 min).

**Parity approvals (baseline/approved-diffs.json):** Model description ("model tiers"), Model H2 "VTuber Model Pricing by Tier", Model text overlap 0.924, VT tier H3s without ranges, VT text overlap widened to 0.813.

**Decisions taken without an owner answer (please confirm):**
1. A motion manga PV is priced at the rigged tier ($4,500). /anime-animation-studio-pricing-breakdown/ already lists motion manga PVs and VTuber debut videos under rigged.
2. Emote packs and idle loops are described as "priced per expression" and "priced by loop length", with no price and no new claim.
3. VT "VTuber Animation Cost by Who You Hire" H2 and intro kept; the price columns and the Hololive/Nijisanji "Used by" sentence (external link) removed.
4. Model page: the tier table is kept as descriptions (H2 renamed "VTuber Model Tiers: What Each Includes").

**Flagged, not changed (no price, but unverified or rule issues):**
- Model: "$3.13B VTuber market size in 2026 (Mordor Intelligence)" and "50.4% VTuber watch time earned by independent creators, Q1 2026" stat tiles (not prices, source not checked).
- Model: "platforms like Booth.pm and VGen" names marketplaces (R6).
- Model: the closing CTA mentions "model production". Do we make VTuber models?
- VT: "Independent VTubers … report stronger initial subscriber growth" (no source).
- MM: Kickstarter thresholds ($30,000, $50,000) kept; they are campaign goals, not prices.

**Checks:** build (placeholders 0, price check 0 problems, plan consistency 0 mismatches, price index OK, dates OK, page-text 38 approved/new and 0 unapproved, visible-html 0), gates all PASS (seo:parity 0 failing; design lock 1440 0.0100%, 390 0.0249%), validate 0 errors, redirects 0 failures, tsc OK. No internal links added or removed.

### PR F review round (owner 2027-01-01)

Owner confirmed the four decisions above. Lines changed:

| Page | Before | After |
|---|---|---|
| /vtuber-animation-cost/ (notice under the title, from components/PostPage.tsx and components/post/PostTemplate.tsx) | "Typical industry ranges. Figures on this page describe the wider animation market, not a Magic Motion Studio quote. For your project, get a custom anime quote." | (removed; the code listed only this page, so no other page changes. /motion-manga-pv-vs-full-anime-trailer-cost/ never showed it) |
| /vtuber-animation-cost/ (FAQ and FAQ schema) | "Independent VTubers who commission professional debut animations report stronger initial subscriber growth and higher clip and short video performance in the first 30 days after debut." | (removed) |
| /how-to-get-a-vtuber-model-made/ intro | "the four paths available, what each costs, where to find artists and riggers" | "the four paths available, the model formats and tiers, where to find artists and riggers" |
| /how-to-get-a-vtuber-model-made/ formats | "It is the format used by Hololive and Nijisanji talents, the two agencies whose combined audience represents more than 60% of total VTuber views on YouTube." | "It is the format used by Hololive and Nijisanji talents." (not confirmed: Streams Charts Q1 2026 gives NIJISANJI 17.1% and Hololive 14.3% of total hours watched) |
| /vtuber-animation-studio-usa/ indie creators card | "Independent VTubers earned 50.4% of all VTuber watch time globally in Q1 2026, the first time independent creators have outpaced agency talent on this measure." | "Independent VTubers earned 50.4% of all VTuber watch time globally in Q1 2026." (50.4% confirmed; the source does not say "first time") |

Confirmed and kept (logged in content/claims-sources.md with source, country and date): "$3.13B" (Mordor Intelligence, global, 2026) and "50.4%" (Streams Charts Q1 2026 report, 24 Apr 2026, global) on /how-to-get-a-vtuber-model-made/, /vtuber-animation-studio-usa/ and /anime-animation-studio-new-york/.

Booth.pm and VGen: names kept, no links (none existed).

Flagged, not changed: /anime-animation-studio-new-york/ "the global VTuber market, which reached $7.26 billion in 2026" (no source found; Mordor gives $3.13 billion). /vtuber-animation-studio-usa/ stat tile "4–12 wks Estimated production timeline from brief to delivery" (R2: anime is custom quote, timeline confirmed in your quote). Model page CTA "model production": still to confirm.

## 2027-01-02: PR G, /2d-animation-studio/ rebuild (owner, branch pr-g-2d-page)

Owner approved the draft (~/Desktop/MMS Reports 2026-12-31/pr-g-2d-animation-studio-draft.md) with edits: hero first sentence "Magic Motion Studio is a 2D animation company for brands, a distributed studio with main office in New York."; the 7 homepage reviews only (James L., Sarah K. and Marcus R. left out on this page); one line of in-text links to the healthcare, SaaS and educational video pages (no fintech); the 8 city links kept until the city decision. Title, meta, new links, 3 anchor changes and the 9 guide links approved. URL unchanged; the #96 link to /product-demo-video-production/ ("SaaS product demos") kept.

**Page** (copy in content/pages/2d-animation-studio.json, layout in content/services/2d-animation-studio.json):
- Title "2D Animation Studio & Services, From $3,500 | Magic Motion"; meta "2D animation company for brands: custom character animation from $3,500 per 60 seconds. Fixed prices, voiceover, source files and 4K master on every plan." (OG/Twitter match; WebPage schema name matched to the title). H1 unchanged.
- Sections: hero answer (prices from pricing.json) → "Our 2D animation prices" table (plans x 2D / motion graphics / script / rounds, notes on length, payment, timeline, custom quote, pricing page link) → trust band → "Real 2D animation projects from our studio." (8 case-study rows from each case study's own copy: Larry N' Leonard, Hyper Ep 2, Young Lyre, Bee-Bot, Bitzer AG, Sweden Rock, BitBrawl, Dolan) + industry link line → 7 services → plan cards → 2D character animation studio → agencies (Animate Only, Homes by WestBay with Cole Media) → why us (6) → who we are (Usman Masood; 10+ years, 1,000+ videos, 4.9 from 100+; the 8 city links) → process (locked, 5 steps) → reviews (locked, 7) → band → 6 guides → 10 FAQs → slim closing.
- Removed: "What makes us different" comparison (unsourced claims about other studios), ROI use cases, industries (listed fintech), software stack, "What is 2D animation", the 2D review set (James L., Sarah K., Marcus R.), the Woodhaven "since 2016" FAQ, the duplicated "Case studies for this service" block, the old 19-question FAQ.
- Process step fixes (accuracy): step 1 says Animate Only brings its own script; step 4 tools = Toon Boom Harmony, After Effects, Animate or Moho (was Toon Boom only); step 5 delivery = HD and 4K masters, captions, source files, square and vertical versions on Growth and Premium (was "four cuts on the same day" on every plan).
- Words in <main>: about 6,350 before, about 2,800 after (includes form, reviews and cards).
- Backgrounds: the character and "Why brands choose" sections are white, not grey panel. The pink script word on grey is 2.94:1 contrast (under the 3:1 minimum for large text) and cost 3 Lighthouse accessibility points; on white it passes. Page config only, no shared CSS change.

**Links on other pages** (content/edits.json unless noted):
- New in-text links to /2d-animation-studio/: /what-is-an-explainer-video/ "Professional 2D animation", /animated-training-videos/ "2D character animation", /3d-animation/ "2D character animation studio" (added: ", which our 2D character animation studio produces at fixed prices"), /what-are-motion-graphics/ "Character animation", /how-much-do-motion-graphics-cost/ "full character animation", /motion-graphics-services/ "character animation", /explainer-video-freelancer-vs-studio/ "custom 2D animation", /work/young-lyre-animated-series/ "full 2D animation" (new `approachHtml` field, display only), /dolan-christmas-animation/ "flat 2D animation".
- Anchor changes: /2d-animation-cost/ table cell now links "2D animation company"; /2d-animation-for-marketing/ "2D animation for marketing studio page" → "2D animation company"; /what-is-2d-animation/ callout "2D animation team" → "2D animation services" (lib/linkClusters.ts).
- "motion graphics" now links to /motion-graphics-services/ instead of /2d-animation-studio/ on 9 guides: /anime-style-video-for-brands/, /anime-vs-2d-animation/, /best-explainer-video-companies-in-australia/, /explainer-video-examples-that-convert/, /explainer-video-storyboard/, /how-much-does-an-anime-opening-cost/ (its only link to the 2D page), /how-to-brief-an-anime-studio/, /startup-explainer-video-examples/, /what-is-frame-by-frame-animation/. The 15 city pages wait for the 15 Jan decision.

**Code:** `work` block option (rows for named case studies, lib/homeWork.ts `workRowsFor`, LiveServiceTemplate rows branch; those rows are also left out of "Case studies for this service"); `approachHtml` on case studies (components/CaseStudy.tsx, lib/work.ts); `cardDescription` on a page (lib/content.ts, RelatedSection): the 2D page keeps its old card line so the protected /explainer-video-pricing/ card does not change.

**Internal links the old page had that the new one drops:** no link target is dropped (23 targets before, 34 after; in-text links 21 → 27). Individual links removed, each target still linked: /2d-animation-cost/ "2D animation cost guide" (now "2D animation cost"), /animation-studio-houston/ "animation studio Houston" (now "Houston"), one of two /anime-animation-studio/ "anime animation studio", /contact/ FAQ URL link ("Ask us directly." stays), three /explainer-video-pricing/ links (hero "Pricing published upfront." and two FAQ URL links; now "pricing page" in the price notes plus the hero button), /explainer-video-production/ "See character animation examples" (now "explainer video production"), /motion-graphics-services/ "motion graphics service" (now "motion graphics"), /what-is-2d-animation/ "Read the full guide…" (now in the guides list and related cards), and the four "Case studies for this service" cards (Bee-Bot, BitBrawl, Larry N' Leonard, Hyper are project rows now).
