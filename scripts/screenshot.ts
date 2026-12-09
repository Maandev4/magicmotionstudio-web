/** Screenshots for design review: npm run shot -- <path> [out-prefix]. Full page at 1440 and 375. */
import { chromium } from "playwright";
const path = process.argv[2] ?? "/";
const out = process.argv[3] ?? "shots/home";
const base = process.env.BASE ?? "http://localhost:3123";
const run = async () => {
  const browser = await chromium.launch();
  for (const [w, h] of [[1440, 900], [375, 812]]) {
    const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    await page.goto(base + path, { waitUntil: "load" });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}-${w}.png`, fullPage: true });
    // Mid-scroll viewport shot: shows the collapsed nav over content.
    await page.mouse.wheel(0, 2600);
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${out}-${w}-mid.png` });
    await page.evaluate(() => window.scrollTo(0, 0));
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    console.log(`${w}px: height ${await page.evaluate(() => document.body.scrollHeight)}px, horizontal overflow ${overflow}px`);
    await page.close();
  }
  await browser.close();
};
run();
