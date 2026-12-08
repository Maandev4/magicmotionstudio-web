# Design tracker (owner workflow, 2026-12-01)

One page at a time, with owner approval per page. Each page is made to match `docs/DESIGN-LOCK.md` (locked reference:
`/explainer-video-production/`) under the standing rules: copy unchanged, R7 quote-only for anime / manga / 3D,
Sweden Rock on hold, AU prices + "No GST applies", the Dolan rule, no invented figures, no duplicate stats block.
Case studies keep their own layout but use the locked components, type, spacing and colours.

Per page: fresh build → restart :3100 → `unstyled` + `headings` + `design-lock` on the page, no horizontal scroll at 390 →
commit → status "Ready for review" with the hash → stop and wait for "approved" or fixes. If a shared change moves the
reference page (design-lock fails), stop and ask; never re-baseline without the owner's written approval.

Status values: Not started / Ready for review / Needs changes / Approved.
Counts: Core 10, Service 12, Industry 6, Explainer cities 12, Animation-studio cities 13, Anime cities 6, Case studies 7,
Blog template 1 = 67 rows (66 pages + the post template). Not tracked: the two category archives (`/category/anime/`,
`/category/explainer/`), plain post lists.

| # | URL | Group | Status | Commit | Notes |
|---|---|---|---|---|---|
| 1 | `/` | Core | Approved |  | Homepage design (approved earlier) |
| 2 | `/explainer-video-production/` | Core | Approved | 0860466 (lock) | **Locked design reference** (docs/DESIGN-LOCK.md, design-lock gate) |
| 3 | `/explainer-video-pricing/` | Core | Approved | d685f21, e7e90a1 | AU line removed on this page (owner 2026-12-01) |
| 4 | `/about-us/` | Core | Approved | c66076d | Founder block rebuilt; section rhythm |
| 5 | `/contact/` | Core | Ready for review | 4ddb647 | Icon contact rows, hidden form states 2026-12-03 |
| 6 | `/animation-portfolio/` | Core | Ready for review | 55b84f1 | Homepage Living Wall hero + trust band + dark grid 2026-12-08 |
| 7 | `/case-studies/` | Core | Ready for review | 55b84f1 | Homepage Living Wall hero + trust band + dark cards 2026-12-08 |
| 8 | `/blogs/` | Core | Ready for review | 55b84f1 | Dark studio header + topic filter tabs + Show more (SSR crawlable) 2026-12-08 |
| 9 | `/privacy-policy/` | Core | Ready for review | 55b84f1 | Dark ink studio header + readable 760px column 2026-12-08 |
| 10 | `/terms/` | Core | Ready for review | 55b84f1 | Dark ink studio header + readable 760px column 2026-12-08 |
| 11 | `/2d-animation-studio/` | Service | Approved | 74927c4 | Approved 2026-12-03; Lighthouse deferred to the end of the rollout (owner) |
| 12 | `/3d-animation/` | Service | Approved | 79f97be | Done per owner 2026-12-03 ("Do not touch"); 3D redesign 2026-12-02 |
| 13 | `/motion-graphics-services/` | Service | Approved | b617d46 | Approved by owner 2026-12-03 |
| 14 | `/animation-video-cost/` | Service | Ready for review | 55b84f1 | Living Wall hero, locked explainer rhythm, scrollX compare, slim closing 2026-12-08 |
| 15 | `/anime-animation-studio/` | Service | Approved | 79f97be | Approved by owner 2026-12-03 |
| 16 | `/anime-music-video-production/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 17 | `/anime-opening-animation-studio/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 18 | `/anime-pilot-production-studio/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 19 | `/anime-style-marketing-video/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 20 | `/anime-trailer-production/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 21 | `/frame-by-frame-anime-animation/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 22 | `/manga-animation-studio/` | Service | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 23 | `/real-estate-explainer-video/` | Industry | Approved | 6690474 | Healthcare/SaaS pattern 2026-12-03 |
| 24 | `/corporate-explainer-video/` | Industry | Approved | 6b7cb42 | Design pass 2026-12-03 (why us, types, cost, explained, accordion) |
| 25 | `/saas-explainer-video/` | Industry | Approved | 172ee02 | Design pass 2026-12-03: pricing H2, heading spacing site-wide, intros + Read more, compact why section |
| 26 | `/startup-explainer-video/` | Industry | Approved | 0883a87 | SaaS pattern + dark band fix 2026-12-03 |
| 27 | `/fintech-explainer-video/` | Industry | Approved | 4158d8f | Healthcare/SaaS pattern 2026-12-03 |
| 28 | `/healthcare-explainer-video/` | Industry | Approved | 9344124 | Startup/SaaS pattern 2026-12-03 |
| 29 | `/explainer-video-production-new-york/` | Explainer cities | Ready for review | dfad77b | Pattern + clean hero + AreaBand 2026-12-03 |
| 30 | `/explainer-video-production-los-angeles/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03 |
| 31 | `/explainer-video-production-san-francisco/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03 |
| 32 | `/explainer-video-production-chicago/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03 |
| 33 | `/explainer-video-production-austin/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03 |
| 34 | `/explainer-video-production-miami/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03 |
| 35 | `/explainer-video-production-sydney/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 36 | `/explainer-video-production-melbourne/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 37 | `/explainer-video-production-brisbane/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 38 | `/explainer-video-production-perth/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 39 | `/explainer-video-production-adelaide/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 40 | `/explainer-video-production-canberra/` | Explainer cities | Ready for review | 59c981f | NY style 2026-12-03; AU$3,950 / AU$7,900, "No GST applies" |
| 41 | `/animation-studio-new-york/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 42 | `/animation-studio-los-angeles/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 43 | `/animation-studio-san-francisco/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 44 | `/animation-studio-chicago/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 45 | `/animation-studio-atlanta/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 46 | `/animation-studio-austin/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 47 | `/animation-studio-boston/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 48 | `/animation-studio-dallas/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 49 | `/animation-studio-houston/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 50 | `/animation-studio-philadelphia/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 51 | `/animation-studio-portland/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 52 | `/animation-studio-seattle/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 53 | `/animation-studio-washington-dc/` | Animation-studio cities | Ready for review | b1f7169 | Homepage Living Wall hero + locked explainer pattern 2026-12-08 |
| 54 | `/anime-animation-studio-new-york/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 55 | `/anime-animation-studio-los-angeles/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 56 | `/anime-animation-studio-san-francisco/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 57 | `/anime-animation-studio-chicago/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 58 | `/anime-animation-studio-seattle/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 59 | `/anime-animation-studio-texas/` | Anime cities | Ready for review | 55b84f1 | Living Wall hero, R7 quote-only, dark video rows, alternating rhythm 2026-12-08 |
| 60 | `/bitbrawl/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial cards (0 unstyled) 2026-12-08 |
| 61 | `/bee-bot-educational-animation/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial + scene cards (0 unstyled) 2026-12-08 |
| 62 | `/bitzer-ag-animated-explainer-video/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial cards (0 unstyled) 2026-12-08 |
| 63 | `/larry-n-leonard-adult-animated-comedy-pilot/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial cards (0 unstyled) 2026-12-08 |
| 64 | `/educational-animation-series/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial cards (0 unstyled) 2026-12-08 |
| 65 | `/homes-by-westbay-real-estate-explainer-video/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial cards (0 unstyled) 2026-12-08 |
| 66 | `/dolan-christmas-animation/` | Case studies | Ready for review | 55b84f1 | 1200px grid, Trust Band, structured .cs-editorial + scene cards (Dolan rule kept) 2026-12-08 |
| 67 | Blog post template (all posts) | Blog template | Ready for review | c2be1fe | Topics list left (sticky), article right; also the 12 2D city posts |
