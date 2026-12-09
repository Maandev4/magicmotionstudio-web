import { notFound } from "next/navigation";
import { ArchiveList } from "@/components/ArchiveList";
import { archivePaths, archivePosts, getArchive } from "@/lib/archives";
import { toMetadata } from "@/lib/seo";
import type { Doc } from "@/lib/content";

export const dynamicParams = false;
type Props = { params: Promise<{ cat: string; n: string }> };

export const generateStaticParams = () =>
  archivePaths().flatMap((p) => {
    const m = p.match(/^\/category\/([a-z]+)\/page\/(\d+)\/$/);
    return m ? [{ cat: m[1], n: m[2] }] : [];
  });

export async function generateMetadata({ params }: Props) {
  const { cat, n } = await params;
  const a = getArchive(`/category/${cat}/page/${n}/`);
  return a ? toMetadata(a as unknown as Doc) : {};
}

export default async function Page({ params }: Props) {
  const { cat, n } = await params;
  const a = getArchive(`/category/${cat}/page/${n}/`);
  if (!a) notFound();
  return <ArchiveList title={a.h1 || `${cat[0].toUpperCase() + cat.slice(1)}: page ${n}`} posts={archivePosts(`/category/${cat}/`, cat, Number(n))} />;
}
