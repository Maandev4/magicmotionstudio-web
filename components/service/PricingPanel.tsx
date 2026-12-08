"use client";

import { useState } from "react";
import { EstimateButton } from "@/components/EstimateQuiz";

export type PanelPlan = {
  name: string;
  /** Service + plan ("Motion graphics, Growth"), shown above the price when the card is not the explainer plan. */
  label?: string;
  /** Short tab text when the name carries the service ("Growth"); defaults to the name. */
  tab?: string;
  tier: string; badge?: string; price: string; who: string; includes: string[]; note?: string; srTitle?: string };

/** One plan card with a Launch / Growth switch. Both plans stay in the HTML; the switch only toggles which is shown. */
export function PricingPanel({ title, plans, calendly }: { title: string; plans: PanelPlan[]; calendly: string }) {
  const [active, setActive] = useState(Math.max(0, plans.findIndex((p) => p.tier === "starter")));
  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_20px_60px_rgb(13_13_30/0.08)] lg:p-9">
      <p className="font-[family-name:var(--font-display)] text-[26px] font-black tracking-[-0.02em]">{title}</p>
      {/* Below 480px the badge sits on its own line above the switcher so the tabs stay one row (owner 2026-12-01). */}
      <div className="mt-5 inline-flex flex-col">
      {plans.filter((p) => p.badge).map((p) => (
        <span key={p.name} aria-hidden className="mb-1.5 self-end whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-2 py-0.5 font-[family-name:var(--font-display)] text-[11px] font-bold text-ink min-[480px]:hidden">{p.badge}</span>
      ))}
      <div role="tablist" aria-label="Plans" className="inline-flex rounded-full border-2 border-line p-1">
        {plans.map((p, i) => (
          <button
            key={p.name}
            type="button"
            role="tab"
            id={`plan-tab-${i}`}
            aria-selected={active === i}
            aria-controls={`plan-panel-${i}`}
            onClick={() => setActive(i)}
            className={`min-h-11 whitespace-nowrap rounded-full px-5 font-[family-name:var(--font-display)] text-[15px] font-bold transition-colors ${active === i ? "bg-ink text-white" : "text-ink hover:bg-panel"}`}
          >
            {p.tab ?? p.name}
            {p.badge && <span className="ml-2 whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-2 py-0.5 text-[11px] text-ink max-[479px]:sr-only">{p.badge}</span>}
          </button>
        ))}
      </div>
      </div>
      {plans.map((p, i) => (
        <div key={p.name} role="tabpanel" id={`plan-panel-${i}`} aria-labelledby={`plan-tab-${i}`} hidden={active !== i}>
          {p.srTitle && <h3 className="sr-only">{p.srTitle}</h3>}
          {p.label && <p className="-mb-3 mt-6 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink-2">{p.label}</p>}
          <p className="mt-6 font-[family-name:var(--font-display)] text-[clamp(44px,4.4vw,56px)] font-black leading-none tracking-[-0.03em]">
            {p.price} <span className="inline-block whitespace-nowrap text-[15px] font-semibold tracking-normal text-muted">USD · fixed price</span>
          </p>
          <p className="mt-3 text-[17px] text-muted">{p.who}</p>
          <hr className="my-6 border-line" />
          <p className="font-[family-name:var(--font-display)] text-[19px] font-bold">What&apos;s included</p>
          <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {p.includes.map((x) => (
              <li key={x} className="flex gap-2.5 text-[16px]">
                <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-pink" />
                {x}
              </li>
            ))}
          </ul>
          {p.note && <p className="mt-4 text-[15px] text-ink-2">{p.note}</p>}
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <EstimateButton
              location="service-pricing"
              preset={{
                need: /^Motion/i.test(p.label ?? title) ? "Motion graphics" : /^2D/i.test(p.label ?? title) ? "2D animation" : "Explainer",
                length: p.tier === "pro" ? "90s" : "60s",
              }}
              className="inline-flex min-h-14 flex-1 items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95"
            >
              Start with {p.tab ?? p.name} <span aria-hidden className="ml-1.5">→</span>
            </EstimateButton>
            <a href={calendly} className="inline-flex min-h-11 items-center justify-center font-semibold underline underline-offset-4">
              or book a call
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
