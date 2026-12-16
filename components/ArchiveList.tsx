import Link from "next/link";
import { BlogCard } from "@/components/home/BlogCard";
import { ArchiveFilter, type ArchiveItem } from "@/components/ArchiveFilter";
import type { Doc } from "@/lib/content";
import { PreFooterCta } from "@/components/PreFooterCta";
import labels from "@/content/archive-labels.json";

function bucketOf(doc: Doc): ArchiveItem["bucket"] {
  const s = `${doc.path} ${doc.h1} ${(doc.categories ?? []).join(" ")}`.toLowerCase();
  if (/cost|pric|budget/.test(s)) return "pricing";
  if (/anime|manga|vtuber|sakuga/.test(s)) return "anime";
  if (/explainer|saas|script|pitch|demo/.test(s)) return "explainer";
  return "guides";
}

// Category archives that exist live and sit in /sitemap.xml; the blog index links them so they are not orphans
// (SEO_FIXES §7, 2026-12-10).
const TOPICS = [
  { label: "Anime articles", href: "/category/anime/" },
  { label: "Explainer video articles", href: "/category/explainer/" },
];

export function ArchiveList({ title, posts, topics = false }: { title: string; posts: Doc[]; topics?: boolean }) {
  const items: ArchiveItem[] = posts.map((p, i) => ({
    path: p.path,
    bucket: bucketOf(p),
    node: <BlogCard doc={p} index={i} as="h2" title={(labels as Record<string, string>)[p.path] ?? p.h1 ?? p.title} />,
  }));
  return (
    <>
      <header className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-16 pt-[134px] text-white [--gx:50%] [--gy:0%] lg:pb-20 lg:pt-[148px]">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-8">
          <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
            Studio Journal · {posts.length} Articles
          </p>
          <h1
            className="mx-auto mt-5 max-w-[18ch] font-[family-name:var(--font-display)] font-black leading-[1.04] tracking-[-0.035em] text-white"
            style={{ fontSize: "clamp(44px, 5.6vw, 76px)" }}
          >
            <span className="relative inline-block font-serif text-pink" style={{ lineHeight: "inherit" }}>
              {title}
              <svg
                aria-hidden
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                className="absolute -bottom-[0.06em] left-[2%] h-[0.18em] w-[96%] overflow-visible text-[#60a5f5]"
              >
                <path
                  d="M3 15 C 60 7, 120 19, 190 12 S 320 6, 397 13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                  className="draw-on"
                />
              </svg>
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[58ch] text-[19px] leading-relaxed text-white/80">
            Practical studio guides on explainer videos, anime production, pricing benchmarks, and scriptwriting.
          </p>
          <nav aria-label="Animation services" className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "Explainer video services", href: "/explainer-video-production/" },
              { label: "Explainer video pricing", href: "/explainer-video-pricing/" },
              { label: "2D animation studio", href: "/2d-animation-studio/" },
              { label: "Anime animation studio", href: "/anime-animation-studio/" },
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
      </header>
      <div className="bg-panel">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-8 lg:py-20">
          <ArchiveFilter items={items} />
        </div>
      </div>
      <PreFooterCta />
    </>
  );
}
