import "server-only";
import type { LivePlans } from "@/lib/liveSections";
import { EstimateButton } from "@/components/EstimateQuiz";

/**
 * The pricing page's live plan block: figures, the call and custom-quote buttons, and both plan cards side by side
 * (the live tab switcher showed one at a time). Every piece in live order, words unchanged (rollout batch B).
 * The live buttons opened the old quote modal; here they open this site's quote flow with their own labels.
 */
export function LivePlansBlock({ p, label }: { p: LivePlans; label: string }) {
  const btn = "inline-flex min-h-12 items-center justify-center rounded-full px-7 font-[family-name:var(--font-display)] font-bold";
  const html = (x: string, cls: string) => <span className={cls} dangerouslySetInnerHTML={{ __html: x }} />;
  return (
    <>
      {p.stats.length > 0 && (
        <dl className="mt-10 grid grid-cols-3 gap-4 lg:max-w-[720px]">
          {p.stats.map((s) => (
            <div key={s.label} className="flex flex-col rounded-[20px] border-2 border-line-2 bg-white p-4 lg:p-5">
              <dt className="order-2 mt-2 text-[14px] leading-snug text-ink-2">{s.label}</dt>
              <dd className="order-1 font-[family-name:var(--font-display)] text-[clamp(28px,3.4vw,40px)] font-black leading-none tracking-[-0.03em] text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-stretch">
        {p.ctas.map((c) => (
          <EstimateButton key={c.title} location={`service-${label}`} className="flex flex-col items-start rounded-[20px] bg-ink px-6 py-4 text-left text-white hover:bg-ink-2 lg:max-w-[420px]">
            <span className="font-[family-name:var(--font-display)] text-[17px] font-bold">{c.title} →</span>
            {c.sub && <span className="mt-1 text-[14px] leading-snug text-white/75">{c.sub}</span>}
          </EstimateButton>
        ))}
        {p.custom && (
          <div className="flex flex-col items-start justify-center gap-3 rounded-[20px] border-2 border-line-2 bg-panel px-6 py-4 lg:max-w-[420px]">
            {html(p.custom.html, "text-[15px] leading-snug text-ink-2 [&_strong]:text-ink")}
            <EstimateButton location={`service-${label}-custom`} className="font-[family-name:var(--font-display)] text-[15px] font-bold text-ink underline underline-offset-4">{p.custom.button}</EstimateButton>
          </div>
        )}
      </div>
      {p.plansLabel && <p className="mt-14 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-ink-2">{p.plansLabel}</p>}
      <div className="mt-4 grid items-start gap-5 md:grid-cols-2">
        {p.plans.map((plan, i) => {
          const featured = plan.some((x) => x.kind === "badge");
          return (
            <article key={i} className={`flex flex-col rounded-[28px] border-2 p-6 lg:p-8 ${featured ? "border-ink bg-white shadow-[0_8px_0_0_var(--color-ink)]" : "border-line-2 bg-white"}`}>
              {p.tabs[i] && <p className="self-start rounded-full bg-panel px-3 py-1 font-[family-name:var(--font-display)] text-[14px] font-bold text-ink">{p.tabs[i]}</p>}
              {plan.map((x, j) => {
                if (x.kind === "badge") return <p key={j} className="mt-3 self-start rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink" dangerouslySetInnerHTML={{ __html: x.html }} />;
                if (x.kind === "h3") return <h3 key={j} className="mt-4 !text-[clamp(20px,2vw,24px)] !font-black !leading-[1.2] text-ink">{x.text}</h3>;
                if (x.kind === "price") return <p key={j} className="mt-3 font-[family-name:var(--font-display)] text-[clamp(36px,4vw,48px)] font-black leading-none tracking-[-0.03em] text-ink" dangerouslySetInnerHTML={{ __html: x.html }} />;
                if (x.kind === "text") return <p key={j} className="mt-3 text-[16px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: x.html }} />;
                if (x.kind === "label") return <p key={j} className="mt-6 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] text-ink-2 [&_span]:mr-1.5 [&_span]:rounded-full [&_span]:bg-ink [&_span]:px-2 [&_span]:py-0.5 [&_span]:text-white" dangerouslySetInnerHTML={{ __html: x.html }} />;
                if (x.kind === "list")
                  return (
                    <ul key={j} className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                      {x.items.map((it) => (
                        <li key={it} className="flex gap-2 text-[15px] leading-snug text-ink [&_span]:ml-1 [&_span]:text-[13px] [&_span]:text-faint [&_span]:line-through">
                          <span aria-hidden className="!m-0 !text-[15px] !text-ink !no-underline">✓</span>
                          <span className="!m-0 !text-[15px] !text-ink !no-underline" dangerouslySetInnerHTML={{ __html: it }} />
                        </li>
                      ))}
                    </ul>
                  );
                if (x.kind !== "note") return null;
                return (
                  <div key={j} className="mt-6 rounded-[16px] bg-panel p-4">
                    {html(x.html, "block text-[15px] leading-snug text-ink-2 [&_strong]:text-ink")}
                    <EstimateButton location={`service-${label}-plan`} className="mt-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink underline underline-offset-4">{x.button}</EstimateButton>
                  </div>
                );
              })}
            </article>
          );
        })}
      </div>
      {(p.after.buttons.length > 0 || p.after.links.length > 0) && (
        <p className="mt-8 flex flex-wrap items-center gap-5">
          {p.after.buttons.map((b) => (
            <EstimateButton key={b} location={`service-${label}-plans`} className={`${btn} bg-ink text-white hover:bg-ink-2`}>{b}</EstimateButton>
          ))}
          {p.after.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener" className="inline-flex min-h-12 items-center font-[family-name:var(--font-display)] font-bold text-ink underline underline-offset-4">{l.text}</a>
          ))}
        </p>
      )}
    </>
  );
}
