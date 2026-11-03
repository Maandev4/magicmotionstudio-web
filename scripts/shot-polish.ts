/** Homepage polish screenshots: marquee, results, making-of scenes, booking, footer at 1440 + 375. */
import { chromium } from "playwright";
(async () => {
  const base = process.env.BASE ?? "http://localhost:3000";
  const b = await chromium.launch();
  for (const [w, h] of [[1440, 900], [375, 812]] as const) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    await p.goto(base + "/", { waitUntil: "load" });
    await p.waitForTimeout(600);
    const shot = async (sel: string, name: string) => {
      const el = p.locator(sel).first();
      await el.scrollIntoViewIfNeeded();
      await p.waitForTimeout(1200);
      await el.screenshot({ path: `shots/polish-${name}-${w}.png` });
    };
    await shot('section[aria-label="Services"]', "marquee");
    // Results window at its start
    const work = await p.evaluate(`document.querySelector("#work").getBoundingClientRect().top + scrollY`);
    await p.evaluate(`window.scrollTo(0, ${work})`);
    await p.waitForTimeout(1300);
    await p.screenshot({ path: `shots/polish-results-${w}.png` });
    // Making-of: 4 scenes (pinned on desktop; stacked on mobile → one element shot)
    const mk = await p.evaluate(`(() => { const h = [...document.querySelectorAll("h2")].find(x => /making of/i.test(x.textContent)); const s = h.closest("section"); return { top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight }; })()`) as { top: number; h: number };
    if (w === 1440) {
      for (const i of [0, 1, 2, 3]) {
        await p.evaluate(`window.scrollTo(0, ${mk.top + (mk.h - h) * ((i + 0.5) / 4)})`);
        await p.waitForTimeout(1300);
        await p.screenshot({ path: `shots/polish-making-${i + 1}-${w}.png` });
      }
    } else {
      await p.evaluate(`window.scrollTo(0, ${mk.top})`);
      await p.waitForTimeout(800);
      await p.locator("section:has(h2:text-matches('making of','i'))").first().screenshot({ path: `shots/polish-making-${w}.png` });
    }
    await shot("#book", "booking");
    await shot("footer", "footer");
    console.log(w, "ok");
    await p.close();
  }
  await b.close();
})();
