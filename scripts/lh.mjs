/**
 * Lighthouse mobile, 3 runs per URL, median per metric (production build; see docs/REVAMP-PLAN.md).
 * Usage: node scripts/lh.mjs <base> <out-dir> <path>...
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const [base, out, ...paths] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const med = (a) => {
  const v = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y);
  return v.length ? v[(v.length - 1) >> 1] : NaN;
};
for (const p of paths) {
  const slug = p.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home";
  const runs = [];
  for (let i = 1; i <= 3; i++) {
    const file = `${out}/${slug}-${i}.json`;
    try {
      execFileSync("npx", ["lighthouse", base + p, "--quiet", "--only-categories=performance,accessibility,best-practices,seo",
        "--form-factor=mobile", "--screenEmulation.mobile", "--throttling-method=simulate",
        "--chrome-flags=--headless=new --no-sandbox", "--output=json", `--output-path=${file}`], { stdio: "ignore" });
      runs.push(JSON.parse(readFileSync(file, "utf8")));
    } catch (e) {
      console.log(`${p} run ${i} failed: ${String(e).slice(0, 80)}`);
    }
  }
  if (!runs.length) {
    console.log(`${p}: no runs`);
    continue;
  }
  const sc = (k) => runs.map((r) => Math.round(r.categories[k].score * 100));
  const au = (k) => runs.map((r) => r.audits[k]?.numericValue);
  console.log([p, `perf ${sc("performance").join("/")} med ${med(sc("performance"))}`, `a11y ${med(sc("accessibility"))}`,
    `bp ${med(sc("best-practices"))}`, `seo ${med(sc("seo"))}`, `LCP ${(med(au("largest-contentful-paint")) / 1000).toFixed(2)}s`,
    `CLS ${med(au("cumulative-layout-shift")).toFixed(3)}`, `TBT ${Math.round(med(au("total-blocking-time")))}ms`].join(" · "));
}
