import { costAnswerHtml } from "@/lib/pricingPage";
import * as cheerio from "cheerio";
import { notFound } from "next/navigation";
import { allDocs, getDoc } from "@/lib/content";
import { toMetadata } from "@/lib/seo";
import { liveHtml } from "@/lib/render";
import { CaseStudy } from "@/components/CaseStudy";
import { standardWork, workByPath } from "@/lib/work";
import { StandardCaseStudy } from "@/components/case-study/StandardCaseStudy";
import type { Metadata } from "next";
import { ServicePage } from "@/components/ServicePage";
import { PostPage } from "@/components/PostPage";
import { PreFooterCta } from "@/components/PreFooterCta";
import { ArchiveList } from "@/components/ArchiveList";
import { archivePosts } from "@/lib/archives";
import { LegalPage } from "@/components/LegalPage";
import { ContactPage } from "@/components/ContactPage";
import { CareersPage } from "@/components/careers/CareersPage";
import { PriceIndexPage } from "@/components/price-index/PriceIndexPage";
import { PRICE_INDEX_PATH } from "@/lib/priceIndex";
import { enrichSchema, jsonLd, pageSchema } from "@/lib/schema";
import { applyEdits, getLiveService, getService, liveFaq, servicePricing, withOneFaq } from "@/lib/service";
import pricingData from "@/content/pricing.json";
import { PRICING_PATH, pricingExtras, pricingSchema } from "@/components/pricing/PricingBlocks";
import type { ServiceData } from "@/lib/service";

/** AU pages keep their old shared copy until the AU phase (owner 2026-12-12), filled with the explainer USD prices as before. */
function auShared(shared: ServiceData): ServiceData {
  const legacy = pricingData.currencies.AUD.shared;
  const fill = servicePricing("explainer").fill;
  return { ...shared, trust: { ...shared.trust, summary: fill(legacy.trust.summary) }, pricing: { ...shared.pricing, short: legacy.pricing.short } };
}
import { ServiceTemplate } from "@/components/service/ServiceTemplate";
import { CaseStudiesIndex, PortfolioPage } from "@/components/portfolio/PortfolioPages";
import { LiveServiceTemplate } from "@/components/service/LiveServiceTemplate";
import { PostTemplate } from "@/components/post/PostTemplate";
import { postFaqItems } from "@/lib/postChunks";
import type { Doc } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  // Standard case studies have no WordPress doc; unapproved ones exist only in the local preview build (lib/work.ts).
  const paths = [...allDocs().keys(), ...standardWork().map((w) => w.path)];
  return paths.filter((p) => p !== "/").map((p) => ({ slug: p.replace(/^\/|\/$/g, "").split("/") }));
}

const pathOf = (slug: string[]) => `/${slug.join("/")}/`;
const words = (html: string) => cheerio.load(html, null, false).root().text().replace(/\s+/g, " ").trim().split(" ").filter(Boolean).length;

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = pathOf((await params).slug);
  const std = standardWork().find((w) => w.path === path);
  if (std) return standardMetadata(std);
  const doc = getDoc(path);
  return doc ? toMetadata(doc) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = pathOf((await params).slug);
  const std = standardWork().find((w) => w.path === path);
  if (std) return <StandardCaseStudy work={std} />;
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
    const liveBase = pageSchema(edited, live.schemaDrop ?? []);
    if (liveBase && live.videoSchema) for (const n of liveBase["@graph"] as Record<string, unknown>[]) if (n["@type"] === "VideoObject") Object.assign(n, live.videoSchema);
    const faqItems = liveFaq(edited, live).items;
    const isCustom = (pricingData.customQuote as string[]).includes(live.pricingCategory);
    const plans = isCustom ? [] : servicePricing(live.pricingCategory, live.currency).plans;
    const cityMatch = path.match(/-(new-york|los-angeles|san-francisco|chicago|miami|austin|washington-dc|atlanta|boston|portland|philadelphia|dallas|houston|seattle|texas|sydney|melbourne|brisbane|perth|adelaide|canberra)\/$/);
    const city = cityMatch?.[1].replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).replace(/\bDc\b/, "DC");
    const enriched = enrichSchema(liveBase, edited, {
      service: {
        name: edited.h1 || edited.title,
        serviceType: live.pricingCategory === "anime" ? "Anime animation studio" : live.pricingCategory === "3d" ? "3D animation studio" : live.pricingCategory === "2d" ? "2D animation studio" : live.pricingCategory === "motion" ? "Motion graphics video production" : "Animated explainer video production",
        currency: live.currency === "AUD" ? "AUD" : "USD",
        plans: plans.length ? plans : undefined,
        city,
      },
    });
    const withFaq = faqItems.length > 0 ? withOneFaq(enriched, edited.seo.canonical, faqItems) : enriched;
    // Pricing page (owner 2026-12-12): one OfferCatalog for Launch, Growth and Premium from content/pricing.json.
    const liveSchema = path === PRICING_PATH ? pricingSchema(withFaq, edited.seo.canonical) : withFaq;
    return (
      <>
        {liveSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(liveSchema)} />}
        <LiveServiceTemplate doc={edited} data={live} shared={live.currency === "AUD" ? auShared(getService("/explainer-video-production/")!) : getService("/explainer-video-production/")!} extras={path === PRICING_PATH ? pricingExtras() : path === "/animation-video-cost/" ? { heroLeadHtml: costAnswerHtml() } : undefined} />
      </>
    );
  }
  // All blog posts and city guide posts use the unified PostTemplate so every existing and future article
  // shares the same design, scroll-spy TOC, video cards, FAQ accordions, and central pricing config.
  if (doc.template === "post" || doc.template === "location") {
    const edited = applyEdits(doc, []);
    const base = enrichSchema(pageSchema(edited), edited);
    const faqItems = postFaqItems(edited.sections.map((s) => s.html));
    const postSchema = faqItems.length > 0 && /"FAQPage"/.test(JSON.stringify(base)) ? withOneFaq(base, edited.seo.canonical, faqItems) : base;
    return (
      <>
        {postSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postSchema)} />}
        <PostTemplate doc={edited} />
      </>
    );
  }
  const schema = enrichSchema(pageSchema(doc), doc);
  return (
    <>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />}
      <Body path={path} doc={doc} />
    </>
  );
}

/** Head for a standard case study: own title and description, self canonical, OG title + poster. Unapproved pages never reach production (404). */
function standardMetadata(w: ReturnType<typeof standardWork>[number]): Metadata {
  const url = `https://magicmotionstudio.com${w.path}`;
  const image = w.video.poster.startsWith("http") ? w.video.poster : `https://magicmotionstudio.com${w.video.poster}`;
  const preview = w.approved !== true;
  return {
    title: { absolute: w.seo!.title },
    description: w.seo!.description,
    alternates: { canonical: url },
    robots: preview ? { index: false, follow: false } : { index: true, follow: true, "max-snippet": -1, "max-video-preview": -1, "max-image-preview": "large" },
    openGraph: { locale: "en_US", type: "article", title: w.seo!.title, description: w.seo!.description, url, siteName: "Magic Motion Studio", images: [{ url: image, width: 1280, height: 720, alt: w.standard!.gallery[0]?.alt ?? w.title }] },
    twitter: { card: "summary_large_image", title: w.seo!.title, description: w.seo!.description, images: [image] },
  };
}

function Body({ path, doc }: { path: string; doc: Doc }) {
  // Portfolio + case-study index on the locked design (2026-11-20): every video in one filterable grid.
  if (path === "/animation-portfolio/") return <PortfolioPage doc={doc} />;
  if (path === "/case-studies/") return <CaseStudiesIndex doc={doc} />;
  // The blog index uses the same archive design as /blogs/page/2/ and the category archives (step 7).
  if (path === "/blogs/") return <ArchiveList title={doc.h1 || "Blogs"} posts={archivePosts("/blogs/", undefined, 1)} topics />;
  // Legal pages: one readable column in the new type scale, no sales blocks (step 7).
  if (doc.template === "legal") return <LegalPage doc={doc} />;
  if (path === "/contact/") return <ContactPage doc={doc} />;
  if (path === "/careers/") return <CareersPage doc={doc} />;
  if (path === PRICE_INDEX_PATH) return <PriceIndexPage doc={doc} />;
  if (doc.template === "service" || doc.template === "location") return <ServicePage doc={doc} />;
  if (doc.template === "post") return <PostPage doc={doc} />;

  // Near-empty sections (old modal shells, lone "✕") are dropped; text always survives.
  const secs = doc.sections.map((s) => liveHtml(s.html)).filter((h) => words(h) >= 3);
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
