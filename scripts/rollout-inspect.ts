/** Rollout helper: how a live page maps onto the template, plus claim candidates. Usage: tsx scripts/rollout-inspect.ts <slug> */
import { readFileSync } from "node:fs";
import * as cheerio from "cheerio";
import { autoLayout } from "@/lib/serviceLayout";
import { parseBlock, parseFaq, parseHero, parseProcess } from "@/lib/liveSections";
const slug = process.argv[2];
const d = JSON.parse(readFileSync(`content/pages/${slug}.json`, "utf8"));
const a = autoLayout(d.sections);
console.log("H1:", d.h1, "| title:", d.seo.title);
d.sections.forEach((s: { html: string }, i: number) => {
  const $ = cheerio.load(s.html, null, false);
  const h2 = $("h2").first().text().replace(/\s+/g, " ").trim();
  const extra = a.kinds[i] === "faq" ? `faq=${parseFaq(s.html).items.length}` : a.kinds[i] === "process" ? `steps=${parseProcess(s.html).steps.length}` : a.kinds[i] === "hero" ? `bullets=${parseHero(s.html).bullets.length} stats=${parseHero(s.html).stats.length}` : (() => { const b = parseBlock(s.html); return `cards=${b.cards.length} table=${!!b.tableHtml} stats=${b.stats.length} steps=${!!b.steps} ticks=${b.ticks.length} timeline=${!!b.timeline}`; })();
  console.log(i, a.kinds[i].padEnd(8), "|", h2.slice(0, 60), "|", extra);
});
console.log("order:", a.order.join(" > "));
const schemaFaqs = JSON.stringify(d.schemaLive).match(/"@type":\s*"FAQPage"/g)?.length ?? 0;
console.log("FAQPage nodes in schema:", schemaFaqs);

// Coverage per section: words a structured render would miss (→ raw fallback).
import { blockPieces, missing, covers as _c } from "@/lib/liveSections";
void _c;
a.kinds.forEach((k, i) => {
  const html = d.sections[i].html;
  if (["decor", "faq", "hero", "process", "reviews"].includes(k)) {
    if (k === "hero") { const h = parseHero(html); const m = missing(h.source, [h.eyebrow, h.leadHtml, ...h.ctas.map((c) => c.text), ...h.bullets, ...h.items, h.itemsTitle ?? "", h.itemsSub ?? "", ...h.links.map((l) => l.text), h.statsTitle ?? "", ...h.stats.flatMap((s) => [s.value, s.label]), ...h.extraHtml]); console.log("cover", i, k, m.length ? m.slice(0, 25).join(" ") : "OK"); }
    if (k === "process") { const pr = parseProcess(html); const m = missing(pr.source, [...(pr.head ? [pr.head.eyebrow ?? "", pr.head.h2Html, ...pr.head.introHtml, ...pr.head.links.map((l) => l.text), ...pr.head.callouts.flatMap((c) => [c.label, c.text])] : []), ...pr.steps.flatMap((s) => [s.week, s.n, s.title, s.bodyHtml, ...s.tags]), ...pr.extraHtml]); console.log("cover", i, k, m.length ? m.slice(0, 25).join(" ") : "OK"); }
    return;
  }
  const b = parseBlock(html);
  const m = missing(b.source, blockPieces(b));
  console.log("cover", i, k, m.length ? m.slice(0, 25).join(" ") : "OK");
});
