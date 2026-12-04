# Handoff (2026-12-04)

Read first, in full: CLAUDE.md, docs/DESIGN-LOCK.md, docs/DESIGN-TRACKER.md, docs/REVAMP-PLAN.md,
content/changes.md (rules R1–R11 at "Standing content rules", plus every 2026-12-03/04 entry). Do NOT push.

## Workflow per page
Fresh build → restart :3100 → `npm run gates -- http://localhost:3100` → commit → tracker row "Ready for review"
with the hash → stop and report. Log every change in content/changes.md.
```
lsof -ti tcp:3100 | xargs kill; SITE_ENV=production npm run build && SITE_ENV=production PORT=3100 npm start
```
- design-lock must PASS (reference page /explainer-video-production/). If a shared change moves it, stop and ask.
- seo:parity must be 0 failing. Any new text-overlap / heading-missing exception needs a rule in
  baseline/approved-diffs.json with a written reason.
- `unstyled` fails overall on pre-existing findings on other pages; the page being worked on must have 0.
- Owner asks: short reports, no em dashes, no invented claims, copy unchanged (re-arrange / Read more only).
  Screenshots go in docs/review/tracker/. Owner checks visuals; don't screenshot more than needed.

## Status (tracker)
- Approved (14): home, explainer production, pricing, about, 2D, 3D, motion graphics, anime hub,
  SaaS, startup, healthcare, fintech, real estate, corporate. (About Us changed again on 2026-12-03 after approval.)
- Ready for review (15): /blogs/, /contact/, blog post template, all 12 explainer city pages.
- Not started (38): 13 animation-studio cities, 6 anime cities, 7 anime service pages, 7 case studies,
  /animation-portfolio/, /case-studies/, /privacy-policy/, /terms/, /animation-video-cost/.
- Lighthouse: deferred by the owner to the end of the rollout.

## The page pattern (live-template pages, config in content/services/{slug}.json)
- Order (reference): hero, trust, changes, work, pricing, process (if live has one), reviews, band (lemon),
  the page's own sections, faq. Slim closing: `closingExtras: false`, `closingIntro: false`. `reviewStats: false`.
  Related: `related` = 3 blog posts, `relatedHeading: "Related articles"`.
- Rhythm after the band: panel / white alternate; last section before FAQ = dark (`tone: "ink"`). No two dark or
  two panel sections touching; max 2 white in a row.
- Block options (lib/service.ts `blocks`): `intro: "sentence" | "clamp"` (first sentence + Read more),
  `carousel` + `teaser: 2`, `compareRows: 6` + `reasonIcons` (compact icon cards), `calloutSide` (Quick answer
  beside the head), `featuresRow` (format cards row with icons), `area: true` (service-area band, AreaBand.tsx),
  `tone`. Page options: `cleanHero: true` (removes hero stat rows and "What you get" card), `pricingGlass`,
  `skip: [...]` for link-only "Get in touch →" sections.
- `scripts/_citycfg.ts <slug…>` (untracked helper) applies the city pattern automatically; used for the explainer
  cities. `scripts/_map.ts <slug>` lists a page's live sections. Page edits (exact find/replace) go in the
  config's `edits` with a note.
- Emoji labels render as lucide icons (components/service/sections/icons.tsx map). No emoji icons anywhere.

## Blog posts (components/post/PostTemplate.tsx)
Centred ink header (no breadcrumb line, no category label), sticky "On this page" topics list left with active
highlight (TocSpy.tsx), article right, every section as full-width prose (no side-by-side boxes), Quick Answer
card (lib/postProse.ts), FAQ full width at the end, related reading, slim closing.

## Open owner questions
1. About Us: keep or remove "The Numbers / A decade of doing it right" (repeats trust band figures)?
2. NY explainer page claims: "12 years in the New York market", "since 2014", table row "Source files: Enterprise
   package includes all", "Social cuts 1:1 and 9:16 included" (Growth only). Apply standard fixes?
3. SaaS: H3 "B2B SaaS specialists for 10+ years" and "1,000+ videos produced for … SaaS and tech companies".
4. Melbourne "14 days" stat tile (R2); LA area card names Warner Bros.
5. Quote form stats alignment site-wide needs a design-lock re-baseline (390: 0.078%); now only on /contact/.
6. Glass pricing panel (bigger link cards) only on SaaS; roll out everywhere (needs re-baseline)?
7. /blogs/ on mobile is ~45,700px: "Show more" after 12, or category filters?
8. `git stash@{0}`: someone's uncommitted PricingSection glass chips, set aside on 2026-12-03. Pop or drop?

## Known follow-ups
- Still raw (unstyled): process blocks on Canberra / Melbourne / Perth explainer pages; closing CTA on Adelaide and
  Brisbane.
- Next batch suggestion: the 13 /animation-studio-{city}/ pages (15+ sections each, longer than explainer cities).
  Then 6 anime cities (R7 quote-only: no prices, custom quote), 7 anime service pages, case studies (Dolan rule:
  published, never on homepage hero, service pages, ads or share images).
