import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchiveFilter, type ArchiveItem } from "@/components/ArchiveFilter";
import { EditorialBlogCard } from "@/components/post/BlogBlocks";
import { BrandFallbackThumb, categoryMetaFor } from "@/components/post/BlogHeroMedia";
import type { Doc } from "@/lib/content";
import { readMinutes } from "@/lib/render";
import { PreFooterCta } from "@/components/PreFooterCta";
import labels from "@/content/archive-labels.json";

const LEGACY_LOGO = "/wp-content/uploads/2020/06/Magicmotionstudiologo.png";

function bucketOf(doc: Doc): ArchiveItem["bucket"] {
  const s = `${doc.path} ${doc.h1} ${(doc.categories ?? []).join(" ")}`.toLowerCase();
  if (/cost|pric|budget|source-files|how-long/.test(s)) return "pricing";
  if (/healthcare|medical|patient|afib/.test(s)) return "healthcare";
  if (/saas|product-demo|onboarding|cybersecurity/.test(s)) return "saas";
  if (/educational|training|elearning/.test(s)) return "education";
  if (/anime|manga|vtuber|sakuga/.test(s)) return "anime";
  return "guides";
}

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

// Category archives that exist live and sit in /sitemap.xml; the blog index links them so they are not orphans.
const TOPICS = [
  { label: "Anime articles", href: "/category/anime/" },
  { label: "Explainer video articles", href: "/category/explainer/" },
];

export function ArchiveList({ title, posts, topics = false }: { title: string; posts: Doc[]; topics?: boolean }) {
  // Prefer the 2027 flagship cost guide or newest post as the Featured Hero on the main index
  const featured =
    posts.find((p) => p.path === "/how-much-does-an-explainer-video-really-cost-in-2026/") ?? posts[0];
  const restPosts = featured ? posts.filter((p) => p.path !== featured.path) : posts;
  const featuredCat = featured ? categoryMetaFor(featured) : null;
  const featuredImg =
    featured?.featuredImage && featured.featuredImage.src !== LEGACY_LOGO ? featured.featuredImage : null;

  const items: ArchiveItem[] = restPosts.map((p) => {
    const labelTitle = (labels as Record<string, string>)[p.path] ?? p.h1 ?? p.title;
    return {
      path: p.path,
      bucket: bucketOf(p),
      searchText: `${labelTitle} ${p.h1} ${p.seo.description} ${categoryMetaFor(p).label}`.toLowerCase(),
      node: <EditorialBlogCard doc={p} as="h2" titleOverride={labelTitle} />,
    };
  });

  return (
    <>
      <header className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-14 pt-[128px] text-white [--gx:50%] [--gy:0%] lg:pb-20 lg:pt-[144px]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <div className="mx-auto max-w-[820px] text-center">
            <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.08] px-4 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
              Studio Journal · {posts.length} Articles
            </p>
            <h1
              className="mx-auto mt-4 max-w-[20ch] [text-wrap:balance] font-[family-name:var(--font-display)] font-black leading-[1.06] tracking-[-0.035em] text-white"
              style={{ fontSize: "clamp(38px, 4.8vw, 64px)" }}
            >
              {title}
            </h1>
            <p className="mx-auto mt-4 max-w-[60ch] text-[18px] leading-relaxed text-white/80">
              Practical studio guides on explainer videos, healthcare &amp; SaaS animation, training series, and real 2027 pricing benchmarks.
            </p>
            <nav aria-label="Animation services" className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {[
                { label: "Explainer video services", href: "/explainer-video-production/" },
                { label: "Explainer video pricing", href: "/explainer-video-pricing/" },
                { label: "2D animation studio", href: "/2d-animation-studio/" },
                { label: "Anime animation studio", href: "/anime-animation-studio/" },
                // Research page, on the blog index only (owner 2026-12-26).
                ...(topics ? [{ label: "Price Index 2027", href: "/explainer-video-price-index-2027/" }] : []),
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex min-h-10 max-md:min-h-11 items-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
                >
                  {l.label} <span aria-hidden className="ml-1.5">→</span>
                </Link>
              ))}
            </nav>
            {topics && (
              <nav aria-label="Blog topics" className="mt-3 flex flex-wrap items-center justify-center gap-2">
                <span className="text-[13px] font-medium text-white/60">Browse by topic:</span>
                {TOPICS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="inline-flex min-h-10 max-md:min-h-11 items-center rounded-full border border-white/15 bg-white/[0.06] px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
                  >
                    {l.label} <span aria-hidden className="ml-1.5">→</span>
                  </Link>
                ))}
              </nav>
            )}
          </div>

          {/* Featured Post Hero Card */}
          {featured && featuredCat && (
            <Link
              href={featured.path}
              className="group mt-10 grid overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.06] backdrop-blur-sm transition hover:border-[var(--color-lemon)]/60 lg:mt-12 lg:grid-cols-[1.15fr_1fr]"
            >
              <span className="relative block aspect-video w-full overflow-hidden bg-[#0a0a18] lg:aspect-auto lg:min-h-[320px]">
                {featuredImg ? (
                  <Image
                    src={featuredImg.src}
                    alt={featuredImg.alt || featured.h1}
                    fill
                    priority
                    sizes="(min-width: 1024px) 680px, 94vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                ) : (
                  <BrandFallbackThumb category={featuredCat} title={featured.h1} />
                )}
              </span>
              <span className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <span className="flex flex-wrap items-center gap-2 text-[12px] text-white/70">
                  <span className="rounded-full bg-[var(--color-lemon)] px-3 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.08em] text-ink">
                    Featured Guide
                  </span>
                  <span className="rounded-full border border-white/20 px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.06em] text-white">
                    {featuredCat.label}
                  </span>
                  <span aria-hidden>·</span>
                  <span>{readMinutes(featured)} min read</span>
                  {featured.date && (
                    <>
                      <span aria-hidden>·</span>
                      <time dateTime={featured.date}>{fmtDate(featured.date)}</time>
                    </>
                  )}
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-display)] !text-[clamp(24px,2.4vw,32px)] !font-black !leading-[1.18] !tracking-[-0.02em] text-white group-hover:text-[var(--color-lemon)]">
                  {(labels as Record<string, string>)[featured.path] ?? featured.h1 ?? featured.title}
                </h2>
                <span className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-white/80">
                  {featured.seo.description}
                </span>
                <span className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition group-hover:brightness-95">
                  Read featured guide <ArrowRight className="size-4" />
                </span>
              </span>
            </Link>
          )}
        </div>
      </header>

      <div className="bg-panel">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-8 lg:py-16">
          <ArchiveFilter items={items} />
        </div>
      </div>

      <PreFooterCta />
    </>
  );
}
