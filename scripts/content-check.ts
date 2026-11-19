/** Live-content check for any page: every word of the stored live copy (after page-scoped edits and owner exclusions) is in
 *  the built HTML. Usage: tsx scripts/content-check.ts <base-url> /path/ … (BASIC_AUTH=user:pass for staging). */
import * as cheerio from "cheerio";
import { getDoc } from "@/lib/content";
import { liveHtml } from "@/lib/render";
import { words, missing } from "@/lib/liveSections";
const [base, ...paths] = process.argv.slice(2);
const auth = process.env.BASIC_AUTH ? { authorization: "Basic " + Buffer.from(process.env.BASIC_AUTH).toString("base64") } : undefined;
(async () => {
  for (const p of paths) {
    const doc = getDoc(p)!;
    const live = [doc.h1, ...doc.sections.map((s) => liveHtml(s.html))].join(" ");
    const html = await (await fetch(base + p, { headers: auth })).text();
    const $ = cheerio.load(html);
    $("script, style, noscript").remove();
    const built = $("body").html() ?? "";
    const miss = missing(live, [built]);
    console.log(`${p}: live words ${words(live).length}, missing ${miss.length ? miss.join(" ").slice(0, 400) : "none"}`);
  }
})();
