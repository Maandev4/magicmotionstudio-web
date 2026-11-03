// GA4-ready event helper (CONVERSION §6). Pushes to dataLayer; GA4 consumes it once consent + gtag are wired (step 8.4).
type Params = Record<string, string | number | undefined>;

export function track(event: "video_play" | "cta_click" | "form_start" | "form_step" | "generate_lead", params: Params = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event, ...params });
}

/** Ask the quote form to preselect a need (e.g. "Anime") and bring it into view. */
export function openQuote(need: string, source: string) {
  track("cta_click", { label: `get_price_${need.toLowerCase().replace(/\s+/g, "_")}`, location: source });
  window.dispatchEvent(new CustomEvent("mms:need", { detail: need }));
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
