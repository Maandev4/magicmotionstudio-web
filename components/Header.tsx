"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { PanelId } from "@/components/MegaMenu";
import { MenuPanel } from "@/components/MenuPanel";
import { track } from "@/lib/track";

// Code-split the desktop Mega Menu + its 20 Lucide icons so initial page loads & mobile download zero MegaMenu JS.
const MegaMenu = dynamic(() => import("@/components/MegaMenu"), { ssr: false });

/**
 * Floating pill navbar + dark-stage Awwwards Mega Menu.
 * Keeps visitors on-page to convert (#book / EstimateQuiz) instead of bouncing them back to "/".
 */
export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [compact, setCompact] = useState(false);
  const [desktop, setDesktop] = useState(true);
  const [settled, setSettled] = useState(true);
  const [active, setActive] = useState<PanelId | null>(null);
  const activeRef = useRef<PanelId | null>(null);
  const compactRef = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverOpenedRef = useRef<{ id: PanelId; at: number } | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const setActiveSync = useCallback((next: PanelId | null) => {
    activeRef.current = next;
    setActive(next);
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setActiveSync(null), 180);
  }, [clearCloseTimer, setActiveSync]);

  const openPanel = useCallback(
    (id: PanelId) => {
      clearCloseTimer();
      if (activeRef.current !== id) {
        hoverOpenedRef.current = { id, at: Date.now() };
      }
      setActiveSync(id);
    },
    [clearCloseTimer, setActiveSync],
  );

  const togglePanel = useCallback(
    (id: PanelId) => {
      clearCloseTimer();
      const justHovered =
        hoverOpenedRef.current &&
        hoverOpenedRef.current.id === id &&
        Date.now() - hoverOpenedRef.current.at < 500;
      if (justHovered) {
        hoverOpenedRef.current = null;
        setActiveSync(id);
        return;
      }
      setActiveSync(activeRef.current === id ? null : id);
    },
    [clearCloseTimer, setActiveSync],
  );

  // Close mega menu on route change (cleanup of pathname effect avoids sync setState warnings).
  useEffect(() => {
    return () => {
      clearCloseTimer();
      setActiveSync(null);
    };
  }, [pathname, clearCloseTimer, setActiveSync]);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const y = window.scrollY;
      const next = compactRef.current ? y >= 40 : y > 80;
      if (next === compactRef.current) return;
      compactRef.current = next;
      setSettled(false);
      setCompact(next);
      if (next) setActiveSync(null);
    };
    const on = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    const mq = window.matchMedia("(min-width: 768px)");
    const size = () => {
      setDesktop(mq.matches);
      if (!mq.matches) setActiveSync(null);
    };
    size();
    mq.addEventListener("change", size);
    return () => {
      window.removeEventListener("scroll", on);
      mq.removeEventListener("change", size);
      cancelAnimationFrame(frame);
    };
  }, [setActiveSync]);

  useEffect(() => {
    if (settled) return;
    const t = setTimeout(() => setSettled(true), 400);
    return () => clearTimeout(t);
  }, [settled, compact]);

  // Close mega menu on Escape or click outside.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveSync(null);
    };
    const onDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setActiveSync(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [active, setActiveSync]);

  // Smart conversion CTA: keeps the visitor on the current page when #book exists (or opens EstimateQuiz), else /contact/.
  const handleQuoteCta = (e: React.MouseEvent, location: string) => {
    track("cta_click", { label: "header_quote", location });
    setActiveSync(null);
    const hasQuiz = document.documentElement.hasAttribute("data-estimate-quiz");
    if (hasQuiz) {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent("mms:estimate"));
      return;
    }
    const book = document.getElementById("book");
    if (book) {
      e.preventDefault();
      book.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      });
      window.setTimeout(() => book.querySelector<HTMLElement>("input, button, textarea, select")?.focus({ preventScroll: true }), 450);
      return;
    }
    if (pathname !== "/contact/") {
      e.preventDefault();
      router.push("/contact/");
    }
  };

  const linksOpen = desktop && !compact;
  const menuOpen = !desktop || compact;

  const triggerCls = (id: PanelId) =>
    `flex min-h-11 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-3.5 font-[family-name:var(--font-display)] text-[14px] font-bold transition ${
      active === id ? "bg-ink text-white" : "text-ink hover:text-pink-ink"
    }`;

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <div aria-hidden className="h-[84px]" />
      <header
        ref={headerRef}
        onMouseLeave={scheduleClose}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-4"
      >
        <nav
          aria-label="Main"
          data-compact={compact}
          className="nav-pill pointer-events-auto flex w-full max-w-[1100px] items-center rounded-full border border-line-2 bg-paper/95 backdrop-blur-md md:w-auto"
        >
          <Link
            href="/"
            aria-label="Magic Motion Studio home"
            onClick={() => setActiveSync(null)}
            className="mr-2 inline-flex min-h-11 shrink-0 items-center"
          >
            <Image src="/brand/logo-ink.png" alt="Magic Motion Studio" width={104} height={26} priority className="h-[26px] w-auto" />
          </Link>

          <div
            className="nav-collapse max-md:!hidden"
            data-open={linksOpen}
            data-settled={settled}
            inert={!linksOpen}
            aria-hidden={!linksOpen}
          >
            <ul className="nav-fade flex items-center gap-0.5">
              {(
                [
                  { id: "services", label: "Services" },
                  { id: "industries", label: "Industries" },
                  { id: "work", label: "Work" },
                ] as const
              ).map((tab) => (
                <li key={tab.id} onMouseEnter={() => openPanel(tab.id)}>
                  <button
                    type="button"
                    aria-expanded={active === tab.id}
                    aria-controls={`mega-${tab.id}`}
                    onClick={() => togglePanel(tab.id)}
                    className={triggerCls(tab.id)}
                  >
                    {tab.label}
                    <ChevronDown
                      aria-hidden
                      className={`size-3.5 transition-transform duration-200 ${active === tab.id ? "rotate-180 text-[var(--color-lemon)]" : "text-faint"}`}
                    />
                  </button>
                </li>
              ))}
              <li onMouseEnter={() => setActiveSync(null)}>
                <Link
                  href="/explainer-video-pricing/"
                  onClick={() => setActiveSync(null)}
                  className={`flex min-h-11 items-center whitespace-nowrap rounded-full px-3.5 font-[family-name:var(--font-display)] text-[14px] font-bold transition ${
                    pathname === "/explainer-video-pricing/" ? "text-pink-ink" : "text-ink hover:text-pink-ink"
                  }`}
                >
                  Pricing
                </Link>
              </li>
              <li onMouseEnter={() => openPanel("studio")}>
                <button
                  type="button"
                  aria-expanded={active === "studio"}
                  aria-controls="mega-studio"
                  onClick={() => togglePanel("studio")}
                  className={triggerCls("studio")}
                >
                  Studio
                  <ChevronDown
                    aria-hidden
                    className={`size-3.5 transition-transform duration-200 ${active === "studio" ? "rotate-180 text-[var(--color-lemon)]" : "text-faint"}`}
                  />
                </button>
              </li>
            </ul>
          </div>

          <Link
            href="/contact/"
            onClick={(e) => handleQuoteCta(e, "header_pill")}
            className="ml-auto inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-paper transition hover:bg-ink-2 md:ml-2"
          >
            <span aria-hidden className="size-2 rounded-full bg-[var(--color-lemon)]" />
            Get a price
          </Link>

          <div
            className="nav-collapse max-md:!grid-cols-[1fr]"
            data-open={menuOpen}
            data-settled={settled}
            inert={desktop && !menuOpen}
            aria-hidden={desktop && !menuOpen}
          >
            <div className="min-w-0 overflow-hidden">
              <MenuPanel key={pathname} onQuoteCta={(e) => handleQuoteCta(e, "mobile_drawer")} />
            </div>
          </div>
        </nav>

        {active && linksOpen && (
          <MegaMenu
            active={active}
            onClose={() => setActiveSync(null)}
            onClearCloseTimer={clearCloseTimer}
            onScheduleClose={scheduleClose}
            onQuoteCta={handleQuoteCta}
          />
        )}
      </header>
    </>
  );
}
