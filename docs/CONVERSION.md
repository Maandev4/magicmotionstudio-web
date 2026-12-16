# Conversion system: every page sells (USA-first)

Goal: a US marketing lead, founder or product owner lands on any page and books a call or requests a quote.
Design for **trust → clarity → low-friction action**. Every rule here applies to every template.

## 1. Audience and offer (primary market: USA)

- **Buyers:** B2B SaaS/fintech/healthcare marketing leads (explainers), funded startups (launch videos),
  entertainment/creators (anime, pilots, VTuber). Mid-market budgets of $2.5k–$25k+.
- **Their fears:** missed deadlines, offshore quality/communication risk, hidden costs, revision hell, IP ownership.
- **The offer must answer those fears on every page:** published USD pricing, fixed timeline, a named process,
  unlimited/defined revisions (state the real policy), 100% IP ownership, US-time-zone communication, NDA on request.
- **US localization:** USD everywhere, American English (color, optimize), US date format, a US phone number
  (Google Voice/OpenPhone, (xxx) xxx-xxxx) with click-to-call, hours shown in ET/PT, US client logos/case studies first,
  `en-US` locale (`<html lang="en-US">`, `og:locale=en_US`). Australian city pages stay (they rank) but are not promoted in the nav.

## 2. Page anatomy (every service, industry and location page)

1. **Above the fold (≤ 1 viewport on a 390×844 phone):** outcome-led H1 (live text kept at launch), 1-line sub,
   **primary CTA "Get a quote in 24 hours"** + secondary "Book a 30-min call", and a proof strip
   ("1,000+ videos · from {{price.launch}} · 3–4 week delivery" plus rating badge if genuine). The showreel poster is visible.
2. **Proof early:** client logos (real, with permission) → 1 relevant case study with a number.
3. **What you get:** deliverables, timeline, price anchor ("From $X"), and what's included.
4. **Work:** 6 relevant pieces filtered to that service/industry/city.
5. **Process:** 4–5 steps with durations; name the client's touchpoints.
6. **Testimonials:** real names, titles, companies, photos; video testimonials if available.
7. **Objection FAQ:** price, timeline, revisions, ownership, offshore/communication, rush jobs.
8. **Final CTA band** with the inline quote form (not just a button).
- **Sticky mobile CTA bar** (appears after 30% scroll): "Get quote" + call icon.
- **Desktop:** header CTA always visible; no pop-up on entry. One exit-intent offer max (e.g. "Free script outline"), desktop only, once per session.
- Every section ends with a contextual text CTA ("See SaaS pricing →").
- Blog posts: inline CTA card after the Quick Answer and at ~40%, plus an end CTA matched to the topic
  (an anime-cost post → anime quote form with "Anime" preselected).

## 3. Forms

**Primary: 3-step quote form** (higher completion than one long form):
1. *What do you need?* Tap-cards: Explainer · 2D · Anime · Motion graphics · 3D · Not sure
2. *Project details:* length (30s / 60s / 90s / 2 min+), budget (USD bands: <$2.5k, $2.5–5k, $5–10k, $10–25k, $25k+), deadline
3. *Contact:* name, work email, company, optional phone + message → **Submit: "Get my quote"**
- Progress bar, back button, autosave to session storage, field-level validation, no CAPTCHA puzzle (Turnstile invisible) + honeypot.
- Preselect the service from the page the visitor came from; capture UTM/gclid/referrer/landing page in hidden fields.
- **Thank-you page** (`/thank-you/`, noindex) with an embedded Calendly so they can book immediately, the "what happens next" timeline, and a 3-video reel. Fire GA4 `generate_lead` + Google Ads conversion here.
- Instant auto-reply email from a real person's name; lead goes to email + (optional) HubSpot/Pipedrive/Slack webhook.
- Response promise shown at the form: "Reply within 1 business day (US hours)."

**Secondary:** "Book a call" → Calendly popup (lazy-loaded). **Micro:** email capture for a "pricing guide PDF" on blog posts.

## 4. Pricing page (highest intent)

- 3 tiers in USD with what's included, duration, revisions, timeline; the middle tier highlighted.
- "Build your estimate" mini-calculator (style × length → price range) that ends in the quote form with the values prefilled.
- Comparison vs freelancers vs agencies; FAQ; guarantee statement.

## 5. Trust signals (only genuine ones; never fabricate)

Real client logos, Trustpilot/Clutch/Google rating badges linked to the source, case-study numbers the client approved,
team photos/bios on About (E-E-A-T), awards/press if real, secure-form note, privacy link next to the submit button.
Review/AggregateRating schema only for reviews that are visible on the page and genuinely collected; never self-serving ratings.

## 6. Measurement and iteration

- GA4 events: `cta_click` (label + location), `form_start`, `form_step`, `generate_lead`, `calendly_booked`, `video_play`, `scroll_75`.
- Microsoft Clarity (free heatmaps, session replay) after consent.
- Monthly: lead-to-landing-page report; A/B test hero CTA copy and form step order with Vercel Edge Config flags (never test against Googlebot; serve the same content).
- KPI targets: site-wide visitor→lead 2–4%, pricing page 6–10%, form completion ≥ 45%.

## 7. Copy rules for Phase 2 rewrites (after the SEO launch settles)

Lead with outcomes ("explain your product in 90 seconds, convert 2× more demos"), concrete numbers, the buyer's
language from GSC queries, US examples. Keep primary keywords in H1/title. One idea per section, short paragraphs, scannable bullets.
