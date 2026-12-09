"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X, ZoomIn, ZoomOut } from "lucide-react";

export type GalleryItem = {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
  w?: number;
  h?: number;
  darkBg?: boolean;
};

/**
 * Full-bleed production art gallery with asymmetric feature layout and keyboard-accessible lightbox.
 * Preserves exact <img> src and alt in the SSR DOM for SEO parity while providing Awwwards inspection craft.
 */
export function LightboxGallery({
  items,
  featuredFirst = true,
  initialVisible,
}: {
  items: GalleryItem[];
  featuredFirst?: boolean;
  initialVisible?: number;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setOpenIdx(null);
    setZoomed(false);
    requestAnimationFrame(() => lastTrigger.current?.focus());
  }, []);

  const prev = useCallback(() => {
    setZoomed(false);
    setOpenIdx((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  }, [items.length]);

  const next = useCallback(() => {
    setZoomed(false);
    setOpenIdx((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (openIdx === null) return;
    closeBtn.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [openIdx, close, prev, next]);

  if (!items.length) return null;

  const active = openIdx !== null ? items[openIdx] : null;

  const renderTile = (item: GalleryItem, idx: number, featured: boolean) => (
    <button
      key={`${item.src}-${idx}`}
      type="button"
      onClick={(e) => {
        lastTrigger.current = e.currentTarget;
        setOpenIdx(idx);
      }}
      aria-label={`Inspect ${item.caption || item.alt} in full screen`}
      className={`group relative flex w-full min-w-0 cursor-zoom-in flex-col overflow-hidden rounded-[22px] border text-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${
        item.darkBg ? "border-ink/15 bg-ink" : "border-line-2 bg-panel"
      }`}
    >
      <div className={`relative w-full overflow-hidden ${featured ? "max-h-[760px]" : "aspect-[16/10]"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- exact src/alt preserved for SEO parity */}
        <img
          src={item.src}
          alt={item.alt}
          width={item.w}
          height={item.h}
          loading="lazy"
          decoding="async"
          className={`w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
            featured ? "h-auto object-cover object-top" : item.darkBg ? "size-full object-contain p-3" : "size-full object-cover object-top"
          }`}
        />
        <span
          aria-hidden
          className="pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3.5 py-2 font-[family-name:var(--font-display)] text-xs font-bold text-white opacity-90 shadow-lg backdrop-blur-md transition duration-300 group-hover:bg-[var(--color-lemon)] group-hover:text-ink"
        >
          <Expand className="size-3.5" />
          Inspect
        </span>
      </div>
      <div className={`flex items-center justify-between gap-3 px-5 py-4 ${item.darkBg ? "bg-stage-2 text-white" : "bg-white text-ink"}`}>
        <div className="min-w-0">
          {item.tag && (
            <p className={`font-[family-name:var(--font-display)] text-[11px] font-bold uppercase tracking-[0.09em] ${item.darkBg ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>
              {item.tag}
            </p>
          )}
          <p className={`mt-0.5 truncate font-[family-name:var(--font-display)] text-[15px] font-bold ${item.darkBg ? "text-white" : "text-ink"}`}>
            {item.caption || item.alt}
          </p>
        </div>
        <span aria-hidden className={`shrink-0 text-sm font-bold transition-transform duration-300 group-hover:translate-x-0.5 ${item.darkBg ? "text-white/70" : "text-muted"}`}>
          ↗
        </span>
      </div>
    </button>
  );

  const useSplit = featuredFirst && items.length >= 2 && items.length <= 4;
  const hasMore = !!initialVisible && items.length > initialVisible;

  return (
    <>
      {useSplit ? (
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">{renderTile(items[0], 0, true)}</div>
          <div className="grid min-w-0 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {items.slice(1).map((item, i) => renderTile(item, i + 1, false))}
          </div>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <div key={`${item.src}-${i}`} className={hasMore && !expanded && i >= initialVisible! ? "hidden" : "min-w-0"}>
                {renderTile(item, i, false)}
              </div>
            ))}
          </div>
          {hasMore && (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpanded((e) => !e)}
                className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink bg-transparent px-7 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-ink"
              >
                {expanded ? `Show fewer (${initialVisible} of ${items.length})` : `Show all ${items.length} frames`}
              </button>
            </div>
          )}
        </>
      )}

      {active && openIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.caption || active.alt}
          className="fixed inset-0 z-[100] flex flex-col bg-ink/95 p-4 text-white backdrop-blur-md sm:p-8"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          {/* Top toolbar */}
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 pb-4">
            <div className="min-w-0">
              <p className="font-mono text-xs text-white/60">
                {String(openIdx + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                {active.tag ? ` · ${active.tag}` : ""}
              </p>
              <p className="truncate font-[family-name:var(--font-display)] text-base font-bold text-white sm:text-lg">
                {active.caption || active.alt}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? "Zoom out" : "Zoom in"}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-[var(--color-lemon)]"
              >
                {zoomed ? <ZoomOut className="size-5" /> : <ZoomIn className="size-5" />}
              </button>
              <button
                ref={closeBtn}
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>

          {/* Stage image */}
          <div className="relative mx-auto flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center overflow-auto rounded-[20px] border border-white/10 bg-black/50 p-3 sm:p-6">
            {/* eslint-disable-next-line @next/next/no-img-element -- full-resolution lightbox view */}
            <img
              src={active.src}
              alt={active.alt}
              onClick={() => setZoomed((z) => !z)}
              className={`rounded-xl transition-transform duration-300 ${
                zoomed ? "max-w-none cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in object-contain"
              }`}
              style={zoomed ? { width: "min(1600px, 180vw)" } : undefined}
            />
          </div>

          {/* Prev / Next controls */}
          {items.length > 1 && (
            <div className="mx-auto mt-4 flex w-full max-w-[1360px] items-center justify-between gap-4">
              <button
                type="button"
                onClick={prev}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 font-[family-name:var(--font-display)] text-sm font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
              >
                <ChevronLeft className="size-4" /> Previous
              </button>
              <p className="hidden text-xs text-white/55 sm:block">Use ← → arrow keys · Click image to zoom · Esc to close</p>
              <button
                type="button"
                onClick={next}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 px-5 font-[family-name:var(--font-display)] text-sm font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
              >
                Next <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
