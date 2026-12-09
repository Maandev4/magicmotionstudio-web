/**
 * Placeholder / demo-content gate. Scans the built HTML in .next/server/app.
 * Fails (exit 1) when SITE_ENV=production or --strict; otherwise prints a report (staging, PR previews).
 * Runs automatically after `next build` (npm "postbuild").
 */
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next/server/app";
const strict = process.env.SITE_ENV === "production" || process.argv.includes("--strict");
const PATTERNS: [string, RegExp][] = [
  ["demo marker", /data-demo=/],
  ["DEMO badge", />DEMO</],
  ["[placeholder]", /\[(placeholder|approved client quote|client[^\]]*|metric|US phone|US business address|hours ET\/PT|price|CLIENT LOGO)\]/i],
  // "[0]" only as visible text (Next's RSC bootstrap contains ".push([0])").
  ["[0] metric", />\s*\[0\]\s*</],
];

const files: string[] = [];
const walk = (d: string) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".html")) files.push(p);
  }
};
if (!existsSync(ROOT)) {
  console.error("check-placeholders: no build output, run next build first");
  process.exit(1);
}
walk(ROOT);

const hits = new Map<string, string[]>();
for (const f of files) {
  const html = readFileSync(f, "utf8");
  // Held projects: noindex and unlisted until the owner approves them.
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
  const key = f.replace(ROOT, "").replace(/\.html$/, "/").replace(/\/index\/$/, "/");
  for (const [name, re] of PATTERNS) {
    const m = html.match(new RegExp(re.source, re.flags.includes("g") ? re.flags : re.flags + "g"));
    if (m) hits.set(key, [...(hits.get(key) ?? []), `${name} ×${m.length}`]);
  }
}
const list = [...hits].sort();
console.log(`placeholder check (${strict ? "STRICT" : "report"}): ${files.length} pages scanned, ${list.length} with unconfirmed content`);
list.slice(0, 40).forEach(([p, h]) => console.log(`  ${p}  ${h.join(", ")}`));
process.exit(strict && list.length ? 1 : 0);
