"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import site from "@/content/site.json";

type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

// Full pill nav at the top; scrolled down it collapses to logo + Book a call + menu. Links collapse through grid columns
// (animatable) instead of display:none; hysteresis (80px down / 40px up) stops flicker at the threshold.
export function Header() {
  const nav = site.nav as NavItem[];
  const [compact, setCompact] = useState(false);
  const [desktop, setDesktop] = useState(false);
  // Links may overflow (dropdown) only once the expand has finished.
  const [settled, setSettled] = useState(true);
  const state = useRef(false);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const next = state.current ? y >= 40 : y > 80;
      if (next === state.current) return;
      state.current = next;
      setSettled(false);
      setCompact(next);
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    const mq = window.matchMedia("(min-width: 768px)");
    const size = () => setDesktop(mq.matches);
    size();
    mq.addEventListener("change", size);
    return () => {
      window.removeEventListener("scroll", on);
      mq.removeEventListener("change", size);
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => {
    if (settled) return;
    const t = setTimeout(() => setSettled(true), 400);
    return () => clearTimeout(t);
  }, [settled, compact]);
  const linksOpen = desktop && !compact;
  const menuOpen = !desktop || compact;
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <div aria-hidden className="h-[84px]" />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
        <nav
          aria-label="Main"
          data-compact={compact}
          className="nav-pill pointer-events-auto flex w-full max-w-[1100px] items-center rounded-full border border-line-2 bg-paper/95 backdrop-blur-md md:w-auto"
        >
          <Link href="/" aria-label="Magic Motion Studio home" className="mr-2 inline-flex min-h-11 shrink-0 items-center">
            <Image src="/brand/logo-ink.png" alt="Magic Motion Studio" width={104} height={26} priority className="h-[26px] w-auto" />
          </Link>
          <div className="nav-collapse max-md:!hidden" data-open={linksOpen} data-settled={settled} inert={!linksOpen} aria-hidden={!linksOpen}>
          <ul className="nav-fade flex items-center">
            {nav.map((item) =>
              item.children ? (
                <li key={item.label} className="relative">
                  <details className="group">
                    <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 px-3 text-sm hover:text-pink-ink [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <span aria-hidden className="text-faint transition group-open:rotate-180">▾</span>
                    </summary>
                    <ul className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-line-2 bg-paper p-2 shadow-[0_20px_50px_rgb(18_18_20/0.1)]">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} className="block rounded-xl px-3 py-3 text-sm hover:bg-panel">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                </li>
              ) : (
                <li key={item.label}>
                  <Link href={item.href!} className="flex min-h-11 items-center whitespace-nowrap px-3 text-sm hover:text-pink-ink">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          </div>
          <Link href="/#book" className="ml-auto inline-flex min-h-11 items-center whitespace-nowrap rounded-full bg-ink px-5 text-sm font-semibold text-paper hover:bg-ink-2 md:ml-2">
            Book a call
          </Link>
          <div className="nav-collapse" data-open={menuOpen} data-settled={settled} inert={!menuOpen} aria-hidden={!menuOpen}>
          <details className="nav-fade">
            <summary aria-label="Menu" className="ml-1 flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-line-2 [&::-webkit-details-marker]:hidden">
              <span aria-hidden className="text-lg leading-none">☰</span>
            </summary>
            <div className="fixed inset-x-4 top-20 mx-auto max-w-md rounded-3xl border border-line-2 bg-paper p-4 shadow-[0_20px_50px_rgb(18_18_20/0.12)]">
              <ul className="flex flex-col">
                {nav
                  .flatMap((i): { label: string; href: string }[] => (i.children ? [{ label: i.label, href: "" }, ...i.children] : [{ label: i.label, href: i.href ?? "" }]))
                  .map((i, n) =>
                    i.href ? (
                      <li key={i.href + n}>
                        <Link href={i.href} className="block rounded-xl px-3 py-3 text-lg">
                          {i.label}
                        </Link>
                      </li>
                    ) : (
                      <li key={i.label} className="px-3 pt-3 text-[13px] font-semibold text-muted">
                        {i.label}
                      </li>
                    ),
                  )}
              </ul>
            </div>
          </details>
          </div>
        </nav>
      </header>
    </>
  );
}
