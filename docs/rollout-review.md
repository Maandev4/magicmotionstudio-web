# Service template rollout: review sheet

Branch `feat/service-template-rollout`. Template: docs/TEMPLATE.md. Every change is logged in content/changes.md.
Checks per page: seo:parity (whole site) 0 failing · strict live-content check (every edited live word in the built HTML) · FAQ schema = visible questions · contrast 0 at 390/1440 · no repeated wall frame (390–1920) · comparison header contained in the table · Lighthouse mobile.

| Page | Commit | Parity | Live content | FAQ | Contrast | Wall | Lighthouse (P/A/BP) | Height 1440 / 390 |
|---|---|---|---|---|---|---|---|---|
| /startup-explainer-video/ | 08c14d4 (+ shared fixes in A2) | 0 failing | 3,489/3,489 | 10 = visible | 0 | no repeats | 98/100/100 | 17,093 / 25,850 |
| /healthcare-explainer-video/ | A2 | 0 failing | 2,315/2,315 | 11 = visible | 0 | no repeats | 98/100/100 | 14,202 / 19,935 |

## Trust band lines (for approval)
- Startup: "Explainers for *startup teams*, from idea to Series A."
- Healthcare: "Explainers for *healthcare teams*, from patient education to clinical launches."

## Items for approval (left unchanged)
### Startup
- Eyebrow location claim: "Startup Explainer Video Studio · New York".
- Title tag "Startup Explainer Video Production in 14 Days" and schema WebPage name (head; SEO step).
- "50+ Industries served" (hero stat, closing badge).
- FAQ prices: "Seed-stage packages… start at $3,500 for up to 120 seconds"; "Enterprise packages for Series A companies with source files start at $7,000" (now also the FAQ structured data, which follows the visible answers). Not the Launch/Growth plans.
- "Rush 7-day delivery is available on request."
- "Toon Boom Harmony and After Effects — the same pipeline used by Warner Bros and Disney."
- Sourced third-party stats kept: Wyzowl 97% / 87%, Insivia 95%, Indiegogo 105% (incl. an outbound link to go.indiegogo.com).
- "There are no ongoing licensing fees and all commercial rights are transferred on delivery." (Terms: owned once paid; licences quoted or invoiced).
- Comparison: "Typical cost: $5,000 to $30,000+" for live action (unsourced market range).
### Healthcare
- Ratings: "4.9 / 5 Google Rating", "4.9/5 Average Rating" (site elsewhere: 5.0 on Google).
- Own stats without source: "98% On-Time Delivery", "85% Client Return Rate", "50+ Brands Served".
- Testimonials include the "James M." 34% quote (owner-confirmed real) plus Lauren K. and Daniel P.
- "Rush timelines are available on request."
### Both
- Prices: cards follow each page's pricing.json category (startup $2,500 / $5,000; healthcare $2,950 / $4,450), matching structured data and the pricing page. The brief's "one Growth price everywhere" would need one Growth price for all categories.
- Section order follows the finalised SaaS template (process carousel locked; use cases as a 3-card carousel after pricing), not the brief's "2×2 grid / 5 steps visible" list.

## Screenshots
Scratchpad: rollout-startup-explainer-video-{1440,390}.png, rollout-healthcare-explainer-video-{1440,390}.png
