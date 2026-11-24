# Unstyled sections audit (2026-11-24)

`npm run unstyled -- http://localhost:3100` against a production build. **155 pages, 531 findings on 38 pages, all of them on the service (live) template.** Every other template is clean: 0 findings on the homepage, the 7 case studies, all 75 blog posts, the archives and the imported pages.

| Finding | Count | What it means |
|---|---|---|
| `raw-fallback` | 243 | A section rendered through `<Raw>` instead of a design component: live markup with its classes stripped, in template spacing |
| `raw-stat-value` | 133 | A counter showing its raw value inside such a section ("1K", "★★", "∞", "100 ✓") |
| `run-together-list` | 127 | Inline items with nothing between them ("Launch trailersMotion PVsPitch decks") |
| `emoji-as-icon` | 27 | An emoji standing in for an icon (📱, 🎨, 📚) |
| `duplicate-initials` | 1 | The same initials twice in one review card ("A.BA.B.") |

The last four are only counted inside a raw fallback. A "01" step number, a ★★★★★ rating or a row of chips is the design doing its job everywhere else, and case studies and blog posts render live prose through `.cs-live` by design.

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
