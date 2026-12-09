"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Horizontal snap scroller; arrow buttons on desktop, swipe everywhere. Items stay in the HTML. */
export function Scroller({ label, children }: { label: string; children: React.ReactNode }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let ro: ResizeObserver | null = null;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        sync();
        ro = new ResizeObserver(sync);
        ro.observe(el);
        io.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ro?.disconnect();
    };
  }, [sync]);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (first.offsetWidth + 20), behavior: reduce ? "auto" : "smooth" });
  };
  const arrow = "hidden size-12 items-center justify-center rounded-full border-2 border-ink text-xl transition hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30 lg:flex";
  return (
    <div role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="flex justify-end gap-3">
        <button type="button" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)} className={arrow}>
          <span aria-hidden>←</span>
        </button>
        <button type="button" aria-label="Next" disabled={edge.end} onClick={() => go(1)} className={arrow}>
          <span aria-hidden>→</span>
        </button>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={`${label}, scrollable`}
        onScroll={sync}
        className="-mx-4 mt-4 flex snap-x snap-mandatory scroll-px-4 gap-5 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
