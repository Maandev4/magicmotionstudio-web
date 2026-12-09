import "server-only";
import archives from "@/content/archives.json";
import { allDocs, type Doc } from "@/lib/content";

type Archive = { seo: Doc["seo"]; h1: string };
const all = archives as unknown as Record<string, Archive>;

export const archivePaths = () => Object.keys(all);
export const getArchive = (path: string) => all[path];

const byDate = (cat?: string) =>
  [...allDocs().values()].filter((d) => d.type === "post" && (!cat || d.categories.includes(cat))).sort((a, b) => b.date.localeCompare(a.date));

/**
 * The posts live listed on /blogs/ page 1, in live's order (owner 2026-11-23). The live index opened with a curated set
 * before the date-ordered rest, so page 1 reproduces it: these first, in this order, then everything else by date.
 */
function pinnedFirst(prefix: string, cat: string | undefined) {
  const posts = byDate(cat);
  if (prefix !== "/blogs/" || cat) return posts;
  const index = allDocs().get("/blogs/");
  if (!index) return posts;
  const html = index.sections.map((s) => s.html).join(" ");
  const order = [...new Set([...html.matchAll(/href="(\/[a-z0-9-]+\/)"/g)].map((m) => m[1]))];
  const pinned = order.flatMap((path) => posts.filter((p) => p.path === path));
  return [...pinned, ...posts.filter((p) => !pinned.includes(p))];
}

/** Posts for page n, using the page count the live archive had. */
export function archivePosts(prefix: string, cat: string | undefined, n: number) {
  const posts = pinnedFirst(prefix, cat);
  // Live's /blogs/ listed every post on page 1, in this order, so page 1 reproduces it (owner 2026-11-23).
  if (prefix === "/blogs/" && !cat && n === 1) return posts;
  const pages = archivePaths().filter((p) => p.startsWith(prefix) && /\/page\/\d+\/$/.test(p)).length + 1;
  const size = Math.ceil(posts.length / pages);
  return posts.slice((n - 1) * size, n * size);
}
