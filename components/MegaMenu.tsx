"use client";

import pricing from "@/content/pricing.json";

const from = (id: string) => `From $${pricing.categories.find((c) => c.id === id)!.starter.toLocaleString("en-US")}`;
const aiPrice = (id: string) => `$${pricing.ai.tiers.find((p) => p.id === id)!.price.toLocaleString("en-US")}`;

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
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
  Tag,
  Users,
  Video,
  Wand2,
} from "lucide-react";
import site from "@/content/site.json";
import { track } from "@/lib/track";

export type PanelId = "services" | "industries" | "work" | "studio";

const SERVICES = [
  {
    title: "Explainer Videos",
    href: "/explainer-video-production/",
    desc: "Turn complex products into demos that convert.",
    badge: from("explainer"),
    tone: "text-[var(--color-lemon)]",
    icon: Play,
  },
  {
    title: "2D Character Animation",
    href: "/2d-animation-studio/",
    desc: "Original characters, worlds, and fluid storytelling.",
    badge: from("2d"),
    tone: "text-pink",
    icon: Palette,
  },
  {
    title: "Motion Graphics",
    href: "/motion-graphics-services/",
    desc: "Kinetic UI walkthroughs, icons, and data stories.",
    badge: from("motion"),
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

const AI_SERVICES = [
  {
    title: "AI Video Production",
    href: "/ai-video-production/",
    desc: "Fixed-price AI commercials, brand films & ads.",
    badge: `From ${aiPrice("spot")}`,
    tone: "text-[var(--color-lemon)]",
    icon: Wand2,
  },
  {
    title: "AI Commercials",
    href: "/ai-commercial-production/",
    desc: "30s spots + 15s cutdown in 10 business days.",
    badge: aiPrice("commercial"),
    tone: "text-pink",
    icon: Video,
  },
  {
    title: "AI + 2D Animation",
    href: "/ai-animation-studio/",
    desc: "Human-drawn 2D characters inside AI worlds.",
    badge: aiPrice("hybrid"),
    tone: "text-[#60a5f5]",
    icon: Sparkles,
  },
  {
    title: "AI Video Pricing",
    href: "/ai-video-cost/",
    desc: "Published AI packages & monthly creative plan.",
    badge: "Fixed plans",
    tone: "text-[var(--color-lemon)]",
    icon: Tag,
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
  { title: "About Magic Motion", href: "/about-us/", desc: "10+ years, 1,000+ videos, based in New York.", icon: Users },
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

export default function MegaMenu({
  active,
  onClose,
  onClearCloseTimer,
  onScheduleClose,
  onQuoteCta,
}: {
  active: PanelId;
  onClose: () => void;
  onClearCloseTimer: () => void;
  onScheduleClose: () => void;
  onQuoteCta: (e: React.MouseEvent, location: string) => void;
}) {
  return (
    <div
      id={`mega-${active}`}
      role="region"
      aria-label={`${active} menu`}
      onMouseEnter={onClearCloseTimer}
      onMouseLeave={onScheduleClose}
      className={`pointer-events-auto mt-2.5 w-full ${
        active === "services" ? "max-w-[1140px]" : "max-w-[960px]"
      } overflow-hidden rounded-[28px] border border-white/15 bg-[#0d0d1e]/98 p-6 text-white shadow-[0_32px_80px_rgb(5_5_18/0.62)] backdrop-blur-xl transition motion-reduce:transition-none`}
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 70% at 85% 0%, rgb(245 79 133 / 0.14), transparent 65%), radial-gradient(ellipse 50% 60% at 10% 100%, rgb(96 165 245 / 0.12), transparent 65%)",
      }}
    >
      {active === "services" && (
        <div className="grid items-stretch gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.92fr)_minmax(0,0.88fr)]">
          <div>
            <p className="px-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
              Animation Services
            </p>
            <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
              {SERVICES.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={onClose}
                    className="group flex items-start gap-3 rounded-[16px] border border-transparent p-2.5 transition hover:border-white/15 hover:bg-white/[0.06]"
                  >
                    <span
                      aria-hidden
                      className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-white/[0.07] ${s.tone} transition group-hover:scale-105 group-hover:bg-white/[0.12]`}
                    >
                      <Icon className="size-[17px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="font-[family-name:var(--font-display)] text-[14.5px] font-bold leading-snug text-white group-hover:text-[var(--color-lemon)]">
                          {s.title}
                        </span>
                        <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-white/80">
                          {s.badge}
                        </span>
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-snug text-white/65">{s.desc}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <p className="px-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.11em] text-[var(--color-lemon)]">
              AI Video
            </p>
            <div className="mt-3 flex flex-col gap-1.5">
              {AI_SERVICES.map((s) => {
                const Icon = s.icon;
                return (
                  <Link
                    key={s.href}
                    href={s.href}
                    onClick={onClose}
                    className="group flex items-start gap-3 rounded-[16px] border border-transparent p-2.5 transition hover:border-white/15 hover:bg-white/[0.06]"
                  >
                    <span
                      aria-hidden
                      className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-white/[0.07] ${s.tone} transition group-hover:scale-105 group-hover:bg-white/[0.12]`}
                    >
                      <Icon className="size-[17px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-1.5">
                        <span className="font-[family-name:var(--font-display)] text-[14.5px] font-bold leading-snug text-white group-hover:text-[var(--color-lemon)]">
                          {s.title}
                        </span>
                        <span className="rounded-full bg-white/[0.08] px-2 py-0.5 text-[11px] font-semibold text-white/80">
                          {s.badge}
                        </span>
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-snug text-white/65">{s.desc}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[22px] border border-white/12 bg-white/[0.04] p-4">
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
                <span className="absolute bottom-2 left-2 rounded-full bg-ink/85 px-2.5 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold text-[var(--color-lemon)] backdrop-blur-sm">
                  3–4 week delivery
                </span>
              </div>
              <p className="mt-3.5 font-[family-name:var(--font-display)] text-[20px] font-black leading-tight tracking-[-0.02em] text-white">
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
                onClick={(e) => onQuoteCta(e, "mega_services_cta")}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink transition hover:brightness-95"
              >
                Get a price in 24h <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/explainer-video-pricing/"
                onClick={onClose}
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 px-4 font-[family-name:var(--font-display)] text-[13px] font-bold text-white/85 transition hover:border-white/40 hover:text-white"
              >
                Compare all three plans <ArrowUpRight className="size-3.5" />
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
              onClick={onClose}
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
                  onClick={onClose}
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
                onClick={onClose}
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
                onClick={onClose}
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
                  onClick={onClose}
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
                      onClick={onClose}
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
              onClick={onClose}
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
                    onClick={onClose}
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
                  onClose();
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
  );
}
