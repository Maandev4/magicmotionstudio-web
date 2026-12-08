"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  Clapperboard,
  Cpu,
  Box,
  Film,
  HeartPulse,
  Home,
  Landmark,
  Layers,
  Mail,
  MapPin,
  Palette,
  Play,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import site from "@/content/site.json";
import { MenuPanel } from "@/components/MenuPanel";
import { track } from "@/lib/track";

type PanelId = "services" | "industries" | "work" | "studio";

const SERVICES = [
  {
    title: "Explainer Videos",
    href: "/explainer-video-production/",
    desc: "Turn complex products into demos that convert.",
    badge: "From $2,500",
    tone: "text-[var(--color-lemon)]",
    icon: Play,
  },
  {
    title: "2D Character Animation",
    href: "/2d-animation-studio/",
    desc: "Original characters, worlds, and fluid storytelling.",
    badge: "From $2,999",
    tone: "text-pink",
    icon: Palette,
  },
  {
    title: "Motion Graphics",
    href: "/motion-graphics-services/",
    desc: "Kinetic UI walkthroughs, icons, and data stories.",
    badge: "From $2,500",
    tone: "text-[#60a5f5]",
    icon: Layers,
  },
  {
    title: "Anime Animation",
    href: "/anime-animation-studio/",
    desc: "Frame-by-frame Japanese anime trailers & PVs.",
    badge: "Custom quote",
    tone: "text-pink",
    icon: Sparkles,
  },
  {
    title: "3D Animation",
    href: "/3d-animation/",
    desc: "Product visualization, hardware demos & 3D reels.",
    badge: "Custom quote",
    tone: "text-[#60a5f5]",
    icon: Box,
  },
  {
    title: "Corporate Explainers",
    href: "/corporate-explainer-video/",
    desc: "Brand-consistent films for enterprise & sales.",
    badge: "Fixed plans",
    tone: "text-[var(--color-lemon)]",
    icon: Briefcase,
  },
] as const;

const INDUSTRIES = [
  {
    title: "SaaS & Software",
    href: "/saas-explainer-video/",
    desc: "Boost trial sign-ups and shorten demo cycles.",
    icon: Cpu,
  },
  {
    title: "Startups & Pitch Decks",
    href: "/startup-explainer-video/",
    desc: "Make investors and early adopters get it fast.",
    icon: Rocket,
  },
  {
    title: "Fintech & Finance",
    href: "/fintech-explainer-video/",
    desc: "Build instant clarity and trust around money.",
    icon: Landmark,
  },
  {
    title: "Healthcare & MedTech",
    href: "/healthcare-explainer-video/",
    desc: "Accurate, warm explainers for patients & clinics.",
    icon: HeartPulse,
  },
  {
    title: "Real Estate & Property",
    href: "/real-estate-explainer-video/",
    desc: "Guide home buyers, builders, and brokerages.",
    icon: Home,
  },
  {
    title: "Corporate & Enterprise",
    href: "/corporate-explainer-video/",
    desc: "Aligned with strict brand & stakeholder teams.",
    icon: Building2,
  },
] as const;

const TOP_LOCATIONS = [
  { label: "New York", href: "/explainer-video-production-new-york/" },
  { label: "Los Angeles", href: "/explainer-video-production-los-angeles/" },
  { label: "San Francisco", href: "/explainer-video-production-san-francisco/" },
  { label: "Austin", href: "/explainer-video-production-austin/" },
  { label: "Sydney", href: "/explainer-video-production-sydney/" },
  { label: "Melbourne", href: "/explainer-video-production-melbourne/" },
] as const;

const FEATURED_WORK = [
  {
    title: "Bee-Bot Educational Series",
    href: "/bee-bot-educational-animation/",
    tag: "2D · 6 Sessions",
    poster: "/wall/beebot-720.webp",
  },
  {
    title: "BitBrawl Anime Short",
    href: "/bitbrawl/",
    tag: "Anime · Action",
    poster: "/wall/bitbrawl-720.webp",
  },
  {
    title: "Larry N' Leonard Pilot",
    href: "/larry-n-leonard-adult-animated-comedy-pilot/",
    tag: "2D · Comedy Pilot",
    poster: "/wall/larry-720.webp",
  },
] as const;

const MORE_WORK = [
  { label: "Bitzer AG (2D Explainer)", href: "/bitzer-ag-animated-explainer-video/" },
  { label: "Enter Tech · INCO Academy", href: "/educational-animation-series/" },
  { label: "Homes by WestBay", href: "/homes-by-westbay-real-estate-explainer-video/" },
  { label: "Sweden Rock Festival", href: "/work/sweden-rock-festival/" },
] as const;

const STUDIO_LINKS = [
  { title: "About Magic Motion", href: "/about-us/", desc: "10+ years, 1,000+ videos, USA & Australia.", icon: Users },
  { title: "Animation Blog & Guides", href: "/blogs/", desc: "Deep dives on budgets, scripts & styles.", icon: BookOpen },
  {
    title: "Explainer Cost Guide",
    href: "/how-much-does-an-explainer-video-really-cost-in-2026/",
    desc: "What actually moves animation pricing.",
    icon: Clapperboard,
  },
  {
    title: "Scriptwriting Guide",
    href: "/how-to-write-an-explainer-video-script/",
    desc: "How to structure a 60-second conversion script.",
    icon: Film,
  },
  { title: "Contact & Project Brief", href: "/contact/", desc: "Get a fixed quote within 24 hours.", icon: Mail },
] as const;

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

        {/* Desktop Dark-Stage Mega Menu Panel */}
        {active && linksOpen && (
          <div
            id={`mega-${active}`}
            role="region"
            aria-label={`${active} menu`}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={scheduleClose}
            className="pointer-events-auto mt-2.5 w-full max-w-[960px] overflow-hidden rounded-[28px] border border-white/15 bg-[#0d0d1e]/98 p-6 text-white shadow-[0_32px_80px_rgb(5_5_18/0.62)] backdrop-blur-xl transition motion-reduce:transition-none"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 70% at 85% 0%, rgb(245 79 133 / 0.14), transparent 65%), radial-gradient(ellipse 50% 60% at 10% 100%, rgb(96 165 245 / 0.12), transparent 65%)",
            }}
          >
            {active === "services" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="px-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                    Animation Services
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {SERVICES.map((s) => {
                      const Icon = s.icon;
                      return (
                        <Link
                          key={s.href}
                          href={s.href}
                          onClick={() => setActiveSync(null)}
                          className="group flex items-start gap-3.5 rounded-[18px] border border-transparent p-3 transition hover:border-white/15 hover:bg-white/[0.06]"
                        >
                          <span
                            aria-hidden
                            className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.07] ${s.tone} transition group-hover:scale-105 group-hover:bg-white/[0.12]`}
                          >
                            <Icon className="size-[18px]" />
                          </span>
                          <span className="min-w-0">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="font-[family-name:var(--font-display)] text-[15px] font-bold text-white group-hover:text-[var(--color-lemon)]">
                                {s.title}
                              </span>
                              <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-white/80">
                                {s.badge}
                              </span>
                            </span>
                            <span className="mt-1 block text-[13px] leading-snug text-white/65">{s.desc}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>

                {/* Right Conversion Spotlight */}
                <div className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-white/[0.04] p-5 lg:col-span-5">
                  <div>
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] border border-white/10 bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element -- on-demand mega menu preview */}
                      <img
                        src="/work/llc-booster/llc-booster-saas-launch-poster.webp"
                        alt="LLC Booster animated explainer preview"
                        width={640}
                        height={360}
                        className="size-full object-cover"
                      />
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-ink/85 px-2.5 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold text-[var(--color-lemon)] backdrop-blur-sm">
                        3–4 week delivery
                      </span>
                    </div>
                    <p className="mt-4 font-[family-name:var(--font-display)] text-[22px] font-black leading-tight tracking-[-0.02em] text-white">
                      Fixed price in <span className="font-serif font-normal text-pink">24 hours.</span>
                    </p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-white/70">
                      Script, design, animation, voiceover &amp; sound included.{" "}
                      <span className="text-[var(--color-lemon)]">★</span>{" "}
                      <strong className="text-white">{site.rating.value}</strong> {site.rating.label}.
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      href="/contact/"
                      onClick={(e) => handleQuoteCta(e, "mega_services_cta")}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95"
                    >
                      Get a price in 24h <ArrowRight className="size-4" />
                    </Link>
                    <Link
                      href="/explainer-video-pricing/"
                      onClick={() => setActiveSync(null)}
                      className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-white/85 transition hover:border-white/40 hover:text-white"
                    >
                      Compare Launch &amp; Growth plans <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {active === "industries" && (
              <div>
                <div className="flex items-center justify-between gap-4 px-2">
                  <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                    Built for Your Industry
                  </p>
                  <Link
                    href="/explainer-video-production/"
                    onClick={() => setActiveSync(null)}
                    className="inline-flex min-h-10 items-center gap-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold text-white/80 hover:text-[var(--color-lemon)]"
                  >
                    See all explainer production <ArrowRight className="size-3.5" />
                  </Link>
                </div>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {INDUSTRIES.map((ind) => {
                    const Icon = ind.icon;
                    return (
                      <Link
                        key={ind.href}
                        href={ind.href}
                        onClick={() => setActiveSync(null)}
                        className="group flex items-start gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.03] p-4 transition hover:border-[var(--color-lemon)]/40 hover:bg-white/[0.07]"
                      >
                        <span
                          aria-hidden
                          className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-white/[0.08] text-[#60a5f5] transition group-hover:bg-[var(--color-lemon)] group-hover:text-ink"
                        >
                          <Icon className="size-[18px]" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-[family-name:var(--font-display)] text-[15px] font-bold text-white group-hover:text-[var(--color-lemon)]">
                            {ind.title}
                          </span>
                          <span className="mt-1 block text-[13px] leading-snug text-white/65">{ind.desc}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 pr-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-white/55">
                    <MapPin className="size-3.5 text-pink" /> Top Locations:
                  </span>
                  {TOP_LOCATIONS.map((loc) => (
                    <Link
                      key={loc.href}
                      href={loc.href}
                      onClick={() => setActiveSync(null)}
                      className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-[13px] font-semibold text-white/85 transition hover:border-[var(--color-lemon)]/50 hover:text-[var(--color-lemon)]"
                    >
                      {loc.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {active === "work" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <div className="flex items-center justify-between px-1">
                    <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                      Featured Case Studies
                    </p>
                    <Link
                      href="/case-studies/"
                      onClick={() => setActiveSync(null)}
                      className="inline-flex min-h-9 items-center gap-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-white/80 hover:text-[var(--color-lemon)]"
                    >
                      All case studies <ArrowRight className="size-3.5" />
                    </Link>
                  </div>
                  <div className="mt-3 grid gap-3 sm:grid-cols-3">
                    {FEATURED_WORK.map((w) => (
                      <Link
                        key={w.href}
                        href={w.href}
                        onClick={() => setActiveSync(null)}
                        className="group overflow-hidden rounded-[18px] border border-white/12 bg-white/[0.04] transition hover:-translate-y-0.5 hover:border-[var(--color-lemon)]/50"
                      >
                        <div className="relative aspect-[16/10] overflow-hidden bg-black">
                          {/* eslint-disable-next-line @next/next/no-img-element -- on-demand mega menu case study card */}
                          <img
                            src={w.poster}
                            alt={w.title}
                            width={480}
                            height={300}
                            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute bottom-2 left-2 rounded-full bg-ink/85 px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold text-[var(--color-lemon)] backdrop-blur-sm">
                            {w.tag}
                          </span>
                        </div>
                        <p className="p-3 font-[family-name:var(--font-display)] text-[14px] font-bold leading-snug text-white group-hover:text-[var(--color-lemon)]">
                          {w.title}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-white/[0.04] p-4 lg:col-span-4">
                  <div>
                    <p className="px-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-white/55">
                      More Projects
                    </p>
                    <ul className="mt-2 flex flex-col gap-1">
                      {MORE_WORK.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setActiveSync(null)}
                            className="flex min-h-10 items-center justify-between rounded-xl px-2.5 text-[14px] font-semibold text-white/85 transition hover:bg-white/[0.08] hover:text-[var(--color-lemon)]"
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="size-3.5 opacity-60" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/animation-portfolio/"
                    onClick={() => setActiveSync(null)}
                    className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:bg-[var(--color-lemon)]"
                  >
                    <Film className="size-4" /> Explore full portfolio
                  </Link>
                </div>
              </div>
            )}

            {active === "studio" && (
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="px-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
                    Studio &amp; Resources
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {STUDIO_LINKS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setActiveSync(null)}
                          className="group flex items-start gap-3 rounded-[16px] border border-transparent p-3 transition hover:border-white/15 hover:bg-white/[0.06]"
                        >
                          <span
                            aria-hidden
                            className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.07] text-pink group-hover:bg-[var(--color-lemon)] group-hover:text-ink"
                          >
                            <Icon className="size-4" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-[family-name:var(--font-display)] text-[14px] font-bold text-white group-hover:text-[var(--color-lemon)]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block text-[12.5px] leading-snug text-white/65">{item.desc}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-white/[0.04] p-5 lg:col-span-5">
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[#60a5f5]">
                      {site.location}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-[22px] font-black leading-tight text-white">
                      Talk through your <span className="font-serif font-normal text-[var(--color-lemon)]">video idea.</span>
                    </p>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-white/70">
                      Book a free 30-minute strategy call or send a quick brief. Fixed quote returned within 1 business day.
                    </p>
                    <p className="mt-3 text-[13px] font-semibold text-white/85">
                      <span className="text-[var(--color-lemon)]">★</span> {site.rating.inline}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={site.calendly}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        track("cta_click", { label: "book_call", location: "mega_studio" });
                        setActiveSync(null);
                      }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95"
                    >
                      <Calendar className="size-4" /> Book a 30-min call
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 text-[13px] font-semibold text-white/75 underline underline-offset-4 hover:text-white"
                    >
                      {site.email}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
}
