// GA4 / Google Tag event helper (CONVERSION §6). Queues into window.dataLayer via window.gtag so events fired before
// gtag.js finishes lazyOnload are replayed cleanly once Google Tag initializes.
type Params = Record<string, string | number | undefined>;

export function track(event: "video_play" | "cta_click" | "form_start" | "form_step" | "generate_lead" | "calculator_used" | "lock_price_click", params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  if (typeof w.gtag !== "function") {
    w.dataLayer = w.dataLayer ?? [];
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params -- gtag.js requires real Arguments objects in dataLayer
      w.dataLayer!.push(arguments);
    };
  }
  w.gtag("event", event, params);
}

/** Ask the quote form to preselect a need (e.g. "Anime") and bring it into view. */
export function openQuote(need: string, source: string) {
  track("cta_click", { label: `get_price_${need.toLowerCase().replace(/\s+/g, "_")}`, location: source });
  window.dispatchEvent(new CustomEvent("mms:need", { detail: need }));
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
