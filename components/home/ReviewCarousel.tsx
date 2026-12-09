"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Review = { name: string; role: string; text: string;
  /** Live review cards carry their own headline above the quote and a project line under the name. */
  headline?: string; meta?: string[] };

// One marked phrase per review; each must be an exact substring of the verbatim text.
const PHRASES = [
  "surpassed all expectations",
  "delivered on time",
  "Wouldn't hire any one else",
  "Incredibly talented animator",
  "ability to make required adjustments",
  "really good animators",
  "great attention to detail",
];

const MARK = "bg-[linear-gradient(var(--color-lemon),var(--color-lemon))] bg-[length:100%_3px] bg-[position:0_100%] bg-no-repeat [box-decoration-break:clone]";

function Quote({ text }: { text: string }) {
  const phrase = PHRASES.find((p) => text.includes(p));
  if (!phrase) return <>{text}</>;
  const at = text.indexOf(phrase);
  return (
    <>
      {text.slice(0, at)}
      <span className={MARK}>{phrase}</span>
      {text.slice(at + phrase.length)}
    </>
  );
}

const Stars = () => (
  <span aria-label="5 out of 5 stars" role="img" className="tracking-[2px] text-star">
    ★★★★★
  </span>
);

function FullReview({ r, onClose }: { r: Review; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-label={`Review from ${r.name}`}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      className="m-auto max-h-[85dvh] w-[calc(100%-32px)] max-w-[640px] overflow-y-auto rounded-[20px] border border-[var(--color-lemon)] bg-stage-2 text-on-stage backdrop:bg-ink/80"
    >
      <div className="p-6 lg:p-8">
        <div className="flex items-center justify-between gap-4">
          <Stars />
          <button
            type="button"
            autoFocus
            aria-label="Close review"
            onClick={() => dialog.current?.close()}
            className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-[var(--color-lemon)] text-[var(--color-lemon)] transition hover:bg-[var(--color-lemon)] hover:text-ink"
          >
            <span aria-hidden className="text-[28px] leading-none">×</span>
          </button>
        </div>
        <p className="mt-4 font-[family-name:var(--font-display)] text-[19px] font-medium leading-[1.5]">
          <Quote text={r.text} />
        </p>
        <p className="mt-6 text-sm">
          <strong className="font-semibold">{r.name}</strong>
          <span className="block text-on-stage-muted">{r.role}</span>
        </p>
      </div>
    </dialog>
  );
}

/**
 * The card shows 4 lines of the review. CSS `line-clamp` cuts wherever the fourth line runs out, mid-word
 * ("...services to anyon\u2026"), so the text is trimmed to the last whole word that fits and carries its own
 * ellipsis instead (owner, 2026-11-24). Measured in a hidden copy of the element at its real width, so the visible
 * text is set once: `line-clamp-4` stays as the safety net and for the pre-hydration render, which still carries the
 * whole review.
 */
function fitWords(el: HTMLElement, text: string, lines: number): string | null {
  const cs = getComputedStyle(el);
  const lh = parseFloat(cs.lineHeight);
  if (!el.clientWidth || !lh) return null;
  const probe = document.createElement("div");
  probe.setAttribute("aria-hidden", "true");
  probe.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;white-space:normal;overflow-wrap:${cs.overflowWrap};width:${el.clientWidth}px;font:${cs.fontWeight} ${cs.fontSize}/${cs.lineHeight} ${cs.fontFamily};letter-spacing:${cs.letterSpacing}`;
  document.body.append(probe);
  const max = lh * lines + 1;
  const fits = (t: string) => ((probe.textContent = t), probe.scrollHeight <= max);
  try {
    if (fits(text)) return null;
    const parts = text.split(/(\s+)/);
    let lo = 1;
    let hi = parts.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      if (fits(parts.slice(0, mid).join("").trimEnd() + "\u2026")) lo = mid;
      else hi = mid - 1;
    }
    return parts.slice(0, lo).join("").trimEnd().replace(/[,;:.\u2013\u2014-]+$/, "") + "\u2026";
  } finally {
    probe.remove();
  }
}

const LINES = 4;

function Card({ r, active }: { r: Review; active: boolean }) {
  const quote = useRef<HTMLQuoteElement>(null);
  const [clamped, setClamped] = useState(false);
  const [shown, setShown] = useState(r.text);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!active) return;
    const el = quote.current;
    if (!el) return;
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const cut = fitWords(el, r.text, LINES);
        setShown(cut ?? r.text);
        setClamped(cut !== null);
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [r.text, active]);
  return (
    <figure className="relative flex h-[320px] flex-col overflow-hidden rounded-[20px] border hair bg-stage-2 p-6 transition duration-200 hover:!border-[var(--color-lemon)] motion-safe:hover:-translate-y-1">
      <span aria-hidden className="pointer-events-none absolute right-5 top-1 font-serif text-[88px] leading-none text-[var(--color-lemon)] opacity-20">
        “
      </span>
      <Stars />
      {r.headline && <p className="mt-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{r.headline}</p>}
      <blockquote ref={quote} className="mt-4 line-clamp-4 font-[family-name:var(--font-display)] text-[19px] font-medium leading-[1.45] text-on-stage">
        <Quote text={shown} />
      </blockquote>
      {clamped && (
        <button
          type="button"
          aria-label={`Read more of the review from ${r.name}`}
          onClick={() => setOpen(true)}
          className="-my-2 inline-flex min-h-11 items-center self-start text-[15px] font-semibold text-[var(--color-lemon)] underline underline-offset-4"
        >
          Read more
        </button>
      )}
      <figcaption className="mt-auto text-sm">
        <strong className="font-semibold">{r.name}</strong>
        <span className="block text-on-stage-muted">{r.role}</span>
        {r.meta?.map((m) => (
          <span key={m} className="mt-1 block text-[13px] leading-snug text-on-stage-muted">
            {m}
          </span>
        ))}
      </figcaption>
      {open && <FullReview r={r} onClose={() => setOpen(false)} />}
    </figure>
  );
}

const ARROW = "flex size-12 items-center justify-center rounded-full border-2 border-[var(--color-lemon)] text-[20px] text-[var(--color-lemon)] transition hover:bg-[var(--color-lemon)] hover:text-ink disabled:pointer-events-none disabled:opacity-35";

export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [near, setNear] = useState(false);
  const [index, setIndex] = useState(0);
  const [stops, setStops] = useState(reviews.length);

  // Defer DOM measurement (fitWords + carousel stop math) until the carousel nears the viewport so
  // initial page load never pays forced reflows for a section far below the fold.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        io.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const step = () => {
    const el = track.current;
    const first = el?.children[0] as HTMLElement | undefined;
    const second = el?.children[1] as HTMLElement | undefined;
    return first && second ? second.offsetLeft - first.offsetLeft : 1;
  };
  const sync = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    const max = Math.ceil((el.scrollWidth - el.clientWidth - 1) / s);
    setStops(max + 1);
    setIndex(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1 ? max : Math.round(el.scrollLeft / s));
  }, []);
  useEffect(() => {
    if (!near) return;
    const el = track.current;
    if (!el) return;
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sync, near]);
  const go = (i: number) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: i * step(), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="Client reviews" className="mt-6">
      {/* Vertical padding keeps the hover lift from being clipped by the scroll container. */}
      <ul
        ref={track}
        tabIndex={0}
        aria-label="Client reviews, scrollable"
        onScroll={sync}
        className="-mx-1 flex snap-x snap-mandatory scroll-px-1 gap-4 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((r) => (
          <li key={r.name} className="min-w-0 shrink-0 basis-[85%] snap-start md:basis-[calc((100%-16px)/2)] lg:basis-[calc((100%-32px)/3)]">
            <Card r={r} active={near} />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex flex-wrap items-center">
          {Array.from({ length: stops }, (_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to review ${i + 1} of ${stops}`}
              aria-current={i === index ? "true" : undefined}
              onClick={() => go(i)}
              className="flex size-6 items-center justify-center"
            >
              <span aria-hidden className={`size-2.5 rounded-full transition-colors ${i === index ? "bg-[var(--color-lemon)]" : "bg-white/35"}`} />
            </button>
          ))}
        </div>
        <div className="flex shrink-0 gap-3">
          <button type="button" aria-label="Previous review" disabled={index === 0} onClick={() => go(index - 1)} className={ARROW}>
            <span aria-hidden>←</span>
          </button>
          <button type="button" aria-label="Next review" disabled={index >= stops - 1} onClick={() => go(index + 1)} className={ARROW}>
            <span aria-hidden>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
