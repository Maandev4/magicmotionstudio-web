/** "Why teams pick us" bento: before and after scroll-in animations at 1440 and 375: npm run shot:bento */
import { chromium } from "playwright";
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [375, 812]] as const) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto((process.env.BASE ?? "http://localhost:3000") + "/", { waitUntil: "load" });
    const sel = "section:has(h2:text-matches('Why teams', 'i'))";
    const el = p.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await p.waitForTimeout(60);
    await el.screenshot({ path: `shots/why-${w}-before.png` });
    await p.waitForTimeout(3500);
    await el.screenshot({ path: `shots/why-${w}-after.png` });
    console.log(w, "done", await el.evaluate((n) => Math.round(n.getBoundingClientRect().height)), "px tall");
    await p.close();
  }
  await b.close();
})();
