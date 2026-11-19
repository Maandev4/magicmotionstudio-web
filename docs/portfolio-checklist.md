# Portfolio checklist (owner sign-off)

Prepared 2026-11-19. Nothing is built or copied yet. Desktop folders are read-only; approved files are copied into the repo only.

**Owner confirmed 2026-11-19: all work listed here was made by MMS.** That clears authorship. Two separate checks still apply per item:
client permission (NDA / white-label) and third-party look-alike characters.

**Built 2026-11-20 (batch 2):** A1–A7, B1–B12 and B14 are on the site; B6 (TG, low-res) and B13 (BITRAWL copy) skipped; C1–C9 held. C8 "Meme4" turned out to be the Dolan film and animatic, so it is published with Dolan.

**Owner decisions 2026-11-19:** B4 to B12 go up without client names. Dolan: publish (restore `/dolan-christmas-animation/`, remove its 301; still kept off hero, ads and OG images per the video manifest). Order: build after the 3 remaining explainer pages (fintech, corporate, real estate).

How to answer: change the `Proposed` column if you disagree, or just reply "approve all proposed".

Legend: **Publish** = portfolio grid + its case study if one exists. **Hold** = stays off the site. **Skip** = duplicate or not needed.

## A. Old-site case studies (URLs stay exactly the same)

| # | Project | URL | Extra footage found | Proposed |
|---|---|---|---|---|
| A1 | BitBrawl, game trailer | /bitbrawl/ | `portfoliomms/BitBrawl`: animatic 1:10, final 1:15, v2 1:11, trailer 1:11, retake 0:13, teaser 0:16, 2 small clips | Publish. Add "animatic vs final" process strip to the case study |
| A2 | Bee-Bot, kids coding series | /bee-bot-educational-animation/ | `portfoliomms/BeeBot`: session 1, 0:51 | Publish |
| A3 | Bitzer AG, explainer | /bitzer-ag-animated-explainer-video/ | none | Publish |
| A4 | INCO Academy / Enter Tech, IT careers series | /educational-animation-series/ | 8 clean episodes (see B1) | Publish, show all 8 episodes |
| A5 | Larry N' Leonard, comedy pilot | /larry-n-leonard-adult-animated-comedy-pilot/ | `portfoliomms/L&L`: 15 stills | Publish |
| A6 | Homes by WestBay, real estate | /homes-by-westbay-real-estate-explainer-video/ | none | Publish |
| A7 | Dolan, Christmas animation | /dolan-christmas-animation/ (now 301 to /2d-animation-studio/) | `portfoliomms/DOLAN`: animatic 0:19, final 0:19 | **Publish (owner 2026-11-19).** Restore the case study URL, drop the 301 |

## B. New footage

| # | Item | Files (all 1080p unless noted) | Proposed |
|---|---|---|---|
| B1 | Enter Tech episodes | Introduction 0:33, AI 0:46, Coding 0:43, Cybersecurity 0:46, Data Analytics 0:47, Game Design 0:43, Software Development 0:45, UX Design 0:45 | Publish all 8 on A4 + grid (Education). Skip `Intro With Watermark.mp4` (watermarked duplicate) |
| B2 | LLC Booster, SaaS launch | already in repo | Publish (SaaS / Explainer) |
| B3 | Hyper Episode 2 | already live, preview only | Publish (Anime) |
| B4 | Anime: "DOM", period fantasy short with subtitles | 9:46 | Publish (Anime). Full film on YouTube, 7 s loop on the grid |
| B5 | Anime: "TGP", historical crowd scene | 1:39, 1920x806 | Publish (Anime) |
| B6 | Anime: "TG", same project as TGP | 1:49, **640x268 only** | Skip unless you have the full-res master |
| B7 | Anime: "Timeline 1", violin scene with process breakdown (background painting etc.) | 1:37 | Publish (Anime, process). Also strong for the anime service pages |
| B8 | Anime: "Birth", burning city | 0:20 | Publish (Anime) |
| B9 | Anime: "CUS", girl and constellation | 0:31 | Publish (Anime) |
| B10 | Anime: "Kids", futuristic city | 2:02 | Publish (Anime) |
| B11 | Anime: "MAN", runner, dragonfly, silhouette | 0:56, 1920x804 | Publish (Anime) |
| B12 | Anime: "Cyber-Punk Media", neon city and club | 0:54 | Publish (Anime). Note: byte-identical to `PORT2/Videos/Anime Music REf.mp4`, which was marked "reference, do not publish" from its filename only. Your 2026-11-19 confirmation clears it |
| B13 | Moho `BITRAWL.mp4` | 0:13, 848x480 | Skip (lower-res copy of BitBrawl) |
| B14 | 3D clips from the old portfolio page (`videoplayback…`) | already in repo | Publish (3D) |

**Question for B4 to B12:** were any of these made for a client under NDA or white-label? If not, they go up without client names.

## C. Held items (currently off the site)

| # | Item | Why held | Proposed |
|---|---|---|---|
| C1 | Sweden Rock Festival | awaiting OK | Hold unless you say publish |
| C2 | Anime Style Ad | awaiting OK | Hold unless you say publish |
| C3 | 3D Character Animation Reel | awaiting OK | Hold unless you say publish |
| C4 | Zayd & Friends / Learning Roots promo | awaiting OK | Hold unless you say publish |
| C5 | Young Lyre animated series | awaiting OK; low client rating, no quote | Hold unless you say publish |
| C6 | SAAS4.mp4 | possible white-label (client permission, not authorship) | Hold |
| C7 | swordsman.mp4 | resembles Wei Wuxian (Mo Dao Zu Shi) | Hold |
| C8 | Meme4 animation / animatic | meme characters | Hold |
| C9 | Story-animation-Final | watermarked; needs clean master | Hold until master arrives |

## D. Later round (not in this build)

PORT/PORT2/PORT3 projects still marked ASK in `projects-src/INVENTORY.md`: Portal Masters (anime short), Augenklinik and Armorteria (healthcare explainers),
Par Johansson noir piece, long-form pilots, and others. Carolina Zambrano stays DNP (NDA). These need client-name and results answers before they become case studies.

## What happens after sign-off

1. Copy approved files into the repo; make posters + 7 s muted preview loops (WebM/MP4); check every frame strip for watermarks.
2. You upload full videos to YouTube (I give you the list with titles and descriptions); the site uses YouTube facades.
3. Rebuild `/animation-portfolio/` (same URL and live text) as a filterable grid: Explainer, SaaS, Education, Anime, 2D, 3D, Gaming. Cards link to case studies.
4. Case studies get their extra footage. VideoObject schema + video sitemap. Parity, contrast and Lighthouse checks.
