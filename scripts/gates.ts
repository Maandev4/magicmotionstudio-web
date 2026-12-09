/**
 * One gate for every report (owner, 2026-12-01): seo:parity, unstyled, headings, targets, uploads, tokens and design-lock against a base
 * URL, run in sequence. Exits 1 if any of them fails. Usage: npm run gates -- http://localhost:3100
 */
import { spawnSync } from "node:child_process";

const base = process.argv[2];
if (!base) {
  console.error("usage: npm run gates -- <base>");
  process.exit(2);
}
const steps: [string, string[]][] = [
  ["seo:parity", ["run", "seo:parity", "--", `--base=${base}`]],
  ["unstyled", ["run", "unstyled", "--", base]],
  ["headings", ["run", "headings", "--", base]],
  ["targets", ["run", "targets", "--", base]],
  ["uploads", ["run", "uploads", "--", base]],
  ["tokens", ["run", "tokens", "--", base]],
  // Locked design reference (owner 2026-12-01): /explainer-video-production/ must match baseline/design-lock/ at 1440 and 390.
  ["design-lock", ["run", "design-lock", "--", base]],
];
const results: [string, boolean][] = [];
for (const [name, args] of steps) {
  console.log(`\n=== ${name} ===`);
  const r = spawnSync("npm", args, { stdio: "inherit" });
  results.push([name, r.status === 0]);
}
console.log("\n=== gates ===");
for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
process.exit(results.every(([, ok]) => ok) ? 0 : 1);
