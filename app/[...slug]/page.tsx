import * as cheerio from "cheerio";
import { notFound } from "next/navigation";
import { allDocs, getDoc } from "@/lib/content";
import { toMetadata } from "@/lib/seo";
import { liveHtml, textOnly } from "@/lib/render";
import { CaseStudy } from "@/components/CaseStudy";
import { workByPath } from "@/lib/work";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ServicePage } from "@/components/ServicePage";
import { PostPage } from "@/components/PostPage";
import { QuotePanel } from "@/components/QuotePanel";
import { PreFooterCta } from "@/components/PreFooterCta";
import site from "@/content/site.json";
import { jsonLd, pageSchema } from "@/lib/schema";
import { applyEdits, getLiveService, getService, liveFaq, withOneFaq } from "@/lib/service";
import { ServiceTemplate } from "@/components/service/ServiceTemplate";
import { LiveServiceTemplate } from "@/components/service/LiveServiceTemplate";
import type { Doc } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...allDocs().keys()].filter((p) => p !== "/").map((p) => ({ slug: p.replace(/^\/|\/$/g, "").split("/") }));
}

const pathOf = (slug: string[]) => `/${slug.join("/")}/`;
const words = (html: string) => cheerio.load(html, null, false).root().text().replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = getDoc(pathOf((await params).slug));
  return doc ? toMetadata(doc) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = pathOf((await params).slug);
  const doc = getDoc(path);
  if (!doc) notFound();
  const work = workByPath(path);
  if (work) {
    const caseSchema = pageSchema(doc, ["VideoObject"]);
    return (
      <>
        {caseSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(caseSchema)} />}
        <CaseStudy doc={doc} work={work} />
      </>
    );
  }
  const service = getService(path);
  if (service) return <ServiceTemplate doc={doc} data={service} />;
  const live = getLiveService(path, doc.sections);
  // Live-content variant: same structured data pipeline as the generic page (pageSchema), with the page's approved edits.
  if (live) {
    const edited = applyEdits(doc, live.edits);
    const liveSchema = withOneFaq(pageSchema(edited), edited.seo.canonical, liveFaq(edited, live).items);
    return (
      <>
        {liveSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(liveSchema)} />}
        <LiveServiceTemplate doc={edited} data={live} shared={getService("/explainer-video-production/")!} />
      </>
    );
  }
  const schema = pageSchema(doc);
  return (
    <>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />}
      <Body path={path} doc={doc} />
    </>
  );
}

function Body({ path, doc }: { path: string; doc: Doc }) {
  const grid = path === "/animation-portfolio/" || path === "/case-studies/";
  if (!grid && (doc.template === "service" || doc.template === "location")) return <ServicePage doc={doc} />;
  if (doc.template === "post") return <PostPage doc={doc} />;

  // Near-empty sections (old modal shells, lone "✕") are dropped; text always survives.
  const secs = doc.sections.map((s) => (grid ? textOnly(liveHtml(s.html)) : liveHtml(s.html))).filter((h) => words(h) >= 3);
  if (grid) {
    // Portfolio + case-study index: the filterable grid IS the gallery. Live text renders as a short intro / CTA band.
    const [intro, ...rest] = secs;
    return (
      <>
        <header className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-8">
          <h1 className="text-[clamp(40px,5vw,76px)] font-semibold leading-[1] tracking-[-0.04em]">{doc.h1}</h1>
          {intro && <div className="cs-live grid-intro mt-6" dangerouslySetInnerHTML={{ __html: intro }} />}
        </header>
        <PortfolioGrid />
        {rest.map((h, i) => (
          <section key={i} className="cs-live grid-outro mx-auto max-w-[1360px] px-4 pt-16 text-center sm:px-8" dangerouslySetInnerHTML={{ __html: h }} />
        ))}
        <section id="book" className="mx-auto max-w-[1360px] px-4 pt-20 sm:px-8">
          <div className="glow-center rounded-[32px] border border-line px-5 py-14 sm:p-16">
            <h2 className="text-center text-[clamp(34px,4vw,58px)] font-semibold tracking-[-0.04em]">
              Let&apos;s make <span className="font-serif font-normal italic text-pink">yours.</span>
            </h2>
            <QuotePanel calendly={site.calendly} preselect="Not sure" />
          </div>
        </section>
      </>
    );
  }
  // Generic template (legal etc.; rollout pending): live H1 + live sections, verbatim.
  return (
    <>
      <article className="mx-auto max-w-[900px] px-4 pt-8 sm:px-8">
        <h1 className="text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">{doc.h1}</h1>
        {secs.map((h, i) => (
          <div key={i} className="cs-live mt-8" dangerouslySetInnerHTML={{ __html: h }} />
        ))}
      </article>
      {path !== "/contact/" && <PreFooterCta />}
    </>
  );
}
