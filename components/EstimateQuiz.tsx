"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Calendar, Check, Lock, X } from "lucide-react";
import site from "@/content/site.json";
import { FormTrap } from "@/components/FormTrap";
import { submitLead } from "@/lib/leadForm";
import { track } from "@/lib/track";

export type QuizPricing = {
  /** Currency symbol for the published prices ("$" unless the page sets another currency). */
  symbol?: string;
  categories: { id: string; starter: number; pro: number; premium?: number }[];
  revisions: string;
  /** AU pages keep the old quiz (Launch 60s / Growth 90s) until the AU phase (owner 2026-12-12). */
  legacy?: boolean;
  /** Extra length rule from pricing.json: +price per perSeconds over 60, first freeSeconds free. */
  extra?: { perSeconds: number; price: number; freeSeconds: number };
  standardIncludes: string[];
  proIncludes: string[];
  standardNote?: string;
  proNote?: string;
  calendly: string;
};

const NEEDS = [
  { label: "Explainer", category: "explainer" },
  { label: "2D animation", category: "2d" },
  { label: "Motion graphics", category: "motion" },
  { label: "Not sure", category: "explainer" },
] as const;

const LEGACY_LENGTHS = [
  { value: "60s", label: "60s · Launch" },
  { value: "90s", label: "90s · Growth" },
  { value: "30s", label: "30s" },
  { value: "Not sure", label: "Not sure" },
] as const;
// Every plan is priced on 60 seconds (owner 2026-12-12); shorter videos cost the same as 60 seconds.
const LENGTHS = [
  { value: "60s", label: "Up to 60s", seconds: 60 },
  { value: "90s", label: "90s", seconds: 90 },
  { value: "2 min", label: "2 min", seconds: 120 },
  { value: "Not sure", label: "Not sure", seconds: 60 },
] as const;

const OPEN_EVENT = "mms:estimate";
const money = (n: number, symbol = "$") => `${symbol}${n.toLocaleString("en-US")}`;

/** Any element can open the quote modal: <EstimateButton> or window.dispatchEvent(new Event("mms:estimate")). */
export function EstimateButton({
  children,
  className,
  location,
  preset,
}: {
  children: React.ReactNode;
  className?: string;
  location: string;
  preset?: { need: string; length: string };
}) {
  const router = useRouter();
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        track("cta_click", { label: "estimate", location });
        const hasListener =
          document.documentElement.hasAttribute("data-estimate-quiz") ||
          document.documentElement.hasAttribute("data-quote-redirect");
        if (hasListener) {
          window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: preset }));
          return;
        }
        const book = document.getElementById("book");
        if (book) {
          book.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            block: "start",
          });
          window.setTimeout(() => book.querySelector<HTMLElement>("input, button, textarea, select")?.focus({ preventScroll: true }), 450);
          return;
        }
        router.push("/contact/");
      }}
    >
      {children}
    </button>
  );
}

/**
 * Frictionless 1-screen instant quote modal:
 * Live price preview updates on tap (pre-selected by default or by pricing button preset),
 * with just Name + Work email required (optional 1-line note). Zero multi-step drop-off.
 */
export function EstimateQuiz({ pricing, source = "estimate-quiz" }: { pricing: QuizPricing; source?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [need, setNeed] = useState<string>("Explainer");
  const [length, setLength] = useState<string>("60s");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  // When the form loaded (with the page, not when the dialog opens), for the minimum fill time checked in /api/contact.
  const loadedAt = useRef(0);

  useEffect(() => {
    loadedAt.current = performance.now();
    const open = (e: Event) => {
      const preset = (e as CustomEvent<{ need: string; length: string } | undefined>).detail;
      setNeed(preset?.need || "Explainer");
      setLength(preset?.length || "60s");
      setState("idle");
      dialog.current?.showModal();
      window.setTimeout(() => nameRef.current?.focus(), 60);
    };
    window.addEventListener(OPEN_EVENT, open);
    document.documentElement.setAttribute("data-estimate-quiz", "");
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      document.documentElement.removeAttribute("data-estimate-quiz");
    };
  }, []);

  const cat =
    pricing.categories.find((c) => c.id === (NEEDS.find((n) => n.label === need)?.category ?? "explainer")) ??
    pricing.categories[0];
  const legacy = !!pricing.legacy;
  const pro = legacy && length === "90s";
  const unsure = need === "Not sure" || length === "Not sure";
  const sym = pricing.symbol ?? "$";
  // New plans: Launch (your script) and Growth (our script) at the chosen length, +$500 per extra 30 seconds.
  const secs = LENGTHS.find((l) => l.value === length)?.seconds ?? 60;
  const x = pricing.extra;
  const add = !x || secs - 60 <= x.freeSeconds ? 0 : Math.round(((secs - 60) / x.perSeconds) * x.price);
  const priceLabel = legacy
    ? unsure
      ? `${money(cat.starter, sym)}–${money(cat.pro, sym)}`
      : pro
        ? money(cat.pro, sym)
        : money(cat.starter, sym)
    : unsure
      ? `${money(cat.starter, sym)}–${money(cat.premium ?? cat.pro, sym)}`
      : money(cat.starter + add, sym);
  const tierLabel = legacy
    ? unsure
      ? "Estimated range"
      : pro
        ? "Growth plan · fixed price"
        : "Launch plan · fixed price"
    : unsure
      ? "Estimated range"
      : `with your script, or ${money(cat.pro + add, sym)} with ours`;
  const delivery = legacy ? "3–4 week delivery" : "About 3 weeks";
  const bullets = pro ? pricing.proIncludes : pricing.standardIncludes;
  const note = legacy ? (pro ? pricing.proNote : pricing.standardNote) : undefined;

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const userNote = String(f.get("note") ?? "").trim();
    const summary = `Quick quote modal: ${need} (${length}). Instant price shown: ${priceLabel} (${tierLabel}).`;
    f.set("need", need);
    f.set("budget", priceLabel);
    f.set("message", userNote ? `${userNote}\n\n${summary}` : summary);
    f.set("source", source);
    f.delete("note");
    setState("sending");
    try {
      await submitLead(f, loadedAt.current, { need, location: source });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const chip = (active: boolean) =>
    `min-h-10 cursor-pointer rounded-full border px-3.5 font-[family-name:var(--font-display)] text-[13px] font-bold transition ${
      active
        ? "border-ink bg-ink text-white"
        : "border-line-3 bg-white text-ink hover:border-ink"
    }`;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quiz-title"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      onKeyDown={(e) => {
        if (e.key !== "Tab" || !dialog.current) return;
        const focusable = [
          ...dialog.current.querySelectorAll<HTMLElement>("button, input, a[href]"),
        ].filter((x) => !x.hidden && x.offsetParent !== null);
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
      className="m-auto w-[calc(100%-24px)] max-w-[540px] max-h-[92dvh] overflow-y-auto rounded-[28px] border border-line-2 bg-white p-0 text-ink shadow-[0_32px_90px_rgb(13_13_30/0.45)] backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-7">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.1em] text-pink-ink">
              Instant estimate · Fixed quote in 24h
            </p>
            <h2
              id="quiz-title"
              className="mt-1 font-[family-name:var(--font-display)] !text-[26px] !font-black !leading-[1.1] tracking-[-0.03em] text-ink sm:!text-[30px]"
            >
              Get your quote in <span className="font-serif font-normal text-pink">15 seconds.</span>
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line-3 text-ink transition hover:border-ink hover:bg-panel"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        {state === "sent" ? (
          <div role="status" className="mt-6 rounded-[22px] bg-[#0d0d1e] p-6 text-white">
            <span className="inline-flex size-11 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink">
              <Check className="size-6" strokeWidth={2.5} aria-hidden />
            </span>
            <p className="mt-4 font-[family-name:var(--font-display)] text-[24px] font-black leading-tight">
              Got it, we have your brief.
            </p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">
              We&apos;ll send your fixed quote and recommended script direction within 1 business day (US hours). Want to talk sooner?
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={pricing.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95"
              >
                <Calendar className="size-4" aria-hidden /> Book a 30-min call
              </a>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="inline-flex min-h-12 cursor-pointer items-center rounded-full border border-white/25 px-5 font-[family-name:var(--font-display)] text-[14px] font-bold text-white hover:border-white"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={send} className="mt-4">
            {/* Live Price Preview Card */}
            <div
              aria-live="polite"
              className="rounded-[20px] bg-[#0d0d1e] px-5 py-4 text-white"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 70% 80% at 95% 0%, rgb(245 79 133 / 0.16), transparent 65%)",
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-[family-name:var(--font-display)] text-[32px] font-black leading-none tracking-[-0.03em] text-[var(--color-lemon)] sm:text-[36px]">
                    {priceLabel}
                  </span>
                  <span className="ml-2 text-[13px] font-semibold text-white/75">{tierLabel}</span>
                </div>
                <span className="rounded-full bg-white/10 px-2.5 py-1 font-[family-name:var(--font-display)] text-[11px] font-bold text-white/90">
                  {delivery}
                </span>
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12.5px] text-white/80">
                {bullets.slice(0, 4).map((b) => (
                  <li key={b} className="flex items-center gap-1.5">
                    <Check className="size-3.5 shrink-0 text-[var(--color-lemon)]" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              {note && <p className="mt-2 text-[12px] text-white/60">{note}</p>}
            </div>

            {/* Compact 1-tap selectors */}
            <div className="mt-4 grid gap-3">
              <div>
                <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                  Style
                </p>
                <div role="group" aria-label="Video style" className="mt-1.5 flex flex-wrap gap-1.5">
                  {NEEDS.map((n) => (
                    <button
                      key={n.label}
                      type="button"
                      aria-pressed={need === n.label}
                      onClick={() => setNeed(n.label)}
                      className={chip(need === n.label)}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.08em] text-muted">
                  Length
                </p>
                <div role="group" aria-label="Video length" className="mt-1.5 flex flex-wrap gap-1.5">
                  {(legacy ? LEGACY_LENGTHS : LENGTHS).map((l) => (
                    <button
                      key={l.value}
                      type="button"
                      aria-pressed={length === l.value}
                      onClick={() => setLength(l.value)}
                      className={chip(length === l.value)}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Only 2 required fields (+ optional 1-line note) */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block text-[13px] font-semibold text-ink-2">
                Your name
                <input
                  ref={nameRef}
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Alex Chen"
                  className="mt-1 block min-h-11 w-full rounded-xl border border-line-2 bg-panel/60 px-3.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block text-[13px] font-semibold text-ink-2">
                Work email
                <input
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="alex@company.com"
                  className="mt-1 block min-h-11 w-full rounded-xl border border-line-2 bg-panel/60 px-3.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-3 block text-[13px] font-semibold text-ink-2">
              Project link or quick idea <span className="font-normal text-muted">(optional)</span>
              <input
                name="note"
                type="text"
                maxLength={500}
                placeholder="e.g. yourwebsite.com, 60s homepage explainer"
                className="mt-1 block min-h-11 w-full rounded-xl border border-line-2 bg-panel/60 px-3.5 text-[15px] text-ink placeholder:text-muted/70 focus:border-ink focus:bg-white focus:outline-none"
              />
            </label>

            <FormTrap />

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-5 inline-flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 disabled:opacity-60"
            >
              {state === "sending" ? (
                "Sending…"
              ) : (
                <>
                  Get my fixed quote in 24h <ArrowRight className="size-4" aria-hidden />
                </>
              )}
            </button>

            {state === "error" && (
              <p role="alert" className="mt-3 rounded-xl border border-[#b0124f]/30 bg-pink-tint px-4 py-3 text-[13.5px] font-medium text-[#b0124f]">
                That didn&apos;t go through. Please try again or email{" "}
                <a href={`mailto:${site.email}`} className="underline">
                  {site.email}
                </a>
                .
              </p>
            )}

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-3.5 shrink-0" aria-hidden />
                <span>★ {site.rating.value} Google · No obligation</span>
              </span>
              <a
                href={pricing.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink underline underline-offset-4 hover:text-pink-ink"
              >
                Or book a 30-min call ↗
              </a>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
