/**
 * Lighthouse mobile, 3 runs per URL, median per metric, against a production build (docs/REVAMP-PLAN.md).
 * Usage: node scripts/lh.mjs <base> <out-dir> [--both|--simulate] <path>...
 * The gate is real throttling (`--throttling-method=devtools`), which is the default here. `--simulate` uses the
 * modelled network instead, which is what PageSpeed Insights reports; `--both` runs each URL through both and prints
 * the two side by side. Reference only: the simulated figure charges for chains that never delay a real paint.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--")));
const [base, out, ...paths] = args.filter((a) => !a.startsWith("--"));
const METHODS = flags.has("--both") ? ["devtools", "simulate"] : flags.has("--simulate") ? ["simulate"] : ["devtools"];
mkdirSync(out, { recursive: true });
const med = (a) => {
  const v = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y);
  return v.length ? v[(v.length - 1) >> 1] : NaN;
};
for (const p of paths) {
  const slug = p.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home";
  for (const method of METHODS) {
    const runs = [];
    for (let i = 1; i <= 3; i++) {
      const file = `${out}/${slug}-${method}-${i}.json`;
      try {
        execFileSync("npx", ["lighthouse", base + p, "--quiet", "--only-categories=performance,accessibility,best-practices,seo",
          "--form-factor=mobile", "--screenEmulation.mobile", `--throttling-method=${method}`,
          "--chrome-flags=--headless=new --no-sandbox", "--output=json", `--output-path=${file}`], { stdio: "ignore" });
        runs.push(JSON.parse(readFileSync(file, "utf8")));
      } catch (e) {
        console.log(`${p} ${method} run ${i} failed: ${String(e).slice(0, 80)}`);
      }
    }
    if (!runs.length) {
      console.log(`${p} ${method}: no runs`);
      continue;
    }
    const sc = (k) => runs.map((r) => Math.round(r.categories[k].score * 100));
    const au = (k) => runs.map((r) => r.audits[k]?.numericValue);
    console.log([`${p} [${method}${method === "devtools" ? " = gate" : " = reference"}]`,
      `perf ${sc("performance").join("/")} med ${med(sc("performance"))}`, `a11y ${med(sc("accessibility"))}`,
      `bp ${med(sc("best-practices"))}`, `seo ${med(sc("seo"))}`, `LCP ${(med(au("largest-contentful-paint")) / 1000).toFixed(2)}s`,
      `CLS ${med(au("cumulative-layout-shift")).toFixed(3)}`, `TBT ${Math.round(med(au("total-blocking-time")))}ms`].join(" · "));
  }
}
