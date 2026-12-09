/**
 * Design lock (owner, 2026-12-01): /explainer-video-production/ is the locked design reference (docs/DESIGN-LOCK.md).
 * Shoots it full-page at 1440 and 390 and compares each shot with the committed baseline in baseline/design-lock/.
 * Any change in page height or more than MAX_PCT of pixels off by more than the channel tolerance fails.
 *
 * Usage:  node scripts/check-design-lock.mjs http://localhost:3100            (gate; part of `npm run gates`)
 *         node scripts/check-design-lock.mjs http://localhost:3100 --update   (re-baseline: ONLY with explicit owner approval)
 *
 * Shot method is the one from scripts/pixel-diff.mjs: no off-origin requests, every transition and animation pinned
 * to its end state, content-visibility forced on, lazy images decoded, so two shots of one build match.
 * Diff images for a failure go to baseline/design-lock/diff-<width>.png (git-ignored by name below the baseline).
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const PATH = "/explainer-video-production/";
const DIR = "baseline/design-lock";
const WIDTHS = [1440, 390];
const TOL = Number(process.env.PIXEL_TOL ?? 8);
const MAX_PCT = Number(process.env.LOCK_MAX_PCT ?? 0.05);

const [base, flag] = process.argv.slice(2);
if (!base) {
  console.error("usage: node scripts/check-design-lock.mjs <base-url> [--update]");
  process.exit(2);
}
const update = flag === "--update";
const KILL = "*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important;caret-color:transparent!important}*{content-visibility:visible!important}";

const shoot = async (browser, width) => {
  const page = await browser.newPage({ viewport: { width, height: width < 500 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (r) => r.abort());
  await page.goto(base + PATH, { waitUntil: "load" });
  await page.addStyleTag({ content: KILL }).catch(() => {});
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0)).catch(() => {});
  await page.waitForTimeout(2000);
  await page.addStyleTag({ content: KILL }).catch(() => {});
  await page.waitForTimeout(400);
  const png = await page.screenshot({ fullPage: true });
  await page.close();
  return png;
};

(async () => {
  mkdirSync(DIR, { recursive: true });
  const browser = await chromium.launch();
  let ok = true;
  for (const width of WIDTHS) {
    const file = `${DIR}/explainer-video-production-${width}.png`;
    const shot = await shoot(browser, width);
    if (update) {
      writeFileSync(file, shot);
      console.log(`design lock: baseline written ${file}`);
      continue;
    }
    if (!existsSync(file)) {
      console.log(`design lock ${width}: NO BASELINE (${file})`);
      ok = false;
      continue;
    }
    const [a, b] = await Promise.all([sharp(readFileSync(file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), sharp(shot).ensureAlpha().raw().toBuffer({ resolveWithObject: true })]);
    if (a.info.width !== b.info.width || a.info.height !== b.info.height) {
      console.log(`design lock ${width}: SIZE CHANGED ${a.info.width}x${a.info.height} -> ${b.info.width}x${b.info.height}`);
      writeFileSync(`${DIR}/diff-${width}-now.png`, shot);
      ok = false;
      continue;
    }
    const { width: w, height: h } = a.info;
    const diff = Buffer.alloc(w * h * 4);
    let bad = 0;
    for (let i = 0; i < w * h; i++) {
      const o = i * 4;
      const d = Math.max(Math.abs(a.data[o] - b.data[o]), Math.abs(a.data[o + 1] - b.data[o + 1]), Math.abs(a.data[o + 2] - b.data[o + 2]));
      const off = d > TOL;
      if (off) bad++;
      diff[o] = off ? 255 : 220;
      diff[o + 1] = off ? 0 : 220;
      diff[o + 2] = off ? 0 : 220;
      diff[o + 3] = 255;
    }
    const pct = (bad / (w * h)) * 100;
    const pass = pct <= MAX_PCT;
    console.log(`design lock ${width}: ${pct.toFixed(4)}% of pixels differ (limit ${MAX_PCT}%) ${pass ? "PASS" : "FAIL"}`);
    if (!pass) {
      await sharp(diff, { raw: { width: w, height: h, channels: 4 } }).png().toFile(`${DIR}/diff-${width}.png`);
      ok = false;
    }
  }
  await browser.close();
  if (!update) console.log(ok ? "design lock: reference page unchanged" : "design lock: REFERENCE PAGE CHANGED (needs explicit owner approval; see docs/DESIGN-LOCK.md)");
  process.exit(ok ? 0 : 1);
})();
