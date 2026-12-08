"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { track } from "@/lib/track";
import { HEARD } from "@/components/QuotePanel";

export type QuizPricing = {
  /** Currency symbol for the published prices ("$" unless the page sets another currency). */
  symbol?: string;
  categories: { id: string; starter: number; pro: number }[];
  revisions: string;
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
];
const LENGTHS = ["30s", "60s", "90s", "Not sure"];
const WHEN = ["ASAP", "Within a month", "2+ months"];
const OPEN_EVENT = "mms:estimate";
const money = (n: number, symbol = "$") => `${symbol}${n.toLocaleString("en-US")}`;

/** Any element can open the quiz: <EstimateButton> or window.dispatchEvent(new Event("mms:estimate")). */
export function EstimateButton({ children, className, location, preset }: { children: React.ReactNode; className?: string; location: string; preset?: { need: string; length: string } }) {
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

// 3 questions, an instant estimate from pricing.json, then name + email to the existing /api/contact endpoint.
export function EstimateQuiz({ pricing, source = "estimate-quiz" }: { pricing: QuizPricing; source?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [need, setNeed] = useState("");
  const [length, setLength] = useState("");
  const [when, setWhen] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  // The answered button unmounts with its step, so move focus to the new step's heading instead of losing it.
  const stepFocus = useRef(false);
  useEffect(() => {
    if (!stepFocus.current) return;
    dialog.current?.querySelector<HTMLElement>("[data-step-focus]")?.focus();
  }, [step, state]);

  useEffect(() => {
    const open = (e: Event) => {
      const preset = (e as CustomEvent<{ need: string; length: string } | undefined>).detail;
      stepFocus.current = false;
      if (preset) {
        setNeed(preset.need);
        setLength(preset.length);
      }
      setStep(preset ? 2 : 0);
      setState("idle");
      dialog.current?.showModal();
    };
    window.addEventListener(OPEN_EVENT, open);
    document.documentElement.setAttribute("data-estimate-quiz", "");
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      document.documentElement.removeAttribute("data-estimate-quiz");
    };
  }, []);

  const cat = pricing.categories.find((c) => c.id === (NEEDS.find((n) => n.label === need)?.category ?? "explainer"))!;
  const pro = length === "90s";
  const unsure = need === "Not sure" || length === "Not sure";
  const sym = pricing.symbol ?? "$";
  const price = unsure ? `${money(cat.starter, sym)}–${money(cat.pro, sym)}` : pro ? `${money(cat.pro, sym)} · Growth` : `From ${money(cat.starter, sym)} · Launch`;
  const timeline = when === "ASAP" ? "3–4 weeks from kickoff (strategy call available this week)" : "ready in 3–4 weeks";
  const bullets = pro ? pricing.proIncludes : pricing.standardIncludes;
  const note = pro ? pricing.proNote : pricing.standardNote;
  const estimate = `${price} · ${timeline}`;

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    f.set("need", need === "Not sure" ? "Not sure" : need);
    f.set("budget", price);
    f.set("message", `Estimate quiz: ${need}, ${length}, ${when}. Shown: ${estimate}.`);
    f.set("source", source);
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: f, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { need, location: source });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const questions = [
    { title: "What do you need?", options: NEEDS.map((n) => n.label), value: need, set: setNeed },
    { title: "How long?", options: LENGTHS, value: length, set: setLength },
    { title: "When do you need it?", options: WHEN, value: when, set: setWhen },
  ];
  const q = questions[step];
  const total = 5;
  const opt = (on: boolean) =>
    `min-h-14 w-full rounded-2xl border-2 px-5 text-left text-[17px] font-semibold transition-colors ${on ? "border-ink bg-ink text-white" : "border-line-3 bg-white text-ink hover:border-ink"}`;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quiz-title"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      onKeyDown={(e) => {
        // Keep Tab inside the quiz (the native modal lets focus escape to the browser UI).
        if (e.key !== "Tab" || !dialog.current) return;
        const f = [...dialog.current.querySelectorAll<HTMLElement>("button, input, a[href]")].filter((x) => !x.hidden && x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }}
      className="m-0 h-full max-h-none w-full max-w-none bg-white text-ink backdrop:bg-ink/80 sm:m-auto sm:h-auto sm:max-h-[90dvh] sm:w-[calc(100%-32px)] sm:max-w-[520px] sm:rounded-[24px]"
    >
      <div className="flex min-h-full flex-col p-6 sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <p className="sr-only" aria-live="polite">{`Step ${Math.min(step + 1, total)} of ${total}`}</p>
          <div aria-hidden className="flex gap-1.5">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`h-2 rounded-full transition-all motion-reduce:transition-none ${i === step ? "w-6 bg-ink" : i < step ? "w-2 bg-ink" : "w-2 bg-line-3"}`} />
            ))}
          </div>
          <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="flex size-11 items-center justify-center rounded-full border border-line-3 text-xl">
            <span aria-hidden>×</span>
          </button>
        </div>

        {step < 3 && (
          <fieldset className="mt-6">
            <legend id="quiz-title" data-step-focus tabIndex={-1} className="font-[family-name:var(--font-display)] text-[28px] font-black leading-tight">
              {q.title}
            </legend>
            <div className="mt-5 flex flex-col gap-2.5">
              {q.options.map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={q.value === o}
                  onClick={() => {
                    q.set(o);
                    stepFocus.current = true;
                    setStep(step + 1);
                  }}
                  className={opt(q.value === o)}
                >
                  {o}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <div className="mt-6" aria-live="polite">
            <p id="quiz-title" data-step-focus tabIndex={-1} className="text-[15px] font-semibold text-muted">
              Your estimate · {need}, {length}
            </p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-[40px] font-black leading-none tracking-[-0.03em]">{price}</p>
            <p className="mt-2 text-[17px] text-ink-2">{timeline[0].toUpperCase() + timeline.slice(1)}</p>
            <ul className="mt-5 flex flex-col gap-2">
              {bullets.map((b) => (
                <li key={b} className="flex gap-2.5 text-[15px]">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] text-[var(--color-lemon)]">✓</span>
                  {b}
                </li>
              ))}
            </ul>
            {note && <p className="mt-3 text-[15px] text-ink-2">{note}</p>}
            <button type="button" onClick={() => {
                stepFocus.current = true;
                setStep(4);
              }} className="mt-7 min-h-14 w-full rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[17px] font-bold">
              Get your fixed quote in 24h <span aria-hidden>→</span>
            </button>
          </div>
        )}

        {step === 4 &&
          (state === "sent" ? (
            <div role="status" className="mt-6">
              <h2 id="quiz-title" data-step-focus tabIndex={-1} className="!text-[28px] !font-black">Thanks, we have your brief.</h2>
              <p className="mt-2 text-muted">You will get a fixed quote within 1 business day (US hours).</p>
              <a href={pricing.calendly} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-white">
                Book a 30-min call
              </a>
            </div>
          ) : (
            <form onSubmit={send} className="mt-6">
              <h2 id="quiz-title" data-step-focus tabIndex={-1} className="!text-[28px] !font-black !leading-tight">Get your fixed quote in 24h</h2>
              <p className="mt-1 text-[15px] text-muted">Estimate: {estimate}</p>
              <label className="mt-5 block text-sm font-medium text-ink-2">
                Name
                <input name="name" required autoComplete="name" className="mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base focus:border-pink focus:outline-none" />
              </label>
              <label className="mt-4 block text-sm font-medium text-ink-2">
                Work email
                <input name="email" type="email" required autoComplete="email" className="mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base focus:border-pink focus:outline-none" />
              </label>
              <label className="mt-4 block text-sm font-medium text-ink-2">
                How did you hear about us? <span className="font-normal text-muted">(optional)</span>
                <select name="heard" defaultValue="" className="mt-1 block min-h-11 w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-2 text-base focus:border-pink focus:outline-none">
                  <option value="">Choose one</option>
                  {HEARD.map((h) => (
                    <option key={h}>{h}</option>
                  ))}
                </select>
              </label>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <button type="submit" disabled={state === "sending"} className="mt-6 min-h-14 w-full rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] text-[17px] font-bold disabled:opacity-60">
                {state === "sending" ? "Sending…" : "Send my quote request →"}
              </button>
              {state === "error" && (
                <p role="alert" className="mt-4 rounded-xl border border-[#b0124f]/30 bg-pink-tint px-4 py-3 text-sm font-medium text-[#b0124f]">
                  That didn&apos;t go through. Please try again, or email info@magicmotionstudio.com.
                </p>
              )}
            </form>
          ))}

        {step > 0 && state !== "sent" && (
          <button type="button" onClick={() => {
              stepFocus.current = true;
              setStep(step - 1);
            }} className="mt-6 inline-flex min-h-11 items-center self-start text-[15px] font-semibold underline underline-offset-4">
            <span aria-hidden className="mr-1">←</span> Back
          </button>
        )}
      </div>
    </dialog>
  );
}
