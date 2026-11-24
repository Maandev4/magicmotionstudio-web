/**
 * Tap targets (Lighthouse accessibility "target-size"): every stand-alone link or control is at least 24 by 24 px at
 * 390 px. Inline links inside a paragraph, list item, heading or table cell are exempt from the rule, as in axe.
 * Usage: tsx scripts/check-targets.ts http://localhost:3100 [/path/ …]   (no paths = every URL in /sitemap.xml)
 * Exits non-zero if any page has a small stand-alone target.
 */
import { chromium } from "playwright";

const [base, ...given] = process.argv.slice(2);

(async () => {
  const paths = given.length
    ? given
    : [...(await (await fetch(base + "/sitemap.xml")).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  // --single-process keeps Chromium launching on a loaded machine (headless_shell fails its mach port handshake).
  const browser = await chromium.launch({ chromiumSandbox: false, args: ["--single-process"] });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  let bad = 0;
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "domcontentloaded" });
    const small = await page.evaluate(() => {
      const inline = /^(P|LI|TD|TH|SPAN|EM|STRONG|B|I|H1|H2|H3|H4|H5|H6|DD|DT|FIGCAPTION|BLOCKQUOTE|LABEL)$/;
      const targets = [...document.querySelectorAll("main a[href], main button, main [role=button], main summary, main select")]
        .map((el) => ({ el, r: el.getBoundingClientRect() }))
        .filter((t) => t.r.width > 0 && t.r.height > 0);
      const out: string[] = [];
      for (const { el, r } of targets) {
        if (r.height >= 24 && r.width >= 24) continue;
        const parent = el.parentElement;
        // An inline link inside a block of text is exempt from the rule, as in axe.
        if (parent && (inline.test(parent.tagName) || getComputedStyle(parent).display.startsWith("inline"))) continue;
        if (el.tagName === "A" && parent && [...parent.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) continue;
        // A small target still passes when there is 24px of clear space around it, so grow its box to 24px each way
        // and see whether that reaches another target. Nothing in reach means the tap area is safe.
        const grow = { top: r.top - Math.max(0, (24 - r.height) / 2), bottom: r.bottom + Math.max(0, (24 - r.height) / 2), left: r.left - Math.max(0, (24 - r.width) / 2), right: r.right + Math.max(0, (24 - r.width) / 2) };
        const crowded = targets.some((o) => o.el !== el && o.r.left < grow.right && o.r.right > grow.left && o.r.top < grow.bottom && o.r.bottom > grow.top);
        if (!crowded) continue;
        out.push(`${el.tagName} ${Math.round(r.width)}x${Math.round(r.height)} ${JSON.stringify((el.textContent || "").trim().slice(0, 40))}`);
      }
      return out;
    });
    if (small.length) {
      bad++;
      console.log(`${p}: ${small.slice(0, 6).join(" | ")}${small.length > 6 ? ` (+${small.length - 6})` : ""}`);
    }
  }
  await browser.close();
  console.log(`tap targets: ${paths.length} pages, ${bad} with a target under 24px`);
  if (bad) process.exitCode = 1;
})();
