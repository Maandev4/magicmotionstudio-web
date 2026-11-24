import Link from "next/link";
import { preload } from "react-dom";
import type { Doc } from "@/lib/content";
import { getDoc } from "@/lib/content";
import site from "@/content/site.json";
import { deferVideo, fixHeadingOrder, imgSet, liveHtml, optimisable, readMinutes, responsiveLive, ytFacade } from "@/lib/render";
import { blockPieces, covers, parseBlock, parseFaq } from "@/lib/liveSections";
import { faqChunkIndex, faqRemainder, postChunks } from "@/lib/postChunks";
import { enhanceProse } from "@/lib/postProse";
import { relatedDocs } from "@/lib/related";
import { ContentSection } from "@/components/service/sections/ContentSection";
import { FaqSection } from "@/components/service/sections/FaqSection";
import { RelatedServices } from "@/components/service/sections/RelatedSection";
import { SlimClosing } from "@/components/portfolio/SlimClosing";
import { QuoteRedirect } from "@/components/service/QuoteRedirect";
import { StickyCta } from "@/components/StickyCta";
import { WRAP, EYEBROW, H2_LIVE as H2 } from "@/components/service/sections/ui";

// Owner decision 2026-11-02: these posts keep their prices as labeled industry education, with an anime quote CTA.
const ANIME_PRICE_POSTS = ["/how-much-does-anime-animation-cost/", "/anime-animation-studio-pricing-breakdown/", "/vtuber-animation-cost/"];
const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const wordCount = (h: string) => h.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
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
 * (scripts/post-images.py), which meant a phone at device pixel ratio 2.625 pulled the 1080 file at 111 KiB and
 * /explainer-video-cost-australia/ took 4.9 s to its LCP. The same file now goes through Next's image route, which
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
const eagerFirst = (h: string) =>
  h.replace(/<img\b([^>]*)>/, (tag, attrs: string) => {
    const set = heroSrcSet(attrs);
    const clean = attrs.replace(/\s(loading|fetchpriority)="[^"]*"/g, "");
    // Raw HTML, not a React prop, so the query separators are escaped here.
    return `<img${clean} loading="eager" fetchpriority="high" decoding="async"${set ? ` srcset="${set.replace(/&/g, "&amp;")}" sizes="${HERO_SIZES}"` : ""}>`;
  });

/** The one related service a post points to (closing link), by topic. */
function serviceFor(path: string) {
  if (/anime|manga|vtuber|chibi|webtoon/.test(path)) return { href: "/anime-animation-studio/", label: "Anime animation studio", anime: true, category: "explainer" };
  if (/motion-graphics/.test(path)) return { href: "/motion-graphics-services/", label: "Motion graphics services", anime: false, category: "motion" };
  if (/3d/.test(path)) return { href: "/3d-animation/", label: "3D animation", anime: false, category: "explainer" };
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
  const chunks = postChunks(doc.sections.map((s) => s.html));
  // Preload the LCP image (the first image in the opening sections) with the same srcset the tag uses.
  const firstTag = chunks.slice(0, 2).join("").match(/<img\b[^>]*>/)?.[0];
  if (firstTag) {
    const src = firstTag.match(/\bsrc="([^"]+)"/)?.[1];
    // The unescaped srcset: React escapes a prop itself, and an "&amp;" inside the URL would preload a second,
    // different image instead of the one the tag uses.
    const set = heroSrcSet(firstTag);
    if (src) preload(src, { as: "image", fetchPriority: "high", ...(set ? { imageSrcSet: set, imageSizes: HERO_SIZES } : {}) });
  }
  const svc = serviceFor(doc.path);
  const serviceDoc = getDoc(svc.href);
  const priceEducation = ANIME_PRICE_POSTS.includes(doc.path);
  const faqAt = faqChunkIndex(chunks);
  // Only the first image on the page is made eager: the first of the opening two sections that has one.
  const firstImgAt = [0, 1].find((i) => /<img\b/.test(chunks[i] ?? "")) ?? -1;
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
    const b = parseBlock(h);
    // Structured: cards (short ones, not narrative H3 subsections), stats, tiles, steps, timelines or chip lists.
    const narrativeCards = b.cards.length > 0 && b.cards.reduce((n, c) => n + wordCount(c.bodyHtml.join(" ")), 0) / b.cards.length > 70;
    const structured = (b.cards.length >= 3 && !narrativeCards) || b.stats.length >= 3 || b.features.length >= 3 || !!b.steps || !!b.timeline || b.badges.length >= 3;
    // Images and embedded video stay where the live post puts them, so sections that carry them render as prose.
    const media = /<(img|iframe|video)\b/.test(h);
    if (structured && !media && b.head && covers(b.source, blockPieces(b))) return <ContentSection key={label} b={b} tone="white" label={label} />;
    return (
      // Below the first two sections, the browser skips layout until a section nears the viewport (long posts).
      <section key={label} data-block="live" data-live={label} className={`bg-white ${i > 1 ? "[content-visibility:auto] [contain-intrinsic-size:auto_900px]" : ""}`}>
        <div className={`${WRAP} py-8 lg:py-10`}>
          <div className="post-prose max-w-[780px]" dangerouslySetInnerHTML={{ __html: fixHeadingOrder(lazy(i === firstImgAt ? eagerFirst(enhanceProse(liveHtml(h))) : enhanceProse(liveHtml(h)))) }} />
        </div>
      </section>
    );
  });
  // Related reading: blog posts only (the city landing pages are WordPress posts too, but not reading).
  const related = relatedDocs(doc, 12).filter((d) => d.template === "post").slice(0, 4);
  return (
    <article className="contents" style={{ "--color-yellow": "var(--color-lemon)", "--color-star": "var(--color-lemon)" } as React.CSSProperties}>
      <section data-block="added" className="relative isolate -mt-[84px] overflow-hidden bg-ink pb-12 pt-[120px] text-white lg:pb-14">
        <div className={WRAP}>
          <nav aria-label="Breadcrumb" className="text-sm text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>{" "}
            <span aria-hidden>›</span>{" "}
            <Link href="/blogs/" className="hover:text-white">
              Blog
            </Link>{" "}
            <span aria-hidden>›</span> <span className="text-white/85">{doc.h1}</span>
          </nav>
          <p className={`${EYEBROW} mt-6 text-[var(--color-lemon)]`}>{doc.categories.filter((c) => c !== "uncategorized").join(" · ") || "Guide"}</p>
          <h1
            className="mt-3 max-w-[22ch] !text-[clamp(38px,4.4vw,62px)] !leading-[1.05] text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]"
            dangerouslySetInnerHTML={{ __html: doc.h1Html }}
          />
          <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-[15px] text-white/70">
            <span>By Magic Motion Studio</span>
            <span aria-hidden>·</span>
            <time dateTime={doc.date}>Published {fmt(doc.date)}</time>
            <span aria-hidden>·</span>
            <time dateTime={doc.modified}>Updated {fmt(doc.modified)}</time>
            <span aria-hidden>·</span>
            <span>{readMinutes(doc)} min read</span>
          </p>
          {priceEducation && (
            <p className="mt-6 max-w-[70ch] rounded-2xl bg-white/10 px-5 py-4 text-[15px] text-white/85">
              <strong className="text-white">Typical industry ranges.</strong> Figures on this page describe the wider animation market, not a Magic Motion Studio quote. For your project, get a custom anime quote.
            </p>
          )}
        </div>
      </section>
      {body}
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
          intro={svc.anime ? "Tell us your idea and runtime. We reply within 1 business day (US hours)." : "Explainer videos from $2,500. Fixed price, 3–4 week delivery."}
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
      <StickyCta href="#book" hideOn={["book"]} />
    </article>
  );
}
