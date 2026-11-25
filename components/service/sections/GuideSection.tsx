import "server-only";
import { ArrowRight, Check, Lightbulb } from "lucide-react";
import type { GuideSection as Guide } from "@/lib/liveSections";

/** Long-form live copy in the site's reading type: one measure, real spacing, links and bold as the design sets them. */
export function Prose({ items, dark, className = "mt-6" }: { items: string[]; dark?: boolean; className?: string }) {
  if (!items.length) return null;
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
          <li key={l.href + l.text}>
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
export function GuideBlock({ g, dark }: { g: Guide; dark?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:gap-14">
      <div>
        <Prose items={g.proseHtml} dark={dark} />
        <LinkCards title={g.guidesTitle} links={g.links} dark={dark} />
      </div>
      <div className="lg:pt-2">
        {g.quick && <QuickAnswer label={g.quick.label} bodyHtml={g.quick.bodyHtml} dark={dark} />}
        <Checklist items={g.checklist} dark={dark} className={g.quick ? "mt-8" : ""} />
      </div>
    </div>
  );
}
