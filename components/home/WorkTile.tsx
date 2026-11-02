"use client";

import Image from "next/image";
import Link from "next/link";

// Small work tile: poster, plays its 7 s loop on hover/focus (desktop); touch keeps the poster.
export function WorkTile({ title, href, img, alt, preview, tag }: { title: string; href: string; img: string; alt: string; preview?: string; tag: string }) {
  const play = (e: React.SyntheticEvent<HTMLElement>) => e.currentTarget.querySelector("video")?.play().catch(() => {});
  const stop = (e: React.SyntheticEvent<HTMLElement>) => e.currentTarget.querySelector("video")?.pause();
  return (
    <Link href={href} className="group block" onMouseEnter={play} onMouseLeave={stop} onFocus={play} onBlur={stop}>
      <div className="relative aspect-video overflow-hidden rounded-[18px] border border-line bg-panel">
        <Image src={img} alt={alt} fill sizes="280px" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        {preview && <video src={preview} muted loop playsInline preload="none" aria-hidden className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />}
        <span className="absolute left-3 top-3 rounded-full bg-paper px-2.5 py-1 text-xs font-semibold">{tag}</span>
      </div>
      <p className="mt-3 flex justify-between font-semibold">
        {title}
        <span aria-hidden className="text-faint transition group-hover:translate-x-1">→</span>
      </p>
    </Link>
  );
}
