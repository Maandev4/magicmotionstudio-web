"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { openQuote, track } from "@/lib/track";

export type WindowItem = {
  path: string;
  linkLabel: string; // "Read case study" or "View designs"
  title: string;
  chips: string; // "Anime · Game launch"
  headline: string;
  story: string;
  result: { value: string; label: string };
  second?: { value: string; label: string };
  poster: string;
  preview?: string;
  youtube?: string;
  quote?: { text: string; who: string; source: string };
  facts?: string[];
  need: string; // quote-form chip to preselect
  cta: string; // contextual CTA line
  tint: string; // "r g b" soft mood color
};

// Pin only where three full rows fit (short laptop screens get the plain list, never sliced rows).
const QUERY =
  "(min-width: 1024px) and (min-height: 860px) and (prefers-reduced-motion: no-preference)";
const MOTION = "(prefers-reduced-motion: no-preference)";
const sub = (q: string) => (cb: () => void) => {
  const mq = window.matchMedia(q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const useMq = (q: string) =>
  useSyncExternalStore(
    sub(q),
    () => window.matchMedia(q).matches,
    () => false,
  );
const GAP = 20;

/** Count large numbers ("210K+", "23") up once; small numbers and non-numbers ("1:06") render as written. */
function CountUp({ value, run }: { value: string; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);
  useEffect(() => {
    const m = value.match(/^(\d+(?:\.\d+)?)([KM]?)(\+?)$/);
    const el = ref.current;
    if (!m || !run || done.current || !el || (parseFloat(m[1]) < 20 && !m[2]))
      return;
    done.current = true;
    const target = parseFloat(m[1]);
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 900);
      el.textContent = `${Math.round(target * (1 - Math.pow(1 - k, 3)))}${m[2]}${m[3]}`;
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [value, run]);
  return <span ref={ref}>{value}</span>;
}

/** In-page player: YouTube (or the local preview when no upload exists yet), ESC/close, focus trapped. */
export function Lightbox({
  item,
  onClose,
}: {
  item: WindowItem;
  onClose: () => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    box.current?.querySelector<HTMLElement>("button")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !box.current) return;
      const f = [
        ...box.current.querySelectorAll<HTMLElement>(
          "button, a, iframe, video",
        ),
      ];
      if (!f.length) return;
      const i = f.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault();
        f[0].focus();
      }
    };
    document.addEventListener("keydown", key);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      prev?.focus();
    };
  }, [onClose]);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} video`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/80 p-4"
      onClick={onClose}
    >
      <div
        ref={box}
        className="w-full max-w-[1100px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-center justify-between text-paper">
          <p className="text-lg font-semibold">{item.title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="flex size-11 items-center justify-center rounded-full bg-paper/15 text-xl hover:bg-paper/25"
          >
            ✕
          </button>
        </div>
        <div className="relative aspect-video overflow-hidden rounded-[20px] bg-black">
          {item.youtube ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${item.youtube}?autoplay=1&rel=0`}
              title={`${item.title} by Magic Motion Studio`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 size-full"
            />
          ) : (
            <video
              src={item.preview}
              poster={item.poster}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 size-full object-contain"
            />
          )}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-paper/80">{item.chips}</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              openQuote(item.need, `lightbox_${item.title}`);
            }}
            className="min-h-12 rounded-full bg-yellow px-6 font-semibold text-ink"
          >
            Get a price for a video like this
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({
  w,
  active,
  pinned,
  height,
  onPlay,
}: {
  w: WindowItem;
  active: boolean;
  pinned: boolean;
  height?: number;
  onPlay: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const hover = (on: boolean) => {
    const v = video.current;
    if (!v) return;
    if (on) {
      if (!v.src) v.src = v.dataset.src!;
      v.play().catch(() => {});
    } else v.pause();
  };
  return (
    <article
      className={`grid gap-5 lg:grid-cols-[30fr_42fr_28fr] ${pinned ? "" : "lg:min-h-[300px]"}`}
      style={pinned ? { height } : undefined}
    >
      <div className="flex min-h-0 flex-col gap-2">
        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-pink-ink">
          {w.chips}
        </p>
        <h3 className="line-clamp-2 text-[22px] font-semibold leading-[1.15] tracking-[-0.025em]">
          {w.headline}
        </h3>
        <p className="line-clamp-2 text-[15px] leading-relaxed text-muted">
          {w.story}
        </p>
        <div className="mt-1 flex items-end gap-4">
          <p>
            <span className="block text-[40px] font-semibold leading-none tracking-[-0.03em] text-pink-ink">
              <CountUp value={w.result.value} run={active} />
            </span>
            <span className="mt-1 block text-xs text-faint">
              {w.result.label}
            </span>
          </p>
          {w.second && (
            <p className="mb-0.5 rounded-full border border-line-2 bg-paper/70 px-3 py-1 text-[13px] text-ink-2">
              <strong className="font-semibold">{w.second.value}</strong>{" "}
              {w.second.label}
            </p>
          )}
        </div>
      </div>
      {!w.youtube && !w.preview ? (
        <Link
          href={w.path}
          className={`group relative overflow-hidden rounded-[20px] border border-line bg-panel ${pinned ? "h-full" : "aspect-[16/10] lg:aspect-auto"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- style-frame poster */}
          <img
            src={w.poster}
            srcSet={w.poster.endsWith(".webp") ? `${w.poster.replace(/\.webp$/, "-sm.webp")} 640w, ${w.poster} 1280w` : undefined}
            sizes="(min-width: 1024px) 40vw, 86vw"
            alt={`${w.title}: ${w.headline}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-3 top-3 rounded-full bg-paper px-3 py-1 text-xs font-semibold">
            Style frames
          </span>
        </Link>
      ) : (
        <button
          type="button"
          onClick={onPlay}
          onMouseEnter={() => hover(true)}
          onMouseLeave={() => hover(false)}
          onFocus={() => hover(true)}
          onBlur={() => hover(false)}
          aria-label={`Play ${w.title}`}
          className={`group relative overflow-hidden rounded-[20px] border border-line bg-ink text-left ${pinned ? "h-full" : "aspect-[16/10] lg:aspect-auto"}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- final-frame poster */}
          <img
            src={w.poster}
            srcSet={w.poster.endsWith(".webp") ? `${w.poster.replace(/\.webp$/, "-sm.webp")} 640w, ${w.poster} 1280w` : undefined}
            sizes="(min-width: 1024px) 40vw, 86vw"
            alt={`${w.title}: ${w.headline}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {w.preview && (
            <video
              ref={video}
              data-src={w.preview}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden
              className="absolute inset-0 size-full object-cover opacity-0 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
            />
          )}
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-lg shadow-[0_10px_30px_rgb(0_0_0/0.15)] transition group-hover:scale-105"
          >
            ▶
          </span>
        </button>
      )}
      <div className="flex min-h-0 flex-col gap-2">
        <div
          className="flex min-h-0 flex-1 flex-col justify-between gap-3 rounded-[20px] border border-line p-4"
          style={{
            background:
              "radial-gradient(120% 70% at 50% 118%, rgb(255 197 49 / .45), rgb(255 61 139 / .16) 45%, rgb(255 255 255 / 0) 75%), var(--color-paper)",
          }}
        >
          <div className="flex flex-col gap-2">
            <span className="text-lg font-semibold">{w.title}</span>
            {w.quote ? (
              <figure>
                <blockquote
                  className={`text-[15px] leading-snug ${pinned ? "line-clamp-2" : ""}`}
                >
                  {w.quote.text}
                </blockquote>
                <figcaption className="mt-1 text-xs text-muted">
                  {w.quote.who} · {w.quote.source}
                </figcaption>
              </figure>
            ) : (
              <ul className="flex flex-col gap-0.5 text-[14px] text-muted">
                {w.facts?.slice(0, 2).map((f) => (
                  <li key={f}>· {f}</li>
                ))}
              </ul>
            )}
          </div>
          <Link
            href={w.path}
            className="rounded-full bg-ink px-5 py-2.5 text-center text-[15px] font-semibold text-paper hover:bg-ink-2"
          >
            {w.linkLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}

// "Work that did a job": pinned 3-row window, one whole row per scroll step, project index on the side.
export function ResultsWindow({
  items,
  heading,
  footer,
}: {
  items: WindowItem[];
  heading: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const pinned = useMq(QUERY);
  const motion = useMq(MOTION);
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const [rowH, setRowH] = useState(220);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<WindowItem | null>(null);
  const n = items.length;
  const steps = Math.max(0, n - 3);
  const step = rowH + GAP;

  useEffect(() => {
    if (!pinned) return;
    const measure = () => {
      const avail =
        window.innerHeight -
        (head.current?.offsetHeight ?? 180) -
        32 -
        32 -
        (footer ? 80 : 0);
      setRowH(Math.max(190, Math.min(230, Math.floor((avail - 2 * GAP) / 3))));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pinned, footer]);

  // Scroll → whole-row target; eased quickly and always settles on an exact row.
  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    let cur = 0;
    const frame = () => {
      const s = section.current;
      if (s) {
        const dist = Math.max(1, s.offsetHeight - window.innerHeight);
        const p = Math.min(
          1,
          Math.max(0, -s.getBoundingClientRect().top / dist),
        );
        const target = Math.min(steps, Math.round(p * steps));
        cur += (target - cur) * 0.22;
        if (Math.abs(target - cur) < 0.002) cur = target;
        if (list.current)
          list.current.style.transform = `translate3d(0, ${-cur * step}px, 0)`;
        setActive((prev) => (prev === target ? prev : target));
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [pinned, steps, step]);

  const goTo = useCallback(
    (i: number) => {
      const s = section.current;
      if (!pinned || !s) return;
      const dist = s.offsetHeight - window.innerHeight;
      const k = Math.min(i, steps);
      window.scrollTo({
        top:
          s.getBoundingClientRect().top +
          window.scrollY +
          (steps ? k / steps : 0) * dist +
          2,
        behavior: motion ? "smooth" : "auto",
      });
    },
    [pinned, steps, motion],
  );

  const play = (w: WindowItem) => {
    track("video_play", { label: w.title, location: "home_results" });
    setOpen(w);
  };
  // The highlighted project in the index = the top visible row; its mood tints the section very softly.
  const tint = items[active]?.tint ?? "255 255 255";

  if (!pinned)
    return (
      <section
        id="work"
        className="mx-auto max-w-[1200px] px-4 pt-[72px] sm:px-8 lg:pt-[120px]"
      >
        <div>{heading}</div>
        {/* Mobile / reduced motion / short screens: one swipeable card per project. */}
        <ul className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-10 lg:overflow-visible lg:px-0 [scrollbar-width:none]">
          {items.map((w) => (
            <li
              key={w.path}
              className="w-[86vw] shrink-0 snap-start sm:w-[64vw] lg:w-auto motion-safe:animate-[fadeup_.7s_ease-out_both]"
            >
              <Row w={w} active={false} pinned={false} onPlay={() => play(w)} />
            </li>
          ))}
        </ul>
        {footer && <div className="mt-8">{footer}</div>}
        {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
      </section>
    );

  return (
    <section
      id="work"
      ref={section}
      className="relative"
      style={{ height: `calc(100vh + ${steps} * max(${step}px, 70vh))` }}
    >
      <div
        className="sticky top-0 h-screen transition-[background-color] duration-700"
        style={{ backgroundColor: `rgb(${tint} / 0.07)` }}
      >
        <div
          ref={head}
          className="mx-auto w-full max-w-[1200px] px-8 pt-[88px]"
        >
          {heading}
        </div>
        <div className="mx-auto mt-8 w-full max-w-[1200px] px-8">
          <div
            className="overflow-hidden"
            style={{ height: 3 * rowH + 2 * GAP }}
          >
            <ol
              ref={list}
              className="flex flex-col will-change-transform"
              style={{ gap: GAP }}
            >
              {items.map((w, i) => (
                <li key={w.path} onFocusCapture={() => goTo(i)}>
                  <Row
                    w={w}
                    active={i >= active && i < active + 3}
                    pinned
                    height={rowH}
                    onPlay={() => play(w)}
                  />
                </li>
              ))}
            </ol>
          </div>
          {footer && <div className="mt-6">{footer}</div>}
        </div>
      </div>
      {open && <Lightbox item={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
