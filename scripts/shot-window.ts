/** Homepage results window at start / middle / end (1440, motion on): npm run shot:window */
import { chromium } from "playwright";
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto((process.env.BASE ?? "http://localhost:3000") + "/", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const g = await p.evaluate(() => { const s = document.querySelector("#work") as HTMLElement; return { top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight }; });
  for (const [n, f] of [["start", 0], ["middle", 0.5], ["end", 1]] as const) {
    await p.evaluate((y) => window.scrollTo(0, y), g.top + (g.h - 900) * f);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `shots/home-window-${n}.png` });
    console.log(n, await p.evaluate(() => document.querySelector("#work [aria-live]")?.textContent));
  }
  await b.close();
})();
