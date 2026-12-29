import { join } from "node:path";
import { preload } from "react-dom";
import Link from "next/link";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import site from "@/content/site.json";
import { startingPriceFor } from "@/lib/pricing";
import { deferVideo, fixHeadingOrder, imgSet, liveHtml, optimisable, readMinutes, responsiveLive, ytFacade } from "@/lib/render";
import { imageSize } from "@/lib/imageSize";
import { parseFaq } from "@/lib/liveSections";
import { faqChunkIndex, faqRemainder, postChunks } from "@/lib/postChunks";
import { enhanceProse, splitVideoExampleCards } from "@/lib/postProse";
import { restoreSectionAnchors } from "@/lib/tocAnchors";
import { relatedDocs } from "@/lib/related";
import { VIDEO_BOX_POSTS, calloutFor } from "@/lib/linkClusters";
import { SwipeWatch } from "@/components/post/SwipeWatch";
import { ReadingProgress } from "@/components/post/ReadingProgress";
import { ShareRail } from "@/components/post/ShareRail";
import { BlogHeroMedia, categoryMetaFor } from "@/components/post/BlogHeroMedia";
import { VideoExampleGrid } from "@/components/post/VideoExampleGrid";
import { AuthorBioCard, EditorialBlogCard, InlineBlogCta } from "@/components/post/BlogBlocks";
import { VideoBox, withVideoBox } from "./VideoBox";
import { PostCallout } from "@/components/post/PostCallout";
import { FaqSection } from "@/components/service/sections/FaqSection";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { StickyCta } from "@/components/StickyCta";
import { TocSpy } from "@/components/post/TocSpy";
import { WRAP, H2_LIVE as H2 } from "@/components/service/sections/ui";

// Owner decision 2026-11-02: these posts keep their prices as labeled industry education, with an anime quote CTA.
/** Market-range banner; the two anime cost guides now show only our own starting prices (owner 2026-12-29). */
const ANIME_PRICE_POSTS = ["/vtuber-animation-cost/"];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Below-the-fold media in live copy load lazily (same elements, same src/alt). */
const lazy = (h: string) =>
  deferVideo(
    ytFacade(
      responsiveLive(
        h
          .replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"')
          .replace(/<img\b[^>]*>/g, (t) =>
            /fetchpriority="high"/.test(t)
              ? t
              : t
                  .replace(/\sloading="[^"]*"/, "")
                  .replace("<img", '<img loading="lazy" decoding="async"')
                  .replace(/(decoding="async")([^>]*)\sdecoding="async"/, "$1$2"),
          ),
      ),
    ),
  );

const HERO_SIZES = "(min-width: 1024px) 860px, calc(100vw - 32px)";

const heroSrcSet = (attrs: string) => {
  const src = attrs.match(/\bsrc="([^"]+)"/)?.[1] ?? "";
  return optimisable(src) ? imgSet(src) : "";
};

const heroBox = (attrs: string) => {
  const src = attrs.match(/\bsrc="([^"]+)"/)?.[1] ?? "";
  const real = src.startsWith("/") ? imageSize(join(process.cwd(), "public", src)) : null;
  if (!real?.width || !real.height) return { style: "", width: "" };
  return {
    style: `aspect-ratio:${real.width}/${real.height}`,
    width: /\bwidth="\d+"/.test(attrs) ? "" : ` width="${real.width}"`,
  };
};

const eagerFirst = (h: string) =>
  h.replace(/<img\b([^>]*)>/, (_tag, attrs: string) => {
    const set = heroSrcSet(attrs);
    const box = heroBox(attrs);
    const clean = attrs
      .replace(/\s(loading|fetchpriority)="[^"]*"/g, "")
      .replace(/\sstyle="([^"]*)"/, box.style ? ` style="$1;${box.style}"` : ' style="$1"');
    const style = box.style && !/\sstyle="/.test(attrs) ? ` style="${box.style}"` : "";
    return `<img${clean}${box.width}${style} loading="eager" fetchpriority="high" decoding="async"${set ? ` srcset="${set.replace(/&/g, "&amp;")}" sizes="${HERO_SIZES}"` : ""}>`;
  });

/** The one related service a post points to (sidebar & closing link), by topic. */
function serviceFor(path: string) {
  if (/anime|manga|vtuber|chibi|webtoon/.test(path)) return { href: "/anime-animation-studio/", label: "Anime animation studio", anime: true, category: "explainer" };
  if (/healthcare|medical|patient|afib|clinical/.test(path)) return { href: "/healthcare-explainer-video/", label: "Healthcare video production", anime: false, category: "explainer" };
  if (/educational|training|elearning/.test(path)) return { href: "/educational-video-production/", label: "Educational video production", anime: false, category: "motion" };
  if (/product-demo/.test(path)) return { href: "/product-demo-video-production/", label: "Product demo video production", anime: false, category: "motion" };
  if (/saas|onboarding/.test(path)) return { href: "/saas-explainer-video/", label: "SaaS explainer videos", anime: false, category: "motion" };
  if (/motion-graphics/.test(path)) return { href: "/motion-graphics-services/", label: "Motion graphics studio", anime: false, category: "motion" };
  if (/3d/.test(path)) return { href: "/3d-animation/", label: "3D animation studio", anime: false, category: "explainer" };
  if (/2d|frame-by-frame|toon-boom|animation-styles/.test(path)) return { href: "/2d-animation-studio/", label: "2D animation studio", anime: false, category: "2d" };
  return { href: "/explainer-video-production/", label: "Explainer video production", anime: false, category: "explainer" };
}

/**
 * Shared editorial blog post template used by ALL existing and future blog posts.
 * Features: reading progress bar, compact balanced hero + optional heroMedia / branded fallback,
 * author + Google 4.9 trust row, wide 3-column desktop reading layout (sticky left share rail,
 * generous readable content column with wide-table & 2-col video-card support, sticky right TOC + CTA),
 * keyboard-accessible FAQ accordion, author bio card, 3-card related reading grid, and SlimClosing.
 */
export function PostTemplate({ doc }: { doc: Doc }) {
  const chunks = restoreSectionAnchors(postChunks(doc.sections.map((s) => s.html)));
  const firstTag = chunks.slice(0, 2).join("").match(/<img\b[^>]*>/)?.[0];
  if (firstTag) {
    const src = firstTag.match(/\bsrc="([^"]+)"/)?.[1];
    const set = heroSrcSet(firstTag);
    if (src) preload(src, { as: "image", fetchPriority: "high", ...(set ? { imageSrcSet: set, imageSizes: HERO_SIZES } : {}) });
  }

  const callout = calloutFor(doc.path);
  const base = serviceFor(doc.path);
  const svc = callout ? { ...base, href: callout.service.href, label: callout.service.label } : base;
  const serviceDoc = getDoc(svc.href);
  const startPrice = startingPriceFor(svc.category);
  const catMeta = categoryMetaFor(doc);
  const priceEducation = ANIME_PRICE_POSTS.includes(doc.path);
  const faqAt = faqChunkIndex(chunks);
  const firstImgAt = [0, 1].find((i) => /<img\b/.test(chunks[i] ?? "")) ?? -1;

  // Strip forced <br> tags inside H1 so headings wrap naturally with text-wrap: balance (preserving exact words).
  const cleanH1Html = (doc.h1Html || doc.h1).replace(/\s*<br\s*\/?>\s*/gi, " ");

  const textLen = chunks.map((h) => h.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").length);
  const textTotal = textLen.reduce((x, y, i) => x + (i === faqAt ? 0 : y), 0);
  const longAt = VIDEO_BOX_POSTS.has(doc.path) ? textLen.findIndex((l, i) => i !== faqAt && l > textTotal * 0.45) : -1;
  const longShare = longAt < 0 ? 0 : (textTotal * 0.33 - textLen.slice(0, longAt).reduce((x, y) => x + y, 0)) / textLen[longAt];
  const boxInside = longAt >= 0 && longShare > 0.05 && longShare < 0.95;

  const body = chunks.map((h, i) => {
    const label = `p${i}`;
    const f = parseFaq(h);
    if (i === faqAt && f.head) {
      return (
        <div key={label} data-block="live" data-live={label} className="border-t border-line/70">
          <FaqSection
            eyebrow={f.head.eyebrow || "Frequently Asked Questions"}
            heading={<h2 id="faq" className={`${H2} mt-3 !text-[34px] xl:!text-[46px] [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: f.head.h2Html }} />}
            introHtml={f.head.introHtml}
            top={f.items.slice(0, 6)}
            rest={f.items.slice(6)}
            card={(cls) => (
              <div className={`rounded-[22px] bg-[#0d0d1e] p-7 text-white ${cls}`}>
                {f.head!.links.map((l) => (
                  <a key={l.href} href={l.href} className="font-[family-name:var(--font-display)] text-[19px] font-bold underline underline-offset-4 hover:text-[var(--color-lemon)]">
                    {l.text}
                  </a>
                ))}
                <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">Have a specific question?</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-white/75">Send your brief and get a fixed-price scope within one business day.</p>
                <a
                  href={`mailto:${site.email}`}
                  data-block="added"
                  className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-[var(--color-lemon)] underline underline-offset-4 hover:text-white"
                >
                  {site.email}
                </a>
              </div>
            )}
          />
          {(() => {
            const rest = faqRemainder(h);
            return rest ? (
              <div className={`${WRAP} pb-10`}>
                <div className="post-prose max-w-[820px]" dangerouslySetInnerHTML={{ __html: fixHeadingOrder(lazy(enhanceProse(liveHtml(rest)))) }} />
              </div>
            ) : null;
          })()}
        </div>
      );
    }

    const enhanced = enhanceProse(liveHtml(h));
    const segments = splitVideoExampleCards(enhanced);
    const hasVideos = segments.some((s) => s.kind === "videos");

    return (
      <section key={label} data-block="live" data-live={label} className={`bg-white ${i > 1 && !hasVideos ? "[content-visibility:auto] [contain-intrinsic-size:auto_760px]" : ""}`}>
        <div className={/<h2\b/.test(h) ? "py-5 lg:py-7" : "py-2 lg:py-3"}>
          {segments.map((seg, sIdx) =>
            seg.kind === "videos" ? (
              <VideoExampleGrid key={`${label}-v-${sIdx}`} items={seg.items} />
            ) : (
              <div
                key={`${label}-h-${sIdx}`}
                className="post-prose"
                dangerouslySetInnerHTML={{
                  __html: ((x: string) => (boxInside && i === longAt && sIdx === 0 ? withVideoBox(x, longShare, svc.category) : x))(
                    fixHeadingOrder(lazy(i === firstImgAt && sIdx === 0 ? eagerFirst(seg.html) : seg.html)),
                  ),
                }}
              />
            ),
          )}
        </div>
      </section>
    );
  });

  const plain = (h: string) =>
    h
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#0?39;|&rsquo;/g, "'")
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const toc = chunks
    .map((h, i) => ({ i, text: plain(h.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "") }))
    .filter((t) => t.text && t.i !== faqAt);

  const anchored = body.map((el, i) => (
    <div key={`a${i}`} id={`s-${i}`} className="scroll-mt-28">
      {el}
    </div>
  ));

  const main: React.ReactNode[] = anchored.filter((_, i) => i !== faqAt);
  const box = VIDEO_BOX_POSTS.has(doc.path);
  if (main.length > 2) {
    const lens = chunks.filter((_, i) => i !== faqAt).map((h) => plain(h).length);
    const total = lens.reduce((x, y) => x + y, 0);
    const spot = (share: number) => {
      let acc = 0;
      return Math.min(Math.max(lens.findIndex((l) => (acc += l) >= total * share) + 1, 1), main.length - 1);
    };
    const third = spot(0.35);
    if (callout) {
      main.splice(box ? Math.max(spot(0.65), Math.min(third + 1, main.length - 1)) : third, 0, <PostCallout key="callout" c={callout} />);
    } else if (!box) {
      main.splice(
        third,
        0,
        <InlineBlogCta
          key="inline-cta"
          category={svc.category}
          anime={svc.anime}
          headline={svc.anime ? "Planning a custom anime project?" : "Want a custom animated video for your team?"}
        />,
      );
    }
    if (box && !boxInside) {
      main.splice(
        third,
        0,
        <aside key="video-box" data-block="added" aria-label="Animated video for your business" className="py-5 lg:py-7">
          <VideoBox category={svc.category} />
        </aside>,
      );
    }
  }

  const after = faqAt < 0 ? [] : [anchored[faqAt]];

  const tocList = (
    <ol className="flex flex-col gap-0.5">
      {toc.map((t, n) => (
        <li key={t.i}>
          <a
            href={`#s-${t.i}`}
            className="group flex min-h-10 max-md:min-h-11 items-start gap-2.5 rounded-[10px] px-3 py-2 text-[14px] leading-snug text-ink-2 transition hover:bg-panel hover:text-ink aria-[current=location]:bg-[rgb(255_242_89/0.35)] aria-[current=location]:font-bold aria-[current=location]:text-ink"
          >
            <span className="mt-0.5 w-5 shrink-0 font-[family-name:var(--font-display)] text-[12px] font-bold tabular-nums text-pink-ink">
              {String(n + 1).padStart(2, "0")}
            </span>
            <span>{t.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  // Related articles: 3 clean editorial cards (same-cluster posts first, then topical matches).
  const clusterDocs = (callout?.related ?? []).flatMap((p) => getDoc(p) ?? []).filter((d) => d.template === "post");
  const related = [...clusterDocs.slice(0, 2), ...relatedDocs(doc, 12).filter((d) => d.template === "post")]
    .filter((d, i, all) => all.findIndex((x) => x.path === d.path) === i)
    .slice(0, 3);

  const canonicalUrl = doc.seo.canonical || `https://magicmotionstudio.com${doc.path}`;

  return (
    <article className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <ReadingProgress />

      {/* Editorial Hero */}
      <section
        data-block="added"
        className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-12 pt-[124px] text-white [--gx:50%] [--gy:0%] lg:pb-16 lg:pt-[140px]"
      >
        <div className="mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="mx-auto max-w-[920px] text-center">
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center justify-center gap-2 text-[13px] font-medium text-white/60">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span aria-hidden>/</span>
              <Link href="/blogs/" className="hover:text-white">
                Blog
              </Link>
              <span aria-hidden>/</span>
              <span className="text-white/85">{catMeta.label}</span>
            </nav>

            <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.08] px-3.5 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
              {doc.template === "location" ? "City Studio Guide" : catMeta.label}
            </p>

            <h1
              className="mx-auto mt-4 max-w-[22ch] [text-wrap:balance] font-[family-name:var(--font-display)] !text-[clamp(2.1rem,3.6vw,3.35rem)] !font-black !leading-[1.1] !tracking-[-0.03em] text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]"
              dangerouslySetInnerHTML={{ __html: cleanH1Html }}
            />

            {/* Author + Dates + Read Time + Trust Badge */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-[14px] text-white/75">
              <div className="flex items-center gap-2.5 text-left">
                <span
                  aria-hidden="true"
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[13px] font-black text-ink"
                >
                  UM
                </span>
                <div className="leading-tight">
                  <span className="block font-[family-name:var(--font-display)] text-[14px] font-bold text-white">Usman Masood</span>
                  <span className="block text-[12px] text-white/65">Founder, Magic Motion Studio</span>
                </div>
              </div>

              <span aria-hidden className="hidden h-5 w-px bg-white/15 sm:inline-block" />

              <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[13.5px] text-white/75">
                <time dateTime={doc.date}>Published {fmt(doc.date)}</time>
                {doc.modified && doc.modified !== doc.date && (
                  <>
                    <span aria-hidden>·</span>
                    <time dateTime={doc.modified}>Updated {fmt(doc.modified)}</time>
                  </>
                )}
                <span aria-hidden>·</span>
                <span className="font-semibold text-white">{readMinutes(doc)} min read</span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1 text-[12.5px] font-semibold text-white">
                <span aria-hidden className="text-[var(--color-lemon)]">★</span> 4.9 from 100+ Google reviews
              </span>
            </div>

            {priceEducation && (
              <p className="mx-auto mt-6 max-w-[70ch] rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-[14.5px] text-white/90">
                <strong className="text-white">Typical industry ranges.</strong> Figures on this page describe the wider animation market, not a Magic Motion Studio quote. For your project, get a custom anime quote.
              </p>
            )}
          </div>

          <BlogHeroMedia doc={doc} category={catMeta} />
        </div>
      </section>

      {/* Wider 3-Column Reading Canvas (Left Sticky Share | Wide Article Column | Right Sticky TOC + CTA) */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1380px] px-4 pt-8 sm:px-8 lg:pt-12">
          {/* Mobile collapsible "On this page" dropdown */}
          {toc.length > 1 && (
            <aside aria-label="On this page" className="mb-6 lg:hidden">
              <details className="rounded-[18px] border border-line bg-panel/60 p-2">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <span>On this page ({toc.length})</span>
                  <span aria-hidden className="text-pink-ink">▾</span>
                </summary>
                <div className="pb-2 pt-1">{tocList}</div>
              </details>
            </aside>
          )}

          <div
            className={
              toc.length > 1
                ? "lg:grid lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 xl:grid-cols-[52px_minmax(0,1fr)_292px] xl:gap-12"
                : "xl:grid xl:grid-cols-[52px_minmax(0,1fr)] xl:gap-12"
            }
          >
            {/* Left Sticky Share Gutter (xl+) */}
            <div className="hidden xl:block">
              <ShareRail url={canonicalUrl} title={doc.h1 || doc.title} />
            </div>

            {/* Wide Readable Main Column */}
            <div className="post-col min-w-0">
              {main}

              {/* Inline Share Strip (below xl) */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 xl:hidden">
                <span className="font-[family-name:var(--font-display)] text-[14px] font-bold text-ink">Share this guide</span>
                <ShareRail url={canonicalUrl} title={doc.h1 || doc.title} horizontal />
              </div>

              <AuthorBioCard />
            </div>

            {/* Right Sticky Sidebar: TOC with Progress + High-Contrast CTA Card */}
            {toc.length > 1 && (
              <aside aria-label="On this page" className="hidden lg:block">
                <div className="sticky top-28 flex flex-col gap-5">
                  <div className="rounded-[20px] border border-line bg-white p-4 shadow-[0_6px_24px_rgb(13_13_30/0.04)]">
                    <div className="flex items-center justify-between px-2 pb-2.5">
                      <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-ink">
                        On this page
                      </p>
                      <span data-toc-counter className="font-[family-name:var(--font-display)] text-[12px] font-bold tabular-nums text-muted">
                        1 / {toc.length}
                      </span>
                    </div>
                    <div className="mx-2 mb-3 h-1 overflow-hidden rounded-full bg-panel">
                      <div
                        data-toc-progress
                        className="h-full w-0 rounded-full bg-pink-ink transition-[width] duration-150 motion-reduce:transition-none"
                      />
                    </div>
                    <div className="max-h-[calc(100vh-26rem)] overflow-y-auto pr-1">{tocList}</div>
                  </div>

                  <div data-block="added" className="rounded-[22px] bg-[#0d0d1e] p-5 text-white shadow-[0_18px_40px_rgb(13_13_30/0.2)]">
                    <p className="font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                      Magic Motion Studio
                    </p>
                    <p className="mt-1.5 font-[family-name:var(--font-display)] text-[19px] font-black leading-snug text-white">
                      {svc.anime ? "Need a custom anime film?" : svc.href === "/3d-animation/" ? "Need a 3D animation?" : "Get a price in 24h"}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                      {svc.anime
                        ? "Frame-by-frame anime trailers, PVs & pilots. Fixed quote in 24h."
                        : svc.href === "/3d-animation/"
                          ? "3D product demos, character reels & visualization. Custom quote in 24h."
                          : `${startPrice.summaryLine} ★ 4.9 Google.`}
                    </p>
                    <a
                      href="#book"
                      className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]"
                    >
                      Get a price in 24h →
                    </a>
                    <Link
                      href={svc.href}
                      className="mt-2 inline-flex min-h-11 w-full items-center justify-center rounded-full border border-white/20 px-4 text-center font-[family-name:var(--font-display)] text-[13px] font-bold text-white/90 transition hover:border-white hover:text-white"
                    >
                      {svc.label} →
                    </Link>
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>

      {/* Full-Width Accessible FAQ Accordion */}
      <div className="mt-14">{after}</div>

      {toc.length > 1 && <TocSpy ids={toc.map((t) => `s-${t.i}`)} />}

      {/* 3-Card Related Articles Grid */}
      {related.length > 0 && (
        <section aria-labelledby="related-articles-h" className="border-t border-line bg-panel/60 py-14 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-pink-ink">
                  Keep reading
                </p>
                <h2 id="related-articles-h" className="mt-1.5 font-[family-name:var(--font-display)] !text-[clamp(26px,2.8vw,38px)] !font-black !leading-tight text-ink">
                  Related articles
                </h2>
              </div>
              <Link
                href="/blogs/"
                className="inline-flex min-h-11 items-center font-[family-name:var(--font-display)] text-[15px] font-bold text-ink underline decoration-2 underline-offset-4 hover:text-pink-ink"
              >
                View all articles →
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.path} className="min-w-0">
                  <EditorialBlogCard doc={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Existing Quote Form + Calendly Section */}
      <div className="mt-12">
        <SlimClosing
          heading={
            svc.anime ? (
              <>
                Get a custom <span>anime quote.</span>
              </>
            ) : (
              <>
                Get your price <span>in 24 hours.</span>
              </>
            )
          }
          intro={
            svc.anime
              ? "Tell us your idea and runtime. We reply within 1 business day (US hours)."
              : `${startPrice.summaryLine} Reply within 1 business day.`
          }
          after={
            serviceDoc && (
              <p className="mt-4 text-[17px] text-white/80">
                Related service:{" "}
                <a href={svc.href} className="font-semibold text-[var(--color-lemon)] underline underline-offset-4">
                  {svc.label}
                </a>
              </p>
            )
          }
          needs={["Explainer", "Anime", "2D animation", "Not sure"]}
          preselect={svc.anime ? "Anime" : "Explainer"}
        />
      </div>

      <QuoteRedirect />
      <SwipeWatch />
      <StickyCta href="#book" hideOn={["book"]} />
    </article>
  );
}
