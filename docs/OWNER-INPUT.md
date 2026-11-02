# Needs owner input

Placeholders on the site stay `[bracketed]` until these are answered. Never invent values.

| # | Item | Default until answered |
|---|---|---|
| 1 | Testimonial set 2 (e.g. "James L., Co-Founder and CEO") real + permissioned? (SEO-AUDIT C4) | Hidden at launch |
| 2 | Claims: "one of the only US-based studios", "100% client satisfaction", "144% conversion", "68% retention" true + sourced? (C5) | Removed or softened to verifiable wording |
| 3 | TV-show stills (Bob's Burgers, King of the Hill, Solar Opposites, Mulligan, Royal Crackers, Praise Petey): did MMS work on them, may we show them? (C5b) | Not used |
| 4 | US phone number | `[US phone]` |
| 5 | NY address visible on page/footer? (today schema only) | Schema only |
| 6 | IP2Location blocked countries; replicate? | Not replicated (never block search bots) |
| 7 | OptinMonster, Trustpilot, Instagram feed, Events Calendar | Trustpilot = static badge only if genuine; others dropped |
| 8 | Contact form endpoint + lead inbox (`mms/v1/inquiry`?) | New `/api/contact` → Resend → `info@magicmotionstudio.com` |
| 9 | Non-explainer prices (anime, 2D, 3D, motion) | `[price]` |
| 10 | Expert byline / team member for E-E-A-T | "Magic Motion Studio" |
| 11 | GA4 Measurement ID (today `GT-MRMRHF57`) | Confirm |
| 12 | 16-month GSC Performance export (only exports of 3 months or less found) | 10 shorter exports merged |
| 13 | Portfolio permissions, metrics, quotes (see `projects-src/INVENTORY.md`) | Nothing client-named published |
| 14 | Wordfence + GSC "vizebet" check results | **Blocks Phase 2 import** |
| 15 | GitHub Pro branch protection | Optional later; free safeguards in DEPLOYMENT §6 |
| 16 | Staging basic-auth credentials | Owner sets them in Vercel env vars |
| 17 | **Upgrade Vercel Hobby → Pro before launch** (Hobby is non-commercial only) | Reminder at cutover |
| 18 | Disavow upload: review `baseline/disavow-draft.txt` (A + B) and `baseline/disavow-keep.txt` | Not uploaded |
| 19 | US working hours (ET/PT) | `[hours ET/PT]` |
| 20 | Client logos with permission | None shown |
| 21 | Google Business Profile: only with a real US address | Not created |
