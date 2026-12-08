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

export function ArchiveList({ title, posts }: { title: string; posts: Doc[] }) {
  const items: ArchiveItem[] = posts.map((p, i) => ({
    path: p.path,
    bucket: bucketOf(p),
    node: <BlogCard doc={p} index={i} as="h2" title={(labels as Record<string, string>)[p.path] ?? p.h1 ?? p.title} />,
  }));
  return (
    <>
      <header className="relative isolate -mt-[84px] bg-ink pb-14 pt-[128px] text-white lg:pb-16">
        <div className="mx-auto max-w-[1200px] px-4 text-center sm:px-8">
          <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">Studio Journal</p>
          <h1 className="mx-auto mt-3 max-w-[18ch] font-[family-name:var(--font-display)] text-[clamp(36px,4.5vw,64px)] font-black leading-[1.04] tracking-[-0.035em] text-white">
            {title}
          </h1>
          <p className="mx-auto mt-4 max-w-[58ch] text-[18px] leading-relaxed text-white/75">
            Practical studio guides on explainer videos, anime production, pricing benchmarks, and scriptwriting.
          </p>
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
