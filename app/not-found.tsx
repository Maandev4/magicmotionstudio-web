import { pricing, usd as usdPrice } from "@/lib/pricing";
import Link from "next/link";
import { ArrowRight, Film, Home, Mail, Sparkles } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="stage stage-glow relative isolate -mt-[84px] flex min-h-[min(100svh,880px)] items-center overflow-hidden pb-20 pt-[140px] text-white [--gx:50%] [--gy:15%]"
      style={
        {
          "--color-yellow": "var(--color-lemon)",
          "--color-star": "var(--color-lemon)",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto flex max-w-[920px] flex-col items-center px-4 text-center sm:px-8">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
          <Sparkles className="size-3.5" /> Error 404 · Scene Not Found
        </p>

        <h1
          className="mt-6 text-white [text-wrap:balance]"
          style={{
            fontSize: "clamp(48px, 7vw, 96px)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
          }}
        >
          This frame went{" "}
          <span className="relative inline-block whitespace-nowrap font-serif text-pink" style={{ lineHeight: "inherit" }}>
            missing.
            <svg
              aria-hidden
              viewBox="0 0 400 24"
              preserveAspectRatio="none"
              className="absolute -bottom-[0.06em] left-[2%] h-[0.18em] w-[96%] overflow-visible text-[#60a5f5]"
            >
              <path
                d="M3 15 C 60 7, 120 19, 190 12 S 320 6, 397 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={1}
                className="draw-on"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 max-w-[54ch] text-[19px] leading-relaxed text-white/80 lg:text-[21px]">
          The URL you followed does not exist or has moved. Head back to our homepage or jump straight into our work.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 min-[480px]:w-auto min-[480px]:flex-row min-[480px]:gap-4">
          <Link
            href="/"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 min-[480px]:w-auto"
          >
            <Home className="size-4" /> Back to home
          </Link>
          <Link
            href="/animation-portfolio/"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full border-2 border-white/75 px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-white transition hover:border-white hover:bg-white/10 min-[480px]:w-auto"
          >
            <Film className="size-4" /> Watch our portfolio
          </Link>
        </div>

        <nav aria-label="Helpful links" className="mt-12 grid w-full max-w-[680px] gap-3 sm:grid-cols-3">
          {[
            { href: "/case-studies/", label: "Case studies", sub: "Behind-the-scenes breakdowns" },
            { href: "/explainer-video-pricing/", label: "Published pricing", sub: `Plans from ${usdPrice(pricing.categories.find((c) => c.id === "explainer")!.starter)}` },
            { href: "/contact/", label: "Start a project", sub: "Fixed quote in 24 hours", icon: Mail },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group flex flex-col justify-between rounded-[20px] border border-white/15 bg-stage-2 p-5 text-left transition hover:-translate-y-1 hover:border-[var(--color-lemon)]/60"
            >
              <span className="flex items-center justify-between gap-2 font-[family-name:var(--font-display)] text-[16px] font-bold text-white group-hover:text-[var(--color-lemon)]">
                {l.label}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1.5 text-[13px] text-on-stage-muted">{l.sub}</span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
