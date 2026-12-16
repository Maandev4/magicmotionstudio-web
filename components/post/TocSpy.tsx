"use client";

import { useEffect } from "react";

/**
 * Scroll-spy for the article TOC:
 * - Highlights active section (`aria-current="location"`),
 * - Smooth-scrolls TOC anchor clicks (respecting prefers-reduced-motion),
 * - Updates the mini reading progress bar & active step inside the TOC card.
 */
export function TocSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const navs = () => document.querySelectorAll<HTMLElement>('aside[aria-label="On this page"]');
    const set = (id: string, activeIdx: number) => {
      navs().forEach((nav) => {
        nav.querySelectorAll("a[aria-current]").forEach((a) => a.removeAttribute("aria-current"));
        nav.querySelectorAll<HTMLAnchorElement>(`a[href="#${id}"]`).forEach((a) => a.setAttribute("aria-current", "location"));
        const bar = nav.querySelector<HTMLElement>("[data-toc-progress]");
        if (bar && ids.length > 0) {
          bar.style.width = `${Math.round(((activeIdx + 1) / ids.length) * 100)}%`;
        }
        const counter = nav.querySelector<HTMLElement>("[data-toc-counter]");
        if (counter && ids.length > 0) {
          counter.textContent = `${activeIdx + 1} / ${ids.length}`;
        }
      });
    };

    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;

    const onScroll = () => {
      const line = window.innerHeight * 0.28;
      let idx = 0;
      for (let i = 0; i < els.length; i++) {
        if (els[i].getBoundingClientRect().top <= line) idx = i;
      }
      set(els[idx].id, idx);
    };

    const onClick = (ev: MouseEvent) => {
      const link = (ev.target as HTMLElement | null)?.closest<HTMLAnchorElement>('aside[aria-label="On this page"] a[href^="#s-"]');
      if (!link) return;
      const targetId = link.getAttribute("href")?.slice(1);
      if (!targetId) return;
      const target = document.getElementById(targetId);
      if (!target) return;
      ev.preventDefault();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      // Close mobile collapsible TOC dropdown after choosing a section
      const details = link.closest("details");
      if (details) details.open = false;
      history.replaceState(null, "", `#${targetId}`);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick);
    };
  }, [ids]);

  return null;
}
