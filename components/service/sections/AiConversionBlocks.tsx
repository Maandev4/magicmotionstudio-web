import Link from "next/link";
import { ArrowDown, Check, FileCheck2, Lock, Play, ShieldCheck, Sparkles, X } from "lucide-react";
import { aiLaunch } from "@/lib/aiLaunch";
import { aiMonthly, aiPricing, aiTiers, pricing, usd } from "@/lib/pricing";
import { SwipeTable } from "@/components/pricing/SwipeTable";
import { WRAP } from "@/components/service/sections/ui";

const TH = "px-5 py-3.5 text-left font-[family-name:var(--font-display)] text-[15px] font-bold";
const TD = "px-5 py-4 align-top text-[15.5px] leading-relaxed";

/**
 * 6-item jump navigation bar embedded inside the first section below the hero
 * (dark navy video showcase on service pages; panel answer block on /ai-video-cost/)
 * so there is no standalone white stripe between the dark hero and video section.
 */
export function AiJumpBar({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const spot = aiTiers[0];
  const jumps: [string, string, string][] = [
    ["samples", "Showcase", "2-min AI film"],
    ["pricing", "AI Packages", `From ${usd(spot.price)}`],
    ["ai-plan-monthly", "Monthly Plan", `${usd(aiMonthly.price)}/mo`],
    ["ai-vs-2d", "AI vs 2D", "Which fits you"],
    ["concerns", "Concerns", "Rights & NDAs"],
    ["faq", "FAQs", "Straight answers"],
  ];

  const dark = tone === "dark";

  return (
    <nav
      aria-label="On this page"
      className={dark ? "mb-10 border-b border-white/10 pb-10 lg:mb-12 lg:pb-12" : "mb-8 lg:mb-10"}
    >
      <div
        className={
          dark
            ? "rounded-[24px] border border-white/12 bg-white/[0.04] p-4 sm:p-5"
            : "rounded-[24px] border border-line bg-white p-4 shadow-[0_8px_28px_rgb(13_13_30/0.04)] sm:p-5"
        }
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-1">
          <p
            className={`flex items-center gap-2.5 font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.14em] ${
              dark ? "text-[var(--color-lemon)]" : "text-pink-ink"
            }`}
          >
            <span
              aria-hidden
              className={`grid size-6 place-items-center rounded-[7px] ${
                dark ? "bg-[var(--color-lemon)]" : "bg-pink-ink"
              }`}
            >
              <Play className={`size-3 ${dark ? "fill-ink text-ink" : "fill-white text-white"}`} />
            </span>
            Jump straight to it
          </p>
          <p className={`hidden text-[14px] md:block ${dark ? "text-white/70" : "text-muted"}`}>
            Every AI package:{" "}
            <strong className={`font-semibold ${dark ? "text-white" : "text-ink"}`}>
              human script, SRT/VTT captions, final files + project files
            </strong>
          </p>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 md:grid-cols-3 xl:grid-cols-6">
          {jumps.map(([id, label, line], i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={
                  dark
                    ? "group relative block h-full min-h-[44px] rounded-[16px] border border-white/12 bg-white/[0.05] p-3.5 transition-colors hover:border-[var(--color-lemon)] hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] sm:p-4"
                    : "group relative block h-full min-h-[44px] rounded-[16px] border border-line bg-panel p-3.5 transition-colors hover:border-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:p-4"
                }
              >
                <span
                  className={`block font-[family-name:var(--font-display)] text-[13px] font-bold tabular-nums ${
                    dark ? "text-[var(--color-lemon)]" : "text-pink-ink"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden
                  className={
                    dark
                      ? "absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-white/10 text-[var(--color-lemon)] transition-colors group-hover:bg-[var(--color-lemon)] group-hover:text-ink"
                      : "absolute right-3 top-3 grid size-7 place-items-center rounded-full bg-[var(--color-pink-tint)] text-pink-ink transition-colors group-hover:bg-pink-ink group-hover:text-white"
                  }
                >
                  <ArrowDown className="size-3.5" strokeWidth={2.5} />
                </span>
                <span
                  className={`mt-1 block font-[family-name:var(--font-display)] text-[16px] font-bold leading-tight ${
                    dark ? "text-white" : "text-ink"
                  }`}
                >
                  {label}
                </span>
                <span
                  className={`mt-1 block whitespace-nowrap text-[13px] leading-snug ${
                    dark ? "text-white/65" : "text-muted"
                  }`}
                >
                  {line}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

/**
 * Format decision guide ("Pure AI vs Hybrid AI + 2D vs Custom 2D") + honest qualification checklist.
 * Builds trust by clearly telling buyers when custom 2D animation is a better choice than AI.
 */
export function AiVsTwoDSection() {
  const [spot, commercial, film, hybrid] = aiTiers;
  const formats = [
    {
      tag: "Fastest turnaround",
      title: "Pure AI Video",
      price: `${usd(spot.price)} to ${usd(film.price)}`,
      timeline: `${spot.turnaround} to ${film.turnaround}`,
      bestFor: "Paid social ads, product commercials, AI influencer demos, and cinematic brand films when you want speed and visual variety without a live shoot.",
      points: [
        "Human script, storyboard and editing",
        "AI-generated scenes and visual worlds",
        `30s commercial (${usd(commercial.price)}) includes 15s cutdown`,
      ],
    },
    {
      tag: "Best of both",
      title: "Hybrid AI + 2D Explainer",
      price: usd(hybrid.price),
      timeline: hybrid.turnaround,
      featured: true,
      bestFor: "Product explainers and brand stories where you want a consistent, human-animated 2D character set inside rich AI-built worlds.",
      points: [
        "Our 2D animators draw and animate your characters",
        "AI builds rich backgrounds, environments and lighting",
        "Zero character face or hand drift between shots",
      ],
    },
    {
      tag: "100% hand-illustrated",
      title: "Custom 2D Animation",
      price: "Published 2D plans",
      timeline: "Standard 2D studio timeline",
      bestFor: "Regulated medical or fintech workflows, detailed software UI walkthroughs, and multi-episode mascot series where every pixel is drawn from scratch.",
      points: [
        "100% custom hand-drawn characters, UI and scenes",
        "Built for strict compliance and technical diagrams",
        "Full layered vector and animation source files",
      ],
    },
  ];

  const goodFit = [
    "You want scroll-stopping ad spots or product commercials in 7 to 10 business days",
    "You want cinematic scenes or lifestyle worlds without paying for sets, crews or travel",
    "You want to test multiple hooks, products or ad concepts without a five-figure shoot",
    "You want fixed published pricing with captions and project files included",
    "You want real writers, directors and editors guiding every frame",
  ];

  const choose2D = [
    "Your video relies on exact screen-by-screen software UI clicks or dense technical diagrams",
    "Your legal or compliance team prohibits AI-generated imagery in regulated ads",
    "You need a long-term hand-drawn brand mascot across dozens of episodes (choose Hybrid or custom 2D)",
    "You need frame-by-frame anime action or detailed 3D mechanical CAD renders",
  ];

  return (
    <section id="ai-vs-2d" aria-labelledby="ai-vs-2d-h" className="scroll-mt-24 border-t border-line bg-panel">
      <div className={`${WRAP} py-14 lg:py-20`}>
        <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">
          Choose the right format
        </p>
        <h2 id="ai-vs-2d-h" className="mt-2 max-w-[26ch]">
          AI video, hybrid AI + 2D, or{" "}
          <span className="font-serif !font-normal text-pink-ink">custom 2D?</span>
        </h2>
        <p className="mt-4 max-w-[66ch] text-[17.5px] leading-relaxed text-ink-2">
          We produce all three in-house, so we will never push AI when hand-drawn 2D is the smarter fit for your goal.
        </p>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {formats.map((f) => (
            <div
              key={f.title}
              className={`flex flex-col rounded-[24px] border-2 p-6 sm:p-7 ${
                f.featured ? "border-ink bg-ink text-white" : "border-line bg-white text-ink"
              }`}
            >
              <span
                className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[12px] font-bold uppercase tracking-[0.06em] ${
                  f.featured ? "bg-[var(--color-lemon)] text-ink" : "bg-panel text-pink-ink"
                }`}
              >
                {f.tag}
              </span>
              <h3 className={`mt-4 font-[family-name:var(--font-display)] !text-[23px] !font-black leading-snug ${f.featured ? "text-white" : "text-ink"}`}>
                {f.title}
              </h3>
              <p className={`mt-1.5 font-[family-name:var(--font-display)] text-[18px] font-bold ${f.featured ? "text-[var(--color-lemon)]" : "text-ink"}`}>
                {f.price}{" "}
                <span className={`text-[14px] font-normal ${f.featured ? "text-white/70" : "text-muted"}`}>
                  · {f.timeline}
                </span>
              </p>
              <p className={`mt-3 text-[15px] leading-relaxed ${f.featured ? "text-white/80" : "text-ink-2"}`}>
                {f.bestFor}
              </p>
              <ul className={`mt-5 flex flex-col gap-2.5 border-t pt-5 text-[14.5px] ${f.featured ? "border-white/15 text-white/90" : "border-line text-ink-2"}`}>
                {f.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <Check
                      aria-hidden
                      className={`mt-0.5 size-4 shrink-0 ${f.featured ? "text-[var(--color-lemon)]" : "text-pink-ink"}`}
                      strokeWidth={2.5}
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Honest fit / not-a-fit checklist */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-[24px] border-2 border-line bg-white p-6 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] !text-[21px] !font-bold text-ink">
              AI video is a great fit if...
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-[15.5px] leading-relaxed text-ink-2">
              {goodFit.map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-lemon)] text-ink">
                    <Check className="size-3.5" strokeWidth={2.75} />
                  </span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] border-2 border-line bg-white p-6 sm:p-8">
            <h3 className="font-[family-name:var(--font-display)] !text-[21px] !font-bold text-ink">
              Choose custom 2D animation instead if...
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-[15.5px] leading-relaxed text-ink-2">
              {choose2D.map((x) => (
                <li key={x} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-panel text-muted">
                    <X className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            {aiLaunch && (
              <p className="mt-5 text-[15px]">
                <Link href="/2d-animation-studio/" className="font-semibold text-ink underline underline-offset-4 hover:text-pink-ink">
                  Explore our custom 2D animation studio →
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * 8-row "Common concerns about AI video" objection table + 4-card Enterprise Readiness strip.
 */
export function AiConcernsSection() {
  const rows: [string, string][] = [
    [
      "Will it look cheap or obviously AI?",
      "Every project starts with a human script, style frames and storyboard approval before scenes render. Real editors cut the pacing, clean visual artifacts and mix voiceover and music.",
    ],
    [
      "Who owns the finished video?",
      "You receive full commercial usage rights, final video masters, SRT/VTT captions and project files on final payment.",
    ],
    [
      "How do you keep brand and product visuals accurate?",
      "We lock your brand colors, lighting and key visual frames before production. If you need 100% consistent character acting or clean product UI, our Hybrid AI + 2D package combines hand-drawn 2D animation with AI scenes.",
    ],
    [
      "How do payment terms work?",
      "Single AI packages are 50% to start and 50% on delivery, or pay upfront and save 10%. The Monthly AI Creative Plan is billed monthly in advance with a 3-month minimum, then month to month with 30 days' notice.",
    ],
    [
      "Are there hidden fees for captions, music or project files?",
      "No. SRT/VTT captions, licensed music, final files and project files are included in every published package price, confirmed in writing within one business day.",
    ],
    [
      "Will you sign an NDA for unreleased products?",
      "Yes. We sign your NDA before kickoff and keep unreleased product briefs, scripts and visual assets strictly private.",
    ],
    [
      "What if a real person appears in an AI video?",
      "We never use or clone any real person's likeness or voice without explicit written consent.",
    ],
    [
      "What about YouTube, Meta or TikTok AI labels?",
      "Ad platforms have their own synthetic-media disclosure rules. We deliver clean, ready-to-publish masters and share clear guidance on platform labeling before launch.",
    ],
  ];

  const governance = [
    {
      icon: FileCheck2,
      title: "Approvals before generation",
      body: "Nothing moves into AI scene generation until your team signs off on the script and visual style frames.",
    },
    {
      icon: Sparkles,
      title: "Strict brand rules",
      body: "Colors, typography, tone and product appearance are locked in the storyboard stage and verified by human editors.",
    },
    {
      icon: Lock,
      title: "NDAs & written consent",
      body: "Confidential briefs stay under NDA, and we never use a real person's likeness or voice without written permission.",
    },
    {
      icon: ShieldCheck,
      title: "Full files & captions",
      body: "Final video masters, SRT/VTT caption files and project files are delivered cleanly with zero buyout fees.",
    },
  ];

  return (
    <section id="concerns" aria-labelledby="ai-concerns-h" className="scroll-mt-24 border-t border-line bg-white">
      <div className={`${WRAP} py-14 lg:py-20`}>
        <p className="font-[family-name:var(--font-display)] text-[15px] font-bold text-pink-ink">
          Straight answers before you start
        </p>
        <h2 id="ai-concerns-h" className="mt-2 max-w-[26ch]">
          Common concerns about{" "}
          <span className="font-serif !font-normal text-pink-ink">AI video.</span>
        </h2>
        <p className="mt-4 max-w-[66ch] text-[17.5px] leading-relaxed text-ink-2">
          The exact questions US marketing leaders, legal reviewers and founders ask before approving an AI video project.
        </p>

        <div className="mt-8">
          <SwipeTable className="bg-white">
            <table className="w-full min-w-[580px] border-collapse text-left">
              <caption className="sr-only">
                Common buyer concerns about AI video production and how Magic Motion Studio handles them
              </caption>
              <thead className="bg-ink text-white">
                <tr>
                  <th scope="col" className={`${TH} w-[34%]`}>The concern</th>
                  <th scope="col" className={TH}>How it works at Magic Motion Studio</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([concern, answer], i) => (
                  <tr key={concern} className={`border-t border-line ${i % 2 === 1 ? "bg-panel/60" : "bg-white"}`}>
                    <th scope="row" className={`${TD} font-[family-name:var(--font-display)] font-bold text-ink`}>
                      {concern}
                    </th>
                    <td className={`${TD} text-ink-2`}>{answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SwipeTable>
        </div>

        {/* Enterprise readiness 4-card strip */}
        <div className="mt-12 rounded-[28px] bg-ink p-6 text-white sm:p-8 lg:p-10">
          <div className="max-w-[60ch]">
            <p className="font-[family-name:var(--font-display)] text-[13px] font-bold uppercase tracking-[0.12em] text-[var(--color-lemon)]">
              Built for marketing &amp; brand teams
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] !text-[26px] !font-black leading-tight text-white sm:!text-[30px]">
              Safe for brand, legal and procurement review.
            </h3>
          </div>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {governance.map((g) => (
              <li key={g.title} className="rounded-[20px] border border-white/12 bg-white/[0.05] p-5">
                <span aria-hidden className="grid size-10 place-items-center rounded-[12px] bg-white/[0.08]">
                  <g.icon className="size-5 text-[var(--color-lemon)]" strokeWidth={2.2} />
                </span>
                <h4 className="mt-4 font-[family-name:var(--font-display)] !text-[18px] !font-bold leading-snug text-white">
                  {g.title}
                </h4>
                <p className="mt-2 text-[14.5px] leading-relaxed text-white/75">{g.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * E-E-A-T credibility footer matching /explainer-video-pricing/ ("Who's behind this page").
 */
export function AiOwnerBand() {
  const updated = new Date(`${aiPricing.updated}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <section aria-labelledby="ai-owner-h" className="border-t border-line bg-white">
      <div className={`${WRAP} flex flex-col gap-3 py-10 sm:flex-row sm:items-center sm:justify-between`}>
        <h2 id="ai-owner-h" className="!text-[22px] !tracking-[-0.02em] text-ink">
          Who&apos;s behind this page
        </h2>
        <p className="max-w-[66ch] text-[15.5px] leading-relaxed text-ink-2">
          Prices and packages set by <strong className="text-ink">{pricing.owner.name}</strong>, {pricing.owner.role}, Magic Motion Studio (distributed studio with main office in New York, 1,000+ videos delivered, 4.9 from 100+ Google reviews). Last updated{" "}
          <time dateTime={aiPricing.updated}>{updated}</time>.
        </p>
      </div>
    </section>
  );
}

/**
 * Shared high-intent buyer FAQs appended to every AI page's page-specific FAQs
 * (rendered in both visible FAQ accordion and FAQPage JSON-LD word for word).
 */
export function universalAiFaqs(): { q: string; a: string }[] {
  return [
    {
      q: "How do payment terms work for AI video packages?",
      a: `Single AI packages are billed 50% to start and 50% on final delivery, or you can pay upfront and save 10%. The Monthly ${aiMonthly.name} (${usd(aiMonthly.price)}/mo) has a ${aiMonthly.minimum.toLowerCase()} and is billed monthly in advance, then month to month with 30 days' notice.`,
    },
    {
      q: "Do we own full commercial rights to the finished AI video?",
      a: "Yes. On final payment, you receive full commercial usage rights, final video exports, SRT/VTT captions and project files so you can run the video across paid ads, your website and social channels.",
    },
    {
      q: "Can you sign an NDA for unreleased products or campaigns?",
      a: "Yes. We sign your NDA before kickoff and keep unreleased product briefs, scripts, brand guidelines and assets strictly private.",
    },
    {
      q: "When should we pick AI video vs Hybrid AI + 2D vs custom 2D animation?",
      a: `Pick pure AI video (${usd(aiTiers[0].price)} to ${usd(aiTiers[2].price)}) for fast ad spots, commercials and cinematic scenes. Pick Hybrid AI + 2D (${usd(aiTiers[3].price)}) when you want consistent human-animated 2D characters inside AI-built worlds. Pick custom 2D animation for strict software UI walkthroughs or regulated diagrams where every frame must be hand-illustrated.`,
    },
  ];
}
