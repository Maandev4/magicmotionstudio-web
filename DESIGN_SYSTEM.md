# Magic Motion Studio — Design System

Learned directly from the homepage (`http://localhost:3100/` at 1440px and 390px), `app/globals.css`, `app/layout.tsx`, and the locked reference page (`/explainer-video-production/`, `docs/DESIGN-LOCK.md`). Every page redesign must follow these tokens and never deviate.

---

## 1. Color Tokens (`app/globals.css`)

| Role | Token | Hex / Value | Usage & Contrast Rules |
|---|---|---|---|
| **Paper (Light BG)** | `--color-paper` | `#ffffff` | Primary light sections, alternating with Stage |
| **Panel (Quiet Surface)** | `--color-panel` | `#f5f5f7` | Soft neutral cards & collapsible panels on white |
| **Panel 2** | `--color-panel-2` | `#ececf0` | Subtle hover / secondary surfaces |
| **Stage / Ink (Dark BG & Primary Text)** | `--color-stage` / `--color-ink` | `#0d0d1e` | Dark cinematic sections, primary text on white |
| **Stage 2 (Raised Dark Card)** | `--color-stage-2` | `#17172b` | Elevated cards & media frames on dark stage |
| **Ink 2 (Body on Light)** | `--color-ink-2` | `#3a3840` | High-contrast body copy on light (`> 10:1`) |
| **Muted / Faint** | `--color-muted` / `--color-faint` | `#55535b` / `#6b6872` | Secondary captions & eyebrows on white (`>= 5.3:1`) |
| **On-Stage Text** | `--color-on-stage` | `#f5f5f7` | Primary text on `#0d0d1e` (`> 16:1`) |
| **On-Stage Muted** | `--color-on-stage-muted` | `#a9a9bc` | Secondary copy on `#0d0d1e` (`8.3:1`) and `#17172b` (`7.6:1`) |
| **Lemon (Primary CTA & Dark Accent)** | `--color-lemon` | `#fff259` | Homepage & case study primary CTA fill (with `#0d0d1e` text), dark eyebrows, dark script accent |
| **Pink (Display Accent)** | `--color-pink` | `#ff3fac` | Script accent words in large display H1/H2 (`6.0:1` on dark; large display only on white) |
| **Pink Ink (AA Small Text)** | `--color-pink-ink` | `#c2127e` | Small pink eyebrows, links, focus outlines on white (`5.7:1`) |
| **Sky Blue (Secondary Hero Script)** | `#60a5f5` | `#60a5f5` | Optional second script accent word in dark heroes with hand-drawn SVG underline |
| **Hairlines** | `--color-line` / `--color-line-2` / `--color-line-3` | `#e8e8ee` / `#dcdce4` / `#c4c4cf` | Borders on light; `rgb(255 255 255 / 0.12–0.20)` on dark |

> **Rule:** Case studies and service pages override `--color-yellow: var(--color-lemon)` on their root wrapper so every CTA and accent uses the homepage's signature lemon `#fff259` (never mixing `#ffc42f` and `#fff259` on the same page).

---

## 2. Typography (`app/layout.tsx` & `app/globals.css`)

Self-hosted via `next/font/google` with `display: "optional"` (zero CLS font swaps):

- **Display / Headings / Buttons:** `DM Sans` (`--font-display`, weights 700 / 900)
- **Body Copy:** `Roboto` (`--font-sans`, weights 400 / 500)
- **Handwritten Script Accent:** `Pacifico` (`--font-serif`, weight 400, never italicized, `line-height: 1.25`, `padding-bottom: 0.06em` to protect descenders)

### Fluid Type Scale
- **Hero H1 (Dark Stage):** `clamp(52px, min(calc(27px + 6.9vw), calc(16.1vh - 39px)), 108px)` (homepage) or `clamp(48px, 6.2vw, 96px)` (case study hero), `font-weight: 900`, `line-height: 1.04–1.08`, `letter-spacing: -0.03em`. Always pairs crisp white `DM Sans` with **one** handwritten `Pacifico` accent word (pink `#ff3fac`, lemon `#fff259`, or sky `#60a5f5` with `.draw-on` underline).
- **Section H2:** `clamp(34px, 3.8vw, 56px)`, `font-weight: 900`, `line-height: 1.04`, `letter-spacing: -0.035em`, with one `Pacifico` accent word (pink on light, lemon on dark).
- **Giant Proof Statement:** `clamp(42px, 5.4vw, 84px)` (`ProofBand` uses up to `92px`), `font-weight: 900`, `line-height: 1.02`, `letter-spacing: -0.035em`.
- **Giant Proof Numbers:** `clamp(38px, 4.4vw, 64px)`, `DM Sans 900`, `tabular-nums`, split by `2px solid #0d0d1e` rules (no boxed cards).
- **Eyebrow:** `DM Sans 700`, `14–15px`, uppercase or crisp sentence case (`text-pink-ink` on light, `text-[var(--color-lemon)]` on dark).
- **Body Copy:** `18–20px`, `line-height: 1.6`, `max-width: 65ch`. Never timid 14px grey body paragraphs.

> **CSS Gotcha:** `app/globals.css` defines unlayered `main h2 { font-size: clamp(32px, 3.4vw, 47px); }`. Never use `<h2>` for small eyebrows or card labels — use `<p>` or apply `!text-[...]` when overriding.

---

## 3. Layout, Grid & Rhythm

- **Primary Container (`WRAP`):** `mx-auto max-w-[1200px] px-4 sm:px-8`
- **Wide Cinema Container:** `mx-auto max-w-[1360px] px-4 sm:px-8` (for full-bleed cinema frames & galleries)
- **Section Vertical Padding:** `py-16 lg:py-24` (or `lg:py-28` for hero/feature acts)
- **Radii:** Media frames `rounded-[20px]` to `rounded-[28px]`; elevated cards `rounded-[24px]`; full panels `rounded-[32px]`; CTAs & chips `rounded-full`.
- **Rhythm Rule:** Alternate dark (`#0d0d1e` `.stage`) and light (`#ffffff` / `#f5f5f7`), wide media and focused typography, dense proof and airy breathing room. Never stack three visually identical sections in a row.
- **Stage Glow:** At most one radial glow per dark stage (`stage-glow` with `--gx` / `--gy`), no heavy drop shadows on dark surfaces — use `1px–1.5px` crisp hairlines (`border-white/15`).

---

## 4. Interactive & Motion Standards

This is an animation studio; motion must feel crafted, physical, and 60fps:
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (snappy settle, zero bounce) and `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`.
- **Durations:** Micro-interactions `200–350ms`; scroll reveals `500–700ms` with `70–90ms` stagger; SVG `.draw-on` underline `900ms`.
- **GPU-Only Properties:** Animate `transform` and `opacity` only. Never animate layout properties (`width`, `height`, `top`, `left`).
- **Reduced Motion:** Every animated component checks `prefers-reduced-motion: reduce` (CSS `motion-reduce:` and JS `matchMedia`) and renders immediately visible and static with zero layout shift.
- **Zero LCP/CLS Penalty:** Above-the-fold hero text & poster paint immediately (`opacity: 1` SSR); scroll reveals apply only below the fold; video previews load lazily after interaction/visibility (`preload="none"`).

---

## 5. Existing Reusable Components

| Component | Path | Role |
|---|---|---|
| `Header` | `components/Header.tsx` | Floating white pill navbar that smoothly collapses on scroll |
| `Footer` | `components/Footer.tsx` | Dark stage footer with collapsible SEO locations & quick estimate card |
| `Hero` / `LivingWall` / `ReelButton` | `components/home/` | Drifting work wall + modal YouTube reel player |
| `ProofBand` + `ClientLogos` | `components/home/ProofBand.tsx`, `components/ClientLogos.tsx` | Giant statement + 2px-divided stat row + continuous logo marquee |
| `WorkRows` | `components/home/WorkRows.tsx` | Dark 3-column cinematic work showcase with click-to-play video |
| `RevealHeading` | `components/RevealHeading.tsx` | Word-by-word brightening H2 with Pacifico accent |
| `YouTubeFacade` | `components/YouTubeFacade.tsx` | Zero-JS-overhead click-to-play YouTube embed with crisp poster |
| `PreviewVideo` | `components/PreviewVideo.tsx` | Viewport-managed muted preview MP4 player (max 2 active) |
| `EstimateButton` | `components/EstimateQuiz.tsx` | Opens interactive 24h price quiz modal |
| `SlimClosing` + `QuotePanel` | `components/portfolio/SlimClosing.tsx`, `components/QuotePanel.tsx` | Dark stage closing CTA + embedded quote form & Calendly |
| `StickyCta` | `components/StickyCta.tsx` | Mobile sticky bottom pill CTA |

---

## 6. Documented Extensions for Awwwards Case Study System

New reusable components created under `components/case-study/` strictly following the tokens above:

1. **`Reveal.tsx`** — Scroll-triggered entrance (`opacity` + `translateY(20px)` -> `0`, `600ms`, `cubic-bezier(0.22, 1, 0.36, 1)`) with configurable delay/stagger; SSR-safe and instant under `prefers-reduced-motion`.
2. **`HeroVideoStage.tsx`** — Full-width 16:9 dark cinema player with high-priority poster, subtle hover play-ring magnetic scale, ambient stage glow, click-to-play YouTube (`youtube-nocookie`) or local MP4 playback, plus a "Watch the film" trigger connected to the hero outline CTA button.
3. **`ParallaxArt.tsx`** — Scroll-linked subtle vertical parallax (`transform: translate3d(0, Y, 0)` via rAF, clamped `±24px`, disabled on touch/reduced-motion) for character cutouts & key art.
4. **`LightboxGallery.tsx`** — Full-bleed production art gallery (character sheets, storyboards, painted backgrounds) with hover zoom + `"Inspect full art"` cursor badge and an accessible full-screen keyboard lightbox (`Esc`, `←`, `→`, caption bar, counter, focus return).
5. **`HoverWorkCards.tsx`** — Related case studies rendered as large rounded hover-play video cards (muted `.mp4` preview plays on hover/focus with smooth opacity crossfade over WebP poster, fallback to scale zoom if no preview).
6. **`SeoDeepDive.tsx`** — In-DOM collapsible studio accordion (`<details>`) preserving 100% of WordPress SEO copy, `<h2>`/`<h3>` headings, internal/external links, and keyword tags in SSR HTML while keeping the visible page concise, scannable, and under ~80 words per visible section.
7. **Project-Specific Story Devices (`components/case-study/stories/`):**
   - `BeeBotStory.tsx`: Interactive **6-Session Treasure Island Adventure Map** (animated dotted voyage path + clickable session islands `01 Set Sail` -> `06 Design a Flag`) paired with an interactive **Session 1 Story Beat Scrubber** (`01 Opening` -> `05 Activity Introduction`).
   - Subsequent case studies will each receive their own dedicated Story device (e.g., BitBrawl animatic-vs-final interactive compare scrubber, Enter Tech 8-episode interactive career reel switcher, Larry N' Leonard character turnaround & cast explorer, Bitzer AG & Homes by WestBay 8-scene visual storyboard rail).
