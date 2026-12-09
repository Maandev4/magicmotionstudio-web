// Final homepage pass screenshots: full page, hero, booking, mobile sticky bar (1440 + 375). Usage: tsx scripts/shot-final.ts [base]
import { chromium } from "playwright";
(async () => {
const base = process.argv[2] ?? "http://localhost:3123";
const out = "shots/final";
const b = await chromium.launch();
for (const [w, h] of [[1440, 900], [375, 812]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  const errors: string[] = [];
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("response", (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await p.goto(base + "/", { waitUntil: "networkidle" });
  const fold = await p.evaluate(() => [...document.querySelectorAll("main section:first-of-type a")].slice(0, 2).map((a) => Math.round(a.getBoundingClientRect().bottom)));
  console.log(w, "hero CTA bottoms", fold, "fold", h);
  await p.screenshot({ path: `${out}-hero-${w}.png` });
  await p.locator("#book").scrollIntoViewIfNeeded();
  await p.waitForTimeout(800);
  await p.locator("#book").screenshot({ path: `${out}-booking-${w}.png` });
  if (w === 375) {
    await p.evaluate(() => window.scrollTo(0, 2400));
    await p.waitForTimeout(700);
    await p.screenshot({ path: `${out}-sticky-${w}.png` });
    const vis = async () => p.evaluate(() => getComputedStyle(document.querySelector(".fixed.inset-x-3")!).opacity);
    console.log("sticky after hero opacity", await vis());
    await p.locator("#book").scrollIntoViewIfNeeded();
    await p.waitForTimeout(700);
    console.log("sticky at #book opacity", await vis());
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  // Force lazy/content-visibility sections to render for the full-page capture.
  await p.addStyleTag({ content: "*{content-visibility:visible!important}" });
  for (let y = 0; y < (await p.evaluate(() => document.body.scrollHeight)); y += h) {
    await p.evaluate((y) => window.scrollTo(0, y), y);
    await p.waitForTimeout(120);
  }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}-full-${w}.png`, fullPage: true });
  console.log(w, "console errors:", errors);
  await p.close();
}
await b.close();
})();
