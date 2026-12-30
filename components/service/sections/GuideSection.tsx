import { SwipeTable } from "@/components/pricing/SwipeTable";
import "server-only";
import { ArrowRight, Check, Lightbulb } from "lucide-react";
import type { GuideSection as Guide } from "@/lib/liveSections";
import { ClampText } from "@/components/service/sections/Mobile";

/** Long-form live copy in the site's reading type: one measure, real spacing, links and bold as the design sets them. */
export function Prose({ items, dark, className = "mt-6", more }: { items: string[]; dark?: boolean; className?: string; /** First sentence visible, the rest behind Read more (owner 2026-12-03). */ more?: boolean }) {
  if (!items.length) return null;
  const m = more ? items[0].match(/^([\s\S]*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/) : null;
  const rest = m ? [m[2], ...items.slice(1)] : more ? items.slice(1) : [];
  if (more && rest.length)
    return (
      <div className={`${className} max-w-[68ch]`}>
        <Prose items={[m ? m[1] : items[0]]} dark={dark} className="" />
        <details className="group/rm mt-1">
          <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
            <span className="group-open/rm:hidden">Read more</span>
            <span className="hidden group-open/rm:inline">Show less</span>
          </summary>
          <Prose items={rest} dark={dark} className="mt-2" />
        </details>
      </div>
    );
  return (
    <div className={`${className} flex max-w-[68ch] flex-col gap-5`}>
      {items.map((x, i) => (
        <p
          key={i}
          className={`prose-live text-[18px] leading-[1.65] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`}
          dangerouslySetInnerHTML={{ __html: x }}
        />
      ))}
    </div>
  );
}

/** A row of links to related reading, as cards rather than a bare bullet list. */
export function LinkCards({ title, links, dark, className = "mt-12" }: { title?: string; links: { href: string; text: string }[]; dark?: boolean; className?: string }) {
  if (!links.length) return null;
  return (
    <div className={className}>
      {title && <h3 className={`!text-[clamp(20px,2vw,26px)] !font-black !tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>{title}</h3>}
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {links.map((l) => (
          <li key={`guide-${l.text}`}>
            <a
              href={l.href}
              className={`group flex min-h-16 items-center justify-between gap-4 rounded-[18px] border-2 px-5 py-4 font-[family-name:var(--font-display)] text-[17px] font-bold transition ${dark ? "border-white/20 text-white hover:border-[var(--color-lemon)]" : "border-line-2 text-ink hover:border-ink"}`}
            >
              {l.text}
              <ArrowRight aria-hidden strokeWidth={2} className={`size-5 shrink-0 transition-transform group-hover:translate-x-1 ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The short answer to the page's question, called out of the prose. */
export function QuickAnswer({ label, bodyHtml, dark, className = "" }: { label: string; bodyHtml: string; dark?: boolean; className?: string }) {
  return (
    <aside className={`${className} rounded-[24px] border-2 p-7 ${dark ? "border-[var(--color-lemon)] bg-white/[0.04]" : "border-ink bg-[rgb(255_242_89/0.18)]"}`}>
      <p className={`flex items-center gap-2 font-[family-name:var(--font-display)] text-[15px] font-bold ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
        <Lightbulb aria-hidden strokeWidth={2} className="size-5" />
        {label}
      </p>
      <p
        className={`prose-live mt-3 text-[17px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/85 [&_strong]:text-white" : "text-ink [&_strong]:text-ink"}`}
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </aside>
  );
}

/** What the thing actually means, as a checklist rather than a column of lines. */
export function Checklist({ items, dark, className = "mt-6" }: { items: { title: string; text: string }[]; dark?: boolean; className?: string }) {
  if (!items.length) return null;
  return (
    <ul className={`${className} flex flex-col gap-4`}>
      {items.map((c) => (
        <li key={c.title} className="flex gap-4">
          <span className={`mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>
            <Check aria-hidden strokeWidth={3} className="size-4" />
          </span>
          <span className="min-w-0">
            <strong className={`block font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{c.title}</strong>
            <span className={`mt-1 block text-[16px] leading-relaxed ${dark ? "text-on-stage-muted" : "text-ink-2"}`}>{c.text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The whole definition block: prose and guide links on the left, the quick answer and checklist beside them. */
export function GuideBlock({ g, dark, more }: { g: Guide; dark?: boolean; more?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14">
      <div>
        <Prose items={g.proseHtml} dark={dark} more={more} />
        <LinkCards title={g.guidesTitle} links={g.links} dark={dark} />
      </div>
      <div className="lg:pt-2">
        {g.quick && <QuickAnswer label={g.quick.label} bodyHtml={g.quick.bodyHtml} dark={dark} />}
        <Checklist items={g.checklist} dark={dark} className={g.quick ? "mt-8" : ""} />
      </div>
    </div>
  );
}

/**
 * Long-form explainer with side panels: H3s and paragraphs in the reading measure on the left, each live panel as a
 * card beside them (a short list, or a numbered pipeline). Generic: any live section of prose plus titled lists.
 */
export function ArticleAsideBlock({ a, dark, more }: { a: import("@/lib/liveSections").ArticleAside; dark?: boolean; /** First sentence visible, the rest behind Read more (owner 2026-12-03). */ more?: boolean }) {
  const m = more && a.prose[0] && !a.prose[0].h3 ? a.prose[0].html.match(/^([\s\S]*?[.!?])\s+(?=[A-Z<])([\s\S]*)$/) : null;
  const prose = m ? [{ ...a.prose[0], html: m[2] }, ...a.prose.slice(1)] : a.prose;
  const pCls = `prose-live text-[18px] leading-[1.65] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`;
  const body = prose.map((p, i) => (
    <div key={i} className={p.h3 && i ? "mt-5" : ""}>
      {p.h3 && <h3 className={`mb-3 !text-[clamp(20px,2vw,24px)] !font-black !leading-[1.25] !tracking-[-0.015em] ${dark ? "text-white" : "text-ink"}`}>{p.h3}</h3>}
      <p className={pCls} dangerouslySetInnerHTML={{ __html: p.html }} />
    </div>
  ));
  return (
    <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-14">
      {m ? (
        <div className="max-w-[68ch]">
          <p className={pCls} dangerouslySetInnerHTML={{ __html: m[1] }} />
          <details className="group/rm mt-1">
            <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center font-[family-name:var(--font-display)] text-[15px] font-bold underline-offset-4 hover:underline [&::-webkit-details-marker]:hidden ${dark ? "text-[var(--color-lemon)]" : "text-ink"}`}>
              <span className="group-open/rm:hidden">Read more</span>
              <span className="hidden group-open/rm:inline">Show less</span>
            </summary>
            <div className="mt-2 flex flex-col gap-5">{body}</div>
          </details>
        </div>
      ) : (
      <div className="flex max-w-[68ch] flex-col gap-5">
        {a.prose.map((p, i) => (
          <div key={i} className={p.h3 && i ? "mt-5" : ""}>
            {p.h3 && <h3 className={`mb-3 !text-[clamp(20px,2vw,24px)] !font-black !leading-[1.25] !tracking-[-0.015em] ${dark ? "text-white" : "text-ink"}`}>{p.h3}</h3>}
            <p
              className={`prose-live text-[18px] leading-[1.65] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`}
              dangerouslySetInnerHTML={{ __html: p.html }}
            />
          </div>
        ))}
      </div>
      )}
      <div className="flex flex-col gap-6 lg:sticky lg:top-24">
        {a.panels.map((panel) => (
          <aside key={panel.title} className={`rounded-[24px] border-2 p-6 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
            <p className={`font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.1em] ${dark ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}>{panel.title}</p>
            <ol className="mt-4 flex flex-col gap-4">
              {panel.items.map((it) => (
                <li key={it.title} className={`flex gap-3 border-t-2 pt-4 first:border-t-0 first:pt-0 ${dark ? "border-white/10" : "border-line-2"}`}>
                  {it.n && <span className={`flex size-8 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-display)] text-[14px] font-black ${dark ? "bg-[var(--color-lemon)] text-ink" : "bg-ink text-white"}`}>{it.n}</span>}
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2">
                      <strong className={`font-[family-name:var(--font-display)] text-[17px] font-bold ${dark ? "text-white" : "text-ink"}`}>{it.title}</strong>
                      {it.tag && <span className="rounded-full bg-[var(--color-lemon)] px-2.5 py-0.5 text-[12px] font-bold text-ink">{it.tag}</span>}
                    </span>
                    {it.sub && <span className={`mt-0.5 block text-[14px] font-semibold ${dark ? "text-white/60" : "text-ink-2"}`}>{it.sub}</span>}
                    <span className={`mt-1 block text-[15px] leading-relaxed ${dark ? "text-on-stage-muted" : "text-ink-2"}`}>{it.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        ))}
      </div>
    </div>
  );
}

/**
 * Several sub-sections under one heading, each an H3, its text and its own table (or a labelled note): two columns
 * from 1024px, in the site's table and card styles. Generic: any live section of repeated H3 + table blocks.
 */
export function TableStackBlock({ t, dark, cols }: { t: import("@/lib/liveSections").TableStack; dark?: boolean; cols?: 1 | 2 }) {
  return (
    <div className={`mt-10 grid gap-6 ${cols === 1 ? "" : "lg:grid-cols-2"}`}>
      {t.items.map((it) => (
        <section key={it.h3} className={`flex min-w-0 flex-col rounded-[28px] border-2 p-6 lg:p-7 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`}>
          <h3 className={`!text-[clamp(20px,2vw,24px)] !font-black !leading-[1.2] !tracking-[-0.015em] ${dark ? "text-white" : "text-ink"}`}>{it.h3}</h3>
          {it.bodyHtml.map((p, i) => (
            <p key={i} className={`prose-live mt-3 text-[16px] leading-relaxed [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)]" : "text-ink-2 [&_a]:text-pink-ink"}`} dangerouslySetInnerHTML={{ __html: p }} />
          ))}
          {it.tableHtml && <div className="mt-5"><SwipeTable><div className="svc-table" dangerouslySetInnerHTML={{ __html: it.tableHtml }} /></SwipeTable></div>}
          {it.note && <QuickAnswer label={it.note.label} bodyHtml={it.note.bodyHtml} dark={dark} className="mt-5" />}
        </section>
      ))}
    </div>
  );
}

/**
 * A long read in columns, every piece in the site's own design: H3s and paragraphs in the reading type, cited
 * figures as stat cards, formats as small cards, a second H2 with its guide links as link cards, and the CTA box.
 * The first column takes the wider share. Generic: any live section `parseLongForm` can type piece by piece.
 */
export function LongFormBlock({ f, dark, compact, rows }: { f: import("@/lib/liveSections").LongForm; dark?: boolean; /** Rows instead of two uneven columns (owner 2026-12-03): reading text clamped on top, format cards as one row, then the rest in two columns. */ rows?: boolean; /** Reading column clamped to about ten lines + "Read more" (owner 2026-12-01). */ compact?: boolean }) {
  const strong = dark ? "text-white" : "text-ink";
  const soft = dark ? "text-white/80" : "text-ink-2";
  const card = `rounded-[20px] border-2 p-5 ${dark ? "border-white/20 bg-white/[0.04]" : "border-line-2 bg-white"}`;
  const unit = (u: import("@/lib/liveSections").LongUnit, i: number) => {
    switch (u.t) {
      case "h2":
        return <h2 key={i} className={`mt-12 !text-[clamp(24px,2.6vw,32px)] !font-black !tracking-[-0.02em] ${strong}`}>{u.text}</h2>;
      case "h3":
        return <h3 key={i} className={`${i ? "mt-10" : ""} !text-[clamp(20px,2vw,24px)] !font-black !leading-[1.25] !tracking-[-0.015em] ${strong}`}>{u.text}</h3>;
      case "p":
        return <p key={i} className={`prose-live mt-4 text-[17px] leading-[1.65] [&_a]:underline [&_a]:underline-offset-4 ${dark ? "text-white/80 [&_a]:text-[var(--color-lemon)] [&_strong]:text-white" : "text-ink-2 [&_a]:text-pink-ink [&_strong]:text-ink"}`} dangerouslySetInnerHTML={{ __html: u.html }} />;
      case "stats":
        return (
          <dl key={i} className="mt-8 grid grid-cols-2 gap-4">
            {u.items.map((x) => (
              <div key={x.value + x.label} className={`${card} flex flex-col`}>
                <dt className="order-2 mt-2">
                  <span className={`block text-[15px] font-semibold leading-snug ${strong}`}>{x.label}</span>
                  {x.source && <span className={`mt-1 block text-[13px] ${dark ? "text-white/55" : "text-faint"}`}>{x.source}</span>}
                </dt>
                <dd className={`order-1 font-[family-name:var(--font-display)] text-[clamp(32px,3vw,40px)] font-black leading-none tracking-[-0.03em] ${strong}`}>{x.value}</dd>
              </div>
            ))}
          </dl>
        );
      case "features":
        return (
          <ul key={i} className="mt-5 grid gap-4">
            {u.items.map((x) => (
              <li key={x.title} className={card}>
                <strong className={`block font-[family-name:var(--font-display)] text-[17px] font-bold ${strong}`}>{x.title}</strong>
                <span className={`mt-1.5 block text-[15px] leading-relaxed ${soft}`} dangerouslySetInnerHTML={{ __html: x.html }} />
              </li>
            ))}
          </ul>
        );
      case "links":
        return <LinkCards key={i} links={u.items} dark={dark} className="mt-5" />;
      case "cta":
        return (
          <div key={i} className={`mt-8 flex flex-col gap-4 rounded-[24px] p-6 sm:flex-row sm:items-center sm:justify-between ${dark ? "bg-white/10" : "bg-[rgb(255_242_89/0.35)]"}`}>
            <p>
              <strong className={`block font-[family-name:var(--font-display)] text-[18px] font-bold ${strong}`}>{u.title}</strong>
              {u.sub && <span className={`mt-1 block text-[15px] ${soft}`}>{u.sub}</span>}
            </p>
            <a href={u.link.href} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-ink px-6 font-[family-name:var(--font-display)] font-bold text-white hover:bg-ink-2">{u.link.text}</a>
          </div>
        );
    }
  };
  if (rows) {
    const all = f.columns.flat();
    const fi = all.findIndex((u) => u.t === "features");
    if (fi > 0) {
      const featHead = all[fi - 1].t === "h3" ? all[fi - 1] : null;
      const lead = all.slice(0, featHead ? fi - 1 : fi);
      const feat = all[fi] as Extract<import("@/lib/liveSections").LongUnit, { t: "features" }>;
      const rest = all.slice(fi + 1);
      const h2i = rest.findIndex((u) => u.t === "h2");
      const a = h2i >= 0 ? rest.slice(0, h2i) : rest;
      const b = h2i >= 0 ? rest.slice(h2i) : [];
      const fix = (u: import("@/lib/liveSections").LongUnit, i: number) => (u.t === "h2" && i === 0 ? <h2 key={i} className={`!text-[clamp(24px,2.6vw,32px)] !font-black !tracking-[-0.02em] ${strong}`}>{u.text}</h2> : unit(u, i));
      return (
        <>
          <div className="mt-10 max-w-[72ch]">
            <ClampText lines={5} lineHeight={28} dark={dark}>{lead.map(unit)}</ClampText>
          </div>
          <div className="mt-14">
            {featHead && unit(featHead, 0)}
            <ul className={`mt-6 grid auto-rows-fr gap-5 sm:grid-cols-2 ${feat.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {feat.items.map((x) => (
                <li key={x.title} className={`flex flex-col rounded-[24px] border p-6 backdrop-blur-xl ${dark ? "border-white/15 bg-white/[0.06]" : "border-white/80 bg-white/55 shadow-[0_8px_32px_rgb(13_13_30/0.08)]"}`}>
                  <strong className={`block font-[family-name:var(--font-display)] text-[18px] font-bold leading-snug ${strong}`}>{x.title}</strong>
                  <span className={`mt-2 block text-[15px] leading-relaxed ${soft}`} dangerouslySetInnerHTML={{ __html: x.html }} />
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-14 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>{a.map(unit)}</div>
            {b.length > 0 && <div>{b.map(fix)}</div>}
          </div>
        </>
      );
    }
  }
  return (
    <div className={`mt-10 grid items-start gap-12 ${f.columns.length > 1 ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16" : ""}`}>
      {f.columns.map((c, ci) =>
        compact && ci === 0 ? (
          <ClampText key={ci} lines={10} lineHeight={28} dark={dark}>{c.map(unit)}</ClampText>
        ) : (
          <div key={ci}>{c.map(unit)}</div>
        ),
      )}
    </div>
  );
}
