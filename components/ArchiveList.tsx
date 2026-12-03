import { BlogCard } from "@/components/home/BlogCard";
import type { Doc } from "@/lib/content";
import { PreFooterCta } from "@/components/PreFooterCta";
import labels from "@/content/archive-labels.json";

export function ArchiveList({ title, posts }: { title: string; posts: Doc[] }) {
  return (
    <>
      <div className="bg-panel">
        <div className="mx-auto max-w-[1200px] px-4 pb-16 pt-8 sm:px-8 lg:pb-20">
          <h1 className="text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">{title}</h1>
          {/* Same cards as the Related articles block (owner 2026-12-03). */}
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <li key={p.path}>
                <BlogCard doc={p} index={i} as="h2" title={(labels as Record<string, string>)[p.path] ?? p.h1 ?? p.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      <PreFooterCta />
    </>
  );
}
