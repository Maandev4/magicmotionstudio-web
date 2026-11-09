import Link from "next/link";
import type { Doc } from "@/lib/content";
import { BlogCard } from "@/components/home/BlogCard";
import { relatedDocs } from "@/lib/related";

export function RelatedBlock({ doc }: { doc: Doc }) {
  const isPost = doc.type === "post";
  // Posts lost the old multi-card related grid, so a quiet text row keeps internal links at live levels.
  const all = relatedDocs(doc, isPost ? 18 : 4);
  const docs = all.slice(0, 4);
  const more = all.slice(4);
  if (!docs.length) return null;
  return (
    <section aria-label="Related" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
      <h2 className="text-[clamp(26px,2.6vw,36px)] font-semibold tracking-[-0.03em]">{isPost ? "Related guides" : "Related services"}</h2>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {docs.map((d, i) => (
          <li key={d.path} className="min-w-0">
            {isPost ? (
              <BlogCard doc={d} index={i} />
            ) : (
              <Link href={d.path} className="group flex h-full flex-col rounded-[20px] border-2 border-line bg-white p-5 transition hover:border-[var(--color-lemon)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
                <h3 className="font-[family-name:var(--font-display)] !text-[20px] !font-bold !leading-[1.2] !tracking-[-0.015em] text-ink">{d.h1 || d.title}</h3>
                <span className="mt-2 line-clamp-3 text-[15px] leading-snug text-muted">{d.seo.description}</span>
                <span className="mt-auto pt-4 font-[family-name:var(--font-display)] font-bold text-ink underline-offset-4 group-hover:underline">
                  See service <span aria-hidden>→</span>
                </span>
              </Link>
            )}
          </li>
        ))}
      </ul>
      {more.length > 0 && (
        <ul className="mt-6 grid gap-x-6 text-[15px] sm:grid-cols-2 lg:grid-cols-3">
          {more.map((d) => (
            <li key={d.path}>
              <Link href={d.path} className="inline-flex min-h-11 items-center text-muted underline-offset-4 hover:text-ink hover:underline">
                {d.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
