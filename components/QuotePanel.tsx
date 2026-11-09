"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
// Values that may arrive from elsewhere (e.g. "mms:need" events) but aren't a chip in a reduced list.
const NEED_MAP: Record<string, string> = { "SaaS demo": "Explainer", Healthcare: "Explainer" };
const normNeed = (needs: string[], v: string) =>
  needs.includes(v) ? v : needs.includes(NEED_MAP[v]) ? NEED_MAP[v] : needs.includes("Not sure") ? "Not sure" : needs[0];

export function QuotePanel({
  calendly,
  preselect = "Explainer",
  proof = false,
  needs = NEEDS,
  submitLabel = "Send: get my price",
  marks = "yellow",
  assurance,
}: {
  calendly: string;
  preselect?: string;
  proof?: boolean;
  needs?: string[];
  submitLabel?: string;
  marks?: "yellow" | "ink"; // small marks (tick, step numbers) on the white cards: "ink" where yellow would fail AA
  assurance?: string;
}) {
  const mark = marks === "ink" ? "bg-ink text-white" : "bg-yellow text-ink";
  // Any value not offered as a chip maps to a safe one, so submissions always carry a valid "need".
  const [need, setNeed] = useState(() => normNeed(needs, preselect));
  const needsKey = needs.join("|");
  // Other components (e.g. the work lightbox) can preselect the need: window.dispatchEvent(new CustomEvent("mms:need", { detail: "Anime" })).
  useEffect(() => {
    const on = (e: Event) => setNeed(normNeed(needsKey.split("|"), (e as CustomEvent<string>).detail));
    window.addEventListener("mms:need", on);
    return () => window.removeEventListener("mms:need", on);
  }, [needsKey]);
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
  const [calReady, setCalReady] = useState(false);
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
          className="flex flex-col justify-center gap-4 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] in-[.stage]:shadow-none in-[.stage]:text-ink sm:p-8"
        >
          <span
            aria-hidden
            className={`flex size-12 items-center justify-center rounded-full text-2xl font-semibold ${mark}`}
          >
            ✓
          </span>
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
          className="flex flex-col gap-4 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] in-[.stage]:shadow-none in-[.stage]:text-ink sm:p-8"
        >
          <h3 className="text-xl font-semibold">Get a price in 24h</h3>
          <input type="hidden" name="need" value={need} />
          <div
            role="group"
            aria-label="What do you need?"
            className="flex flex-wrap gap-2"
          >
            {needs.map((n) => (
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
          <label className="mt-1 text-sm font-medium text-ink-2">
            Name
            <input
              name="name"
              type="text"
              autoComplete="name"
              required
              className="peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]"
            />
            <span className="mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block">
              Please add your name.
            </span>
          </label>
          <label className="text-sm font-medium text-ink-2">
            Work email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]"
            />
            <span className="mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block">
              Please enter a valid email so we can send your price.
            </span>
          </label>
          <label className="text-sm font-medium text-ink-2">
            Budget <span className="font-normal text-muted">(optional)</span>
            <select
              name="budget"
              defaultValue=""
              className="mt-1 block min-h-11 w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-2 text-base text-ink focus:border-pink focus:bg-pink-tint/40 focus:outline-none"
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
            {state === "sending" ? "Sending…" : submitLabel}
          </button>
          {assurance && <p className="text-center text-[13px] leading-snug text-muted">{assurance}</p>}
          {state === "error" && (
            <p
              role="alert"
              className="rounded-xl border border-[#b0124f]/30 bg-pink-tint px-4 py-3 text-sm font-medium text-[#b0124f]"
            >
              That didn&apos;t go through. Please try again, or email{" "}
              <a href="mailto:info@magicmotionstudio.com" className="underline">
                info@magicmotionstudio.com
              </a>
              .
            </p>
          )}
          <p className="text-[13px] text-muted">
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
                  <dd className="mt-0.5 text-[13px] leading-snug text-muted">
                    {l}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </form>
      )}
      <div className="flex flex-col gap-3 rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] in-[.stage]:shadow-none in-[.stage]:text-ink sm:p-8">
        <h3 className="text-xl font-semibold">Or book a 30-min call</h3>
        <p className="text-sm text-muted">
          Google Meet or Zoom · pick a time in your time zone
        </p>
        <div
          ref={calBox}
          className="relative mt-2 min-h-[560px] flex-1 overflow-hidden rounded-xl border border-line bg-paper"
        >
          {/* Calendar preview (current month, no invented availability) sits under the live embed until it loads. */}
          {cal && (
            <iframe
              onLoad={() => setCalReady(true)}
              src={`${calendly}?hide_gdpr_banner=1&hide_event_type_details=1&primary_color=ffc531&text_color=121214`}
              title="Book a 30-minute call"
              className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${calReady ? "" : "opacity-0"}`}
            />
          )}
          <CalendarLoading calendly={calendly} done={calReady} mark={mark} />
        </div>
        <a
          href={calendly}
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-11 items-center justify-center text-[15px] font-semibold text-ink underline underline-offset-4"
        >
          Open Calendly in a new tab ↗
        </a>
      </div>
    </div>
  );
}

// Designed loading state for the Calendly embed: reserves the height, explains what is happening and keeps
// the direct Calendly link prominent, so the panel never reads as broken (also renders before hydration).
function CalendarLoading({ calendly, done, mark }: { calendly: string; done: boolean; mark: string }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-5 bg-panel p-6 text-center transition-opacity duration-300 ${done ? "pointer-events-none opacity-0" : ""}`}
      aria-hidden={done || undefined}
    >
      <span
        aria-hidden
        className="size-9 animate-spin rounded-full border-[3px] border-line-2 border-t-pink motion-reduce:animate-none"
      />
      <p role="status" className="text-base font-semibold text-ink">
        Loading calendar…
      </p>
      <a
        href={calendly}
        target="_blank"
        rel="noopener"
        tabIndex={done ? -1 : undefined}
        className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-semibold text-paper hover:bg-ink-2"
      >
        Open Calendly ↗
      </a>
      <ol className="mt-2 flex flex-col gap-2.5 text-left text-[15px] text-ink">
        {[
          "Reply in 24h (US business days)",
          "A script idea for your video",
          "A fixed quote, no surprises",
        ].map((t, i) => (
          <li key={t} className="flex items-center gap-3">
            <span className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${mark}`}>
              {i + 1}
            </span>
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}
