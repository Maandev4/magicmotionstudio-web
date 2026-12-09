import { Briefcase, Calendar, HeartPulse, MonitorSmartphone, Pill, ShieldCheck, Clock, Compass, Gauge, Languages, Layers, Mail, MessageSquare, PenTool, Sparkles, Tag, Users, Wallet } from "lucide-react";
import type { Block, Head } from "@/lib/liveSections";
import { ClampText } from "./Mobile";
import { EYEBROW_PINK, H2_LIVE, INK_EYEBROW, SECTION_LG } from "@/components/service/sections/ui";

/**
 * Corporate page sections (owner 2026-12-03). Live words only: re-arranged, split, or behind "Read more" (still in the
 * HTML). Intros follow the site-wide rule: left-aligned, at most two lines visible.
 */

export const ICONS = { compass: Compass, pen: PenTool, layers: Layers, calendar: Calendar, sparkles: Sparkles, users: Users, languages: Languages, message: MessageSquare, gauge: Gauge, tag: Tag, clock: Clock, briefcase: Briefcase, mail: Mail, wallet: Wallet, heart: HeartPulse, pill: Pill, monitor: MonitorSmartphone, shield: ShieldCheck } as const;
export type IconName = keyof typeof ICONS;

const split1 = (t: string) => {
  const m = t.match(/^(.*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/);
  return m ? [m[1], m[2]] : [t, ""];
};
const firstN = (t: string, n: number) => {
  let head = "";
  let rest = t;
  for (let i = 0; i < n && rest; i++) {
    const [a, b] = split1(rest);
    head = head ? `${head} ${a}` : a;
    rest = b;
  }
  return [head, rest];
};

export function More({ dark, children, className = "mt-1" }: { dark?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <details className={`group/rm ${className}`}>
      <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline underline-offset-4 [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
        <span className="group-open/rm:hidden">Read more</span>
        <span className="hidden group-open/rm:inline">Show less</span>
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

const P = ({ html, dark, className = "" }: { html: string; dark?: boolean; className?: string }) => (
  <p className={`prose-live text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)]" : "text-ink-2"} ${className}`} dangerouslySetInnerHTML={{ __html: html }} />
);

/** Left header: eyebrow, H2, the first sentence of the intro; `keep` paragraphs shown (first `s` sentences); the rest behind Read more. */
export function IntroHead({ h, dark, keep = [], keepFull = [] }: { h: Head; dark?: boolean; keep?: { p: number; s: number }[]; keepFull?: number[] }) {
  const paras = h.introHtml;
  const [lead, leadRest] = paras[0] ? split1(paras[0]) : ["", ""];
  const hidden: string[] = leadRest ? [leadRest] : [];
  const shown: { html: string; bold: boolean }[] = [];
  paras.slice(1).forEach((p, i0) => {
    const i = i0 + 1;
    const k = keep.find((x) => x.p === i);
    if (keepFull.includes(i)) shown.push({ html: p, bold: false });
    else if (k) {
      const [a, b] = firstN(p, k.s);
      shown.push({ html: a, bold: true });
      if (b) hidden.push(b);
    } else hidden.push(p);
  });
  return (
    <div>
      {h.eyebrow && <p className={dark ? INK_EYEBROW : EYEBROW_PINK}>{h.eyebrow}</p>}
      <h2 className={`${H2_LIVE} mt-2 ${dark ? "text-white [&_span]:text-[var(--color-lemon)]" : "[&_span]:text-pink"}`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
      {lead && <P html={lead} dark={dark} className="mt-4 max-w-[60ch] !text-[18px]" />}
      {hidden.length > 0 && (
        <More dark={dark}>
          <div className="max-w-[64ch] space-y-3">
            {hidden.map((x, i) => (
              <P key={i} html={x} dark={dark} />
            ))}
          </div>
        </More>
      )}
      {shown.map((x, i) => (
        <P key={`s${i}`} html={x.html} dark={dark} className={`mt-4 max-w-[70ch] ${x.bold ? "font-semibold !text-ink" : ""}`} />
      ))}
    </div>
  );
}

/** Card grid: optional icon, label chip or tags, title, first sentence, rest behind Read more. */
export function CardGrid({ b, icons = [], drop = [], cols = 4, label, oneLine }: { b: Block; icons?: IconName[]; drop?: string[]; cols?: 2 | 3 | 4; label: string; /** Body clamped to one line, the full text behind Read more (SaaS reasons, owner 2026-12-03). */ oneLine?: boolean }) {
  const cards = b.cards.filter((c) => !drop.includes(c.h3));
  return (
    <ul data-cards={label} className={`mt-10 grid gap-6 ${oneLine ? "auto-rows-fr" : ""} sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : cols === 3 ? "lg:grid-cols-3" : ""}`}>
      {cards.map((c, i) => {
        const Icon = icons[i] ? ICONS[icons[i]] : null;
        const body = c.bodyHtml.join(" ");
        const [a, rest] = split1(body);
        return (
          <li key={c.h3} className="flex h-full flex-col rounded-[24px] border border-line bg-white p-6 lg:p-7">
            <div className="flex items-start justify-between gap-3">
              {Icon && (
                <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-ink text-[var(--color-lemon)]">
                  <Icon className="size-5" strokeWidth={2} />
                </span>
              )}
              {(c.label || c.tags.length > 0) && (
                <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 text-[13px] font-bold text-ink">{c.label ?? c.tags.join(" · ")}</span>
              )}
            </div>
            <h3 className="mt-4 font-[family-name:var(--font-display)] !text-[20px] !font-black !leading-tight">{c.h3}</h3>
            {oneLine ? (
              <ClampText lines={1} lineHeight={25.6} className="mt-2">
                {c.bodyHtml.map((x, j) => (
                  <P key={j} html={x} className={`!text-[16px] !leading-[1.6] ${j ? "mt-3" : ""}`} />
                ))}
              </ClampText>
            ) : (
              <P html={a} className="mt-2 !text-[16px]" />
            )}
            {!oneLine && rest && (
              <More>
                <P html={rest} className="!text-[16px]" />
              </More>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Generic section shell for the corporate card sections. */
export function CorpCards({ b, tone, label, icons, drop, cols, keep, keepFull, after }: { b: Block; tone: "white" | "panel"; label: string; icons?: IconName[]; drop?: string[]; cols?: 2 | 3 | 4; keep?: { p: number; s: number }[]; keepFull?: number[]; after?: React.ReactNode }) {
  return (
    <section data-block="live" data-live={label} className={tone === "panel" ? "bg-panel" : "bg-white"}>
      <div className={SECTION_LG}>
        <IntroHead h={b.head!} keep={keep} keepFull={keepFull} />
        <CardGrid b={b} icons={icons} drop={drop} cols={cols} label={label} />
        {after}
      </div>
    </section>
  );
}

/** "What an animated corporate video is": header + definition left/right, formats as cards, reasons as accordion rows. */
export function ExplainedSection({ b, html, label }: { b: Block; html: string; label: string }) {
  const h = b.head!;
  const def = h.callouts[0];
  const [defLead, defRest] = def ? firstN(def.text, 2) : ["", ""];
  const reasons = b.cards.filter((c) => c.label);
  const where = b.cards.find((c) => !c.label);
  // Format cards from the live markup: name, pill, sentence.
  const formats: { name: string; pill: string; text: string }[] = [];
  const flat = html.replace(/<(?!\/?span\b)[^>]+>/g, "|");
  for (const m of flat.matchAll(/\|+([^|<]{3,40}?)\|*<span>([^<]{3,40})<\/span>\|+([^|<]{40,})/g)) formats.push({ name: m[1].trim(), pill: m[2].trim(), text: m[3].trim() });
  return (
    <section data-block="live" data-live={label} className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[520px] rounded-full bg-[var(--color-lemon)] opacity-[0.07] blur-[130px]" />
      <div className={SECTION_LG}>
        <div className="grid gap-8 lg:grid-cols-[55fr_45fr] lg:items-start lg:gap-12">
          <IntroHead h={where && h.introHtml[0] && where.bodyHtml[0] && h.introHtml[0].trim() === where.bodyHtml[0].trim() ? { ...h, introHtml: [] } : h} dark />
          {def && (
            <div className="rounded-[20px] border-l-4 border-[var(--color-lemon)] bg-white/[0.06] p-6 lg:p-7">
              <p className={INK_EYEBROW}>{def.label}</p>
              <P html={defLead} dark className="mt-2" />
              {defRest && (
                <More dark>
                  <P html={defRest} dark />
                </More>
              )}
            </div>
          )}
        </div>
        {where && (
          <div className="mt-12">
            <h3 className="font-[family-name:var(--font-display)] !text-[24px] !font-black text-white">{where.h3}</h3>
            {where.bodyHtml[0] && <P html={where.bodyHtml[0]} dark className="mt-2 max-w-[70ch]" />}
            {formats.length > 0 && (
              <ul className="mt-6 grid gap-5 md:grid-cols-3">
                {formats.map((f) => (
                  <li key={f.name} className="flex h-full flex-col rounded-[20px] border border-white/15 bg-white/[0.04] p-5">
                    <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">{f.name}</p>
                    <span className="mt-2 self-start rounded-full bg-[var(--color-lemon)] px-3 py-0.5 text-[12px] font-bold text-ink">{f.pill}</span>
                    <details className="group/f mt-3">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="line-clamp-2 text-[15px] leading-relaxed text-white/80 group-open/f:line-clamp-none">{f.text}</span>
                        <span className="mt-1 inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--color-lemon)] underline underline-offset-4 group-open/f:hidden">Read more</span>
                      </summary>
                    </details>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
        {reasons.length > 0 && (
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {reasons.map((r) => (
              <details key={r.h3} className="group/r">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className={`block ${INK_EYEBROW} !text-[13px]`}>{r.label}</span>
                    <h3 className="mt-1 font-[family-name:var(--font-display)] !text-[19px] !font-bold !leading-snug text-white">{r.h3}</h3>
                  </span>
                  <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-[18px] transition group-open/r:rotate-45">+</span>
                </summary>
                <div className="pb-5">
                  {r.bodyHtml.map((x, i) => (
                    <P key={i} html={x} dark className="max-w-[70ch]" />
                  ))}
                </div>
              </details>
            ))}
          </div>
        )}
        {b.extraHtml.length > 0 && (
          <More dark className="mt-6">
            <div className="max-w-[70ch] space-y-3">
              {b.extraHtml.map((x, i) => (
                <P key={i} html={x} dark />
              ))}
            </div>
          </More>
        )}
      </div>
    </section>
  );
}
