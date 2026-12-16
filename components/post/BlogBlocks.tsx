import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Check, Lightbulb, Sparkles } from "lucide-react";
import type { Doc } from "@/lib/content";
import { planViews, startingPriceFor, usd } from "@/lib/pricing";
import { readMinutes } from "@/lib/render";
import { SwipeTable } from "@/components/pricing/SwipeTable";
import { BrandFallbackThumb, categoryMetaFor } from "@/components/post/BlogHeroMedia";

const LEGACY_LOGO = "/wp-content/uploads/2020/06/Magicmotionstudiologo.png";

/** Reusable wide table breakout wrapper (up to ~1000px on desktop, sticky header, zebra rows, mobile fade + swipe hint). */
export function WideTable({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`wide-table-breakout my-8 ${className}`}>
      <SwipeTable className="bg-white">{children}</SwipeTable>
    </div>
  );
}

/** Reusable 3-card pricing showcase (Animate Only / Growth / Premium) powered centrally from content/pricing.json. */
export function BlogPricingCards({ category = "explainer" }: { category?: "explainer" | "motion" }) {
  const plans = planViews(category);
  return (
    <div className="wide-table-breakout my-10 grid gap-5 md:grid-cols-3 md:items-stretch">
      {plans.map((p) => {
        const highlight = !!p.badge;
        return (
          <div
            key={p.id}
            className={`relative flex flex-col rounded-[22px] p-6 ${
              highlight
                ? "border border-ink bg-[#0d0d1e] text-white shadow-[0_24px_56px_rgb(13_13_30/0.28)] md:-my-2 md:py-8"
                : "border border-line bg-white text-ink shadow-[0_8px_24px_rgb(13_13_30/0.05)]"
            }`}
          >
            {p.badge && (
              <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-lemon)] px-3.5 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold text-ink">
                {p.badge}
              </span>
            )}
            <p className={`font-[family-name:var(--font-display)] text-[20px] font-black ${highlight ? "text-white" : "text-ink"}`}>
              {p.name}
            </p>
            <p className={`mt-0.5 text-[14px] font-semibold ${highlight ? "text-[#ff8fcd]" : "text-pink-ink"}`}>{p.subtitle}</p>
            <p className="mt-4 font-[family-name:var(--font-display)] text-[34px] font-black leading-none tracking-[-0.03em] tabular-nums">
              {usd(p.price)}
            </p>
            <p className={`mt-1.5 text-[13px] ${highlight ? "text-white/70" : "text-muted"}`}>
              60 sec · {p.delivery} · {p.revisions} rounds/stage
            </p>
            <ul className="mt-4 space-y-2 text-[14px] leading-snug">
              {p.ticks.slice(0, 6).map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check aria-hidden className={`mt-0.5 size-4 shrink-0 ${highlight ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} strokeWidth={2.75} />
                  <span className={highlight ? "text-white/90" : "text-ink-2"}>{t}</span>
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className={`mt-auto inline-flex min-h-11 w-full items-center justify-center rounded-full px-4 pt-0 font-[family-name:var(--font-display)] text-[14px] font-bold transition ${
                highlight
                  ? "mt-6 bg-[var(--color-lemon)] text-ink hover:brightness-95"
                  : "mt-6 border-2 border-ink text-ink hover:bg-ink hover:text-white"
              }`}
            >
              {p.button} <ArrowRight className="ml-1.5 size-4" />
            </a>
          </div>
        );
      })}
    </div>
  );
}

/** Key takeaways / At a glance summary card near the top of an article. */
export function KeyTakeawaysBox({ title = "At a glance", items }: { title?: string; items: string[] }) {
  return (
    <aside className="my-8 rounded-[22px] border border-line bg-gradient-to-br from-[#fffef2] via-white to-[#fdf7fb] p-6 shadow-[0_6px_24px_rgb(13_13_30/0.04)] sm:p-7">
      <p className="flex items-center gap-2 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-pink-ink">
        <Sparkles className="size-4" />
        {title}
      </p>
      <ul className="mt-3.5 space-y-2.5 text-[16px] leading-relaxed text-ink">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-[var(--color-lemon)] ring-2 ring-ink/15" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Big stat highlight callout with source attribution. */
export function StatCallout({ value, label, source }: { value: string; label: string; source?: string }) {
  return (
    <figure className="my-8 flex flex-col gap-2 rounded-[22px] border border-line bg-[#0d0d1e] p-6 text-white sm:flex-row sm:items-center sm:gap-6 sm:p-7">
      <span className="font-[family-name:var(--font-display)] text-[clamp(36px,4vw,52px)] font-black leading-none tracking-[-0.03em] text-[var(--color-lemon)] tabular-nums">
        {value}
      </span>
      <figcaption className="min-w-0">
        <p className="text-[17px] font-medium leading-snug text-white">{label}</p>
        {source && <p className="mt-1 text-[13px] text-white/65">Source: {source}</p>}
      </figcaption>
    </figure>
  );
}

/** Editorial pull quote. */
export function PullQuote({ quote, attribution }: { quote: string; attribution?: string }) {
  return (
    <blockquote className="my-8 rounded-r-[20px] border-l-4 border-[var(--color-lemon)] bg-panel/70 px-6 py-5 font-[family-name:var(--font-display)] text-[20px] font-bold leading-[1.45] text-ink">
      <p>{quote}</p>
      {attribution && <footer className="mt-2.5 font-[family-name:var(--font-roboto)] text-[14px] font-normal text-muted">{attribution}</footer>}
    </blockquote>
  );
}

/** Tip / Note callout box. */
export function NoteCallout({ label = "Studio tip", children }: { label?: string; children: ReactNode }) {
  return (
    <aside className="my-7 flex gap-3.5 rounded-[18px] border border-line bg-panel/80 p-5 text-[16px] leading-relaxed text-ink-2">
      <span aria-hidden className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink">
        <Lightbulb className="size-4" strokeWidth={2.25} />
      </span>
      <div className="min-w-0">
        <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.09em] text-ink">{label}</p>
        <div className="mt-1">{children}</div>
      </div>
    </aside>
  );
}

/** High-contrast inline CTA banner (navy + brand yellow button), reading starting price centrally from pricing.json. */
export function InlineBlogCta({
  headline = "Need a custom animated video for your team?",
  subline,
  ctaLabel = "Get a price in 24h",
  href = "#book",
  category = "explainer",
  anime = false,
}: {
  headline?: string;
  subline?: string;
  ctaLabel?: string;
  href?: string;
  category?: string;
  anime?: boolean;
}) {
  const start = startingPriceFor(category);
  const copy =
    subline ??
    (anime
      ? "Frame-by-frame anime trailers, PVs and pilots quoted to your brief within one business day."
      : `${start.summaryLine} Editable source files and SRT/VTT caption files included on every plan.`);
  return (
    <aside
      data-block="added"
      aria-label={headline}
      className="my-10 overflow-hidden rounded-[24px] bg-[#0d0d1e] p-6 text-white shadow-[0_20px_50px_rgb(13_13_30/0.22)] sm:p-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
            Magic Motion Studio
          </p>
          <p className="mt-1.5 font-[family-name:var(--font-display)] text-[22px] font-black leading-snug text-white">
            {headline}
          </p>
          <p className="mt-2 max-w-[54ch] text-[15.5px] leading-relaxed text-white/80">{copy}</p>
        </div>
        <a
          href={href}
          className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]"
        >
          {ctaLabel} <ArrowRight className="ml-1.5 size-4" />
        </a>
      </div>
    </aside>
  );
}

/** End-of-article Author Bio card. */
export function AuthorBioCard() {
  return (
    <aside
      data-block="added"
      aria-label="About the author"
      className="mt-12 rounded-[24px] border border-line bg-panel/70 p-6 sm:p-8"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div
          aria-hidden="true"
          className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#0d0d1e] font-[family-name:var(--font-display)] text-[20px] font-black text-[var(--color-lemon)] ring-4 ring-[var(--color-lemon)]/30"
        >
          UM
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-[family-name:var(--font-display)] text-[19px] font-black text-ink">Usman Masood</p>
            <span className="rounded-full bg-white px-3 py-0.5 text-[12px] font-bold text-ink-2 ring-1 ring-line">
              Founder, Magic Motion Studio
            </span>
          </div>
          <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2">
            Founder of Magic Motion Studio (est. 2016, New York). Over 1,000 custom 2D explainer, SaaS, healthcare, and educational animations delivered across 30+ countries, backed by a 4.9 rating from 100+ Google reviews.
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-[14px] font-bold">
            <Link href="/about-us/" className="inline-flex min-h-11 items-center text-ink underline underline-offset-4 hover:text-pink-ink">
              About our studio →
            </Link>
            <Link href="/explainer-video-pricing/" className="inline-flex min-h-11 items-center text-ink underline underline-offset-4 hover:text-pink-ink">
              See published pricing →
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

const fmtShort = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

function cleanExcerpt(description: string) {
  const sentences = description.match(/[^.?!]+(?:\.(?=\d)[^.?!]*)*[.?!]+/g) ?? [description];
  return (sentences.find((s) => !s.trim().endsWith("?")) ?? description).trim();
}

/**
 * Clean editorial blog card (used on /blogs/ index and end-of-article Related Articles grid).
 * Kept separate from components/home/BlogCard.tsx so /explainer-video-production/ design-lock stays untouched.
 */
export function EditorialBlogCard({
  doc,
  as: Tag = "h3",
  titleOverride,
}: {
  doc: Doc;
  as?: "h2" | "h3";
  titleOverride?: string;
}) {
  const cat = categoryMetaFor(doc);
  const img = doc.featuredImage && doc.featuredImage.src !== LEGACY_LOGO ? doc.featuredImage : null;
  return (
    <Link
      href={doc.path}
      className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_6px_20px_rgb(13_13_30/0.04)] transition duration-200 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_16px_36px_rgb(13_13_30/0.1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-[#0d0d1e]">
        {img ? (
          <Image
            src={img.src}
            alt={img.alt || doc.h1}
            fill
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 46vw, 94vw"
            className="object-cover transition-transform duration-300 ease-out motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
          />
        ) : (
          <BrandFallbackThumb category={cat} compact />
        )}
      </span>
      <span className="flex flex-1 flex-col p-5 sm:p-6">
        <span className="flex flex-wrap items-center gap-2 text-[12px] text-muted">
          <span className={`rounded-full px-2.5 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.06em] ${cat.pillBg}`}>
            {cat.label}
          </span>
          <span aria-hidden>·</span>
          <span>{readMinutes(doc)} min read</span>
          {doc.date && (
            <>
              <span aria-hidden>·</span>
              <time dateTime={doc.date}>{fmtShort(doc.date)}</time>
            </>
          )}
        </span>
        <Tag className="mt-3 line-clamp-3 font-[family-name:var(--font-display)] !text-[20px] !font-bold !leading-[1.26] !tracking-[-0.015em] text-ink group-hover:text-pink-ink">
          {titleOverride ?? doc.h1 ?? doc.title}
        </Tag>
        <span className="mt-2.5 line-clamp-2 text-[15px] leading-relaxed text-ink-2">
          {cleanExcerpt(doc.seo.description)}
        </span>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink group-hover:text-pink-ink">
          Read article <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
        </span>
      </span>
    </Link>
  );
}
