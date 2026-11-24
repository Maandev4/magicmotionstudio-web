/**
 * Heading order (Lighthouse accessibility "heading-order"): no page may skip a heading level.
 * Usage: tsx scripts/check-headings.ts http://localhost:3100 [/path/ …]   (no paths = every URL in /sitemap.xml)
 * Exits non-zero if any page skips a level.
 */
import * as cheerio from "cheerio";

const [base, ...given] = process.argv.slice(2);
const auth = process.env.BASIC_AUTH ? { authorization: "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") } : undefined;
const get = async (p: string) => await (await fetch(base + p, { headers: auth })).text();

(async () => {
  const paths = given.length ? given : [...(await get("/sitemap.xml")).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  let bad = 0;
  for (const p of paths) {
    const $ = cheerio.load(await get(p));
    const skips: string[] = [];
    let prev = 0;
    $("main h1, main h2, main h3, main h4, main h5, main h6").each((_, e) => {
      const l = Number(e.tagName[1]);
      if (prev && l > prev + 1) skips.push(`h${prev} to h${l} "${$(e).text().replace(/\s+/g, " ").trim().slice(0, 50)}"`);
      prev = l;
    });
    if (skips.length) {
      bad++;
      console.log(`${p}: ${skips.join(" ; ")}`);
    }
  }
  console.log(`heading order: ${paths.length} pages, ${bad} with a skipped level`);
  if (bad) process.exitCode = 1;
})();
