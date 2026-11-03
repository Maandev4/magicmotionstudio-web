/** Homepage results window: start / mid-step / end + lightbox (1440, motion on): npm run shot:window */
import { chromium } from "playwright";
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto((process.env.BASE ?? "http://localhost:3000") + "/", { waitUntil: "load" });
  await p.waitForTimeout(800);
  const g = await p.evaluate(() => { const s = document.querySelector("#work") as HTMLElement; return { top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight }; });
  const cut = () => p.evaluate(`(() => { const w = document.querySelector("#work .overflow-hidden").getBoundingClientRect(); return [...document.querySelectorAll("#work .overflow-hidden ol > li")].map((l) => l.getBoundingClientRect()).filter((r) => r.bottom > w.top + 1 && r.top < w.bottom - 1 && (r.top < w.top - 1 || r.bottom > w.bottom + 1)).length; })()`);
  for (const [n, f] of [["start", 0], ["midstep", 0.25], ["end", 1]] as const) {
    await p.evaluate((y) => window.scrollTo(0, y), g.top + (g.h - 900) * f);
    await p.waitForTimeout(1500);
    await p.screenshot({ path: `shots/home-window-${n}.png` });
    const active = await p.evaluate(`document.querySelector('#work nav [aria-current="true"]')?.textContent`);
    console.log(`${n}: active=${active} cut rows=${await cut()}`);
  }
  await p.evaluate((y) => window.scrollTo(0, y), g.top);
  await p.waitForTimeout(1200);
  await p.click('#work button[aria-label^="Play "]');
  await p.waitForTimeout(1500);
  await p.screenshot({ path: "shots/home-lightbox.png" });
  console.log("lightbox:", await p.evaluate(`document.querySelector('[role="dialog"]')?.getAttribute("aria-label")`), "| dataLayer:", await p.evaluate(`JSON.stringify((window.dataLayer||[]).map(e => e.event))`));
  await p.keyboard.press("Escape");
  await p.waitForTimeout(300);
  console.log("after ESC dialog open:", await p.evaluate(`!!document.querySelector('[role="dialog"]')`));
  await b.close();
})();
