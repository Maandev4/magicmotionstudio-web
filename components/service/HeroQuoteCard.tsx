"use client";

import { useState } from "react";
import { track } from "@/lib/track";

const NEEDS = ["Explainer", "2D", "Motion graphics", "Not sure"];
const FIELD =
  "peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]";

// Quote-first hero card: 3 inputs only. Same endpoint, honeypot, validation and success state as QuotePanel.
export function HeroQuoteCard({ calendly, source = "service-hero" }: { calendly: string; source?: string }) {
  const [need, setNeed] = useState("Explainer");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(e.currentTarget), headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { need, location: source });
      setState("sent");
    } catch {
      setState("error");
    }
  };
  const card = "rounded-[24px] bg-white p-6 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.45)] sm:p-8";

  return (
    <div id="hero-quote" className="min-w-0">
      {state === "sent" ? (
        <div role="status" className={`${card} flex flex-col gap-4`}>
          <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-ink text-2xl font-semibold text-white">✓</span>
          <p className="text-2xl font-semibold">Thanks, we have your brief.</p>
          <p className="text-muted">You will get a reply with a fixed price within 1 business day (US hours). Want to talk it through sooner?</p>
          <a href={calendly} className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-ink px-6 font-semibold text-white hover:bg-ink-2">Book a 30-min call</a>
        </div>
      ) : (
        <form action="/api/contact" method="post" onSubmit={submit} className={`${card} flex flex-col gap-4`}>
          <p className="font-[family-name:var(--font-display)] text-[26px] font-black leading-tight tracking-[-0.02em] text-ink">Get a fixed price in 24h</p>
          <input type="hidden" name="need" value={need} />
          <input type="hidden" name="source" value={source} />
          <div role="group" aria-label="Video type" className="flex flex-wrap gap-2">
            {NEEDS.map((n) => (
              <button key={n} type="button" aria-pressed={need === n} onClick={() => setNeed(n)} className={`min-h-11 rounded-full border px-4 text-sm font-medium ${need === n ? "border-ink bg-ink text-white" : "border-line-3 bg-white"}`}>
                {n}
              </button>
            ))}
          </div>
          <label className="mt-1 text-sm font-medium text-ink-2">
            Name
            <input name="name" type="text" autoComplete="name" required className={FIELD} />
            <span className="mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block">Please add your name.</span>
          </label>
          <label className="text-sm font-medium text-ink-2">
            Work email
            <input name="email" type="email" autoComplete="email" required className={FIELD} />
            <span className="mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block">Please enter a valid email so we can send your price.</span>
          </label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button type="submit" disabled={state === "sending"} className="mt-2 min-h-[52px] w-full rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] text-[18px] font-bold text-ink hover:brightness-95 disabled:opacity-60">
            {state === "sending" ? "Sending…" : <>Get my price <span aria-hidden>→</span></>}
          </button>
          {state === "error" && (
            <p role="alert" className="rounded-xl border border-[#b0124f]/30 bg-pink-tint px-4 py-3 text-sm font-medium text-[#b0124f]">
              That didn&apos;t go through. Please try again, or email{" "}
              <a href="mailto:info@magicmotionstudio.com" className="underline">info@magicmotionstudio.com</a>.
            </p>
          )}
          <p className="text-center text-[13px] leading-snug text-muted">No call needed · Reply within 1 business day · Full rights to your video</p>
        </form>
      )}
      <p className="mt-4 text-center">
        <a href={calendly} className="inline-flex min-h-11 items-center font-semibold text-white underline-offset-4 hover:underline">
          Prefer to talk? Book a 30-min call <span aria-hidden className="ml-1">→</span>
        </a>
      </p>
    </div>
  );
}
