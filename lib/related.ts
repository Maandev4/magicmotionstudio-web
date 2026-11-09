import "server-only";
import { allDocs, type Doc } from "@/lib/content";

const STOP = new Set("a an and the of in for to vs is it how what do does your you with are be why on by best video videos".split(" "));
const words = (d: Doc) => new Set(`${d.path} ${d.title}`.toLowerCase().match(/[a-z0-9]+/g)?.filter((w) => !STOP.has(w)) ?? []);

/** Most topically similar pages of the same kind, stable across builds. */
export function relatedDocs(doc: Doc, count = 4) {
  const isPost = doc.type === "post";
  const mine = words(doc);
  const pool = [...allDocs().values()].filter(
    (d) => d.path !== doc.path && !/noindex/i.test(d.seo.robots) && (isPost ? d.type === "post" : d.template === "service" || d.template === "location"),
  );
  return pool
    .map((d) => ({ d, score: [...words(d)].filter((w) => mine.has(w)).length + d.categories.filter((c) => c !== "uncategorized" && doc.categories.includes(c)).length * 0.5 }))
    .sort((a, b) => b.score - a.score || a.d.path.localeCompare(b.d.path))
    .slice(0, count)
    .map((x) => x.d);
}
