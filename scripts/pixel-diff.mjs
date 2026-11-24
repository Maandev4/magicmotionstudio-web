/**
 * Pixel diff between two running builds, for a batch that must not change how anything looks.
 * Usage: node scripts/pixel-diff.mjs <base-url> <new-url> <out-dir> <path>...
 * Shoots each path full-page at 390 and 1440 against both, compares pixel by pixel (channel tolerance 8/255) and
 * prints the share of pixels that differ. Writes a red-on-grey diff image for anything above 0.1%.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const [baseUrl, newUrl, out, ...paths] = process.argv.slice(2);
const TOL = 8;
const WIDTHS = [390, 1440];

const shoot = async (browser, url, path, width) => {
  const page = await browser.newPage({ viewport: { width, height: width < 500 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await page.goto(url + path, { waitUntil: "load" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForFunction(() => [...document.images].every((i) => i.complete)).catch(() => {});
  await page.waitForTimeout(900);
  const png = await page.screenshot({ fullPage: true });
  await page.close();
  return png;
};

(async () => {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  let worst = 0;
  for (const path of paths) {
    for (const width of WIDTHS) {
      const slug = (path.replace(/^\/|\/$/g, "").replace(/\//g, "_") || "home") + `-${width}`;
      const [a, b] = await Promise.all([shoot(browser, baseUrl, path, width), shoot(browser, newUrl, path, width)]);
      const [ra, rb] = await Promise.all([sharp(a).ensureAlpha().raw().toBuffer({ resolveWithObject: true }), sharp(b).ensureAlpha().raw().toBuffer({ resolveWithObject: true })]);
      if (ra.info.height !== rb.info.height || ra.info.width !== rb.info.width) {
        console.log(`${slug}: SIZE CHANGED ${ra.info.width}x${ra.info.height} -> ${rb.info.width}x${rb.info.height}`);
        worst = 100;
        continue;
      }
      const { width: w, height: h } = ra.info;
      const diff = Buffer.alloc(w * h * 4);
      let bad = 0;
      for (let i = 0; i < w * h; i++) {
        const o = i * 4;
        const d = Math.max(Math.abs(ra.data[o] - rb.data[o]), Math.abs(ra.data[o + 1] - rb.data[o + 1]), Math.abs(ra.data[o + 2] - rb.data[o + 2]));
        const off = d > TOL;
        if (off) bad++;
        diff[o] = off ? 255 : 220;
        diff[o + 1] = off ? 0 : 220;
        diff[o + 2] = off ? 0 : 220;
        diff[o + 3] = 255;
      }
      const pct = (bad / (w * h)) * 100;
      worst = Math.max(worst, pct);
      console.log(`${slug}: ${pct.toFixed(3)}% of ${w}x${h} pixels differ`);
      if (pct > 0.1) {
        writeFileSync(`${out}/${slug}-base.png`, a);
        writeFileSync(`${out}/${slug}-new.png`, b);
        await sharp(diff, { raw: { width: w, height: h, channels: 4 } }).png().toFile(`${out}/${slug}-diff.png`);
      }
    }
  }
  await browser.close();
  console.log(`worst diff ${worst.toFixed(3)}%`);
  if (worst > 0.1) process.exitCode = 1;
})();
