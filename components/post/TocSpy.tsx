"use client";
import { useEffect } from "react";

/**
 * Highlights the "On this page" entry for the section in view (owner 2026-12-03). Progressive: without JS the list
 * still works as plain anchors. Marks links with aria-current="location".
 */
export function TocSpy({ ids }: { ids: string[] }) {
  useEffect(() => {
    const links = (id: string) => document.querySelectorAll<HTMLAnchorElement>(`aside[aria-label="On this page"] a[href="#${id}"]`);
    const set = (id: string) => {
      document.querySelectorAll('aside[aria-label="On this page"] a[aria-current]').forEach((a) => a.removeAttribute("aria-current"));
      links(id).forEach((a) => a.setAttribute("aria-current", "location"));
    };
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    if (!els.length) return;
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = els[0].id;
      for (const e of els) if (e.getBoundingClientRect().top <= line) current = e.id;
      set(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return null;
}
