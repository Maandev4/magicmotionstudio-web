import type { Doc } from "@/lib/content";
import { TALENT_ROLES } from "@/lib/careers";
import { TalentForm } from "@/components/careers/TalentForm";

const STEPS = [
  { t: "Send your reel or portfolio", d: "Use the form below. A link is all we need." },
  { t: "We review every application", d: "Every link is looked at by our team." },
  { t: "We contact you when a project fits", d: "You get the brief and a fixed fee before any work starts." },
];
const LOOK_FOR = ["A reel or portfolio link", "Clear communication in English", "Meeting agreed deadlines"];

/**
 * /careers/ talent pool (owner 2026-12-26). No job listings and no JobPosting schema: there are no open roles.
 * No rates, team size or perks. Same dark stage hero + white sections as the contact page.
 */
export function CareersPage({ doc }: { doc: Doc }) {
  const intro = doc.sections[0]?.html.replace(/<[^>]+>/g, "").trim() ?? "";
  return (
    <>
      <section className="stage stage-glow relative isolate -mt-[84px] overflow-hidden pb-16 pt-[128px] text-white [--gx:80%] [--gy:10%] lg:pb-24 lg:pt-[148px]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-8">
          <p className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.09em] text-[var(--color-lemon)]">
            Careers
          </p>
          <h1 className="mt-5 max-w-[18ch] text-white [text-wrap:balance]" style={{ fontSize: "clamp(44px, 5.4vw, 76px)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            Join the Magic Motion Studio{" "}
            <span className="relative inline-block whitespace-nowrap font-serif text-pink" style={{ lineHeight: "inherit" }}>
              Talent Pool
            </span>
          </h1>
          <p className="mt-6 max-w-[56ch] text-[19px] leading-relaxed text-white/80">{intro}</p>
          <a
            href="#apply"
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink hover:brightness-95"
          >
            Send your work <span aria-hidden className="ml-2">→</span>
          </a>
        </div>
      </section>

      <section aria-labelledby="roles" className="bg-white text-ink">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 lg:py-20">
          <h2 id="roles">Who we look for</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TALENT_ROLES.map((r) => (
              <li key={r.role} className="rounded-[22px] border-2 border-line bg-white p-6">
                <h3 className="!text-[20px] !font-bold !leading-snug">{r.role}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-muted">{r.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how" className="bg-panel text-ink">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2 lg:py-20">
          <div>
            <h2 id="how">How it works</h2>
            <ol className="mt-8 grid gap-6">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ink font-[family-name:var(--font-display)] text-[18px] font-black text-[var(--color-lemon)]">
                    {i + 1}
                  </span>
                  <span>
                    <h3 className="!text-[20px] !font-bold !leading-snug">{s.t}</h3>
                    <p className="mt-1 text-[16px] leading-relaxed text-muted">{s.d}</p>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2>What we look for</h2>
            <ul className="mt-8 grid gap-4">
              {LOOK_FOR.map((x) => (
                <li key={x} className="flex items-center gap-3 text-[18px] font-semibold">
                  <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-[13px] text-[var(--color-lemon)]">
                    ✓
                  </span>
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="apply" aria-labelledby="apply-h" className="bg-white text-ink">
        <div className="mx-auto max-w-[760px] px-4 py-16 sm:px-8 lg:py-20">
          <h2 id="apply-h">Send your work</h2>
          <p className="mt-3 text-[17px] text-muted">Links only. Please do not attach files.</p>
          <div className="relative mt-8">
            <TalentForm />
          </div>
        </div>
      </section>
    </>
  );
}
