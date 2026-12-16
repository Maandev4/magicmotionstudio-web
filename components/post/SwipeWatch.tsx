"use client";

import { useEffect } from "react";

/**
 * Article tables (`.swipe`, added in lib/postProse.ts): the fade and "Swipe to see more →" come from globals.css. This
 * hides both when the table fits the screen (data-fits) and the fade once the last column is reached (data-end).
 */
export function SwipeWatch() {
  useEffect(() => {
    const stops = [...document.querySelectorAll<HTMLElement>(".swipe")].map((box) => {
      const t = box.querySelector("table");
      if (!t) return () => {};
      const read = () => {
        box.toggleAttribute("data-fits", t.scrollWidth <= t.clientWidth + 1);
        box.toggleAttribute("data-end", t.scrollLeft + t.clientWidth >= t.scrollWidth - 4);
      };
      const ro = new ResizeObserver(read);
      ro.observe(t);
      t.addEventListener("scroll", read, { passive: true });
      return () => {
        ro.disconnect();
        t.removeEventListener("scroll", read);
      };
    });
    return () => stops.forEach((f) => f());
  }, []);
  return null;
}
