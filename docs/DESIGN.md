# Design system: Magic Motion Studio

> **CURRENT DIRECTION v6: brand update (owner, 2026-11-04). Overrides v5's palette and type; v5 layout rules still apply.**
>
> **Colour** (`app/globals.css` `@theme`):
> | Token | Value | Use / contrast |
> |---|---|---|
> | `paper` | `#FFFFFF` | all page backgrounds. No ivory/cream anywhere, no tinted hero/form panels |
> | `panel` | `#F5F5F7` | quiet surfaces only (cards, form fields area) |
> | `ink` = `stage` | `#0D0D1E` (live-site navy) | text; dark "stage" sections; footer. `stage-2` `#17172B` raised cards on stage |
> | `on-stage` / `on-stage-muted` | `#F5F5F7` / `#A9A9BC` | 17.6:1 / 8.3:1 on stage |
> | `pink` | `#FF3FAC` | Pacifico accent words. **Large display only on white (3.2:1)**; 6.0:1 on stage |
> | `pink-ink` | `#C2127E` | any small pink text on white (5.7:1) |
> | `yellow` | `#FFC42F` (live CTA gold) | primary CTA fill only (ink on yellow 12:1). **Never text on white (1.6:1)**; fine as text on stage (12:1) |
> | glow | yellow→pink at ≤10% / 5% | stage sections only, very subtle. White panels are flat |
>
> **Type** (self-hosted via `next/font`, latin subset, `display: optional` + metric-adjusted fallbacks = no CLS):
> - Headings: **DM Sans 900** (one variable file). h1 `clamp(40px, 5.4vw, 78px)`, tracking −0.025em; h2 `clamp(32px, 3.4vw, 47px)`, −0.04em; h3/h4 DM Sans 700.
>   Set globally (unlayered CSS) so every template follows it.
> - Accent: **Pacifico**, solid colour, never italic, no gradient; **one accent per heading**; own line-height (1.25) so descenders don't clip.
>   The `font-serif` utility now maps to Pacifico. Long text is never set in Pacifico (quotes use DM Sans 700).
> - Body + subheads: **Roboto** 400/500 (subhead 20–22px). Nav + buttons: DM Sans 700, sentence case.
> - Removed: Hanken Grotesk, Newsreader.
>
> **Hero:** "Living Filmstrip": centred copy on white, then a full-bleed draggable work ribbon (400px tiles desktop, 18px gaps,
> soft edge fade, develop zone at centre). Real storyboard stages only (BitBrawl SC017). No third-party IP.

---

> **SUPERSEDED v5 (layout rules still apply):: "The Screening Room" (owner-approved 2026-11-04). Overrides v4's light-only rule, the
> 2026-11-02 "black only in the footer" decision, and everything below where they conflict.**
> Paper-light sections for reading; dark cinematic "stage" sections for proof and work. Must not resemble Zelios
> (no black + violet look, no purple gradients). Type unchanged: Hanken Grotesk 600 headings/body, Newsreader italic for accent words.
>
> **Tokens** (`app/globals.css` `@theme`):
> | Token | Value | Use |
> |---|---|---|
> | `stage` | `#120D18` warm plum-black | dark sections |
> | `stage-2` | `#1C1524` | raised surfaces on stage |
> | `paper` | `#F6F1E8` warm ivory | page / reading sections (`panel` `#FBF8F3` cards, `line` `#E6DFD3`) |
> | `on-stage` | `#F5EFE6` | text on stage (16.8:1) |
> | `on-stage-muted` | `#A99FB0` | secondary text on stage (7.5:1 on stage, 7.0:1 on stage-2) |
> | hairline on stage | `rgba(245,239,230,.12)` (`.hair`) | dividers, card borders |
> | glow | amber `#FFB547` → pink `#E8246F`, soft + large (`.stage-glow`, `.glow`) | at most once per section |
> | `yellow` `#FFC531` | primary CTA **only** ("Get a price in 24h") |
> | `pink` | Newsreader italic accent words **only**, 24px+: `#E8246F` on paper (3.8:1), brand `#FF3D8B` on stage (5.7:1); `pink-ink` `#C8155F` for small pink text (5.0:1) |
>
> **Rules:** no purple gradients; no drop shadows on stage (hairlines + light only); fewer rounded pills; more negative space;
> motion 600–900ms ease-out, no bounce; every paper→stage edge uses the soft `.stage-in` transition; never more than two
> stage sections in a row without paper between them. CTAs: `components/Button.tsx` (yellow = price, ink/on-stage = book a call, text link + arrow).
>
> **Homepage rhythm:** paper hero → stage Proof Band → paper Work (featured + grid) → stage Reel Selector + "Built for" industries →
> paper Why teams → paper Process → stage testimonial feature → paper FAQ → stage booking, continuous with the stage footer.
> Service marquee removed. Client row shows small-caps names until logo rights exist (`content/clients.json` `logo` field).

---

> **SUPERSEDED v4 (kept for reference):: "Results-led studio" (homepage artboard on the canvas). Overrides v3 and everything below.**
> Inspired by the *patterns* (not the visuals or copy) of zelios.agency (results-led B2B video agency) and explanimate.com (friendly
> animation studio with strong social proof). Structure, in order:
> 1. Floating pill nav (logo · Work · Explainers · Anime · Industries · Pricing · yellow "Book a call").
> 2. Split hero: left card with H1, sub, 2 CTAs, star rating + "1,000+ videos" + "from {{price.launch}}"; right: 3 columns of **auto-scrolling work
>    tiles** (opposite directions, pause on hover, off for reduced-motion) mixing real frames/preview loops with stat cards.
>    **No full-bleed upscaled stills in the banner.** Hero media must be ≥ 2× its display size (use video loops or originals).
> 3. Infinite client-logo marquee ("Trusted by startups, studios and public-health teams"); CDPH only once approved in writing.
> 4. **Results rows** per case study: story + 2 metric tiles | video with play | client card with quote + "Read case study".
> 5. Filterable work grid (chips: All · Explainer · Anime · SaaS · Healthcare · 2D).
> 6. Comparison: Magic Motion Studio vs In-house vs Freelancers vs Large agencies (✓ / + / − lists).
> 7. Process in 4 cards (weeks). 8. Conversion panel with **two paths side by side**: 2-field quote form with need-chips, and an
>    inline Calendly booking. 9. FAQ accordion (FAQPage schema). 10. Rich footer with US phone/address, Google + Clutch badges.
> **Palette (LIGHT, the owner's choice; no dark theme):** white `#FFFFFF` page, warm off-white panels `#FAF9F7`, hairlines `#EEECE7`,
> ink text `#121214`, muted text `#55535B`. Brand yellow `#FFC531` = primary CTA ("Get a price"); ink pill = secondary CTA ("Book a call");
> brand pink `#FF3D8B` for accent words and the 5.0 stat tile. Tints `#FFF6DB` (yellow) and `#FFF0F6` (pink) for cards.
> Signature: soft yellow→pink glow rising from the bottom of the hero card, the comparison card and the booking panel. Footer is ink. Type: Hanken Grotesk 600 headings, Newsreader italic for 2–4 accent words.
>
> *(v3 notes follow.)* **v3: "Cinematic studio".**
> Benchmarked against premium motion studios (Buck, Oddfellows, Sandwich, Giant Ant) for feel, and against lead-gen
> explainer studios (Yum Yum Videos, Kasra Design) for conversion mechanics. Patterns only, nothing copied.
> - **The work is the design.** Full-bleed hero = muted autoplay showreel loop (poster = a real frame), headline overlaid
>   bottom-left. Asymmetric work grid (7/5 columns, offset), large real frames, hover = muted preview loop + "Play" cursor.
> - **Palette:** ink `#0B0B0C`, bone text `#EDEBE6`, muted `#A9A6A0`, hairlines `#26262A`. One accent: brand yellow `#FFC531`
>   (CTAs + italic emphasis). Pink only inside artwork. No gradients except image scrims.
> - **Type:** Hanken Grotesk 500 for huge, tightly tracked headlines (−0.045em) and UI; Newsreader *italic* for 2–4 emphasized
>   words per section ("that converts.", "to tell?"). Real logo file in white/ink (never a font substitute).
> - **Experience:** floating pill nav (Work · Services · Pricing · Get a quote) fixed bottom-center after the hero; services list
>   whose hovered row swaps a preview frame; scroll-scrubbed "sketch → color → final" sequence of one shot; numbers band; one big
>   client quote at a time; giant closing CTA "Have a story to tell?". Motion per §4 (reduced-motion safe).
> - **Conversion layer (from lead-gen competitors):** trust stats under the hero, client logo row, "quote in 24h" CTA everywhere,
>   instant price estimator on /pricing, 3-step quote form with a real frame beside it.
> - Use ONLY original/client work frames. Do not use the meme-character fantasy still or the TV-show-named stills (SEO-AUDIT C5b).
>
> *(Superseded v2 notes follow.)* **"The studio sketchbook."** A light, bold, characterful site built from the brand: white paper, ink black,
> the brand's **pink `#FF3D8B`** and **yellow `#FFC531`** used as big color fields (not tiny accents), soft tints
> `#FFE9F2` / `#FFF6D9`, mint `#E6F4F1` for health. Thick 2px ink outlines, offset "cel" shadows (`4px 4px 0 #0E0E10`)
> on primary buttons and highlighted cards, rounded 12–18px corners, storyboard-panel framing ("SC 01 · ANIME").
> Fonts: **Archivo** (variable, `font-stretch:112%`, 800) for display; **Figtree** for body/UI; **Caveat** only for
> short handwritten director's notes (max 1 per section); the real hand-lettered **logo file**
> (`/wp-content/uploads/2020/06/Magicmotionstudiologo.png`, or an SVG redraw) — never a font substitute.
> A thin black top bar carries trust ("★ 5.0 Google · 1,000+ videos · fixed price · US hours"). Primary CTA = yellow
> button with ink border + cel shadow. The work stills (real client/anime frames) are the hero imagery.
> No dark-mode-first, no mono eyebrows, no gradients/glow. Keep §3–§8 (layout, motion, components, a11y) but swap the tokens.

**Original direction (superseded):** "Quiet frame, loud work." A near-monochrome, editorial interface where the animation is the only
color on the page.

## 1. Tokens (CSS variables, `app/globals.css`)

```css
:root {
  /* Surfaces: dark-first, warm off-black (not pure #000) */
  --bg:        #0B0B0C;
  --bg-raise:  #141416;
  --bg-sunk:   #070708;
  --line:      #232326;
  --line-soft: #1A1A1C;
  /* Text */
  --fg:        #F4F2EE;   /* warm white */
  --fg-muted:  #A3A19C;
  --fg-faint:  #6B6A66;
  /* Single accent: used sparingly (CTAs, focus, key numbers, the "motion" word) */
  --accent:    #FF5A36;   /* signal orange-red; test AA on --bg */
  --accent-fg: #0B0B0C;
  /* Light sections (pricing tables, case-study body) invert */
  --paper:     #F4F2EE;
  --ink:       #0B0B0C;

  --radius-s: 6px; --radius-m: 14px; --radius-l: 28px;
  --ease-out: cubic-bezier(.16,1,.3,1);
  --ease-io:  cubic-bezier(.65,0,.35,1);
  --dur-1: 160ms; --dur-2: 320ms; --dur-3: 700ms;
}
```
No other colors in UI chrome. Industry/category tags use neutral outline chips, not colors.

## 2. Typography (`next/font`, self-hosted, `display: swap`, subset latin)

- **Display:** a confident grotesk with tight letterforms, e.g. *Inter Tight*, *Geist* or *Manrope* (OFL). Weight 500–600, tracking −0.03em.
- **Text:** *Inter* or *Geist* 400/500.
- **Mono (labels, numbers, eyebrows):** *Geist Mono* / *JetBrains Mono*, uppercase, tracking +0.08em, 12px.
- Fluid scale with `clamp()`:
  - display-xl `clamp(3rem, 7.5vw, 7.5rem)` / 0.95 (home H1 only)
  - display `clamp(2.5rem, 5vw, 4.5rem)` / 1.0 (page H1)
  - h2 `clamp(2rem, 3.4vw, 3.25rem)` / 1.05
  - h3 `1.375rem` / 1.25
  - body-l `1.25rem` / 1.55, body `1.0625rem` / 1.65, small `0.875rem`
- Max measure 68ch for prose. Headings `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- The live H1 often has a highlighted word ("motion", "animation"). Render the highlight with `--accent` color only; the text node stays identical.

## 3. Layout

- 12-col grid, max-width 1440px, gutters `clamp(16px, 4vw, 48px)`. Phone gutter 16px, no horizontal scroll.
- Section rhythm: `padding-block: clamp(80px, 12vw, 180px)`. Sections are separated by space and hairlines (`--line`), never boxes.
- Eyebrow pattern above every H2: mono label + index, e.g. `01 — WORK`.
- Hairline grid backgrounds instead of gradients/blobs. **No** glassmorphism, neon glows, stock 3D shapes, or emoji.

## 4. Motion principles

- Page load: H1 lines rise 24px + fade, staggered 60ms, `--ease-out`, 700ms. Once only.
- Scroll reveals: opacity/translate only, triggered once at 15% visibility. Never on text inside the LCP element.
- Work thumbnails: hover plays a muted 3–5 s loop (`<video preload="none">`, loaded on hover/intent). On touch, show the poster.
- Magnetic primary CTA (subtle, ≤ 6px), cursor-follow "Play" label on reel/video cards (desktop only).
- Marquee of client logos/stills: CSS-only, pauses on hover, disabled for reduced motion.
- `prefers-reduced-motion: reduce` → all transforms off, fades ≤ 160ms.
- Never animate layout properties; no scroll-jacking; no smooth-scroll libraries.

## 5. Components

`Header` (sticky, transparent → `--bg` with hairline on scroll; logo left; nav: Work, Services ▾, Pricing, About, Blog;
right: "Book a call" ghost + "Get a quote" accent pill. Services mega-menu: 3 columns: Formats (Explainer, 2D,
Anime, Motion Graphics, 3D, Corporate), Industries (SaaS, Startup, Healthcare, Fintech, Real Estate), Locations (link to a hub).
Mobile: full-screen sheet, large type links.)

`Footer` (huge wordmark, CTA band "Have a story to tell?", then a 5-column link grid: **keep every footer link from the
live site**, including all city links; they pass internal link equity. Socials, email, © line.)

`Button` (primary accent pill, secondary hairline pill, text link with arrow →), `Eyebrow`, `SectionHeading`,
`VideoFacade` (YouTube poster + play, iframe on click, `title` = video name), `ReelPlayer`, `WorkCard`,
`LogoMarquee`, `StatRow` (mono numbers: "1000+ videos", "14-day delivery"), `Testimonial` (large quote, name, role, company),
`FAQ` (native `<details>/<summary>`, all answers in the DOM for SEO), `PricingTable`, `Steps`, `CardGrid`,
`Breadcrumbs`, `Prose` (styled imported HTML: tables, lists, quotes, "Quick Answer" callout), `ContactForm`,
`CTASection`, `TOC` (sticky on posts ≥ 1200px).

## 6. Section blocks (render target for imported content)

| kind | Design |
|---|---|
| `hero` | Left-aligned H1 (display), sub, 2 CTAs, stat row. Right/below: reel poster with play. |
| `card-grid` | H2 left (4 cols) + cards right (8 cols), 2–3 per row, hairline separated, number index, no card backgrounds. |
| `steps` | Horizontal numbered timeline on desktop, vertical on mobile. |
| `faq` | Two columns: H2 + "Still have questions?" CTA left, accordion right. |
| `testimonials` | One large quote at a time with a slow crossfade, plus a grid fallback without JS. |
| `pricing` | Inverted paper section, 3 tiers, middle highlighted with accent hairline. |
| `gallery`/`portfolio` | Masonry-free uniform 16:9 grid, hover-to-play. |
| `logos` | Grayscale marquee. |
| `form` | Split: copy left, form right on `--bg-raise`. |
| `cta` | Full-bleed band with giant type + one button. |
| `prose` | Centered 68ch column. |

## 7. Templates

- **Home:** hero (display-xl H1) → full-width showreel → selected work (6) → formats (card-grid) → why us (stat row + 3 points)
  → process (steps) → testimonials → industries → FAQ → CTA → latest 3 posts. Copy from the live homepage, verbatim.
- **Service:** hero → work filtered by format → styles grid → use cases → differentiators → process → testimonials → pricing teaser → FAQ → CTA.
- **Location (~50 pages):** same as service, plus a local-industries grid. Breadcrumb: Home › Locations › {City}.
  Add a `/locations/` hub only in Phase 2 (it would be a new URL).
- **Case study:** full-bleed video, meta row (client, industry, format, duration), challenge/approach/result in prose, next project.
- **Post:** title, mono meta (date · read time · category), Quick Answer callout, TOC, prose, inline CTA after ~40%, FAQ, related posts (3, same category), author box.
- **Blog index:** featured post + list grid, category filter as links to `/category/*/`.
- **Pricing:** inverted section, tiers, comparison table, FAQ.
- **404:** big "404", short line, search-free links to Work / Services / Contact. Real 404 status.

## 8. Quality bar

- AA contrast everywhere (accent on dark: check; use `--fg` text on accent buttons if needed).
- Visible focus rings (2px accent offset 3px). Skip link. Landmarks. All icons have labels.
- No layout shift: every media has an aspect-ratio box.
- Dark only at launch (the brand is dark). Light-section inversions are intentional, not a theme toggle.

---

## 9. Service template standards (owner, 2026-11-10)

The service master template (`components/service/ServiceTemplate.tsx` + one data file per page in `content/services/`) is the
template for every **service, industry, location and anime page**. Defaults:

- **Process section:** always `components/service/ProcessSteps.tsx`, data-driven (`steps`: number, week label, short title of
  max 2 lines, one ~70-character line, illustration + alt; the original live title and copy go in `fullTitle` / `caption`, kept
  in the HTML only). Cards share grid rows (subgrid) so image, number/week, title and description line up. Never use
  screenshots or project stills here; use the process illustration set in `public/process/` (or new ones in the same style).
- **No "Related services" or "Industries" sections** on service pages. Sibling services are linked from the Styles cards; industry
  pages are linked from one compact line inside the Work section, under the filter chips ("Explainers for: SaaS · …").
- Related **articles** (blog cards) stay.

### Illustrations (blog cards, process steps, any new set)

One style so every set reads as one family (generator: `scripts/illustrations.cjs`):

- Flat 2D, simple geometric shapes, **ink background** `#0d0d1e`; raised panels `#17172b`.
- Accents only from the palette: lemon `#fff259`, pink `#ff3fac`, blue `#78d8d8`, off-white `#f5f5f7`; muted `#3a3a55` / `#6a6a88`.
- Same stroke width (8 at 1600×900) and corner radius (18) across a set.
- **No text baked in** (abstract bars and pills stand in for words). Price tags are the only exception and need owner sign-off.
- **16:9**, authored at 1600×900 as **SVG**, exported as a **1280×720 WebP** for the page. Every image gets descriptive alt text.
- **Trust band after the hero:** service pages use the homepage trust band (`components/home/ProofBand.tsx`, data-driven) right
  after the hero: page-specific label + one plain summary sentence (price and timeline from `pricing.json`), 4 equal stat
  columns (rating shown as its final value, never counted up), then the client logo marquee. No separate "In short" block;
  the full summary paragraph sits in the Pricing intro. The hero carries no logo row (the marquee follows it).
