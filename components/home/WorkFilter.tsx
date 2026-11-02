"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type WorkItem = { title: string; tag: string; href: string; img: string; alt: string; preview?: string };

// "Pick a style. See it moving." All items are server-rendered links; the chips only hide/show (no content behind JS).
export function WorkFilter({ items, tags }: { items: WorkItem[]; tags: string[] }) {
  const [tag, setTag] = useState("All");
  return (
    <>
      <div role="group" aria-label="Filter work" className="flex flex-wrap gap-2">
        {["All", ...tags].map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={`min-h-11 rounded-full border px-[18px] text-sm font-medium transition ${tag === t ? "border-ink bg-ink text-paper" : "border-line-3 bg-paper hover:border-ink"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((w) => (
          <li key={w.href + w.title} hidden={tag !== "All" && w.tag !== tag}>
            <Link href={w.href} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border border-line">
                <Image src={w.img} alt={w.alt} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-paper px-3 py-1.5 text-xs font-semibold">{w.tag}</span>
              </div>
              <div className="mt-3.5 flex justify-between text-[17px]">
                <span className="font-semibold">{w.title}</span>
                <span aria-hidden className="text-faint transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
