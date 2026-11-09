import "server-only";
import archives from "@/content/archives.json";
import { allDocs, type Doc } from "@/lib/content";

type Archive = { seo: Doc["seo"]; h1: string };
const all = archives as unknown as Record<string, Archive>;

export const archivePaths = () => Object.keys(all);
export const getArchive = (path: string) => all[path];

const byDate = (cat?: string) =>
  [...allDocs().values()].filter((d) => d.type === "post" && (!cat || d.categories.includes(cat))).sort((a, b) => b.date.localeCompare(a.date));

/** Posts for page n, using the page count the live archive had. */
export function archivePosts(prefix: string, cat: string | undefined, n: number) {
  const pages = archivePaths().filter((p) => p.startsWith(prefix) && /\/page\/\d+\/$/.test(p)).length + 1;
  const posts = byDate(cat);
  const size = Math.ceil(posts.length / pages);
  return posts.slice((n - 1) * size, n * size);
}
