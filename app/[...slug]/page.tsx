import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { allDocs, getDoc } from "@/lib/content";
import { toMetadata } from "@/lib/seo";
import { stripH1Marker } from "@/lib/render";
import { CaseStudy, type Work } from "@/components/CaseStudy";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...allDocs().keys()].filter((p) => p !== "/").map((p) => ({ slug: p.replace(/^\/|\/$/g, "").split("/") }));
}

const pathOf = (slug: string[]) => `/${slug.join("/")}/`;

function workFor(path: string): Work | null {
  const dir = join(process.cwd(), "content/work");
  if (!existsSync(dir)) return null;
  for (const f of ["larry-n-leonard"]) {
    const w = JSON.parse(readFileSync(join(dir, `${f}.json`), "utf8")) as Work;
    if (w.path === path) return w;
  }
  return null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const doc = getDoc(pathOf((await params).slug));
  return doc ? toMetadata(doc) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const path = pathOf((await params).slug);
  const doc = getDoc(path);
  if (!doc) notFound();
  const work = workFor(path);
  if (work) return <CaseStudy doc={doc} work={work} />;
  // Generic template (Phase 4 rollout pending): live H1 + live sections, verbatim.
  return (
    <article className="mx-auto max-w-[900px] px-4 pt-8 sm:px-8">
      <h1 className="text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">{doc.h1}</h1>
      {doc.sections.map((s, i) => (
        <div key={i} className="prose-live mt-8 text-[17px] leading-relaxed text-muted" dangerouslySetInnerHTML={{ __html: stripH1Marker(s.html) }} />
      ))}
    </article>
  );
}
