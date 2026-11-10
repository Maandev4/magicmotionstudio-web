/** Fails if any page states an explainer Growth (pro tier) price other than content/pricing.json. */
import { readdirSync, readFileSync } from "node:fs";
import pricing from "../content/pricing.json";

const pro = pricing.categories.find((c) => c.id === "explainer")!.pro;
const want = `$${pro.toLocaleString("en-US")}`;
const bad: string[] = [];
for (const dir of ["content/pages", "content/posts"])
  for (const f of readdirSync(dir)) {
    const t = readFileSync(`${dir}/${f}`, "utf8");
    for (const m of t.matchAll(/\bGrowth\b(?!-tier)[^$<.]{0,40}(\$[\d,]+)|(\$[\d,]+) for the Growth plan/g)) if ((m[1] ?? m[2]) !== want) bad.push(`${dir}/${f}: ${m[0]}`);
  }
console.log(`pro price check: ${want}, ${bad.length} mismatches`);
bad.forEach((b) => console.log("  " + b));
process.exit(bad.length ? 1 : 0);
