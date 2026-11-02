"use client";

import Link from "next/link";
import { useState } from "react";

const NEEDS = ["Explainer", "Anime", "SaaS demo", "Healthcare", "Not sure"];

// Two paths side by side (DESIGN v4 §8): short quote form + inline Calendly.
// The form posts to /api/contact (integration step 8.2); Calendly's script loads only when asked for.
export function QuotePanel({ calendly, preselect = "Explainer" }: { calendly: string; preselect?: string }) {
  const [need, setNeed] = useState(preselect);
  const [cal, setCal] = useState(false);
  return (
    <div className="mt-11 grid gap-5 md:grid-cols-2">
      <form action="/api/contact" method="post" className="flex flex-col gap-4 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] sm:p-8">
        <h3 className="text-xl font-semibold">Get a price in 24h</h3>
        <input type="hidden" name="need" value={need} />
        <div role="group" aria-label="What do you need?" className="flex flex-wrap gap-2">
          {NEEDS.map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={need === n}
              onClick={() => setNeed(n)}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${need === n ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper"}`}
            >
              {n}
            </button>
          ))}
        </div>
        <label className="mt-1 text-[13px] text-faint">
          Name
          <input name="name" type="text" autoComplete="name" required className="mt-1 block w-full border-0 border-b border-line-3 bg-transparent py-3 text-base text-ink focus:border-ink focus:outline-none" />
        </label>
        <label className="text-[13px] text-faint">
          Work email
          <input name="email" type="email" autoComplete="email" required className="mt-1 block w-full border-0 border-b border-line-3 bg-transparent py-3 text-base text-ink focus:border-ink focus:outline-none" />
        </label>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" className="mt-2 min-h-12 rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95">
          Send: get my price
        </button>
        <p className="text-xs text-faint">
          Reply within 1 business day (US hours). We never share your details. <Link href="/privacy-policy/" className="underline">Privacy policy</Link>
        </p>
      </form>
      <div className="flex flex-col gap-3 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] sm:p-8">
        <h3 className="text-xl font-semibold">Or book a 30-min call</h3>
        <p className="text-sm text-faint">Google Meet or Zoom · pick a time in your time zone</p>
        {cal ? (
          <iframe src={`${calendly}?hide_gdpr_banner=1&primary_color=ff3d8b`} title="Book a 30-minute call" loading="lazy" className="mt-2 h-[620px] w-full rounded-xl border-0" />
        ) : (
          <button type="button" onClick={() => setCal(true)} className="mt-auto min-h-12 rounded-full bg-ink px-6 font-semibold text-paper hover:bg-ink-2">
            Show available times
          </button>
        )}
        <a href={calendly} className="text-center text-sm text-faint underline">
          Open Calendly in a new tab
        </a>
      </div>
    </div>
  );
}
