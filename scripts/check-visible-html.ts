/**
 * Visible-HTML gate. Scans the built HTML in .next/server/app and fails (exit 1) when a raw
 * HTML tag shows up as visible text, e.g. `<a href="/x/">` rendered as words because a content
 * field with HTML was printed as plain text.
 * Allowed: the read-only embed code textareas on the price index and pricing pages.
 * Runs automatically after `next build` (npm "postbuild").
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next/server/app";
// Pages whose read-only <textarea> holds embed code on purpose (CopyBox, EmbedBox).
const EMBED_PAGES = new Set(["/explainer-video-price-index-2027/", "/explainer-video-pricing/"]);
// An escaped "<" (&lt; &#60; &#x3c;) followed by a tag name and a space, "/" or ">".
const RAW_TAG = /(?:&lt;|&#0*60;|&#x0*3c;)\/?[a-z][a-z0-9-]*(?=\s|\/|&gt;|&#0*62;|&#x0*3e;|>)/gi;

if (!existsSync(ROOT)) {
  console.error("check-visible-html: no build output, run next build first");
  process.exit(1);
}
const files: string[] = [];
const walk = (d: string) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
};
walk(ROOT);

const hits: [string, string][] = [];
for (const f of files) {
  const key = f.replace(ROOT, "").replace(/\.html$/, "/").replace(/\/index\/$/, "/");
  let html = readFileSync(f, "utf8")
    // Not visible: scripts (JSON-LD, RSC payload), styles, noscript fallbacks, comments.
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<noscript\b[\s\S]*?<\/noscript>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "");
  if (EMBED_PAGES.has(key)) html = html.replace(/<textarea\b[^>]*\breadonly\b[^>]*>[\s\S]*?<\/textarea>/gi, "");
  const text = html.replace(/<[^>]*>/g, "\n");
  for (const m of text.matchAll(RAW_TAG)) {
    const at = m.index ?? 0;
    hits.push([key, text.slice(Math.max(0, at - 40), at + 60).replace(/\s+/g, " ").trim()]);
  }
}
console.log(`visible-html check: ${files.length} pages scanned, ${hits.length} raw tag(s) shown as text`);
hits.slice(0, 40).forEach(([p, s]) => console.log(`  ${p}  "${s}"`));
process.exit(hits.length ? 1 : 0);
