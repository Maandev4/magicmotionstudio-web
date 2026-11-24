/**
 * Batch A review shots: the homepage full page at 390 and 1440, plus a close-up of each item that changed.
 * Usage: tsx scripts/shot-homepage.ts [base] [out-dir]   (default http://localhost:3100, docs/review/homepage)
 * Also reports horizontal overflow at 360, 390 and 1440, and every work-row stat value that wraps or clips.
 */
import { mkdirSync } from "node:fs";
import { chromium, type Page } from "playwright";

const base = process.argv[2] ?? "http://localhost:3100";
const out = process.argv[3] ?? "docs/review/homepage";

/** Close-ups: [name, selector, viewport widths]. */
const SHOTS: [string, string, number[]][] = [
  ["hero-proof", "section:first-of-type p:last-of-type", [390, 1440]],
  ["work-rows", "#work", [1440]],
  ["work-row-larry", "#work article:nth-of-type(4)", [390, 1440]],
  ["work-row-beebot-stats", "#work article:nth-of-type(2) dl", [390, 1440]],
  ["work-row-hyper-heading", "#work article:nth-of-type(3) h3", [1440]],
  ["reviews", "section[aria-labelledby=reviews]", [390, 1440]],
  ["industries", 'nav[aria-label="Industries"]', [390, 1440]],
  ["calendly", "#book", [390, 1440]],
  ["footer", "footer", [390, 1440]],
];

const settle = async (p: Page) => {
  await p.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await p.waitForTimeout(800);
};

(async () => {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  for (const w of [360, 390, 1440]) {
    const page = await browser.newPage({ viewport: { width: w, height: w < 500 ? 844 : 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await page.goto(base + "/", { waitUntil: "load" });
    await settle(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(`${w}px: horizontal overflow ${overflow}px`);
    // Every work-row stat value: does the text fit the box it is in?
    const stats = await page.evaluate(() =>
      [...document.querySelectorAll("#work article dd")].map((el) => {
        const r = el.getBoundingClientRect();
        const box = el.parentElement!.getBoundingClientRect();
        return { text: el.textContent ?? "", lines: Math.round(r.height / parseFloat(getComputedStyle(el).lineHeight || "1")), clipped: el.scrollWidth > Math.ceil(r.width) + 1, overflows: r.right > box.right + 1 };
      }),
    );
    for (const s of stats) if (s.lines > 1 || s.clipped || s.overflows) console.log(`  ${w}px stat "${s.text}": lines ${s.lines}${s.clipped ? " CLIPPED" : ""}${s.overflows ? " OVERFLOWS BOX" : ""}`);
    if (w !== 360) {
      await page.screenshot({ path: `${out}/home-${w}.png`, fullPage: true });
      for (const [name, sel, widths] of SHOTS) {
        if (!widths.includes(w)) continue;
        const el = page.locator(sel).first();
        if (!(await el.count())) {
          console.log(`  missing selector for ${name}: ${sel}`);
          continue;
        }
        await el.scrollIntoViewIfNeeded();
        await page.waitForTimeout(300);
        await el.screenshot({ path: `${out}/${name}-${w}.png` });
      }
    }
    await page.close();
  }
  await browser.close();
  console.log(`shots in ${out}/`);
})();
