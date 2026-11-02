import { notFound } from "next/navigation";
import { allDocs, getDoc } from "@/lib/content";
import { toMetadata } from "@/lib/seo";
import { stripBlocked, stripH1Marker } from "@/lib/render";
import { CaseStudy } from "@/components/CaseStudy";
import { workByPath } from "@/lib/work";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ServicePage } from "@/components/ServicePage";
import { PostPage } from "@/components/PostPage";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...allDocs().keys()]
    .filter((p) => p !== "/")
    .map((p) => ({ slug: p.replace(/^\/|\/$/g, "").split("/") }));
}

const pathOf = (slug: string[]) => `/${slug.join("/")}/`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const doc = getDoc(pathOf((await params).slug));
  return doc ? toMetadata(doc) : {};
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const path = pathOf((await params).slug);
  const doc = getDoc(path);
  if (!doc) notFound();
  const work = workByPath(path);
  if (work) return <CaseStudy doc={doc} work={work} />;
  const grid = path === "/animation-portfolio/" || path === "/case-studies/";
  if (!grid && (doc.template === "service" || doc.template === "location")) return <ServicePage doc={doc} />;
  if (doc.template === "post") return <PostPage doc={doc} />;
  // Generic template (Phase 4 rollout pending): live H1 + live sections, verbatim. Portfolio + case-study index add the grid.
  return (
    <>
      {grid && (
        <header className="mx-auto max-w-[1360px] px-4 pt-8 sm:px-8">
          <h1 className="text-[clamp(40px,5vw,76px)] font-semibold leading-[1] tracking-[-0.04em]">
            {doc.h1}
          </h1>
        </header>
      )}
      {grid && <PortfolioGrid />}
      <article className="mx-auto max-w-[900px] px-4 pt-8 sm:px-8">
        {!grid && (
          <h1 className="text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">
            {doc.h1}
          </h1>
        )}
        {doc.sections.map((s, i) => (
          <div
            key={i}
            className="prose-live mt-8 text-[17px] leading-relaxed text-muted"
            dangerouslySetInnerHTML={{ __html: stripBlocked(stripH1Marker(s.html)) }}
          />
        ))}
      </article>
    </>
  );
}
