import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fillPrices } from "@/lib/pricing";
import { aiLaunch, isAiPath } from "@/lib/aiLaunch";
import { hasLiveConfig, isAuPage, planWordingDeep } from "@/lib/planWording";
import { labelAnimeRanges } from "@/lib/animeRange";
import { foundingDeep } from "@/lib/founding";

export type Section = {
  kind: string;
  heading?: string;
  eyebrow?: string;
  html: string;
  items?: { title?: string; html: string }[];
  faq?: { q: string; a: string }[];
  media?: { type: string; src: string; title?: string }[];
};
export type Doc = {
  path: string;
  type: "page" | "post";
  template: string;
  seo: { title: string; description: string; canonical: string; robots: string; og: Record<string, string> };
  /** Text for this page's related-service cards on other pages, when it must not follow the meta description (PR G: the protected /explainer-video-pricing/ card). */
  cardDescription?: string;
  schemaLive: unknown[];
  h1: string;
  h1Html: string;
  title: string;
  sections: Section[];
  date: string;
  modified: string;
  categories: string[];
  featuredImage?: { src: string; alt: string };
  heroMedia?: { type: "image" | "video"; src: string; poster?: string; alt?: string };
};

let cache: Map<string, Doc> | null = null;

/** Space before a <br> and between adjacent inline tags, so heading words never run together in textContent. */
export const headingSpace = (h: string) =>
  h.replace(/(?<!\s)(<br\s*\/?>)/g, " $1").replace(/(<\/(?:span|em|strong|b|i)>)(<(?:span|em|strong|b|i)\b)/g, "$1 $2");

/** All imported pages and posts, keyed by path (read once at build time). */
export function allDocs(): Map<string, Doc> {
  if (cache) return cache;
  cache = new Map();
  for (const dir of ["content/pages", "content/posts"]) {
    const abs = join(process.cwd(), dir);
    for (const f of readdirSync(abs)) {
      const raw = readFileSync(join(abs, f), "utf8");
      const d = JSON.parse(raw.includes("{{price.") ? fillPrices(raw) : raw) as Doc;
      if (!aiLaunch && isAiPath(d.path)) d.seo = { ...d.seo, robots: "noindex,nofollow" };
      cache.set(d.path, d);
    }
  }
  // Owner-approved page-scoped edits (content/edits.json): exact match, applied to copy and structured data, or with
  // "in": "head" to the head tags only (title, description, OG/Twitter), or "in": "schema" to the structured data only
  // (owner 2026-12-30, PR A2: schema-only year fixes). The build fails if an edit stops matching.
  type Edit = { find: string; replace: string; in?: "head" | "h1" | "schema" };
  const edits = JSON.parse(fillPrices(readFileSync(join(process.cwd(), "content/edits.json"), "utf8"))) as Record<string, Edit[] | string>;
  for (const [path, list] of Object.entries(edits)) {
    if (typeof list === "string") continue;
    const d = cache.get(path);
    if (!d) throw new Error(`content/edits.json: no page ${path}`);
    const hits = new Set<string>();
    const run = (es: Edit[]) => (s: string) =>
      es.reduce((acc, e) => {
        if (!acc.includes(e.find)) return acc;
        hits.add(e.find);
        return acc.split(e.find).join(e.replace);
      }, s);
    const walk = (f: (s: string) => string) => (n: unknown): unknown =>
      typeof n === "string" ? f(n) : Array.isArray(n) ? n.map(walk(f)) : n && typeof n === "object" ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, walk(f)(v)])) : n;
    const head = run(list.filter((e) => e.in === "head"));
    const body = run(list.filter((e) => !e.in));
    const schema = run(list.filter((e) => !e.in || e.in === "schema"));
    // "in": "h1" rewrites the page H1 (owner SEO pass 2026-12-01).
    const h1 = run(list.filter((e) => e.in === "h1"));
    cache.set(path, { ...d, h1: list.some((e) => e.in === "h1") ? h1(d.h1Html).replace(/<[^>]+>/g, "") : d.h1, h1Html: h1(d.h1Html), seo: walk(head)(d.seo) as Doc["seo"], sections: d.sections.map((x) => ({ ...x, html: body(x.html) })), schemaLive: walk(schema)(d.schemaLive) as unknown[] });
    const stale = list.filter((e) => !hits.has(e.find));
    if (stale.length) throw new Error(`content/edits.json ${path}: edits no longer match: ${stale.map((e) => e.find.slice(0, 60)).join(" | ")}`);
  }
  // One plan description everywhere (lib/planWording.ts), after the page edits; AU and AI pages keep their own plans.
  for (const [path, d] of cache) if (!isAuPage(path) && !isAiPath(path)) cache.set(path, planWordingDeep(d, !hasLiveConfig(path)) as Doc);
  // One founding year (lib/founding.ts), after the page-scoped edits so their finds still match the live copy.
  for (const [path, d] of cache) cache.set(path, foundingDeep(d) as Doc);
  // Anime and VTuber guides: label market ranges so they are never read as our explainer prices (lib/animeRange.ts).
  for (const [path, d] of cache) cache.set(path, labelAnimeRanges(d));
  // Headings keep a space where a <br> or two adjacent spans split words: "explainer<br>videos" reads as
  // "explainervideos" in textContent (what crawlers index). Visual output is unchanged (owner 2026-12-03).
  const spaced = (html: string) => html.replace(/<(h[1-3])\b[^>]*>[\s\S]*?<\/\1>/g, headingSpace);
  for (const [path, d] of cache) {
    const h1Html = spaced(`<h1>${d.h1Html}</h1>`).slice(4, -5);
    cache.set(path, { ...d, h1Html, sections: d.sections.map((x) => ({ ...x, html: spaced(x.html) })) });
  }
  // Social descriptions (owner 2026-12-30, PR A2): on the pages listed in content/social-descriptions.json the OG and
  // Twitter descriptions repeat the page's own meta description instead of a scraped page excerpt ("Updated <date>,
  // read time"), and so does any structured-data description that is that same excerpt.
  const social = JSON.parse(readFileSync(join(process.cwd(), "content/social-descriptions.json"), "utf8")) as { paths: string[] };
  const scraped = (t: string) => /\bUpdated\b/.test(t.replace(/&[a-z0-9#]+;/gi, " ").slice(0, 100));
  for (const path of social.paths) {
    const d = cache.get(path);
    if (!d) throw new Error(`content/social-descriptions.json: no page ${path}`);
    const meta = d.seo.description;
    const fix = (n: unknown, key?: string): unknown =>
      typeof n === "string"
        ? key === "description" && scraped(n) ? meta : n
        : Array.isArray(n) ? n.map((x) => fix(x)) : n && typeof n === "object" ? Object.fromEntries(Object.entries(n).map(([k, v]) => [k, fix(v, k)])) : n;
    const og = { ...d.seo.og, "og:description": meta, "twitter:description": meta };
    cache.set(path, { ...d, seo: { ...d.seo, og }, schemaLive: fix(d.schemaLive) as unknown[] });
  }
  return cache;
}

export const getDoc = (path: string) => allDocs().get(path);
