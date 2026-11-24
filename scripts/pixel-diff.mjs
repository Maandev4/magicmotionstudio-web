/**
 * Pixel diff between two running builds, for a batch that must not change how anything looks.
 * Usage: node scripts/pixel-diff.mjs <base-url> <new-url> <out-dir> <path>...
 * Shoots each path full-page at 390 and 1440 against both, compares pixel by pixel (channel tolerance 8/255, or
 * PIXEL_TOL) and prints the share of pixels that differ, plus the mean and worst channel delta. Writes a red-on-grey
 * diff image for anything above 0.1%. A higher tolerance separates a real visual change from codec noise: a photo
 * re-encoded as AVIF differs on most of its pixels by a few levels and on none by many.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";
import sharp from "sharp";

const [baseUrl, newUrl, out, ...paths] = process.argv.slice(2);
const TOL = Number(process.env.PIXEL_TOL ?? 8);
const WIDTHS = [390, 1440];

const shoot = async (browser, url, path, width) => {
  const page = await browser.newPage({ viewport: { width, height: width < 500 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  // Nothing off-origin is fetched. The YouTube facades pull their poster from i.ytimg.com inside an iframe, and
  // whether that arrives before the shot is pure chance: two shots of the same build differed by 10% of their pixels
  // because one had the posters and the other did not. This check is about our own markup and CSS.
  await page.route(/^https?:\/\/(?!localhost|127\.0\.0\.1)/, (r) => r.abort());
  // Every transition and animation is pinned to its end state, and every `content-visibility: auto` section is
  // forced to render. Blog posts skip rendering their later sections until they are near the viewport, so whether a
  // section is painted when the shot is taken is down to timing: two shots of the *same* build differed by up to 12%
  // of their pixels without this.
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}*{content-visibility:visible!important}" }).catch(() => {});
  await page.goto(url + path, { waitUntil: "load" });
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}*{content-visibility:visible!important}" }).catch(() => {});
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  // Every lazy image has to be decoded before the shot, or a half-loaded page reads as a visual change: a mid-load
  // screenshot once reported 12.6% on a page that really differs by 0.8%.
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0)).catch(() => {});
  await page.waitForTimeout(2000);
  // The style tag again: a client component that mounted during the scroll can bring its own transitions.
  await page.addStyleTag({ content: "*,*::before,*::after{transition:none!important;animation:none!important}*{content-visibility:visible!important}" }).catch(() => {});
  await page.waitForTimeout(400);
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
      if (ra.info.width !== rb.info.width) {
        console.log(`${slug}: WIDTH CHANGED ${ra.info.width} -> ${rb.info.width}`);
        worst = 100;
        continue;
      }
      // A page that got a pixel taller or shorter is still worth comparing: the rows they share are the answer, and
      // the height delta is reported next to it.
      const grew = rb.info.height - ra.info.height;
      const { width: w } = ra.info;
      const h = Math.min(ra.info.height, rb.info.height);
      const diff = Buffer.alloc(w * h * 4);
      let bad = 0;
      let sum = 0;
      let peak = 0;
      for (let i = 0; i < w * h; i++) {
        const o = i * 4;
        const d = Math.max(Math.abs(ra.data[o] - rb.data[o]), Math.abs(ra.data[o + 1] - rb.data[o + 1]), Math.abs(ra.data[o + 2] - rb.data[o + 2]));
        const off = d > TOL;
        if (off) bad++;
        sum += d;
        if (d > peak) peak = d;
        diff[o] = off ? 255 : 220;
        diff[o + 1] = off ? 0 : 220;
        diff[o + 2] = off ? 0 : 220;
        diff[o + 3] = 255;
      }
      const pct = (bad / (w * h)) * 100;
      worst = Math.max(worst, pct);
      console.log(`${slug}: ${pct.toFixed(3)}% of ${w}x${h} pixels differ by more than ${TOL}/255 · mean delta ${(sum / (w * h)).toFixed(2)} · worst ${peak}${grew ? ` · page height ${grew > 0 ? "+" : ""}${grew}px` : ""}`);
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
