import * as cheerio from "cheerio";
import { notFound } from "next/navigation";
import { allDocs, getDoc } from "@/lib/content";
import { toMetadata } from "@/lib/seo";
import { liveHtml } from "@/lib/render";
import { CaseStudy } from "@/components/CaseStudy";
import { workByPath } from "@/lib/work";
import { ServicePage } from "@/components/ServicePage";
import { PostPage } from "@/components/PostPage";
import { PreFooterCta } from "@/components/PreFooterCta";
import { ArchiveList } from "@/components/ArchiveList";
import { archivePosts } from "@/lib/archives";
import { LegalPage } from "@/components/LegalPage";
import { ContactPage } from "@/components/ContactPage";
import { jsonLd, pageSchema } from "@/lib/schema";
import { applyEdits, getLiveService, getService, liveFaq, withOneFaq } from "@/lib/service";
import { ServiceTemplate } from "@/components/service/ServiceTemplate";
import { CaseStudiesIndex, PortfolioPage } from "@/components/portfolio/PortfolioPages";
import { LiveServiceTemplate } from "@/components/service/LiveServiceTemplate";
import { PostTemplate } from "@/components/post/PostTemplate";
import { postFaqItems } from "@/lib/postChunks";
import blogRollout from "@/content/blog-rollout.json";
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
    // FAQPage only where the live page has one (no new structured data before launch); it then lists the visible questions.
    const liveBase = pageSchema(edited, live.schemaDrop ?? []);
    // The VideoObject names the video the page shows (owner SEO pass 2026-12-01): fields from the page config.
    if (liveBase && live.videoSchema) for (const n of liveBase["@graph"] as Record<string, unknown>[]) if (n["@type"] === "VideoObject") Object.assign(n, live.videoSchema);
    const liveSchema = /"FAQPage"/.test(JSON.stringify(liveBase)) ? withOneFaq(liveBase, edited.seo.canonical, liveFaq(edited, live).items) : liveBase;
    return (
      <>
        {liveSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(liveSchema)} />}
        <LiveServiceTemplate doc={edited} data={live} shared={getService("/explainer-video-production/")!} />
      </>
    );
  }
  // Blog posts on the new template (Phase 1 step 5, content/blog-rollout.json): house-style punctuation (em dashes) and
  // one FAQPage that matches the visible questions.
  // City pages that are WordPress posts (template "location", step 6) use the same post template.
  if ((doc.template === "post" || doc.template === "location") && rolledOutPosts.has(path)) {
    const edited = applyEdits(doc, []);
    // FAQPage only where the live post has one (no new structured data before launch); it then lists the visible questions.
    const base = pageSchema(edited);
    const postSchema = /"FAQPage"/.test(JSON.stringify(base)) ? withOneFaq(base, edited.seo.canonical, postFaqItems(edited.sections.map((s) => s.html))) : base;
    return (
      <>
        {postSchema && <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(postSchema)} />}
        <PostTemplate doc={edited} />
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

const rolledOutPosts = new Set(Object.entries(blogRollout).flatMap(([k, v]) => (k.startsWith("_") ? [] : (v as string[]))));

function Body({ path, doc }: { path: string; doc: Doc }) {
  // Portfolio + case-study index on the locked design (2026-11-20): every video in one filterable grid.
  if (path === "/animation-portfolio/") return <PortfolioPage doc={doc} />;
  if (path === "/case-studies/") return <CaseStudiesIndex doc={doc} />;
  // The blog index uses the same archive design as /blogs/page/2/ and the category archives (step 7).
  if (path === "/blogs/") return <ArchiveList title={doc.h1 || "Blogs"} posts={archivePosts("/blogs/", undefined, 1)} />;
  // Legal pages: one readable column in the new type scale, no sales blocks (step 7).
  if (doc.template === "legal") return <LegalPage doc={doc} />;
  if (path === "/contact/") return <ContactPage doc={doc} />;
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
