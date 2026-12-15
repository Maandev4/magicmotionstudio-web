import { pricing, usd as usdPrice } from "@/lib/pricing";
import { join } from "node:path";
import { preload } from "react-dom";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import site from "@/content/site.json";
import { deferVideo, fixHeadingOrder, imgSet, liveHtml, optimisable, readMinutes, responsiveLive, ytFacade } from "@/lib/render";
import { imageSize } from "@/lib/imageSize";
import { parseFaq } from "@/lib/liveSections";
import { faqChunkIndex, faqRemainder, postChunks } from "@/lib/postChunks";
import { enhanceProse } from "@/lib/postProse";
import { restoreSectionAnchors } from "@/lib/tocAnchors";
import { relatedDocs } from "@/lib/related";
import { VIDEO_BOX_POSTS, calloutFor } from "@/lib/linkClusters";
import { SwipeWatch } from "@/components/post/SwipeWatch";
import { VideoBox, withVideoBox } from "./VideoBox";
import { PostCallout } from "@/components/post/PostCallout";
import { FaqSection } from "@/components/service/sections/FaqSection";
import { RelatedServices } from "@/components/service/sections/RelatedSection";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { StickyCta } from "@/components/StickyCta";
import { TocSpy } from "@/components/post/TocSpy";
import { WRAP, H2_LIVE as H2 } from "@/components/service/sections/ui";

// Owner decision 2026-11-02: these posts keep their prices as labeled industry education, with an anime quote CTA.
const ANIME_PRICE_POSTS = ["/how-much-does-anime-animation-cost/", "/anime-animation-studio-pricing-breakdown/", "/vtuber-animation-cost/"];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
/** Below-the-fold media in live copy load lazily (same elements, same src/alt). */
const lazy = (h: string) =>
  // Also: live YouTube embeds become the no-JS facade, and the original uploads get a srcset for the 780px column.
  deferVideo(
    ytFacade(
      responsiveLive(
        h
          .replace(/<iframe(?![^>]*\bloading=)/g, '<iframe loading="lazy"')
          // Every image except the prioritised first one loads lazily (live copy marks many images loading="eager").
          .replace(/<img\b[^>]*>/g, (t) => (/fetchpriority="high"/.test(t) ? t : t.replace(/\sloading="[^"]*"/, "").replace("<img", '<img loading="lazy" decoding="async"').replace(/(decoding="async")([^>]*)\sdecoding="async"/, "$1$2"))),
      ),
    ),
  );
const HERO_SIZES = "(min-width: 860px) 780px, calc(100vw - 32px)";

/**
 * The post's first image is usually the LCP (the infographic under the hero), so it loads eagerly at high priority
 * with a srcset. Owner 2026-11-24: that srcset used to be the hand-made 640/1080 WebP pair in `public/blog-img/`
 * (made by the since-deleted scripts/post-images.py), which meant a phone at device pixel ratio 2.625 pulled the
 * 1080 file at 111 KiB and /explainer-video-cost-australia/ took 4.9 s to its LCP. The same file now goes through Next's image route, which
 * serves AVIF first (next.config.ts `formats`) at the width the column asks for, exactly as every other live image
 * on the site does. `src`, `alt`, `width`, `height` and `sizes` are untouched, so nothing about the layout moves and
 * `seo:parity` still reads the original path back out of `url=`.
 */
const heroSrcSet = (attrs: string) => {
  const src = attrs.match(/\bsrc="([^"]+)"/)?.[1] ?? "";
  // Every width, not the ones the tag's own `width` allows: that attribute is WordPress's display width (820 on the
  // Australian cost post), while the file behind it is a 2,560px `-scaled` original. Capping at it would hand a
  // high-density phone an 828px image where the old pair gave it 1080, which would show. The image route never
  // upscales past the source, so a width above it simply comes back at the source size.
  return optimisable(src) ? imgSet(src) : "";
};
/**
 * The hero's box, pinned to the shape of its own file (owner, 2026-11-24). The browser used to take the shape from
 * whichever srcset candidate arrived, and a candidate whose rounded aspect ratio differed by a thousandth moved every
 * line below it down by 1px.
 *
 * This is `aspect-ratio` rather than a `height` attribute because `.post-prose img` is `height: auto`, so the
 * attribute does not decide the rendered height: 24 of the 43 hero tags state a height that contradicts their own
 * file (live says 1200x500 for a 1200x800 image), and the browser already overrules those once the file is in. The
 * attribute only shapes the box *before* that, so for those 24 it reserves the wrong box and then corrects it.
 * `aspect-ratio` from the real dimensions reserves the right box for all 43 and keeps it there whatever loads, and it
 * matches the height the page renders today to within a fraction of a pixel. Live attributes are left untouched.
 */
const heroBox = (attrs: string) => {
  const src = attrs.match(/\bsrc="([^"]+)"/)?.[1] ?? "";
  const real = src.startsWith("/") ? imageSize(join(process.cwd(), "public", src)) : null;
  if (!real?.width || !real.height) return { style: "", width: "" };
  return {
    style: `aspect-ratio:${real.width}/${real.height}`,
    // 25 of the 43 hero tags state no width either, and `.post-prose img` is `max-width: 100%` with no width of its
    // own, so the used width was the *intrinsic* width of whichever candidate loaded, and the browser derives that
    // from the candidate's srcset descriptor. On /what-software-do-anime-studios-use/ that meant 780px of column at
    // device pixel ratio 1 and 533px at 2 or more: the picture shrank by a third on exactly the screens that should
    // show it best. The file's own width, capped by `max-width: 100%`, is the width the column already renders at
    // ratio 1, so this fixes the dense screens to match and leaves ratio 1 alone.
    width: /\bwidth="\d+"/.test(attrs) ? "" : ` width="${real.width}"`,
  };
};
const eagerFirst = (h: string) =>
  h.replace(/<img\b([^>]*)>/, (tag, attrs: string) => {
    const set = heroSrcSet(attrs);
    const box = heroBox(attrs);
    // The live tag may already carry a style attribute; this is added to it, never over it.
    const clean = attrs
      .replace(/\s(loading|fetchpriority)="[^"]*"/g, "")
      .replace(/\sstyle="([^"]*)"/, box.style ? ` style="$1;${box.style}"` : ' style="$1"');
    const style = box.style && !/\sstyle="/.test(attrs) ? ` style="${box.style}"` : "";
    // Raw HTML, not a React prop, so the query separators are escaped here.
    return `<img${clean}${box.width}${style} loading="eager" fetchpriority="high" decoding="async"${set ? ` srcset="${set.replace(/&/g, "&amp;")}" sizes="${HERO_SIZES}"` : ""}>`;
  });

/** The one related service a post points to (closing link), by topic. */
function serviceFor(path: string) {
  if (/anime|manga|vtuber|chibi|webtoon/.test(path)) return { href: "/anime-animation-studio/", label: "Anime animation studio", anime: true, category: "explainer" };
  if (/motion-graphics/.test(path)) return { href: "/motion-graphics-services/", label: "Motion graphics studio", anime: false, category: "motion" };
  if (/3d/.test(path)) return { href: "/3d-animation/", label: "3D animation studio", anime: false, category: "explainer" };
  if (/2d|frame-by-frame|toon-boom|animation-styles/.test(path)) return { href: "/2d-animation-studio/", label: "2D animation studio", anime: false, category: "2d" };
  return { href: "/explainer-video-production/", label: "Explainer video production", anime: false, category: "explainer" };
}

/**
 * Blog post template (Phase 1 step 5, 2026-11-21): ink hero (breadcrumb, category, H1, author and dates), then every
 * live section, one per H2. Sections with cards, stats, tiles or lists render with the service-page section library;
 * narrative sections render as prose in the same type; any section the parsers cannot reproduce word for word renders
 * as prose (never dropped). FAQ accordions use the service FAQ design. Related posts, then one closing call to action.
 */
export function PostTemplate({ doc }: { doc: Doc }) {
  const chunks = restoreSectionAnchors(postChunks(doc.sections.map((s) => s.html)));
  // Preload the LCP image (the first image in the opening sections) with the same srcset the tag uses.
  const firstTag = chunks.slice(0, 2).join("").match(/<img\b[^>]*>/)?.[0];
  if (firstTag) {
    const src = firstTag.match(/\bsrc="([^"]+)"/)?.[1];
    // The unescaped srcset: React escapes a prop itself, and an "&amp;" inside the URL would preload a second,
    // different image instead of the one the tag uses.
    const set = heroSrcSet(firstTag);
    if (src) preload(src, { as: "image", fetchPriority: "high", ...(set ? { imageSrcSet: set, imageSizes: HERO_SIZES } : {}) });
  }
  // Hub-and-spoke (2026-12-11): posts with a clear commercial cluster point their sidebar and closing links at that
  // cluster's money page and get one mid-article callout (lib/linkClusters.ts). Other posts are unchanged.
  const callout = calloutFor(doc.path);
  const base = serviceFor(doc.path);
  const svc = callout ? { ...base, href: callout.service.href, label: callout.service.label } : base;
  const serviceDoc = getDoc(svc.href);
  const priceEducation = ANIME_PRICE_POSTS.includes(doc.path);
  const faqAt = faqChunkIndex(chunks);
  // Only the first image on the page is made eager: the first of the opening two sections that has one.
  const firstImgAt = [0, 1].find((i) => /<img\b/.test(chunks[i] ?? "")) ?? -1;
  // A post that keeps most of its text in one section has no section break near the first third: its video box goes inside.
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
        <div key={label} data-block="live" data-live={label}>
          <FaqSection
            eyebrow={f.head.eyebrow}
            heading={<h2 id="faq" className={`${H2} mt-3 !text-[40px] xl:!text-[56px] [&_span]:text-pink`} dangerouslySetInnerHTML={{ __html: f.head.h2Html }} />}
            introHtml={f.head.introHtml}
            top={f.items.slice(0, 5)}
            rest={f.items.slice(5)}
            card={(cls) => (
              <div className={`rounded-[20px] bg-ink p-7 text-white ${cls}`}>
                {f.head!.links.map((l) => (
                  <a key={l.href} href={l.href} className="font-[family-name:var(--font-display)] text-[20px] font-bold underline underline-offset-4 hover:text-[var(--color-lemon)]">
                    {l.text}
                  </a>
                ))}
                <a href={`mailto:${site.email}`} data-block="added" className="mt-2 block w-fit text-[17px] text-white/85 underline underline-offset-4 hover:text-white">
                  {site.email}
                </a>
              </div>
            )}
          />
          {(() => {
            const rest = faqRemainder(h);
            return rest ? (
              <div className={`${WRAP} pb-10`}>
                <div className="post-prose max-w-[780px]" dangerouslySetInnerHTML={{ __html: fixHeadingOrder(lazy(enhanceProse(liveHtml(rest)))) }} />
              </div>
            ) : null;
          })()}
        </div>
      );
    }
    // Posts read top to bottom (owner 2026-12-04: no side-by-side boxes in any blog): every section renders as article prose.
    return (
      // Below the first two sections, the browser skips layout until a section nears the viewport (long posts).
      <section key={label} data-block="live" data-live={label} className={`bg-white ${i > 1 ? "[content-visibility:auto] [contain-intrinsic-size:auto_900px]" : ""}`}>
        <div className={`${WRAP} ${/<h2\b/.test(h) ? "py-8 lg:py-10" : "py-2 lg:py-3"}`}>
          <div className="post-prose max-w-[780px]" dangerouslySetInnerHTML={{ __html: ((x: string) => (boxInside && i === longAt ? withVideoBox(x, longShare) : x))(fixHeadingOrder(lazy(i === firstImgAt ? eagerFirst(enhanceProse(liveHtml(h))) : enhanceProse(liveHtml(h))))) }} />
        </div>
      </section>
    );
  });
  // Topics list (owner 2026-12-03): one entry per section H2, left of the article (sticky on lg+), a dropdown on mobile.
  const plain = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#0?39;|&rsquo;/g, "'").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const toc = chunks
    .map((h, i) => ({ i, text: plain(h.match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? "") }))
    .filter((t) => t.text && t.i !== faqAt);
  const anchored = body.map((el, i) => (
    <div key={`a${i}`} id={`s-${i}`} className="scroll-mt-28">
      {el}
    </div>
  ));
  // Every section but the FAQ reads in the article column (some live posts put a guide after their FAQ, e.g. the
  // New York company post's market guide); the FAQ closes the article, full width (owner 2026-12-04).
  const main: React.ReactNode[] = anchored.filter((_, i) => i !== faqAt);
  const box = VIDEO_BOX_POSTS.has(doc.path);
  if ((callout || box) && main.length > 2) {
    // About a third of the way into the reading text (by words, not sections), never first or last. When a post has both
    // the light video box and the service callout, the box takes the third and the callout moves to about two thirds.
    const lens = chunks.filter((_, i) => i !== faqAt).map((h) => plain(h).length);
    const total = lens.reduce((x, y) => x + y, 0);
    const spot = (share: number) => {
      let acc = 0;
      return Math.min(Math.max(lens.findIndex((l) => (acc += l) >= total * share) + 1, 1), main.length - 1);
    };
    const third = spot(0.3);
    if (callout) main.splice(box ? Math.max(spot(0.62), Math.min(third + 1, main.length - 1)) : third, 0, <PostCallout key="callout" c={callout} />);
    if (box && !boxInside) main.splice(third, 0, <aside key="video-box" data-block="added" aria-label="Animated video for your business" className="py-4 lg:py-6"><VideoBox /></aside>);
  }
  const after = faqAt < 0 ? [] : [anchored[faqAt]];
  const tocList = (
    <ol className="flex flex-col gap-1">
      {toc.map((t, n) => (
        <li key={t.i}>
          <a href={`#s-${t.i}`} className="group flex min-h-10 max-md:min-h-11 max-md:items-center gap-3 rounded-[12px] px-3 py-2 text-[15px] leading-snug text-ink-2 transition hover:bg-panel hover:text-ink aria-[current=location]:bg-[rgb(255_242_89/0.35)] aria-[current=location]:font-semibold aria-[current=location]:text-ink">
            <span className="w-5 shrink-0 font-[family-name:var(--font-display)] text-[13px] font-bold tabular-nums text-pink-ink">{String(n + 1).padStart(2, "0")}</span>
            <span>{t.text}</span>
          </a>
        </li>
      ))}
    </ol>
  );
  // Related reading: blog posts only (the city landing pages are WordPress posts too, but not reading).
  // Same-cluster posts first (lib/linkClusters.ts), then the usual topical matches.
  const clusterDocs = (callout?.related ?? []).flatMap((p) => getDoc(p) ?? []).filter((d) => d.template === "post");
  const related = [...clusterDocs.slice(0, 2), ...relatedDocs(doc, 12).filter((d) => d.template === "post")].filter((d, i, all) => all.findIndex((x) => x.path === d.path) === i).slice(0, 4);
  return (
    <article className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <section data-block="added" className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-14 pt-[134px] text-center text-white [--gx:50%] [--gy:0%] lg:pb-20 lg:pt-[148px]">
        <div className={WRAP}>
          <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
            {doc.template === "location" ? "Animation Studio Guide" : "Magic Motion Studio · Editorial"}
          </p>
          <h1
            className="mx-auto mt-5 max-w-[22ch] !text-[clamp(36px,4.4vw,60px)] !leading-[1.06] text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]"
            dangerouslySetInnerHTML={{ __html: doc.h1Html }}
          />
          <p className="mt-6 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[15px] text-white/70">
            <span>By Magic Motion Studio</span>
            <span aria-hidden>·</span>
            <time dateTime={doc.date}>Published {fmt(doc.date)}</time>
            <span aria-hidden>·</span>
            <time dateTime={doc.modified}>Updated {fmt(doc.modified)}</time>
            <span aria-hidden>·</span>
            <span>{readMinutes(doc)} min read</span>
          </p>
          {priceEducation && (
            <p className="mx-auto mt-6 max-w-[70ch] rounded-2xl bg-white/10 px-5 py-4 text-[15px] text-white/85">
              <strong className="text-white">Typical industry ranges.</strong> Figures on this page describe the wider animation market, not a Magic Motion Studio quote. For your project, get a custom anime quote.
            </p>
          )}
        </div>
      </section>
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
        {toc.length > 1 && (
          <aside aria-label="On this page" className="pt-8 lg:pt-12">
            <details className="rounded-[20px] border-2 border-line bg-white p-2 lg:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between px-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink [&::-webkit-details-marker]:hidden">
                On this page <span aria-hidden>▾</span>
              </summary>
              <div className="pb-2 pt-1">{tocList}</div>
            </details>
            <div className="sticky top-28 hidden flex-col gap-4 lg:flex">
              <div className="max-h-[calc(100vh-19rem)] overflow-y-auto rounded-[20px] border-2 border-line bg-white p-3">
                <p className="px-3 pb-2 pt-1 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] text-ink-2">On this page</p>
                {tocList}
              </div>
              <div data-block="added" className="rounded-[20px] bg-[#0d0d1e] p-5 text-white">
                <p className="font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
                  Magic Motion Studio
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-display)] text-[18px] font-black leading-snug text-white">
                  {svc.anime ? "Need a custom anime film?" : svc.href === "/3d-animation/" ? "Need a 3D animation?" : "Need an animated video?"}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/75">
                  {svc.anime
                    ? "Frame-by-frame anime trailers, PVs & pilots. Fixed quote in 24h."
                    : svc.href === "/3d-animation/"
                      ? "3D product demos, character reels & visualization. Custom quote in 24h."
                      : `Explainers from ${usdPrice(pricing.categories.find((c) => c.id === "explainer")!.starter)}. Delivered in about 3–4 weeks. ★ 4.9 Google.`}
                </p>
                <a
                  href="#book"
                  className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[var(--color-lemon)] px-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95"
                >
                  Get a price in 24h →
                </a>
                <a
                  href={svc.href}
                  className="mt-2 inline-flex min-h-10 w-full items-center justify-center rounded-full border border-white/20 px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-white/90 transition hover:border-white hover:text-white"
                >
                  {svc.label} →
                </a>
              </div>
            </div>
          </aside>
        )}
        {/* Article column: the section library's own wrap padding is dropped inside it. */}
        <div className={`post-col min-w-0 [&_section>div]:!px-0 ${toc.length > 1 ? "" : "lg:col-span-2"}`}>{main}</div>
      </div>
      {after}
      {toc.length > 1 && <TocSpy ids={toc.map((t) => `s-${t.i}`)} />}
      <RelatedServices docs={related} heading="Related reading" cta="Read the guide" />
      <div className="mt-16">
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
          intro={svc.anime ? "Tell us your idea and runtime. We reply within 1 business day (US hours)." : `Explainer videos from ${usdPrice(pricing.categories.find((c) => c.id === "explainer")!.starter)}. Fixed price, about 3–4 weeks.`}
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
      {/* One call to action on posts (brief, step 5): every "Get a price" goes to the closing form; no quiz dialog. */}
      <QuoteRedirect />
      <SwipeWatch />
      <StickyCta href="#book" hideOn={["book"]} />
    </article>
  );
}
