import "server-only";
import { allDocs, type Doc } from "@/lib/content";
import { SITE_URL } from "@/lib/env";

const xml = (body: string) =>
  new Response(`<?xml version="1.0" encoding="UTF-8"?>\n${body}\n`, { headers: { "content-type": "application/xml; charset=utf-8" } });
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const indexable = () => [...allDocs().values()].filter((d) => !/noindex/i.test(d.seo.robots));
const latest = (docs: Doc[]) => docs.map((d) => d.modified).sort().at(-1);
const CATEGORY_SITEMAP = ["anime", "explainer"] as const;

export function urlset(type?: Doc["type"]) {
  const docs = indexable().filter((d) => !type || d.type === type);
  const rows = docs.map((d) => `  <url><loc>${esc(d.seo.canonical)}</loc><lastmod>${d.modified}</lastmod></url>`);
  // /sitemap.xml (submitted in Search Console) also lists the category archives, as on live; Rank Math's
  // post/page sitemaps do not. /category/uncategorized/ now redirects to /blogs/ (owner 2026-11-21) and is left out.
  if (!type)
    for (const cat of CATEGORY_SITEMAP)
      rows.push(`  <url><loc>${SITE_URL}/category/${cat}/</loc><lastmod>${latest(docs.filter((d) => d.type === "post" && d.categories.includes(cat)))}</lastmod></url>`);
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>`);
}

const LOCATIONS_MODIFIED = "2025-11-29T21:11:19+00:00";

export function localSitemap() {
  return xml(`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE_URL}/locations.kml</loc><lastmod>${LOCATIONS_MODIFIED}</lastmod></url>\n</urlset>`);
}

export function sitemapIndex() {
  const docs = indexable();
  const rows = (["post", "page"] as const).map(
    (t) => `  <sitemap><loc>${SITE_URL}/${t}-sitemap.xml</loc><lastmod>${latest(docs.filter((d) => d.type === t))}</lastmod></sitemap>`,
  );
  rows.push(`  <sitemap><loc>${SITE_URL}/local-sitemap.xml</loc><lastmod>${LOCATIONS_MODIFIED}</lastmod></sitemap>`);
  return xml(`<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</sitemapindex>`);
}
