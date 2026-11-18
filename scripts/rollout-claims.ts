/** Rollout helper: claim candidates on a live page (copy + structured data). Usage: tsx scripts/rollout-claims.ts <slug> */
import { readFileSync } from "node:fs";
const slug = process.argv[2];
const d = JSON.parse(readFileSync(`content/pages/${slug}.json`, "utf8"));
const strip = (h: string) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&nbsp;/g, " ").replace(/\s+/g, " ");
const texts: [string, string][] = d.sections.map((s: { html: string }, i: number) => [`s${i}`, strip(s.html)]);
const walk = (n: unknown, path: string) => {
  if (typeof n === "string" && n.length > 20) texts.push([`ld:${path.slice(-40)}`, strip(n)]);
  else if (Array.isArray(n)) n.forEach((x, i) => walk(x, `${path}[${i}]`));
  else if (n && typeof n === "object") Object.entries(n).forEach(([k, v]) => walk(v, `${path}.${k}`));
};
walk(d.schemaLive, "");
const pats: [string, RegExp][] = [
  ["timeline", /\b(\d+)[\s-]*(business[\s-]*)?days?\b|by monday|same day|\b\d+\s*(?:to|–|-)\s*\d+\s*weeks\b/i],
  ["revisions", /revision/i],
  ["source files", /source (project )?files?/i],
  ["formats", /1:1|9:16|social cuts?|all[- ]format|every format|vertical/i],
  ["founding", /since 20\d\d|\b1[0-9]\+? years|\b\d+ years of|founded/i],
  ["videos count", /\b\d[\d,]*\+? ?(?:[a-z]+ )?videos\b/i],
  ["competitors", /vidico|explainify|wyzowl|yum yum|kasra|breadnbeyond|demo duck|epipheo|zelios|insivia|everstring|indiegogo|disney|warner|pixar/i],
  ["stats", /\d+(\.\d+)?\s?%/],
  ["refund/guarantee", /refund|guarantee|money[- ]back|rework/i],
  ["location", /new york|nyc|brooklyn|manhattan|san francisco|los angeles|based in|us-based|usa\b/i],
  ["price", /\$\s?\d[\d,]*/],
  ["industries", /\d+\+? industries/i],
];
const seen = new Set<string>();
for (const [where, t] of texts)
  for (const sent of t.split(/(?<=[.!?])\s+/)) {
    const hits = pats.filter(([, r]) => r.test(sent)).map(([n]) => n);
    const key = sent.trim();
    if (!hits.length || seen.has(key)) continue;
    seen.add(key);
    console.log(`[${hits.join(",")}] ${where}: ${key.slice(0, 300)}`);
  }
