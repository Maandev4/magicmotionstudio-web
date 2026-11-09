import { notFound } from "next/navigation";
import { ArchiveList } from "@/components/ArchiveList";
import { archivePaths, archivePosts, getArchive } from "@/lib/archives";
import { toMetadata } from "@/lib/seo";
import type { Doc } from "@/lib/content";

export const dynamicParams = false;
type Props = { params: Promise<{ cat: string }> };

export const generateStaticParams = () => archivePaths().flatMap((p) => p.match(/^\/category\/([a-z]+)\/$/)?.[1] ?? []).map((cat) => ({ cat }));

export async function generateMetadata({ params }: Props) {
  const a = getArchive(`/category/${(await params).cat}/`);
  return a ? toMetadata(a as unknown as Doc) : {};
}

export default async function Page({ params }: Props) {
  const { cat } = await params;
  const a = getArchive(`/category/${cat}/`);
  if (!a) notFound();
  return <ArchiveList title={a.h1 || cat[0].toUpperCase() + cat.slice(1)} posts={archivePosts(`/category/${cat}/`, cat, 1)} />;
}
