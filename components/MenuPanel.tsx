"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import site from "@/content/site.json";

type Group = { title: string; links: { label: string; href: string }[] };

/**
 * The ☰ panel (owner 2026-11-24). It closes on a link click, on any route change, on a click or tap outside it, and on
 * Escape, which returns focus to the button. The header gives it key={pathname}, so any route change remounts it closed. While it is open the button reports aria-expanded, page scroll is locked on
 * phones, and Tab stays inside the panel. Contents are grouped (Services / Industries / Company) and the panel scrolls
 * inside itself when the screen is short.
 */
export function MenuPanel({ groups = site.menu as Group[] }: { groups?: Group[] }) {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        button.current?.focus();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const stops = [button.current, ...panel.current.querySelectorAll<HTMLElement>("a[href], button")].filter(Boolean) as HTMLElement[];
      if (stops.length < 2) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    };
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    // Phones only: the page behind the panel must not scroll.
    const phone = window.matchMedia("(max-width: 767px)").matches;
    const prev = document.documentElement.style.overflow;
    if (phone) document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [open]);

  return (
    <div ref={wrap} className="contents">
      <button
        ref={button}
        type="button"
        data-menu="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen((v) => !v)}
        className="ml-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-2"
      >
        <span aria-hidden className="text-lg leading-none">{open ? "✕" : "☰"}</span>
      </button>
      {open && (
        <div
          ref={panel}
          id="menu-panel"
          data-menu="panel"
          className="fixed inset-x-4 top-20 mx-auto grid max-h-[calc(100svh-6.5rem)] max-w-md gap-4 overflow-y-auto overscroll-contain rounded-3xl border border-line-2 bg-paper p-5 shadow-[0_20px_50px_rgb(18_18_20/0.12)]"
        >
          {groups.filter((g) => g?.links?.length).map((g) => (
            <div key={g.title}>
              <p className="px-1 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.08em] text-muted">{g.title}</p>
              <ul className="mt-1 flex flex-col">
                {g.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-xl px-1 py-2.5 text-[17px] hover:text-pink-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
