import type { Doc } from "@/lib/content";
import { BlogCard } from "@/components/home/BlogCard";
import { POSTS } from "@/components/home/BlogFeature";
import { WRAP } from "@/components/service/sections/ui";

/** "Related articles" (locked, docs/DESIGN-LOCK.md row 11): the reference page's block, shared with live pages (owner 2026-12-02). */
export function RelatedArticles({ docs }: { docs: Doc[] }) {
  const teaser = (path: string) => POSTS.find((p) => p.path === path);
  return (
    <section className="bg-panel">
      <div className={`${WRAP} py-14 lg:py-16`}>
        {docs.length > 0 && (
          <div aria-labelledby="articles">
            <h2 id="articles" className="!text-[clamp(26px,2.6vw,36px)]">Related articles</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {docs.map((a, i) => (
                <li key={a.path} className="min-w-0">
                  <BlogCard doc={a} index={i} chip={teaser(a.path)?.chip} teaser={teaser(a.path)?.teaser} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
