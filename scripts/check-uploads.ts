/**
 * Upload parity: every /wp-content/uploads/... URL our own pages reference must return 200 from the site itself,
 * with no WordPress origin behind it. After the domain switch there is no WordPress, so a 404 here is a broken
 * image on the new site and a dead URL for Google Images and any external link.
 * /blog-img/ is covered the same way, plus every file that is in public/blog-img/ whether a page still references it
 * or not: the blog hero srcsets moved to Next's image route on 2026-11-24 and those URLs must keep returning 200.
 * Usage: tsx scripts/check-uploads.ts http://localhost:3100 [/path/ …]   (no paths = every URL in /sitemap.xml)
 * Exits non-zero if any referenced upload URL does not return 200.
 */
import { readdirSync } from "node:fs";
import * as cheerio from "cheerio";

const [base, ...given] = process.argv.slice(2);
const auth = process.env.BASIC_AUTH ? { authorization: "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") } : undefined;
const get = async (p: string) => await (await fetch(base + p, { headers: auth })).text();

const UP = /^\/(wp-content\/uploads|blog-img)\//;
/** The raw upload path behind a URL: a direct path, or the `url=` of a Next image-route URL. */
const uploadPath = (raw: string): string | undefined => {
  const u = raw.trim().replace(/&amp;/g, "&");
  if (!u.startsWith("/")) return;
  if (u.startsWith("/_next/image")) {
    const inner = new URLSearchParams(u.split("?")[1] ?? "").get("url") ?? "";
    return UP.test(inner) ? inner : undefined;
  }
  return UP.test(u) ? u.split("?")[0] : undefined;
};

(async () => {
  const paths = given.length ? given : [...(await get("/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  // upload path -> the pages that reference it
  const refs = new Map<string, string[]>();
  const note = (raw: string | undefined, page: string) => {
    const p = raw && uploadPath(raw);
    if (!p) return;
    const seen = refs.get(p) ?? [];
    if (!seen.includes(page)) seen.push(page);
    refs.set(p, seen);
  };

  for (const page of paths) {
    const html = await get(page);
    const $ = cheerio.load(html);
    $("img, source, video, audio, track, embed, iframe").each((_, e) => {
      const el = $(e);
      note(el.attr("src"), page);
      note(el.attr("poster"), page);
      for (const a of ["srcset", "data-srcset"]) (el.attr(a) ?? "").split(",").forEach((c) => note(c.trim().split(/\s+/)[0], page));
    });
    $("a[href], link[href]").each((_, e) => note($(e).attr("href"), page));
    $('meta[content]').each((_, e) => note($(e).attr("content"), page));
    // Structured data and any inline reference the markup carries (schema image fields, CSS url()).
    for (const m of html.matchAll(/\/wp-content\/uploads\/[A-Za-z0-9._/%+-]+/g)) note(m[0], page);
  }

  // Files that no page references any more, but whose URLs are still out there.
  let orphans = 0;
  try {
    for (const f of readdirSync("public/blog-img")) {
      const p = `/blog-img/${f}`;
      if (refs.has(p)) continue;
      refs.set(p, ["(unreferenced file in public/blog-img)"]);
      orphans++;
    }
  } catch {
    // no such directory: nothing to keep alive
  }

  const failing: string[] = [];
  for (const [p, pages] of [...refs].sort()) {
    const r = await fetch(base + encodeURI(p), { headers: auth, redirect: "manual" });
    if (r.status !== 200) failing.push(`${r.status} ${p}  <- ${pages.slice(0, 3).join(", ")}${pages.length > 3 ? ` +${pages.length - 3} more` : ""}`);
  }
  for (const line of failing) console.log(line);
  console.log(`upload parity: ${paths.length} pages, ${refs.size - orphans} referenced upload URLs + ${orphans} unreferenced files in public/blog-img, ${failing.length} not returning 200`);
  if (failing.length) process.exitCode = 1;
})();
