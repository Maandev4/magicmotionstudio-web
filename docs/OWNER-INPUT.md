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
| 22 | **Security:** DONE 2026-11-02 on magicmotionstudio.com: `ALFA_DATA/`, `345461/`, `check_lscache.php` copied to `wp-export/quarantine/` (SHA-256 verified) and removed; site checked (200). Remaining: Hostinger full-account scan (owner), reputical.com + homelink.pk (Hostinger), old nested `public_html/public_html/` scripts (owner call) | Owner + Hostinger |
| 23 | SSH: RSA key `mms-migration-readonly-rsa` active; password no longer used | Done |
| 24 | Rotate WP admin + database passwords; turn on 2FA (SEO-AUDIT §7) | – |
| 25 | ~~Approve redirect changes~~ approved 2026-11-02, PR #4 merged | Done |
| 26 | Video/media CDN pick (Mux / Bunny Stream / Cloudflare Stream) also hosts the full `/wp-content/uploads/` library (1.2 GB) at the same paths | 59 MB of referenced images in repo |
| 27 | Rename weak YouTube titles used as alt text ("Video 01 Final Version", "1min Animation", "DongMan", "Patchy") | Alt uses current titles |
| 28 | `Meme4_Animation` videos (uploads 2025/12, 2026/06): the meme clip from C5c? | Excluded from new pages |

## Owner to-do list (SEO-MASTER OWNER items)

| When | To-do |
|---|---|
| Before staging review | Approve redirect changes (#25) · answer INVENTORY.md (permissions, FK, Hyper, Portal HD) · confirm testimonials + claims (#1, #2) · US phone + hours (#4, #19) · GA4 ID (#11) |
| Before staging review | Vercel env vars + staging domain + DNS + protection bypass (postponed by owner) |
| E-E-A-T | Team bios + photos (director, lead animator), LinkedIn URLs for Person schema (#10) |
| E-E-A-T | Client permissions in writing for logos, names, quotes, metrics (#13, #20) |
| Reviews | Clutch US profile; Google + Clutch review requests after each delivery (template to come) |
| Security | #22, #23, #24 |
| Off-page | Upload disavow (#18) |
| Launch day | Vercel Pro (#17) · GSC DNS TXT check · Bing Webmaster Tools (import from GSC) · IndexNow key · GBP only with a real US address (#21) · final sign-off |

## Homepage + portfolio inputs (2026-11-02)

| # | Needed | Where it shows | Default |
|---|---|---|---|
| 29 | ~~Approve homepage copy deck~~ APPROVED 2026-11-02 (ship at launch, 14-day monitoring) (`content/copy/home-deck.md`), incl. new H1 on a top-20 page | Homepage | DRAFT live on PR #6 |
| 30 | 8 client logos + written permission | Homepage logo strip | `[CLIENT LOGO]` |
| 31 | 2 metrics + approved quote + client name/title for Larry N' Leonard, BitBrawl, Bitzer AG, Bee-Bot | Homepage results rows, case studies | `[0] [metric]`, `[approved client quote]` |
| 32 | Confirm "1,000+ videos delivered" and "5.0 on Google" | Hero trust row | shown (on live today) |
| 33 | Confirm the 8 reviews may be shown (Luis S., Kole S., Angelo C., J M., Tiny Pixel Creative, Azhar M., Par J., Ulmeken N.) | Testimonials | shown verbatim |
| 34 | Challenge + result text for each case study, in the client's words | Case studies | `[placeholder]` |
| 35 | ~~D-4 Dolan~~ DECIDED: 301 → /2d-animation-studio/ at launch; retired from build | Done |
| 36 | Project names + permission for PORTFOLIO-PLAN rows 8–28 (FK, Hyper, pilots, EP-01, white-label work) | Portfolio + /work/ pages | 🔒 not built |
| 37 | Bee-Bot real client name (index says "John Smith") | Bee-Bot case study | `[client]` |
| 38 | **Trust row answer still a template:** "[I confirm both are true / remove them]" for "1,000+ videos delivered" + "5.0 on Google" | Hero + reviews header (DEMO-marked; production build fails until answered) | DEMO |
| 39 | Upload the 6 new /work/ films to YouTube (content/youtube-uploads.md) and send the IDs | /work/* pages (DEMO "full film on YouTube soon"; production build fails until set) | preview loop |
| 40 | `Japan-Style-Anime.mp4`: characters resemble Mo Dao Zu Shi (white-robed swordsman, long-haired figure in black). Commission/original? | Removed from hero + /work/japanese-style-anime/ until confirmed | excluded |
| 41 | SaaS explainer (white-label?): removed from build, portfolio, homepage and sitemaps until written permission | Removed |
| 42 | Google Business Profile URL (to link the "5.0 on Google" badge) and a real Clutch profile URL (badge hidden until it exists) | Footer trust strip | text badge only |
| 43 | Video testimonials: none found in projects-src / PORT folders | Reviews section | skipped |
| 44 | True line-art + colour passes of one shot (for a 4-stage "making of"); today it uses Hyper animatic → painted BG08 → final | Process story | real 3-stage + styled brief note |
| 45 | Client logos for the homepage proof strip: which clients allow their logo (SVG/PNG)? Until then the strip shows text names of clients with published case studies. Also confirm the line "Trusted by startups, schools and public-health teams across the US" (several named clients are outside the US). | Open |
| 46 | Resend API key + verified sending domain, and CONTACT_TO address, for /api/contact. Until set, the quote form shows its error state (no lead is lost silently). | Open |
