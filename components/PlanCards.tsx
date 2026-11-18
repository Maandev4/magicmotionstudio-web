import site from "@/content/site.json";
import pricingData from "@/content/pricing.json";
import { servicePricing } from "@/lib/service";
import { EstimateButton } from "@/components/EstimateQuiz";

/** Launch / Growth cards, "Included in every video", the fixed-price promise and the custom strip, all from pricing.json. */
export function PlanCards({ category, titles }: { category: string; titles?: Record<string, string> }) {
  const { plans, usd } = servicePricing(category);
  const custom = pricingData.custom;
  return (
    <>
            <div className="mt-10 grid items-start gap-6 md:grid-cols-2">
              {plans.map((p) => {
                const dark = Boolean(p.featured);
                return (
                  <article key={p.name} className={`relative flex h-full flex-col rounded-[24px] p-6 lg:p-8 ${dark ? "bg-ink text-white shadow-[0_30px_70px_rgb(13_13_30/0.28)] md:-translate-y-3" : "border-2 border-line bg-white"}`}>
                    {p.badge && <span className="absolute -top-3.5 left-6 rounded-full bg-[var(--color-lemon)] px-3 py-1 text-[13px] font-bold text-ink">{p.badge}</span>}
                    <h3 className={`font-[family-name:var(--font-display)] !text-[24px] !font-black ${dark ? "text-white" : ""}`}>{p.name}</h3>
                    <span className="sr-only">{titles?.[p.name] ?? `${p.name} plan`}</span>
                    <p className={`mt-1 text-[15px] ${dark ? "text-white/70" : "text-muted"}`}>{p.who}</p>
                    <p className="mt-5 font-[family-name:var(--font-display)] text-[52px] font-black leading-none tracking-[-0.03em]">
                      {usd(p.price)} <span className={`text-[15px] font-semibold tracking-normal ${dark ? "text-white/60" : "text-muted"}`}>USD · fixed price</span>
                    </p>
                    <p className="mt-5 text-[17px] font-bold">{p.headline}</p>
                    <p className={`mt-4 text-[13px] font-semibold uppercase tracking-[0.06em] ${dark ? "text-white/60" : "text-muted"}`}>You get</p>
                    <ul className="mt-2 flex flex-col gap-2.5">
                      {p.includes.map((x) => (
                        <li key={x} className="flex gap-2.5 text-[15px] leading-snug">
                          <span aria-hidden className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full text-[11px] ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-[var(--color-lemon)]"}`}>✓</span>
                          {x}
                        </li>
                      ))}
                    </ul>
                    {p.note && <p className={`mt-3 text-[15px] leading-snug ${dark ? "text-white/80" : "text-ink-2"}`}>{p.note}</p>}
                    <div className="mt-auto flex flex-col gap-1 pt-8 sm:flex-row sm:items-center sm:gap-5">
                      <EstimateButton location="service-pricing" preset={{ need: "Explainer", length: p.tier === "pro" ? "90s" : "60s" }} className={`inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-full px-7 font-[family-name:var(--font-display)] font-bold ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>
                        Start with {p.name} <span aria-hidden className="ml-1.5">→</span>
                      </EstimateButton>
                      <a href={site.calendly} className={`inline-flex min-h-11 items-center text-[15px] underline underline-offset-4 ${dark ? "text-white" : ""}`}>or book a call</a>
                    </div>
                  </article>
                );
              })}
            </div>
            <div className="mt-12">
              <h3 className="font-[family-name:var(--font-display)] !text-[15px] !font-bold uppercase !tracking-[0.06em] text-muted">Included in every video</h3>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {pricingData.includedInEvery.map((x) => (
                  <li key={x} className="flex items-center gap-2.5 rounded-2xl bg-panel px-4 py-3 text-[15px] font-semibold">
                    <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-[13px] text-ink">✓</span>
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-8 font-[family-name:var(--font-display)] text-[19px] font-bold">{pricingData.promise}</p>
            <div className="mt-6 flex flex-col gap-3 rounded-[20px] bg-ink px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[17px]">
                {custom.line} <strong>Custom projects from {usd(custom.from)}</strong>
              </p>
              <a href="#book" className="inline-flex min-h-11 items-center self-start whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-6 font-[family-name:var(--font-display)] font-bold text-ink sm:self-auto">
                {custom.cta} <span aria-hidden className="ml-1.5">→</span>
              </a>
            </div>
      </>
  );
}
