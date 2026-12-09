/**
 * Unfilled template output (owner, 2026-12-01): fails on any "{{", "}}", "undefined" or "NaN" in what a visitor or
 * a search engine reads: visible text, the <title>, meta descriptions, alt, title and aria-label attributes.
 * Added after the shared "What changes when you work with us" block printed "from {{standard}}" on six pages.
 * Usage: tsx scripts/check-tokens.ts http://localhost:3100 [/path/ …]   (no paths = every URL in /sitemap.xml)
 */
import * as cheerio from "cheerio";

const [base, ...given] = process.argv.slice(2);
const auth = process.env.BASIC_AUTH ? { authorization: "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") } : undefined;
const get = async (p: string) => await (await fetch(base + p, { headers: auth })).text();
const BAD = /\{\{|\}\}|\bundefined\b|\bNaN\b/;
// Live copy that uses the word on purpose. Exact phrases only, each with its page and reason.
const ALLOW: { path: string; phrase: string; reason: string }[] = [
  { path: "/how-to-commission-anime-animation/", phrase: "unsustainable and undefined in practice", reason: "live blog copy: the English word, not a template value" },
];

(async () => {
  const paths = given.length ? given : [...(await get("/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  let bad = 0;
  for (const p of paths) {
    const $ = cheerio.load(await get(p));
    $("script, style, noscript, template").remove();
    const hits: string[] = [];
    const scan = (where: string, raw: string | undefined) => {
      if (!raw) return;
      const t = ALLOW.filter((a) => a.path === p).reduce((x, a) => x.split(a.phrase).join(""), raw);
      const m = t.match(BAD);
      if (m) hits.push(`${where}: "${t.slice(Math.max(0, (m.index ?? 0) - 40), (m.index ?? 0) + 40).replace(/\s+/g, " ").trim()}"`);
    };
    scan("title", $("title").text());
    $('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]').each((_, e) => scan("meta", $(e).attr("content")));
    $("[alt], [title], [aria-label]").each((_, e) => ["alt", "title", "aria-label"].forEach((a) => scan(a, $(e).attr(a))));
    scan("text", $("body").text());
    if (hits.length) {
      bad++;
      console.log(`${p}\n  ${[...new Set(hits)].slice(0, 5).join("\n  ")}`);
    }
  }
  console.log(`unfilled tokens: ${paths.length} pages, ${bad} with "{{", "}}", "undefined" or "NaN"`);
  if (bad) process.exitCode = 1;
})();
