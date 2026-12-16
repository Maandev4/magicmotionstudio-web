import Image from "next/image";
import type { Doc } from "@/lib/content";

const LEGACY_LOGO = "/wp-content/uploads/2020/06/Magicmotionstudiologo.png";

export type CategoryMeta = {
  label: string;
  accent: string;
  gradient: string;
  pillBg: string;
};

export function categoryMetaFor(doc: Pick<Doc, "path" | "categories" | "h1">): CategoryMeta {
  const s = `${doc.path} ${doc.h1 ?? ""} ${(doc.categories ?? []).join(" ")}`.toLowerCase();
  if (/healthcare|medical|patient|afib|clinical|cataract|hospital/.test(s)) {
    return {
      label: "Healthcare",
      accent: "#78d8d8",
      gradient: "from-[#0d1428] via-[#132542] to-[#0f3644]",
      pillBg: "bg-[#78d8d8] text-ink",
    };
  }
  if (/saas|product-demo|onboarding|software|cybersecurity|b2b/.test(s)) {
    return {
      label: "SaaS & Product",
      accent: "#fff259",
      gradient: "from-[#0d0d1e] via-[#18163a] to-[#261a4a]",
      pillBg: "bg-[var(--color-lemon)] text-ink",
    };
  }
  if (/educational|training|elearning|curriculum|classroom|school/.test(s)) {
    return {
      label: "Education & L&D",
      accent: "#fff259",
      gradient: "from-[#0d0f24] via-[#1d1c42] to-[#1a2f46]",
      pillBg: "bg-[var(--color-lemon)] text-ink",
    };
  }
  if (/cost|pric|budget|roi|source-files|how-long|timeline/.test(s)) {
    return {
      label: "Pricing & Buying",
      accent: "#fff259",
      gradient: "from-[#0d0d1e] via-[#1c1636] to-[#2e1635]",
      pillBg: "bg-[var(--color-lemon)] text-ink",
    };
  }
  if (/anime|manga|vtuber|sakuga/.test(s)) {
    return {
      label: "Anime",
      accent: "#ff3fac",
      gradient: "from-[#0d0d1e] via-[#241133] to-[#3a1238]",
      pillBg: "bg-pink text-white",
    };
  }
  if (/motion-graphics|2d-animation|frame-by-frame|storyboard|script|voiceover/.test(s)) {
    return {
      label: "2D & Craft",
      accent: "#78d8d8",
      gradient: "from-[#0d0d1e] via-[#141d38] to-[#18294a]",
      pillBg: "bg-[#78d8d8] text-ink",
    };
  }
  return {
    label: "Explainer",
    accent: "#fff259",
    gradient: "from-[#0d0d1e] via-[#171636] to-[#25163a]",
    pillBg: "bg-[var(--color-lemon)] text-ink",
  };
}

/** Branded fallback thumbnail card used in the blog index & related cards when a post has no image. */
export function BrandFallbackThumb({
  category,
  title,
  compact = false,
}: {
  category: CategoryMeta;
  title?: string;
  compact?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex size-full flex-col justify-between overflow-hidden bg-gradient-to-br ${category.gradient} ${compact ? "p-5" : "p-6 sm:p-8"} text-white`}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full opacity-25"
      >
        <defs>
          <pattern id="mms-grid" width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#mms-grid)" />
        <circle cx="530" cy="68" r="140" fill={category.accent} fillOpacity="0.22" />
        <circle cx="110" cy="310" r="120" fill="#ff3fac" fillOpacity="0.16" />
      </svg>
      <div className="relative flex items-center justify-between gap-2">
        {compact ? (
          <span className="inline-flex items-center gap-1.5 font-[family-name:var(--font-display)] text-[10.5px] font-bold uppercase tracking-[0.12em] text-white/75">
            <span className="inline-block size-2 rounded-full" style={{ background: category.accent }} />
            Magic Motion Studio
          </span>
        ) : (
          <>
            <span className={`inline-flex rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.09em] ${category.pillBg}`}>
              {category.label}
            </span>
            <span className="font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.12em] text-white/60">
              Magic Motion Studio
            </span>
          </>
        )}
      </div>
      {compact ? (
        <div className="relative flex items-center gap-3">
          <span
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08]"
            style={{ color: category.accent }}
          >
            <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-display)] text-[15px] font-bold leading-snug text-white/90">
            {category.label} Guide
          </span>
        </div>
      ) : (
        title && (
          <p className="relative max-w-[34ch] line-clamp-2 font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug text-white/95 sm:text-[22px]">
            {title}
          </p>
        )
      )}
      <div className="relative flex items-center gap-2 text-[12px] font-medium text-white/65">
        <span className="inline-block size-2 rounded-full" style={{ background: category.accent }} />
        <span>Custom 2D Animation &amp; Explainers</span>
      </div>
    </div>
  );
}

/**
 * Optional featured media slot under the article hero title.
 * Supports looping muted video (`doc.heroMedia`), real featured image, or a branded gradient editorial strip fallback.
 * Reserves media space cleanly at every viewport width to prevent layout shift (CLS = 0) and mobile overflow.
 */
export function BlogHeroMedia({ doc, category }: { doc: Doc; category: CategoryMeta }) {
  const media = doc.heroMedia;
  const feat = doc.featuredImage && doc.featuredImage.src !== LEGACY_LOGO ? doc.featuredImage : null;

  if (media?.type === "video") {
    return (
      <div className="relative mx-auto mt-8 w-full max-w-[920px] overflow-hidden rounded-[24px] border border-white/15 bg-[#0a0a18] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-video">
        <video
          src={media.src}
          poster={media.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={media.alt || doc.h1}
          className="size-full object-cover"
        />
      </div>
    );
  }

  if (media?.type === "image") {
    return (
      <div className="relative mx-auto mt-8 w-full max-w-[920px] overflow-hidden rounded-[24px] border border-white/15 bg-[#0a0a18] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-video">
        <Image
          src={media.src}
          alt={media.alt || doc.h1}
          fill
          priority
          sizes="(min-width: 1024px) 920px, calc(100vw - 32px)"
          className="object-cover"
        />
      </div>
    );
  }

  // Only show featuredImage in hero if it's a crisp /blog/ asset and not duplicated verbatim in the first body section
  const firstBodyHtml = doc.sections.slice(0, 2).map((s) => s.html).join("");
  if (feat && feat.src.startsWith("/blog/") && !firstBodyHtml.includes(feat.src)) {
    return (
      <div className="relative mx-auto mt-8 w-full max-w-[920px] overflow-hidden rounded-[24px] border border-white/15 bg-[#0a0a18] shadow-[0_24px_60px_rgba(0,0,0,0.45)] aspect-video">
        <Image
          src={feat.src}
          alt={feat.alt || doc.h1}
          fill
          priority
          sizes="(min-width: 1024px) 920px, calc(100vw - 32px)"
          className="object-cover"
        />
      </div>
    );
  }

  // If the post already opens with a body infographic/image, skip adding a redundant fallback hero card
  if (/<img\b/i.test(firstBodyHtml)) return null;

  // Branded gradient fallback strip for posts without hero media (no H1 duplication, full-width responsive without mobile clipping)
  return (
    <div
      aria-hidden="true"
      className={`relative mx-auto mt-8 w-full max-w-[920px] overflow-hidden rounded-[22px] border border-white/15 bg-gradient-to-br ${category.gradient} px-5 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.38)] sm:px-8 sm:py-6`}
    >
      <svg
        viewBox="0 0 920 180"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 size-full opacity-25"
      >
        <defs>
          <pattern id="mms-hero-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="920" height="180" fill="url(#mms-hero-grid)" />
        <circle cx="820" cy="40" r="140" fill={category.accent} fillOpacity="0.22" />
        <circle cx="90" cy="170" r="110" fill="#ff3fac" fillOpacity="0.16" />
      </svg>

      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 text-left">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`inline-flex rounded-full px-3 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.09em] ${category.pillBg}`}>
              {category.label}
            </span>
            <span className="font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.12em] text-white/65">
              Magic Motion Studio Guide
            </span>
          </div>
          <p className="mt-2.5 font-[family-name:var(--font-display)] text-[15px] font-semibold leading-snug text-white/90 sm:text-[17px]">
            Written by our production team: real studio pricing, workflows, and buyer benchmarks.
          </p>
        </div>

        <div className="hidden shrink-0 items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 sm:flex">
          <span className="inline-block size-2.5 rounded-full" style={{ background: category.accent }} />
          <span className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-white/85">
            1,000+ Videos Delivered
          </span>
        </div>
      </div>
    </div>
  );
}
