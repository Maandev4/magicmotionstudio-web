import { Box, Cpu, FolderOpen, Layers, Mountain, Palette, Repeat, Settings, Sun, Upload, Users, Zap } from "lucide-react";
import type { Block } from "@/lib/liveSections";
import { EstimateButton } from "@/components/EstimateQuiz";
import { VideoLightboxButton } from "@/components/service/VideoLightboxButton";
import { EYEBROW_PINK, INK_EYEBROW, SECTION_LG } from "@/components/service/sections/ui";

/**
 * 3D page sections (owner 3D redesign 2026-12-02). Every word comes from the live section; nothing is added except the
 * owner's own labels (media caption, "Send us your model", "Lowers cost", "Get a 3D quote in 24h"). Long copy goes
 * behind "Read more" and stays in the HTML.
 */

const H2_ON_INK = "mt-2 text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]";
const H2_ON_LIGHT = "mt-2 [&_span]:font-serif [&_span]:!font-normal [&_span]:text-pink";
const first = (t: string) => {
  const m = t.match(/^(.*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/);
  return m ? [m[1], m[2]] : [t, ""];
};
const sentences = (t: string) => t.split(/(?<=\.)\s+(?=[A-Z])/).map((x) => x.trim()).filter(Boolean);
const strip = (h: string) => h.replace(/<[^>]+>/g, "").trim();

function ReadMore({ dark, children, className = "mt-4" }: { dark?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <details className={`group/rm ${className}`}>
      <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink underline"}`}>
        <span className="group-open/rm:hidden">Read more</span>
        <span className="hidden group-open/rm:inline">Show less</span>
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

function Media({ image, alt, video, w, h }: { image: string; alt: string; video?: string; w: number; h: number }) {
  // eslint-disable-next-line @next/next/no-img-element -- lazy still below the fold
  const img = <img src={image} alt={alt} width={w} height={h} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />;
  return video ? (
    <VideoLightboxButton src={video} title={alt} className="group relative block w-full">
      {img}
      <span aria-hidden className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
        </svg>
      </span>
    </VideoLightboxButton>
  ) : (
    img
  );
}

export type MediaCfg = { image: string; alt: string; w: number; h: number; video?: string; caption?: string };

/** 1) "When dimension is the argument" merged with "Should your project be 2D or 3D?": head + image, 2-up, table. */
export function DimensionSection({ b, cmp, media, label, tail = true }: { b: Block; cmp: Block | null; media: MediaCfg; label: string; /** false: no closing line and no Read more under the table (owner 2026-12-02). */ tail?: boolean }) {
  const h = b.head!;
  const [c3, c2] = h.callouts;
  // Factor rows from the comparison section: title, "<span>2D</span>…", "<span>3D</span>…".
  const rows: { factor: string; d2: string; d3: string }[] = [];
  const rest: string[] = [];
  const ex = cmp?.extraHtml ?? [];
  for (let i = 0; i < ex.length; i++) {
    if (!/^<span>/.test(ex[i]) && /^<span>2D<\/span>/.test(ex[i + 1] ?? "") && /^<span>3D<\/span>/.test(ex[i + 2] ?? "")) {
      rows.push({ factor: strip(ex[i]), d2: ex[i + 1].replace(/^<span>2D<\/span>\s*/, ""), d3: ex[i + 2].replace(/^<span>3D<\/span>\s*/, "") });
      i += 2;
    } else if (!/^<span>[23]D<\/span>/.test(ex[i]) && !/^Factor$/i.test(strip(ex[i])) && !/^[23]D animation$/i.test(strip(ex[i]))) rest.push(ex[i]);
  }
  const lead = tail ? b.extraHtml.at(-1) : undefined;
  const hidden = !tail ? [] : [...b.extraHtml.slice(0, -1), ...(cmp?.head?.introHtml ?? []), ...rest];
  // Full cell text, no "More" (owner 2026-12-02).
  const cell = (t: string) => <span dangerouslySetInnerHTML={{ __html: t }} />;
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className="relative isolate overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute -left-40 -top-40 -z-10 size-[560px] rounded-full bg-[var(--color-lemon)] opacity-[0.08] blur-[130px]" />
      <div className={SECTION_LG}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            {h.eyebrow && <p className={INK_EYEBROW}>{h.eyebrow}</p>}
            <h2 id={`${label}-h`} className={`${H2_ON_INK} max-w-[20ch]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            {h.introHtml.map((x, i) => (
              <p key={i} className="prose-live mt-5 max-w-[52ch] text-[18px] leading-relaxed text-white/85" dangerouslySetInnerHTML={{ __html: x }} />
            ))}
          </div>
          <div className="overflow-hidden rounded-[24px] border-2 border-[var(--color-lemon)]/40 shadow-[0_0_60px_rgb(255_242_89/0.12)]">
            <Media {...media} />
          </div>
        </div>
        {c3 && c2 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[c3, c2].map((c, ci) => (
              <div key={c.label} className={`flex h-full flex-col rounded-[24px] p-6 lg:p-8 ${ci === 0 ? "border-2 border-[var(--color-lemon)] bg-white/[0.04]" : "border-2 border-white/20"}`}>
                <h3 className={`font-[family-name:var(--font-display)] !text-[22px] !font-black !leading-[1.2] lg:!text-[24px] ${ci === 0 ? "text-white" : "text-white/85"}`}>{c.label}</h3>
                <ul className="mt-5 flex flex-col gap-3">
                  {sentences(c.text).map((x) => (
                    <li key={x} className={`flex gap-3 text-[17px] leading-snug ${ci === 0 ? "text-white/90" : "text-white/75"}`}>
                      <span aria-hidden className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${ci === 0 ? "bg-[var(--color-lemon)] text-ink" : "border border-white/40 text-white/70"}`}>{ci === 0 ? "✓" : "–"}</span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
        {rows.length > 0 && cmp?.head && (
          <div className="mt-14">
            <h3 className="font-[family-name:var(--font-display)] !text-[clamp(26px,2.6vw,36px)] !font-black !leading-tight text-white [&_span]:font-serif [&_span]:!font-normal [&_span]:text-[var(--color-lemon)]" dangerouslySetInnerHTML={{ __html: cmp.head.h2Html }} />
            <div className="relative mt-6 hidden md:block">
              <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 size-[360px] rounded-full bg-[var(--color-lemon)] opacity-[0.10] blur-[100px]" />
              <div aria-hidden className="pointer-events-none absolute -bottom-10 left-10 size-[320px] rounded-full bg-pink opacity-[0.10] blur-[100px]" />
            <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-white/[0.06] shadow-[0_20px_60px_rgb(0_0_0/0.35)] backdrop-blur-xl">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="font-[family-name:var(--font-display)] text-[15px] font-bold">
                  <th scope="col" className="w-[22%] border-b border-white/15 py-5 pl-6 pr-4 text-white/70">Factor</th>
                  <th scope="col" className="w-[39%] border-b border-white/15 px-4 py-5 text-white/85">2D animation</th>
                  <th scope="col" className="w-[39%] border-b border-white/15 border-t-4 border-t-[var(--color-lemon)] bg-[rgb(255_242_89/0.08)] px-4 py-5 text-[var(--color-lemon)]">3D animation</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.factor} className="align-top text-[16px] leading-snug">
                    <th scope="row" className="border-b border-white/10 py-4 pl-6 pr-4 font-[family-name:var(--font-display)] font-bold text-white">{r.factor}</th>
                    <td className="border-b border-white/10 px-4 py-4 text-white/75">{cell(r.d2)}</td>
                    <td className="border-b border-white/10 bg-[rgb(255_242_89/0.05)] px-4 py-4 pr-6 text-white">{cell(r.d3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
            </div>
            <ul className="mt-6 flex flex-col gap-4 md:hidden">
              {rows.map((r) => (
                <li key={r.factor} className="rounded-[20px] border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xl">
                  <p className="font-[family-name:var(--font-display)] text-[18px] font-bold text-white">{r.factor}</p>
                  {[["2D", r.d2], ["3D", r.d3]].map(([k, v]) => (
                    <p key={k} className="mt-3 flex gap-3 text-[15px] leading-snug text-white/85">
                      <span className={`mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold ${k === "3D" ? "bg-[var(--color-lemon)] text-ink" : "bg-white/15 text-white"}`}>{k}</span>
                      <span dangerouslySetInnerHTML={{ __html: v }} />
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        )}
        {lead && <p className="prose-live mt-10 max-w-[78ch] text-[17px] leading-relaxed text-white/85 [&_a]:font-semibold [&_a]:text-[var(--color-lemon)] [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: lead }} />}
        {hidden.length > 0 && (
          <ReadMore dark>
            <div className="max-w-[78ch] space-y-4">
              {hidden.map((x, i) => (
                <p key={i} className="prose-live text-[17px] leading-relaxed text-white/80 [&_a]:text-[var(--color-lemon)] [&_a]:underline" dangerouslySetInnerHTML={{ __html: x }} />
              ))}
            </div>
          </ReadMore>
        )}
      </div>
    </section>
  );
}

/** 2) "3D character animation that performs": paragraph + media left, dark timeline + callout right. */
export function PerformSection({ b, media, label, timeline = true }: { b: Block; media: MediaCfg; label: string; /** false: the 01–05 timeline is left out (the pipeline section covers it; owner 2026-12-02). */ timeline?: boolean }) {
  const h = b.head!;
  const callIdx = b.extraHtml.findIndex((x) => /^<strong>[^<]+\?<\/strong>/.test(x));
  const call = callIdx >= 0 ? b.extraHtml[callIdx] : null;
  const paras = b.extraHtml.filter((_, i) => i !== callIdx);
  const callTitle = call ? strip(call.match(/^<strong>([^<]+)<\/strong>/)![1]) : "";
  const callBody = call ? call.replace(/^<strong>[^<]+<\/strong>\s*/, "") : "";
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className="bg-white">
      <div className={SECTION_LG}>
        <div className="grid gap-10 xl:grid-cols-[1.1fr_1fr] xl:gap-14">
          <div>
            {h.eyebrow && <p className={EYEBROW_PINK}>{h.eyebrow}</p>}
            <h2 id={`${label}-h`} className={`${H2_ON_LIGHT} max-w-[20ch]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
            {paras[0] && (
              <details className="group/p mt-5">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <span className="prose-live line-clamp-3 max-w-[60ch] text-[18px] leading-relaxed text-ink-2 group-open/p:line-clamp-none" dangerouslySetInnerHTML={{ __html: paras[0] }} />
                  <span className="mt-1 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] text-[15px] font-bold text-ink underline underline-offset-4 group-open/p:hidden">Read more</span>
                </summary>
                <div className="mt-3 max-w-[60ch] space-y-4">
                  {paras.slice(1).map((x, i) => (
                    <p key={i} className="prose-live text-[17px] leading-relaxed text-ink-2 [&_a]:underline [&_a]:underline-offset-4" dangerouslySetInnerHTML={{ __html: x }} />
                  ))}
                </div>
              </details>
            )}
            <figure className="mt-8 overflow-hidden rounded-[24px] border-2 border-line">
              <Media {...media} />
              {media.caption && <figcaption className="px-5 py-4 text-[15px] text-ink-2">{media.caption}</figcaption>}
            </figure>
          </div>
          <div className="xl:sticky xl:top-28 xl:self-start">
            {timeline && b.steps && (
              <ol className="rounded-[24px] bg-ink p-6 text-white lg:p-8">
                {b.steps.items.map((s, i) => (
                  <li key={s.n} className={`flex gap-5 py-4 ${i ? "border-t border-white/10" : ""}`}>
                    <span className="font-serif text-[26px] leading-none text-[var(--color-lemon)]">{s.n}</span>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-[19px] font-bold">{s.title}</p>
                      <p className="mt-1 text-[16px] leading-relaxed text-white/75">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
            {call && (
              <div className="mt-6 rounded-[24px] border-2 border-[var(--color-lemon)] bg-white p-6 lg:p-8">
                <p className="font-[family-name:var(--font-display)] text-[20px] font-bold text-ink">{callTitle}</p>
                <p className="prose-live mt-2 text-[16px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: callBody }} />
                <a href="#book" className="mt-4 inline-flex min-h-11 items-center font-[family-name:var(--font-display)] font-bold text-ink underline underline-offset-4 hover:text-pink-ink">
                  Send us your model <span aria-hidden className="ml-1.5">→</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const STACK_ICONS = [Box, Sun, Palette, Zap, Layers, Upload];

/** 3) "The 3D animation stack we actually run": 2-column grid, icon + title + tool chips + teaser. */
export function StackSection({ b, label }: { b: Block; label: string }) {
  const h = b.head!;
  const ex = b.extraHtml;
  const groups: { title: string; tools: string[]; text: string }[] = [];
  for (let i = 0; i + 2 < ex.length + 1 && i < ex.length; i += 3) groups.push({ title: strip(ex[i]), tools: strip(ex[i + 1] ?? "").split("·").map((x) => x.trim()).filter(Boolean), text: ex[i + 2] ?? "" });
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className="bg-panel">
      <div className={SECTION_LG}>
        {h.eyebrow && <p className={EYEBROW_PINK}>{h.eyebrow}</p>}
        <h2 id={`${label}-h`} className={`${H2_ON_LIGHT} max-w-[22ch]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
        {h.introHtml.map((x, i) => (
          <p key={i} className="prose-live mt-4 max-w-[64ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: x }} />
        ))}
        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {groups.map((g, i) => {
            const Icon = STACK_ICONS[i % STACK_ICONS.length];
            return (
              <li key={g.title} className="flex h-full flex-col rounded-[24px] border border-line bg-white p-6 lg:p-8">
                <div className="flex items-center gap-4">
                  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-ink text-[var(--color-lemon)]">
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] !text-[22px] !font-black !leading-tight">{g.title}</h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.tools.map((t) => (
                    <li key={t} className="rounded-full border border-line-3 px-3 py-1 text-[14px] font-medium text-ink">{t}</li>
                  ))}
                </ul>
                <p className="prose-live mt-4 text-[16px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: g.text }} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

const COST_ICONS = [Users, Settings, Mountain, FolderOpen, Cpu, Repeat];

/** 4) "What drives the cost of 3D animation": 3×2 grid, icon + title + first sentence, rest behind Read more. */
export function CostSection({ b, label, lowers = [], tone = "panel" }: { b: Block; label: string; lowers?: string[]; tone?: "panel" | "white" }) {
  const h = b.head!;
  return (
    <section data-block="live" data-live={label} aria-labelledby={`${label}-h`} className={tone === "panel" ? "bg-panel" : "bg-white"}>
      <div className={SECTION_LG}>
        {h.eyebrow && <p className={EYEBROW_PINK}>{h.eyebrow}</p>}
        <h2 id={`${label}-h`} className={`${H2_ON_LIGHT} max-w-[22ch]`} dangerouslySetInnerHTML={{ __html: h.h2Html }} />
        {h.introHtml.map((x, i) => (
          <p key={i} className="prose-live mt-4 max-w-[64ch] text-[18px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: x }} />
        ))}
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {b.features.map((f, i) => {
            const Icon = COST_ICONS[i % COST_ICONS.length];
            const [a, more] = first(f.textHtml);
            return (
              <li key={f.title} className="flex h-full flex-col rounded-[24px] border border-line bg-white p-6 lg:p-7">
                <div className="flex items-start justify-between gap-3">
                  <span aria-hidden className="flex size-11 items-center justify-center rounded-[14px] bg-ink text-[var(--color-lemon)]">
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  {lowers.includes(f.title) && <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 text-[13px] font-bold text-ink">Lowers cost</span>}
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] !text-[20px] !font-black !leading-tight">{f.title}</h3>
                <p className="prose-live mt-2 text-[16px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: a }} />
                {more && (
                  <ReadMore className="mt-1">
                    <p className="prose-live text-[16px] leading-relaxed text-ink-2" dangerouslySetInnerHTML={{ __html: more }} />
                  </ReadMore>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-10">
          <EstimateButton location="service-cost" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95">
            Get a 3D quote in 24h <span aria-hidden className="ml-1.5">→</span>
          </EstimateButton>
        </div>
      </div>
    </section>
  );
}
