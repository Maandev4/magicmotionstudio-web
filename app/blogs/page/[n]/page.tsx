import { notFound } from "next/navigation";
import { ArchiveList } from "@/components/ArchiveList";
import { archivePaths, archivePosts, getArchive } from "@/lib/archives";
import { toMetadata } from "@/lib/seo";
import type { Doc } from "@/lib/content";

export const dynamicParams = false;
type Props = { params: Promise<{ n: string }> };

export const generateStaticParams = () => archivePaths().flatMap((p) => p.match(/^\/blogs\/page\/(\d+)\/$/)?.[1] ?? []).map((n) => ({ n }));

export async function generateMetadata({ params }: Props) {
  const a = getArchive(`/blogs/page/${(await params).n}/`);
  return a ? toMetadata(a as unknown as Doc) : {};
}

export default async function Page({ params }: Props) {
  const { n } = await params;
  const a = getArchive(`/blogs/page/${n}/`);
  if (!a) notFound();
  return <ArchiveList title={a.h1 || `Blog: page ${n}`} posts={archivePosts("/blogs/", undefined, Number(n))} topics />;
}
