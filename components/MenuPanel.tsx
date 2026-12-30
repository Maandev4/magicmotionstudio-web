"use client";

import pricing from "@/content/pricing.json";

const from = (id: string) => `From $${pricing.categories.find((c) => c.id === id)!.starter.toLocaleString("en-US")}`;
const aiPrice = (id: string) => `$${pricing.ai.tiers.find((p) => p.id === id)!.price.toLocaleString("en-US")}`;

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, ChevronDown, Sparkles, X, Menu } from "lucide-react";
import site from "@/content/site.json";
import { track } from "@/lib/track";

type NavLink = { label: string; href: string; badge?: string };
type Group = { title: string; links: NavLink[]; subgroups?: { title: string; links: NavLink[] }[] };

const DRAWER_GROUPS: Group[] = [
  {
    title: "Services",
    links: [
      { label: "Explainer videos", href: "/explainer-video-production/", badge: from("explainer") },
      { label: "2D animation", href: "/2d-animation-studio/", badge: from("2d") },
      { label: "Motion graphics", href: "/motion-graphics-services/", badge: from("motion") },
      { label: "Anime animation", href: "/anime-animation-studio/", badge: "Custom" },
      { label: "3D animation", href: "/3d-animation/", badge: "Custom" },
      { label: "Published pricing", href: "/explainer-video-pricing/" },
    ],
    subgroups: [
      {
        title: "AI Video",
        links: [
          { label: "AI Video Production", href: "/ai-video-production/", badge: `From ${aiPrice("spot")}` },
          { label: "AI Commercials", href: "/ai-commercial-production/", badge: aiPrice("commercial") },
          { label: "AI + 2D Animation", href: "/ai-animation-studio/", badge: aiPrice("hybrid") },
          { label: "AI Video Pricing", href: "/ai-video-cost/" },
        ],
      },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "SaaS & Software", href: "/saas-explainer-video/" },
      { label: "Startups", href: "/startup-explainer-video/" },
      { label: "Fintech", href: "/fintech-explainer-video/" },
      { label: "Healthcare", href: "/healthcare-explainer-video/" },
      { label: "Real estate", href: "/real-estate-explainer-video/" },
      { label: "Corporate", href: "/corporate-explainer-video/" },
    ],
  },
  {
    title: "Work & Studio",
    links: [
      { label: "Full portfolio", href: "/animation-portfolio/" },
      { label: "Case studies", href: "/case-studies/" },
      { label: "Animation blog", href: "/blogs/" },
      { label: "About us", href: "/about-us/" },
      { label: "Contact", href: "/contact/" },
    ],
  },
];

/**
 * Dark-stage mobile & compact Mega Drawer matching Magic Motion Studio's cinematic theme.
 * Closes on link click, route change (key={pathname}), outside tap, and Escape with focus return + phone scroll lock.
 */
export function MenuPanel({
  groups = DRAWER_GROUPS,
  onQuoteCta,
}: {
  groups?: Group[];
  onQuoteCta?: (e: React.MouseEvent) => void;
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string>("Services");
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
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="menu-panel"
        onClick={() => setOpen((v) => !v)}
        className={`ml-1 flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
          open ? "border-ink bg-ink text-[var(--color-lemon)]" : "border-line-2 text-ink hover:border-ink"
        }`}
      >
        {open ? <X className="size-[18px]" aria-hidden /> : <Menu className="size-[18px]" aria-hidden />}
      </button>

      {open && (
        <div
          ref={panel}
          id="menu-panel"
          data-menu="panel"
          className="fixed inset-x-3 top-[78px] mx-auto flex max-h-[calc(100svh-5.75rem)] max-w-[460px] flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0d0d1e]/98 text-white shadow-[0_28px_70px_rgb(5_5_18/0.65)] backdrop-blur-xl"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 85% 0%, rgb(245 79 133 / 0.14), transparent 65%), radial-gradient(ellipse 60% 50% at 15% 100%, rgb(96 165 245 / 0.12), transparent 65%)",
          }}
        >
          <div className="flex-1 overflow-y-auto overscroll-contain p-4">
            <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
              <Sparkles className="size-3" /> ★ {site.rating.value} Google · 1,000+ videos
            </p>

            <div className="flex flex-col gap-2">
              {groups
                .filter((g) => g?.links?.length)
                .map((g) => {
                  const isOpen = expanded === g.title;
                  return (
                    <div key={g.title} className="rounded-[20px] border border-white/10 bg-white/[0.03]">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded((cur) => (cur === g.title ? "" : g.title))}
                        className="flex min-h-12 w-full items-center justify-between px-4 font-[family-name:var(--font-display)] text-[14px] font-bold uppercase tracking-[0.08em] text-white"
                      >
                        <span>{g.title}</span>
                        <ChevronDown
                          aria-hidden
                          className={`size-4 text-[var(--color-lemon)] transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-white/10 px-2 py-2">
                          <ul className="flex flex-col gap-0.5">
                            {g.links.map((l) => (
                              <li key={`${l.label}-${l.href}`}>
                                <Link
                                  href={l.href}
                                  onClick={() => setOpen(false)}
                                  className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 text-[15px] font-medium text-white/90 transition hover:bg-white/[0.08] hover:text-[var(--color-lemon)]"
                                >
                                  <span>{l.label}</span>
                                  {l.badge && (
                                    <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-white/75">
                                      {l.badge}
                                    </span>
                                  )}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          {g.subgroups?.map((sub) => (
                            <div key={sub.title} className="mt-2 border-t border-white/10 pt-2.5">
                              <p className="px-3 pb-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                                {sub.title}
                              </p>
                              <ul className="flex flex-col gap-0.5">
                                {sub.links.map((l) => (
                                  <li key={`${l.label}-${l.href}`}>
                                    <Link
                                      href={l.href}
                                      onClick={() => setOpen(false)}
                                      className="flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 text-[15px] font-medium text-white/90 transition hover:bg-white/[0.08] hover:text-[var(--color-lemon)]"
                                    >
                                      <span>{l.label}</span>
                                      {l.badge && (
                                        <span className="rounded-full bg-white/[0.08] px-2.5 py-0.5 text-[11px] font-semibold text-white/75">
                                          {l.badge}
                                        </span>
                                      )}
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
                })}
            </div>
          </div>

          {/* Sticky conversion bar inside drawer */}
          <div className="border-t border-white/12 bg-black/35 p-3.5">
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/contact/"
                onClick={(e) => {
                  setOpen(false);
                  onQuoteCta?.(e);
                }}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--color-lemon)] px-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95"
              >
                Get a price <ArrowRight className="size-3.5" />
              </Link>
              <a
                href={site.calendly}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  track("cta_click", { label: "book_call", location: "mobile_drawer" });
                  setOpen(false);
                }}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/25 px-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-white transition hover:border-white hover:bg-white/10"
              >
                <Calendar className="size-3.5" /> Book call
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
