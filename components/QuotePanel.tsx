"use client";

import pricing from "@/content/pricing.json";

import site from "@/content/site.json";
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
export const HEARD = ["Google search", "ChatGPT / Gemini / AI search", "YouTube", "Referral", "Social media", "Other"];
// Budget options from content/pricing.json (owner 2026-12-12).
const BUDGETS = pricing.budgets;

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
  guarantees,
  title = "Get a price in 24h",
  heard = true,
  noCalendar = false,
  glass = false,
}: {
  /** Frosted card + top-aligned stat values (contact page, owner 2026-12-03). Off on the reference page. */
  glass?: boolean;
  /** Form only, no booking panel (contact page, owner 2026-12-03). */
  noCalendar?: boolean;
  calendly: string;
  preselect?: string;
  proof?: boolean;
  needs?: string[];
  submitLabel?: string;
  marks?: "yellow" | "ink"; // small marks (tick, step numbers) on the white cards: "ink" where yellow would fail AA
  guarantees?: string[];
  title?: string;
  /** "How did you hear about us?" field (homepage keeps it; service templates hide it, owner 2026-11-18). */
  heard?: boolean;
}) {
  const mark = marks === "ink" ? "bg-ink text-white" : "bg-yellow text-ink";
  // Any value not offered as a chip maps to a safe one, so submissions always carry a valid "need".
  const [need, setNeed] = useState(() => normNeed(needs, preselect));
  const [budget, setBudget] = useState("Not sure yet");
  const needsKey = needs.join("|");
  // Other components (e.g. the work lightbox) can preselect the need: window.dispatchEvent(new CustomEvent("mms:need", { detail: "Anime" })).
  useEffect(() => {
    const on = (e: Event) => setNeed(normNeed(needsKey.split("|"), (e as CustomEvent<string>).detail));
    window.addEventListener("mms:need", on);
    return () => window.removeEventListener("mms:need", on);
  }, [needsKey]);
  // The pricing calculator's "Lock this price" (owner 2026-12-12) sends its inputs here: they fill the message and budget.
  const message = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ message: string; budget?: string }>).detail;
      if (message.current) message.current.value = d.message;
      if (d.budget && BUDGETS.includes(d.budget)) setBudget(d.budget);
      setNeed(normNeed(needsKey.split("|"), "Explainer"));
    };
    window.addEventListener("mms:lock", on);
    return () => window.removeEventListener("mms:lock", on);
  }, [needsKey]);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  // Progressive enhancement: without JS the form still posts natively to /api/contact.
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    try {
      const data = new FormData(e.currentTarget);
      if (!String(data.get("message") ?? "").trim()) {
        data.set("message", `Quote request: ${need} (${budget})`);
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        body: data,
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
  const [calLoaded, setCalLoaded] = useState(false);
  const [calReady, setCalReady] = useState(false);
  // Calendly can be slow, blocked by a content blocker, or load an empty frame. After 4 seconds (or 1.8s after
  // an empty/blocked iframe finishes loading without a handshake) the placeholder offers the direct link instead.
  const [calSlow, setCalSlow] = useState(false);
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
  // The iframe's `load` event is not a sign that the calendar is there: it fires just the same when the request was
  // cancelled or a content blocker stepped in, which is how the panel used to end up an empty grey box. Calendly's
  // own embed handshake is the signal (`embed_type=Inline` + `embed_domain` on the src make it post these), so the
  // placeholder only goes away once the widget has spoken.
  useEffect(() => {
    const on = (e: MessageEvent) => {
      try {
        if (!new URL(e.origin).hostname.endsWith("calendly.com")) return;
      } catch {
        return;
      }
      if (typeof (e.data as { event?: unknown })?.event === "string") setCalReady(true);
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, []);
  useEffect(() => {
    if (!cal || calReady) return;
    const t = setTimeout(() => setCalSlow(true), calLoaded ? 1800 : 4000);
    return () => clearTimeout(t);
  }, [cal, calLoaded, calReady]);
  return (
    <div className={`mt-11 grid gap-5 ${noCalendar ? "" : "md:grid-cols-2"}`}>
      {state === "sent" ? (
        <div
          role="status"
          className={`flex flex-col justify-center gap-4 ${glass ? "rounded-[24px] border border-white/80 bg-white/55 p-6 text-ink shadow-[0_20px_60px_rgb(13_13_30/0.12)] backdrop-blur-2xl sm:p-8" : "rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] in-[.stage]:shadow-none in-[.stage]:text-ink sm:p-8"}`}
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
          className={`flex flex-col gap-4 ${glass ? "rounded-[24px] border border-white/80 bg-white/55 p-6 text-ink shadow-[0_20px_60px_rgb(13_13_30/0.12)] backdrop-blur-2xl sm:p-8" : "rounded-[20px] border border-line-2 bg-paper p-6 shadow-[0_20px_50px_rgb(18_18_20/0.07)] in-[.stage]:shadow-none in-[.stage]:text-ink sm:p-8"}`}
        >
          <h3 className="text-xl font-semibold">{title}</h3>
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
          <div className="mt-1 grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-ink-2">
              Name
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Alex Chen"
                required
                className="peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]"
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
                placeholder="alex@company.com"
                required
                className="peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]"
              />
              <span className="mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block">
                Please enter a valid email so we can send your price.
              </span>
            </label>
          </div>
          <label className="text-sm font-medium text-ink-2">
            Budget <span className="font-normal text-muted">(optional)</span>
            <select
              name="budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="mt-1 block min-h-11 w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-2 text-base text-ink focus:border-pink focus:bg-pink-tint/40 focus:outline-none"
            >
              <option value="Not sure yet">Not sure yet</option>
              {BUDGETS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </label>
          {heard && (
          <label className="text-sm font-medium text-ink-2">
            How did you hear about us? <span className="font-normal text-muted">(optional)</span>
            <select name="heard" defaultValue="" className="mt-1 block min-h-11 w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-2 text-base text-ink focus:border-pink focus:bg-pink-tint/40 focus:outline-none">
              <option value="">Choose one</option>
              {HEARD.map((h) => (
                <option key={h}>{h}</option>
              ))}
            </select>
          </label>
          )}
          <label className="text-sm font-medium text-ink-2">
            Tell us about your project <span className="font-normal text-muted">(optional)</span>
            <textarea
              ref={message}
              name="message"
              rows={2}
              maxLength={2000}
              placeholder="Your website or a quick 1-line idea"
              className="mt-1 block w-full resize-y rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-2 text-base text-ink placeholder:text-muted/70 focus:border-pink focus:bg-panel focus:outline-none"
            />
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
          {guarantees && (
            <ul className="grid grid-cols-1 gap-x-3 gap-y-2 min-[360px]:grid-cols-2">
              {guarantees.map((g) => (
                <li key={g} className="flex items-start gap-2 text-[13px] font-bold leading-snug text-ink">
                  <span aria-hidden className="mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full bg-ink text-[var(--color-lemon)]">
                    <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 6.5 5 9l4.5-6" /></svg>
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          )}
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
            {proof && (
              <svg aria-hidden viewBox="0 0 16 16" className="mr-1 inline size-3.5 -translate-y-px" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" /></svg>
            )}
            Reply within 1 business day (US hours). We never share your details.{" "}
            <Link href="/privacy-policy/" className="underline">
              Privacy policy
            </Link>
          </p>
          {proof && (
            <dl className="grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
              {[
                { v: `${site.rating.value} ★`, l: "Google reviews" },
                { v: "3M+", l: "views on client videos" },
                { v: "1 day", l: "reply time" },
              ].map(({ v, l }) => (
                <div key={l} className={`flex flex-col-reverse px-1.5 ${glass ? "justify-end" : ""}`}>
                  <dt className="mt-0.5 text-[13px] leading-snug text-muted">{l}</dt>
                  <dd className="font-[family-name:var(--font-display)] text-[22px] font-black leading-tight tracking-[-0.02em] text-ink">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </form>
      )}
      {!noCalendar && (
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
              src={`${calendly}?hide_gdpr_banner=1&hide_event_type_details=1&primary_color=ffc531&text_color=121214&embed_type=Inline&embed_domain=${encodeURIComponent(window.location.host)}`}
              title="Book a 30-minute call"
              onLoad={() => setCalLoaded(true)}
              className={`absolute inset-0 h-full w-full border-0 bg-transparent transition-opacity duration-300 ${calReady ? "" : "opacity-0"}`}
            />
          )}
          <CalendarLoading calendly={calendly} done={calReady} slow={calSlow} mark={mark} />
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
      )}
    </div>
  );
}

// Designed loading state for the Calendly embed: reserves the height, explains what is happening and keeps
// the direct Calendly link prominent, so the panel never reads as broken (also renders before hydration).
function CalendarLoading({ calendly, done, slow, mark }: { calendly: string; done: boolean; slow: boolean; mark: string }) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center gap-5 bg-panel p-6 text-center transition-opacity duration-300 ${done ? "pointer-events-none opacity-0" : ""}`}
      aria-hidden={done || undefined}
    >
      {!slow && (
        <span
          aria-hidden
          className="size-9 animate-spin rounded-full border-[3px] border-line-2 border-t-pink motion-reduce:animate-none"
        />
      )}
      <p role="status" className="text-base font-semibold text-ink">
        {slow ? "The calendar is taking a while." : "Loading calendar…"}
      </p>
      {/* The one action in the box. Lemon on ink once the embed is late, so on a phone it reads as the live button
          it is and never as a disabled one. */}
      <a
        href={calendly}
        target="_blank"
        rel="noopener"
        tabIndex={done ? -1 : undefined}
        className={`inline-flex min-h-12 items-center rounded-full px-6 font-semibold ${slow ? "bg-[var(--color-lemon)] !text-ink hover:brightness-95" : "bg-ink !text-paper hover:bg-ink-2"}`}
      >
        {slow ? "Open Calendly in a new tab ↗" : "Open Calendly ↗"}
      </a>
      <ol className="mt-2 flex flex-col gap-2.5 text-left text-[15px] text-ink">
        {[
          "Reply within 1 business day",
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
