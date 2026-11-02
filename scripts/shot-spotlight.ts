/** Homepage results spotlight at 3 scroll positions (1440, motion on): npm run shot:spotlight */
import { chromium } from "playwright";
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto((process.env.BASE ?? "http://localhost:3000") + "/", { waitUntil: "load" });
  for (const [n, row] of [[1, 0], [2, 2], [3, 5]] as const) {
    // Center row N in the viewport, scrolling gradually so observers fire.
    const y = await p.evaluate((i) => { const r = document.querySelectorAll("#work ol > li")[i] as HTMLElement; const b = r.getBoundingClientRect(); return b.top + scrollY + b.height / 2 - innerHeight / 2; }, row);
    const from = await p.evaluate(() => scrollY);
    for (let k = 1; k <= 8; k++) { await p.evaluate((yy) => window.scrollTo(0, yy), from + ((y - from) * k) / 8); await p.waitForTimeout(80); }
    await p.waitForTimeout(1300);
    await p.screenshot({ path: `shots/home-spotlight-${n}.png` });
    console.log(`shot ${n}:`, await p.evaluate(() => [...document.querySelectorAll("#work ol > li")].slice(0, 7).map((l) => (l as HTMLElement).style.opacity || "1").join(" ")));
  }
  console.log("reel embeds on page:", await p.evaluate(() => document.querySelectorAll('button[aria-label^="Play video"]').length));
  await b.close();
})();
