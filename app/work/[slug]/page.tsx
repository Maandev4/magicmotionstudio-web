import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { workByPath, workRoutes } from "@/lib/work";
import { CaseStudy } from "@/components/CaseStudy";

// New case studies (CONTENT-STRATEGY §4): /work/{slug}/. Existing case-study URLs keep their own paths.
export const dynamicParams = false;

export function generateStaticParams() {
  return workRoutes().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const w = workByPath(`/work/${(await params).slug}/`);
  if (!w?.seo) return {};
  return {
    title: { absolute: w.seo.title },
    description: w.seo.description,
    ...(w.held ? { robots: { index: false, follow: true } } : {}),
    alternates: { canonical: `https://magicmotionstudio.com${w.path}` },
    openGraph: { type: "article", locale: "en_US", title: w.seo.title, description: w.seo.description, url: `https://magicmotionstudio.com${w.path}`, images: [{ url: w.video.poster }] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const w = workByPath(`/work/${(await params).slug}/`);
  if (!w) notFound();
  return <CaseStudy work={w} />;
}
