# SEO master checklist: launch-ready (technical · on-page · AEO · GEO · off-page)

Goal: rank #1–3 in the **US** for commercial explainer + 2D + anime queries, get cited in AI answers, and lose nothing at launch.
Every item has an owner (CC = Claude Code builds/verifies it; OWNER = Usman provides or approves) and a gate (L = must pass before
launch; P = within 6 weeks after launch). CI enforces every L item that can be checked automatically. Track status in `docs/SEO-STATUS.md`.

## 1. Technical SEO (CC, L)
- [ ] Every baseline URL (1,148) → 200, or one-hop 301 / approved 410; no chains, loops, 302s, soft 404s; trailing slash; lowercase; non-www canonical host; HTTPS + HSTS.
- [ ] Real 404 page with status 404 + links to money pages; 410 for approved junk.
- [ ] One self-referencing absolute canonical per page; no canonical to redirected/noindex URLs; pagination and filter URLs handled (noindex,follow / canonical).
- [ ] robots.txt = live rules + AI crawlers allowed + sitemap index; staging/previews noindex + auth; production never noindex.
- [ ] XML sitemaps: index, pages, posts, case studies, video sitemap, image entries; only 200 + indexable + canonical URLs; accurate lastmod; ping/IndexNow on deploy.
- [ ] Static HTML for all content (SSG); no content hidden behind JS; internal links are real `<a href>`.
- [ ] Core Web Vitals (mobile, field + lab): LCP < 2.0s, INP < 200ms, CLS < 0.05; TTFB < 200ms; JS < 100KB on content pages; AVIF/WebP, width/height on every image, lazy below the fold, fonts self-hosted with `display: swap`.
- [ ] Structured data, valid in the Rich Results test: one Organization/ProfessionalService `@id` (logo, sameAs, contact, areaServed US), WebSite, BreadcrumbList everywhere, Service + Offer (USD "from" prices; none for anime/3D), FAQPage only where visible, BlogPosting/Article with author Person, VideoObject complete on watch pages, CreativeWork for case studies, Review only if genuine and permissioned. No self-serving AggregateRating.
- [ ] hreflang not needed (single en-US). `<html lang="en-US">`, og:locale en_US.
- [ ] Open Graph + Twitter cards on every page (generated OG images).
- [ ] Accessibility (WCAG 2.2 AA): contrast, focus, alt text on all 49+ images, captions on video, labeled forms. Google and AI parsers reward clean semantics too.
- [ ] Security headers (CSP, X-Content-Type-Options, Referrer-Policy, Permissions-Policy); no mixed content; no outbound spam (CI scan).
- [ ] Log 404s in production (Vercel logs) and review weekly.
- [ ] GSC DNS verification survives launch; Bing Webmaster Tools; IndexNow.

## 2. On-page SEO (CC builds, OWNER approves top-20 changes)
- [ ] Keyword map: one primary keyword per URL, no cannibalization (explainer production vs city pages; 2D studio vs 2d-animation-services-in-*). Stored in `content/keyword-map.csv`.
- [ ] Title (≤ 60 chars, primary keyword first, brand last), meta description (140–160 chars, benefit + CTA), one H1, logical H2/H3 using secondary queries. All unique; CI checks this.
- [ ] Answer-first intro (40–60 words that directly answer the query), then proof, then detail.
- [ ] Money pages: real case studies + video above the fold, price anchor, what's included, timeline, comparison table, 8–12 FAQs from US GSC and People Also Ask, expert byline, strong CTAs.
- [ ] Content depth ≥ the top-3 US competitors for each target (competitor gap docs), but better organized, with original visuals, data and process frames.
- [ ] Internal linking: hub-and-spoke (pillar ↔ money pages ↔ posts ↔ case studies ↔ city pages); descriptive anchors; every important page ≤ 3 clicks from home; no orphans; fix all ~200 links to redirects.
- [ ] Images: descriptive filenames, alt text, captions where useful; image sitemap entries.
- [ ] CTR: rewrite titles/metas on high-impression, low-CTR pages (batch 1 after launch), test and measure.
- [ ] Freshness: visible "Updated" date on posts and pricing; quarterly refresh of the top 20.
- [ ] US localization: USD, US spelling, US examples, ET/PT hours, US phone.

## 3. E-E-A-T and trust (OWNER provides, CC builds)
- [ ] About page with real team, director and lead animator bios + photos; author pages `/team/{name}/` linked from posts (Person schema, sameAs LinkedIn).
- [ ] Real client logos and testimonials only, with permission; case studies with real results; CDPH only after written approval.
- [ ] Contact page with US phone, email, hours, and address only if real; privacy policy, terms, accessibility statement.
- [ ] Remove third-party IP from the portfolio (TV-show stills, meme characters; SEO-AUDIT C5b/C5c).
- [ ] Every statistic cites a source; no unverifiable claims ("US-based", "100% satisfaction") unless true.

## 4. AEO: answer engine optimization (featured snippets, PAA, voice) (CC)
- [ ] Each money page and post answers its core question in the first 40–60 words, in a paragraph, list or table matching the snippet type.
- [ ] Question-shaped H2s from People Also Ask and GSC queries ("How much does an explainer video cost?"), each followed by a direct answer.
- [ ] Comparison and pricing tables in real `<table>` markup.
- [ ] FAQ sections (visible) + FAQPage schema; HowTo-style process sections as ordered lists.
- [ ] Definitions ("What is anime animation?") as short, quotable paragraphs.

## 5. GEO: generative engine optimization (ChatGPT, Perplexity, Google AI Overviews, Claude, Copilot) (CC + OWNER)
- [ ] robots.txt keeps GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended, Applebot-Extended and bingbot allowed (as live today).
- [ ] `/llms.txt` (and `/llms-full.txt`): who we are, services, US focus, prices, process, top case studies, key URLs, in plain markdown.
- [ ] Entity clarity: consistent name, description, logo and sameAs everywhere (site, Google Business Profile, Clutch, LinkedIn, YouTube, Crunchbase if any). Organization schema matches exactly.
- [ ] Citable facts: a "facts" block per money page (pricing, timeline, deliverables, tools, languages) in plain sentences that AI can quote; original data pages (e.g. "explainer video length vs completion rate" from our projects).
- [ ] Be mentioned where AI models learn from: Clutch, G2/GoodFirms, Reddit/Quora answers by the team (genuine, disclosed), YouTube breakdowns, industry roundups.
- [ ] Bing indexation (powers ChatGPT search and Copilot): Bing Webmaster Tools + IndexNow.
- [ ] Track: monthly manual check of 20 prompts in ChatGPT, Perplexity, Google AI Overviews and Copilot ("best explainer video company USA", "anime animation studio for brands", …); log citations in `docs/geo-tracking.md`.

## 6. Local and US SEO (OWNER + CC)
- [ ] Google Business Profile **only with a real, eligible US address** (no virtual offices). Otherwise skip it and rely on city pages + national authority.
- [ ] City pages: unique local proof (US clients there, local industries, case study), local schema only if there's a real location; consolidate thin ones (after launch, with 301s).
- [ ] NAP consistent wherever listed.

## 7. Off-page SEO / authority (OWNER, with CC preparing assets; P)
- [ ] Disavow: final file = Group A + Group B minus disavow-keep.txt; upload in GSC (OWNER).
- [ ] Directory and review profiles: Clutch (priority), GoodFirms, DesignRush, Sortlist, Behance, Dribbble, ArtStation (anime), Vimeo/YouTube channel with keyword-rich descriptions linking to case studies.
- [ ] Review engine: after every delivery, ask for a Google + Clutch review (template email).
- [ ] Digital PR: 1 original-data asset per quarter (pitch to marketing and animation publications); guest articles on SaaS/healthcare marketing sites; podcast interviews.
- [ ] Unlinked brand mentions → ask for links; reclaim links pointing to old 404 URLs (already 301'd).
- [ ] Partnerships: SaaS agencies, voiceover studios and dev shops for referral links; client "credits" links where clients agree.
- [ ] Avoid paid link schemes and PBNs (they caused the vizebet-type risk).

## 8. Measurement and launch gates
- [ ] GA4 + Consent Mode v2, conversions (generate_lead, calendly_booked); Clarity; Vercel Speed Insights.
- [ ] GSC + Bing dashboards; weekly US position tracking for the keyword map (GSC export or a rank tracker).
- [ ] **Launch only when:** SEO parity = 0 unapproved diffs · all L items green · Lighthouse mobile Perf ≥ 95, SEO 100, A11y ≥ 95, BP 100 on every template · Rich Results valid · OWNER sign-off.
- [ ] Post-launch: daily GSC for 14 days, weekly to week 6; rollback/partial-revert rule (> 3 positions lost on a primary keyword after 14 days → review).
