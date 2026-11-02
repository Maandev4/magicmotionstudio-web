import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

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
  schemaLive: unknown[];
  h1: string;
  h1Html: string;
  title: string;
  sections: Section[];
  date: string;
  modified: string;
  categories: string[];
  featuredImage?: { src: string; alt: string };
};

let cache: Map<string, Doc> | null = null;

/** All imported pages and posts, keyed by path (read once at build time). */
export function allDocs(): Map<string, Doc> {
  if (cache) return cache;
  cache = new Map();
  for (const dir of ["content/pages", "content/posts"]) {
    const abs = join(process.cwd(), dir);
    for (const f of readdirSync(abs)) {
      const d = JSON.parse(readFileSync(join(abs, f), "utf8")) as Doc;
      cache.set(d.path, d);
    }
  }
  return cache;
}

export const getDoc = (path: string) => allDocs().get(path);
