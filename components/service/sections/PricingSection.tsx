import { CalendarDays, FileText } from "lucide-react";
import site from "@/content/site.json";
import pricingData from "@/content/pricing.json";
import { PricingPanel, type PanelPlan } from "@/components/service/PricingPanel";
import { PlanCards, type PlanView } from "@/components/pricing/PricingClient";
import { planPriceLine, planViews, upfrontPct } from "@/lib/pricing";
import { WIDE, WRAP, usd } from "./ui";

/** Launch/Growth plans from pricing.json → plan-card rows (headline first, "Everything in Launch" last on Growth). */
export function toPanelPlans(plans: { name: string; tier: string; badge?: string; price: number; who: string; headline: string; includes: string[]; note?: string }[], titles: Record<string, string> = {}, currency?: "AUD"): PanelPlan[] {
  // Published prices in another currency (the AU city pages): the symbol comes from content/pricing.json, never a live conversion.
  const money = (n: number) => (currency ? `${(pricingData.currencies as unknown as Record<string, { symbol: string }>)[currency].symbol}${n.toLocaleString("en-US")}` : usd(n));
  return plans.map((p) => ({
    name: p.name,
    // "Motion graphics, Growth": the tab says "Growth", the card names the service (owner 2026-11-20).
    ...(p.name.includes(", ") ? { label: p.name, tab: p.name.split(", ").pop() } : {}),
    tier: p.tier,
    badge: p.badge,
    price: money(p.price),
    who: p.who,
    srTitle: titles[p.name],
    note: p.note,
    // AU pages keep the old card copy (owner 2026-12-12); the new plans list their own items, "Everything in Launch" first.
    includes: currency ? [p.headline, ...p.includes.filter((x) => !/^Everything in/.test(x)), ...(p.tier === "starter" ? ["Sound design"] : ["Everything in Launch"])] : [p.headline, ...p.includes],
  }));
}

/**
 * Pricing card (Launch/Growth from pricing.json): short copy + link cards left, one switchable plan card right.
 * Under lg the link cards collapse to a compact link list (owner mobile rule 2026-11-18).
 * `heading` is page wording: "[Topic] explainer video pricing, published." on new pages.
 */
export function PricingSection({
  eyebrow,
  heading,
  short,
  shortLink,
  note,
  plans,
  moreHref,
  labelledBy,
  added,
  textClass = "text-ink-2",
  title = "Explainer video cost",
  glass,
  cards,
}: {
  /** USD pages: the three plan cards from /explainer-video-pricing/ (owner 2026-12-12). Omitted on AU pages, which keep the old panel. */
  cards?: { category: string; srSuffix?: string };
  /** Glass fill (owner 2026-12-03, SaaS first): plan facts as frosted tiles + frosted link cards. Off on the reference page. */
  glass?: boolean;
  eyebrow: string;
  heading: React.ReactNode;
  short: string;
  /** Optional sentence with one internal link after the short copy (main explainer page only, owner 2026-12-27). */
  shortLink?: { before: string; label: string; href: string; after: string };
  /** Small line under the plan card: the GST note on the Australian pages. */
  note?: string;
  plans?: PanelPlan[];
  moreHref: string;
  /** id of the heading when it is a real H2 (curated pages). */
  labelledBy?: string;
  /** Live-content pages: the whole section is a shared (added) block. */
  added?: boolean;
  /** Secondary text colour token (curated page keeps text-muted). */
  textClass?: string;
  /** Plan card title (page wording, e.g. "SaaS explainer video cost"). */
  title?: string;
}) {
  const links = [
    { icon: CalendarDays, href: site.calendly, title: "Book a 30-min intro call", body: "Talk it through with the team before you decide." },
    // "Custom projects from $8,000" card removed everywhere (owner 2026-12-02).
    { icon: FileText, href: moreHref, title: "See the full cost breakdown", body: "Every factor that moves an explainer video's price." },
  ];
  const linkList = (cls: string) => (
    <ul className={cls}>
              {links.map((c) => (
                <li key={c.title} className={`${glass ? "lg:flex lg:flex-1" : ""} max-lg:border-b max-lg:border-line-3 max-lg:last:border-b-0`}>
                  <a
                    href={c.href}
                    className={`group relative flex min-h-12 items-center justify-between gap-4 py-2 lg:block lg:rounded-[20px] lg:p-5 lg:pr-14 lg:transition ${glass ? "lg:flex lg:w-full lg:flex-col lg:items-start lg:justify-center lg:text-left lg:!p-7 lg:!pr-16 lg:border lg:border-white/80 lg:bg-white/55 lg:shadow-[0_8px_32px_rgb(13_13_30/0.08)] lg:backdrop-blur-xl lg:hover:border-ink lg:hover:bg-white/80" : "lg:border-2 lg:border-line lg:bg-white/60 lg:hover:border-ink lg:hover:bg-white"}`}
                  >
                    {glass && (
                      <span aria-hidden className="mb-4 hidden size-12 items-center justify-center rounded-[14px] bg-ink text-[var(--color-lemon)] lg:flex">
                        <c.icon className="size-[22px]" strokeWidth={2} />
                      </span>
                    )}
                    <span className={`block font-[family-name:var(--font-display)] text-[17px] font-bold text-pink-ink ${glass ? "lg:text-[22px]" : "lg:text-[19px]"}`}>{c.title}</span>
                    <span className={`mt-1 hidden lg:block ${glass ? "text-[16px]" : "text-[15px]"} ${textClass}`}>{c.body}</span>
                    <span aria-hidden className={`text-[20px] text-pink-ink lg:absolute ${glass ? "lg:right-7 lg:top-7" : "lg:right-5 lg:top-5"} lg:text-[22px] lg:transition lg:group-hover:-translate-y-0.5 lg:group-hover:translate-x-0.5`}>↗</span>
                  </a>
                </li>
              ))}
    </ul>
  );
  if (cards) {
    // Owner redesign 2026-12-12: no grey panel; a 1280px row on the page background. Intro left and link cards right
    // share the cards' outer edges.
    return (
      <section aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : "Pricing"} data-block={added ? "added" : undefined} className="bg-white">
        <div className={`${WIDE} py-14 lg:py-20`}>
          <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
            <div className="flex flex-col">
              <p className="self-start rounded-full border-2 border-line-3 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold">{eyebrow}</p>
              {heading}
              <p className={`mt-4 max-w-[46ch] text-[17px] leading-relaxed ${textClass}`}>
              {short}
              {shortLink && (
                <>
                  {" "}
                  {shortLink.before}
                  <a className="underline underline-offset-4 hover:text-ink" href={shortLink.href}>
                    {shortLink.label}
                  </a>
                  {shortLink.after}
                </>
              )}
            </p>
            </div>
            {linkList(`flex flex-col lg:gap-4`)}
          </div>
          <div className="mt-12">
            <PlanCards
              plans={planViews(cards.category) as PlanView[]}
              budgets={pricingData.budgets}
              copy={{ pct: upfrontPct, priceLine: planPriceLine }}
              srSuffix={cards.srSuffix ?? (cards.category === "motion" ? "motion graphics plan" : cards.category === "2d" ? "2D animation plan" : "explainer video plan")}
              location="service-pricing"
            />
          </div>
          {note && <p className={`mt-6 text-[15px] ${textClass}`}>{note}</p>}
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={labelledBy} aria-label={labelledBy ? undefined : "Pricing"} data-block={added ? "added" : undefined} className="bg-white">
      <div className={`${WRAP} py-10 lg:py-14`}>
        <div className="grid items-start gap-10 rounded-[32px] bg-panel p-6 sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-14">
          <div className="flex h-full flex-col">
            <p className="self-start rounded-full border-2 border-line-3 bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[15px] font-bold">{eyebrow}</p>
            {heading}
            <p className={`mt-4 max-w-[46ch] text-[17px] leading-relaxed ${textClass}`}>
              {short}
              {shortLink && (
                <>
                  {" "}
                  {shortLink.before}
                  <a className="underline underline-offset-4 hover:text-ink" href={shortLink.href}>
                    {shortLink.label}
                  </a>
                  {shortLink.after}
                </>
              )}
            </p>
            <ul className={`mt-6 flex flex-col lg:gap-4 ${glass ? "lg:mt-0 lg:flex-1 lg:pt-6" : "lg:mt-auto lg:pt-10"}`}>
              {links.map((c) => (
                <li key={c.title} className={`${glass ? "lg:flex lg:flex-1" : ""} max-lg:border-b max-lg:border-line-3 max-lg:last:border-b-0`}>
                  <a
                    href={c.href}
                    className={`group relative flex min-h-12 items-center justify-between gap-4 py-2 lg:block lg:rounded-[20px] lg:p-5 lg:pr-14 lg:transition ${glass ? "lg:flex lg:w-full lg:flex-col lg:items-start lg:justify-center lg:text-left lg:!p-7 lg:!pr-16 lg:border lg:border-white/80 lg:bg-white/55 lg:shadow-[0_8px_32px_rgb(13_13_30/0.08)] lg:backdrop-blur-xl lg:hover:border-ink lg:hover:bg-white/80" : "lg:border-2 lg:border-line lg:bg-white/60 lg:hover:border-ink lg:hover:bg-white"}`}
                  >
                    {glass && (
                      <span aria-hidden className="mb-4 hidden size-12 items-center justify-center rounded-[14px] bg-ink text-[var(--color-lemon)] lg:flex">
                        <c.icon className="size-[22px]" strokeWidth={2} />
                      </span>
                    )}
                    <span className={`block font-[family-name:var(--font-display)] text-[17px] font-bold text-pink-ink ${glass ? "lg:text-[22px]" : "lg:text-[19px]"}`}>{c.title}</span>
                    <span className={`mt-1 hidden lg:block ${glass ? "text-[16px]" : "text-[15px]"} ${textClass}`}>{c.body}</span>
                    <span aria-hidden className={`text-[20px] text-pink-ink lg:absolute ${glass ? "lg:right-7 lg:top-7" : "lg:right-5 lg:top-5"} lg:text-[22px] lg:transition lg:group-hover:-translate-y-0.5 lg:group-hover:translate-x-0.5`}>↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col">
            <PricingPanel title={title} calendly={site.calendly} plans={plans ?? []} />
            {note && <p className={`mt-3 text-[15px] ${textClass}`}>{note}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
