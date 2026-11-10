"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

const TYPES = ["Explainer", "2D animation", "Motion graphics", "Not sure"];

// Email first (one field above the fold), then a 2-step modal: video type, then name. Posts to the same
// /api/contact endpoint as the homepage form, with the honeypot and source="service-hero".
export function HeroCapture({ preselect = "Explainer" }: { preselect?: string }) {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [need, setNeed] = useState(TYPES.includes(preselect) ? preselect : "Explainer");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const dialog = useRef<HTMLDialogElement>(null);
  const honey = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (step > 0 && !d.open) d.showModal();
    if (step === 0 && d.open) d.close();
  }, [step]);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = String(new FormData(e.currentTarget).get("name") ?? "");
    setState("sending");
    const body = new FormData();
    body.set("email", email);
    body.set("name", name);
    body.set("need", need);
    body.set("source", "service-hero");
    body.set("website", honey.current?.value ?? "");
    try {
      const res = await fetch("/api/contact", { method: "POST", body, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { need, location: "service-hero" });
      setState("sent");
    } catch {
      setState("error");
    }
  };

  const chip = (t: string) =>
    `min-h-11 rounded-full border-2 px-4 text-[15px] font-semibold ${need === t ? "border-ink bg-ink text-white" : "border-line-3 bg-white text-ink"}`;

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          track("cta_click", { label: "hero_email", location: "service-hero" });
          setStep(1);
        }}
        className="mt-7 flex flex-col gap-2.5 sm:flex-row"
      >
        <label htmlFor="hero-email" className="sr-only">
          Work email
        </label>
        <input
          id="hero-email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-14 min-w-0 flex-1 rounded-full border-2 border-white/25 bg-white/10 px-6 text-[17px] text-white placeholder:text-white/50 focus:border-[var(--color-lemon)] focus:outline-none"
        />
        <button type="submit" className="min-h-14 shrink-0 whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95">
          Get my price <span aria-hidden>→</span>
        </button>
      </form>
      <p className="mt-3 text-[13px] text-white/60">Fixed price in 24h · No call needed · Full rights to your video</p>

      <dialog
        ref={dialog}
        aria-labelledby="hero-step-title"
        onClose={() => setStep(0)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[calc(100%-32px)] max-w-[480px] rounded-[24px] bg-white text-ink backdrop:bg-ink/80"
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] font-semibold text-muted">{state === "sent" ? "Done" : `Step ${step} of 2`}</p>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="flex size-11 items-center justify-center rounded-full border border-line-3 text-xl">
              <span aria-hidden>×</span>
            </button>
          </div>
          {state === "sent" ? (
            <div role="status">
              <h2 id="hero-step-title" className="mt-3 !text-[28px] !font-black">Thanks, we have your brief.</h2>
              <p className="mt-2 text-muted">You will get a fixed price at {email} within 1 business day (US hours).</p>
            </div>
          ) : step === 1 ? (
            <div>
              <h2 id="hero-step-title" className="mt-3 !text-[26px] !font-black !leading-tight">What kind of video?</h2>
              <div role="group" aria-label="Video type" className="mt-5 flex flex-wrap gap-2">
                {TYPES.map((t) => (
                  <button key={t} type="button" aria-pressed={need === t} onClick={() => setNeed(t)} className={chip(t)}>
                    {t}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setStep(2)} className="mt-6 min-h-12 w-full rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] font-bold">
                Next <span aria-hidden>→</span>
              </button>
            </div>
          ) : (
            <form onSubmit={send}>
              <h2 id="hero-step-title" className="mt-3 !text-[26px] !font-black !leading-tight">Who should we send it to?</h2>
              <label className="mt-5 block text-sm font-medium text-ink-2">
                Your name
                <input name="name" required autoComplete="name" autoFocus className="mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base focus:border-pink focus:outline-none" />
              </label>
              <p className="mt-3 text-[13px] text-muted">
                Sending to <strong className="text-ink">{email}</strong> · {need}
              </p>
              <input ref={honey} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
              <div className="mt-6 flex gap-2">
                <button type="button" onClick={() => setStep(1)} className="min-h-12 rounded-full border border-line-3 px-5 font-semibold">
                  Back
                </button>
                <button type="submit" disabled={state === "sending"} className="min-h-12 flex-1 rounded-full bg-[var(--color-lemon)] font-[family-name:var(--font-display)] font-bold disabled:opacity-60">
                  {state === "sending" ? "Sending…" : "Get my price →"}
                </button>
              </div>
              {state === "error" && (
                <p role="alert" className="mt-4 rounded-xl border border-[#b0124f]/30 bg-pink-tint px-4 py-3 text-sm font-medium text-[#b0124f]">
                  That didn&apos;t go through. Please try again, or email info@magicmotionstudio.com.
                </p>
              )}
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
