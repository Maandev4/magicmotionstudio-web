# Unstyled sections audit (2026-11-24, detector corrected 2026-11-25)

`npm run unstyled -- http://localhost:3100` against a production build.

**Corrected count after families 1 to 6a: 131 findings on 46 pages.** The owner found six unstyled sections on /anime-animation-studio/ where the audit reported two; the detector was only looking for the raw fallback itself (`.svc-raw`), so it missed sections that reached a component and then rendered their copy as a column of paragraphs. Two checks were added and the symptom checks now run wherever live markup is rendered, not only in the raw fallback.

| Finding | Count | What it means |
|---|---|---|
| `raw-fallback` | 49 | A section rendered through `<Raw>` instead of a design component |
| `prose-dump` | 31 | **New.** A section reached a component, which then rendered 70% or more of its text as leftover paragraphs, with no card, list, table or stat anywhere ("Why creators choose our anime animation studio": 97% of 2,138 characters) |
| `raw-stat-value` | 22 | A counter showing its raw value ("30+" in "Countries Served30+") |
| `run-together-list` | 15 | Inline items with nothing between them ("Launch trailersMotion PVsPitch decks") |
| `emoji-as-icon` | 11 | An emoji standing in for an icon |
| `stray-heading` | 3 | **New.** Two `<h2>`s in one live section: a second section's heading that never got a section of its own, so what follows it has no design ("Anime Production Guides" inside "What is anime animation?") |

The original audit (2026-11-24) reported 531 findings on 38 pages with the narrower detector. Families 1 to 6a brought that to 78; the corrected detector shows the true remainder is **131 on 46 pages**, so 53 findings and 14 pages had been invisible.

## Pages, worst first

| Raw sections | Page |
|---|---|
| 13 | /animation-studio-seattle/ |
| 13 | /animation-studio-new-york/ |
| 13 | /animation-studio-dallas/ |
| 13 | /animation-studio-chicago/ |
| 13 | /animation-studio-boston/ |
| 13 | /animation-studio-atlanta/ |
| 12 | /animation-studio-washington-dc/ |
| 12 | /animation-studio-san-francisco/ |
| 12 | /animation-studio-portland/ |
| 12 | /animation-studio-houston/ |
| 12 | /2d-animation-studio/ |
| 11 | /animation-studio-philadelphia/ |
| 11 | /animation-studio-los-angeles/ |
| 11 | /animation-studio-austin/ |
| 9 | /explainer-video-pricing/ |
| 6 | /anime-animation-studio/ |
| 6 | /animation-video-cost/ |
| 4 | /frame-by-frame-anime-animation/ |
| 4 | /explainer-video-production-sydney/ |
| 3 | /real-estate-explainer-video/ |
| 3 | /explainer-video-production-new-york/ |
| 3 | /explainer-video-production-miami/ |
| 3 | /explainer-video-production-los-angeles/ |
| 3 | /explainer-video-production-chicago/ |
| 3 | /anime-animation-studio-texas/ |
| 3 | /anime-animation-studio-chicago/ |
| 3 | /about-us/ |
| 2 | /explainer-video-production-perth/ |
| 2 | /explainer-video-production-melbourne/ |
| 2 | /explainer-video-production-canberra/ |
| 2 | /explainer-video-production-brisbane/ |
| 2 | /explainer-video-production-adelaide/ |
| 2 | /anime-animation-studio-seattle/ |
| 2 | /anime-animation-studio-san-francisco/ |
| 2 | /anime-animation-studio-new-york/ |
| 2 | /anime-animation-studio-los-angeles/ |
| 1 | /fintech-explainer-video/ |
| 1 | /explainer-video-production-san-francisco/ |

## The same six section families, over and over

| Sections | Pages | Family | Example |
|---|---|---|---|
| 23 | 23 | **Stats band** (trust counters) | "1K / 1000+ Videos Delivered · ★★ Google Rating · ★★★★★ 4.9 · ∞ All Styles" |
| 22 | 22 | **Bare CTA link**, 14 characters of markup | "Get in touch →" |
| 13 | 13 | **Process steps** | "From brief to broadcast-ready in 5 steps." |
| 12 | 12 | **Closing CTA** | "Ready to brief an animation studio?" |
| 15 | 15 | **Long-form prose explainer** | "What is anime animation?", "Why New York is the anime animation studio capital…" |
| 2 | 2 | **Review cards** | "What clients say about our anime animation studio" |
| 156 | 30 | **Everything else**: numbered use-case blocks, industry lists, software stacks, founder blocks, pipeline comparisons | "03 Product Onboarding and App Tutorial Videos", "Biotech and life sciences", "Usman Masood" |

## Full output

Every page and section, grouped by template, is the output of `npm run unstyled`. It exits non-zero while anything is unapproved, and `baseline/approved-raw.json` can whitelist a section the way `baseline/approved-diffs.json` whitelists a parity difference.
