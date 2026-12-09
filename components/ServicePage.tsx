import Link from "next/link";
import type { Doc } from "@/lib/content";
import { formHead, liveHtml } from "@/lib/render";
import { matchingWork, ResultsRows } from "@/components/ResultsRows";
import { PricingTable, Estimator } from "@/components/Pricing";
import { PlanCards } from "@/components/PlanCards";
import { EstimateQuiz } from "@/components/EstimateQuiz";
import { quizPricingFor } from "@/lib/service";
import * as cheerio from "cheerio";
import { QuotePanel } from "@/components/QuotePanel";
import { anchorLabel, anchorPrice } from "@/lib/anchor";
import { RelatedBlock } from "@/components/RelatedBlock";
import site from "@/content/site.json";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

function anchor(path: string): string | null {
  const price = anchorPrice(path);
  return price === null ? null : usd(price);
}

const crumbs = (doc: Doc) => (doc.template === "location" ? [{ href: "/", label: "Home" }, { href: "/explainer-video-production/", label: "Locations" }] : [{ href: "/", label: "Home" }]);

// The pricing page's imported plan block (old names and inclusions) is replaced by <PlanCards> fed from pricing.json.
function withoutPlanCards(html: string) {
  if (!html.includes("Choose your plan")) return html;
  const $ = cheerio.load(html, null, false);
  $("div")
    .filter((_, e) => $(e).children().length === 0 && $(e).text().trim() === "Choose your plan")
    .parent()
    .remove();
  return $.html();
}

// Service + location template: hero → matching case studies → (pricing) → live sections verbatim → booking panel.
export function ServicePage({ doc }: { doc: Doc }) {
  const price = anchor(doc.path);
  const isPricing = doc.path === "/explainer-video-pricing/";
  // Hero intro = the leading live sections that have no H2 (some pages start with an empty widget).
  const lead = doc.sections.findIndex((s) => /<h2/i.test(s.html));
  const introSecs = doc.sections.slice(0, lead === -1 ? 1 : Math.min(lead, 2));
  const heroIntro = introSecs.length ? introSecs.map((s) => liveHtml(s.html)).join("") : null;
  const sections = doc.sections.slice(introSecs.length);
  const works = matchingWork(doc.path);
  const preselect = /anime/.test(doc.path) ? "Anime" : /healthcare|medical/.test(doc.path) ? "Healthcare" : /saas/.test(doc.path) ? "SaaS demo" : "Explainer";
  return (
    <>
      <section className="mx-auto max-w-[1360px] px-4 pt-4 sm:px-8">
        <div className="glow rounded-[28px] border border-line px-6 py-12 sm:px-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-faint">
            {crumbs(doc).map((c) => (
              <span key={c.href}>
                <Link href={c.href} className="hover:text-ink">
                  {c.label}
                </Link>{" "}
                <span aria-hidden>›</span>{" "}
              </span>
            ))}
            <span className="text-ink-2">{doc.h1.replace(/\s+/g, " ")}</span>
          </nav>
          <h1
            className="h-live mt-6 max-w-[20ch] text-[clamp(40px,5vw,76px)] font-semibold leading-[1] tracking-[-0.04em] [&_span]:text-pink"
            dangerouslySetInnerHTML={{ __html: doc.h1Html.replace(/<br\s*\/?>/gi, " ") }}
          />
          {heroIntro && <div className="cs-live hero-intro mt-6 max-w-[62ch] text-lg" dangerouslySetInnerHTML={{ __html: heroIntro }} />}
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="inline-flex min-h-12 items-center rounded-full bg-yellow px-6 font-semibold text-ink hover:brightness-95">
              Get a price in 24h
            </a>
            <a href={site.calendly} className="inline-flex min-h-12 items-center rounded-full border border-line-3 bg-paper px-6 font-medium hover:border-ink">
              Book a 30-min call
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
            <li>{price ? <>{anchorLabel(doc.path)} from <strong className="text-ink">{price}</strong></> : <strong className="text-ink">Custom quote</strong>}</li>
            <li aria-hidden className="text-line-3">|</li>
            <li>
              <strong className="text-ink">3–4 week</strong> delivery
            </li>
            <li aria-hidden className="text-line-3">|</li>
            <li>
              <strong className="text-ink">100%</strong> file ownership
            </li>
          </ul>
        </div>
      </section>

      {works.length > 0 && (
        <section className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
          <h2 className="mb-10 text-[clamp(30px,3.4vw,50px)] font-semibold tracking-[-0.035em]">
            Recent <span className="font-serif font-normal italic text-pink">work.</span>
          </h2>
          <ResultsRows works={works} />
        </section>
      )}

      {isPricing && (
        <section className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
          <h2 className="mb-8 text-[clamp(30px,3.4vw,50px)] font-semibold tracking-[-0.035em]">
            Published <span className="font-serif font-normal italic text-pink">pricing.</span>
          </h2>
          <PlanCards category="explainer" />
          <h3 className="mb-6 mt-16 text-[clamp(24px,2.4vw,32px)] font-semibold tracking-[-0.03em]">Prices by video type</h3>
          <PricingTable />
          <div className="mt-10">
            <Estimator />
          </div>
        </section>
      )}

      {sections.map((s, i) =>
        /data-form=/.test(s.html) ? (
          <section key={i} className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
            <div className="glow-center rounded-[28px] border border-line px-5 py-12 sm:p-14">
              <div className="cs-live form-head text-center" dangerouslySetInnerHTML={{ __html: formHead(liveHtml(s.html)) }} />
              <QuotePanel calendly={site.calendly} preselect={preselect} />
            </div>
          </section>
        ) : (
          <section key={i} className="cs-live mx-auto max-w-[1100px] px-4 pt-16 sm:px-8" dangerouslySetInnerHTML={{ __html: isPricing ? withoutPlanCards(liveHtml(s.html)) : liveHtml(s.html) }} />
        ),
      )}

      <RelatedBlock doc={doc} />
      {isPricing && <EstimateQuiz pricing={quizPricingFor("explainer")} />}

      <section id="book" className="mx-auto max-w-[1360px] px-4 pt-24 sm:px-8">
        <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16">
          <h2 className="text-center text-[clamp(34px,4vw,58px)] font-semibold tracking-[-0.04em]">
            Let&apos;s make <span className="font-serif font-normal italic text-pink">yours.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-center text-[17px] text-muted">Two ways in. Both free. Reply within 1 business day (US hours).</p>
          <QuotePanel calendly={site.calendly} preselect={preselect} />
        </div>
      </section>
    </>
  );
}
