"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { track } from "@/lib/track";

const NEEDS = [
  "Explainer",
  "Anime",
  "2D animation",
  "SaaS demo",
  "Healthcare",
  "Not sure",
];
const BUDGETS = ["Under $3k", "$3k–6k", "$6k–12k", "$12k+"];

// Two paths side by side (DESIGN v4 §8): short quote form + inline Calendly.
// The form posts to /api/contact (integration step 8.2); Calendly's script loads only when asked for.
export function QuotePanel({
  calendly,
  preselect = "Explainer",
  proof = false,
}: {
  calendly: string;
  preselect?: string;
  proof?: boolean;
}) {
  const [need, setNeed] = useState(preselect);
  // Other components (e.g. the work lightbox) can preselect the need: window.dispatchEvent(new CustomEvent("mms:need", { detail: "Anime" })).
  useEffect(() => {
    const on = (e: Event) => setNeed((e as CustomEvent<string>).detail);
    window.addEventListener("mms:need", on);
    return () => window.removeEventListener("mms:need", on);
  }, []);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  // Progressive enhancement: without JS the form still posts natively to /api/contact.
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: new FormData(e.currentTarget),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      track("generate_lead", { need, location: "quote_panel" });
      setState("sent");
    } catch {
      setState("error");
    }
  };
  const [cal, setCal] = useState(false);
  const calBox = useRef<HTMLDivElement>(null);
  // Load the Calendly embed only when the booking card is about to scroll into view.
  useEffect(() => {
    const el = calBox.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && (setCal(true), io.disconnect()),
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="mt-11 grid gap-5 md:grid-cols-2">
      {state === "sent" ? (
        <div
          role="status"
          className="flex flex-col justify-center gap-4 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] sm:p-8"
        >
          <h3 className="text-2xl font-semibold">
            Thanks, we have your brief.
          </h3>
          <p className="text-muted">
            You will get a reply with a fixed price within 1 business day (US
            hours). Want to talk it through sooner?
          </p>
          <a
            href={calendly}
            className="inline-flex min-h-12 items-center justify-center self-start rounded-full bg-ink px-6 font-semibold text-paper hover:bg-ink-2"
          >
            Book a 30-min call
          </a>
        </div>
      ) : (
        <form
          action="/api/contact"
          method="post"
          onSubmit={submit}
          className="flex flex-col gap-4 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] sm:p-8"
        >
          <h3 className="text-xl font-semibold">Get a price in 24h</h3>
          <input type="hidden" name="need" value={need} />
          <div
            role="group"
            aria-label="What do you need?"
            className="flex flex-wrap gap-2"
          >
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
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              className="mt-1 block w-full border-0 border-b border-line-3 bg-transparent py-3 text-base text-ink focus:border-ink focus:outline-none"
            />
          </label>
          <label className="text-[13px] text-faint">
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="mt-1 block w-full border-0 border-b border-line-3 bg-transparent py-3 text-base text-ink focus:border-ink focus:outline-none"
            />
          </label>
          <label className="text-[13px] text-faint">
            Budget <span className="text-faint">(optional)</span>
            <select
              name="budget"
              defaultValue=""
              className="mt-1 block min-h-11 w-full border-0 border-b border-line-3 bg-transparent py-2 text-base text-ink focus:border-ink focus:outline-none"
            >
              <option value="">Not sure yet</option>
              {BUDGETS.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </label>
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            className="hidden"
          />
          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-2 min-h-12 rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95 disabled:opacity-60"
          >
            {state === "sending" ? "Sending…" : "Send: get my price"}
          </button>
          {state === "error" && (
            <p
              role="alert"
              className="rounded-xl bg-pink-tint px-4 py-3 text-sm text-[#b0124f]"
            >
              That didn&apos;t go through. Please try again, or email{" "}
              <a href="mailto:info@magicmotionstudio.com" className="underline">
                info@magicmotionstudio.com
              </a>
              .
            </p>
          )}
          <p className="text-xs text-faint">
            Reply within 1 business day (US hours). We never share your details.{" "}
            <Link href="/privacy-policy/" className="underline">
              Privacy policy
            </Link>
          </p>
          {proof && (
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-5 text-center">
              {[
                ["5.0 ★", "Google reviews"],
                ["3M+", "views across client videos"],
                ["1 day", "reply (US hours)"],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-xl font-semibold">{v}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-faint">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </form>
      )}
      <div className="flex flex-col gap-3 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] sm:p-8">
        <h3 className="text-xl font-semibold">Or book a 30-min call</h3>
        <p className="text-sm text-faint">
          Google Meet or Zoom · pick a time in your time zone
        </p>
        <div
          ref={calBox}
          className="relative mt-2 min-h-[440px] flex-1 overflow-hidden rounded-xl border border-line bg-paper"
        >
          {/* Calendar preview (current month, no invented availability) sits under the live embed until it loads. */}
          <CalendarPreview calendly={calendly} />
          {cal && (
            <iframe
              src={`${calendly}?hide_gdpr_banner=1&hide_event_type_details=1&primary_color=ffc531&text_color=121214`}
              title="Book a 30-minute call"
              className="absolute inset-0 h-full w-full border-0 bg-transparent"
            />
          )}
        </div>
        <a href={calendly} className="text-center text-sm text-faint underline">
          Open Calendly in a new tab
        </a>
      </div>
    </div>
  );
}

function CalendarPreview({ calendly }: { calendly: string }) {
  // Server snapshot is null, browser snapshot is today: static HTML and hydration never disagree about the date.
  const now = useSyncExternalStore(noop, todaySnapshot, nullSnapshot);
  if (!now)
    return (
      <div
        aria-hidden
        className="h-full min-h-[440px] animate-pulse bg-panel"
      />
    );
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  const days = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array(first.getDay()).fill(null),
    ...Array.from({ length: days }, (_, i) => i + 1),
  ];
  return (
    <div aria-hidden className="p-5">
      <p className="text-sm font-semibold">
        {now.toLocaleString("en-US", { month: "long", year: "numeric" })}
      </p>
      <div className="mt-3 grid grid-cols-7 gap-1.5 text-center text-xs text-faint">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
        {cells.map((d, i) => {
          const wk = i % 7 !== 0 && i % 7 !== 6;
          const past = d !== null && d < now.getDate();
          return (
            <span
              key={i}
              className={`rounded-lg border py-2 ${d && wk && !past ? "border-ink/25 font-semibold text-ink" : "border-transparent"}`}
            >
              {d ?? ""}
            </span>
          );
        })}
      </div>
      <a
        href={calendly}
        tabIndex={-1}
        className="mt-5 flex min-h-11 items-center justify-center rounded-full bg-ink text-sm font-semibold text-paper"
      >
        Pick a time
      </a>
      <div className="mt-6 border-t border-line pt-5">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-faint">
          What happens next
        </p>
        <ol className="mt-3 flex flex-col gap-2.5 text-sm text-ink">
          {[
            "Reply in 24h (US business days)",
            "A script idea for your video",
            "A fixed quote, no surprises",
          ].map((t, i) => (
            <li key={t} className="flex items-center gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-yellow text-xs font-semibold">
                {i + 1}
              </span>
              {t}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const TODAY = typeof window === "undefined" ? null : new Date();
const noop = () => () => {};
const todaySnapshot = () => TODAY;
const nullSnapshot = () => null;
