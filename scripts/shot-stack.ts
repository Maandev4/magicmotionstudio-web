/** Mid-scroll shots of the homepage results stack (motion allowed): npm run shot:stack */
import { chromium } from "playwright";
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto((process.env.BASE ?? "http://localhost:3000") + "/", { waitUntil: "load" });
  const top = await p.evaluate(() => (document.querySelector("ol li") as HTMLElement).getBoundingClientRect().top + scrollY);
  const card = await p.evaluate(() => (document.querySelector("ol li") as HTMLElement).offsetHeight);
  for (const [n, f] of [[1, 0.2], [2, 1.55], [3, 2.9]] as const) {
    await p.evaluate((y) => window.scrollTo(0, y), top - 140 + card * f);
    await p.waitForTimeout(900);
    await p.screenshot({ path: `shots/home-stack-${n}.png` });
    const state = await p.evaluate(() => [...document.querySelectorAll("ol > li")].slice(0, 5).map((l) => `${getComputedStyle(l).position}:${(l as HTMLElement).style.getPropertyValue("--p") || "0"}`).join(" "));
    console.log(`shot ${n}: ${state}`);
  }
  await b.close();
})();
