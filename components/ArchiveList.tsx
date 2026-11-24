import Link from "next/link";
import type { Doc } from "@/lib/content";
import { PreFooterCta } from "@/components/PreFooterCta";
import labels from "@/content/archive-labels.json";

export function ArchiveList({ title, posts }: { title: string; posts: Doc[] }) {
  return (
    <>
      <div className="mx-auto max-w-[900px] px-4 pt-8 sm:px-8">
        <h1 className="text-[clamp(36px,4.5vw,64px)] font-semibold leading-[1.02] tracking-[-0.035em]">{title}</h1>
        <ul className="mt-8 divide-y divide-line">
          {posts.map((p) => (
            <li key={p.path}>
              <Link href={p.path} className="block py-5 hover:underline">
                <h2 className="!text-[22px] !font-bold !leading-snug !tracking-normal">{(labels as Record<string, string>)[p.path] ?? p.h1 ?? p.title}</h2>
                <p className="mt-1 text-[15px] text-muted">{p.seo.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <PreFooterCta />
    </>
  );
}
