/** List elements wider than the viewport: npm run overflow -- <path> [width] */
import { chromium } from "playwright";
(async () => {
  const [path = "/", w = "375"] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: 800 } });
  await p.goto((process.env.BASE ?? "http://localhost:3000") + path, { waitUntil: "load" });
  const wide = await p.evaluate((vw) => [...document.querySelectorAll("body *")].map((e) => ({ e, r: e.getBoundingClientRect() })).filter(({ r }) => r.right > vw + 1 && r.width > 0).map(({ e, r }) => `${e.tagName.toLowerCase()}${e.id ? "#" + e.id : ""}.${[...e.classList].slice(0, 2).join(".")} w=${Math.round(r.width)} right=${Math.round(r.right)} attrs=${[...e.attributes].filter((a) => /width|style/.test(a.name)).map((a) => a.name + "=" + a.value.slice(0, 40)).join(" ")}`), +w);
  console.log(wide.length, "elements overflow"); wide.slice(0, 12).forEach((x) => console.log(" ", x));
  await b.close();
})();
