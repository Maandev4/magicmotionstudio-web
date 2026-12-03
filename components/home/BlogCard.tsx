import Image from "next/image";
import Link from "next/link";
import type { Doc } from "@/lib/content";
import { readMinutes } from "@/lib/render";

const CHIP_COLOUR = ["bg-[var(--color-lemon)]", "bg-pink", "bg-[#78d8d8]"];
const TILT = ["-rotate-1", "rotate-1", "-rotate-1"];
const SITE_LOGO = "/wp-content/uploads/2020/06/Magicmotionstudiologo.png";

function Placeholder({ index }: { index: number }) {
  const accent = ["#fff259", "#ff3fac", "#78d8d8"][index % 3];
  return (
    <svg aria-hidden viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full bg-ink">
      <rect x="28" y="48" width="118" height="84" rx="8" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
      <rect x="174" y="48" width="118" height="84" rx="8" fill="none" stroke={accent} strokeWidth="3" />
      <circle cx="87" cy="84" r="16" fill="#fff" fillOpacity=".35" />
      <path d="M58 122q29-26 58 0" fill="none" stroke="#fff" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
      <circle cx="233" cy="84" r="16" fill={accent} />
      <path d="M204 122q29-26 58 0" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
      <path d="M150 90q10-8 20 0m-6-6 6 6-7 5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Meta descriptions often open by repeating the title as a question.
function defaultTeaser(description: string) {
  const sentences = description.match(/[^.?!]+(?:\.(?=\d)[^.?!]*)*[.?!]+/g) ?? [description];
  return (sentences.find((s) => !s.trim().endsWith("?")) ?? description).trim();
}
const defaultChip = (path: string) =>
  /cost|pric/.test(path) ? "Pricing" : /script/.test(path) ? "Scripting" : /how-long|length/.test(path) ? "Timing" : /anime|manga|vtuber/.test(path) ? "Anime" : "Guide";

export function BlogCard({ doc: d, index: i, chip, teaser, as: Tag = "h3", title }: { doc: Doc; index: number; chip?: string; teaser?: string; /** Heading level (archive lists use h2). */ as?: "h2" | "h3"; /** Title override (archive labels). */ title?: string }) {
  const img = d.featuredImage && d.featuredImage.src !== SITE_LOGO ? d.featuredImage : null;
  return (
    <Link
      href={d.path}
      className={`group flex h-full flex-col rounded-[20px] border-2 border-line bg-white p-3 ${TILT[i % 3]} transition duration-300 ease-[var(--ease-out)] hover:rotate-0 hover:border-[var(--color-lemon)] focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:hover:-translate-y-1.5 motion-reduce:transition-none`}
    >
      <span className="relative block aspect-video overflow-hidden rounded-[12px] bg-ink">
        {img ? (
          <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 360px, 85vw" className="object-cover transition-transform duration-500 ease-[var(--ease-out)] motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none" />
        ) : (
          <Placeholder index={i} />
        )}
      </span>
      <span className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <span className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP_COLOUR[i % 3]}`}>{chip ?? defaultChip(d.path)}</span>
        <Tag className="mt-3 line-clamp-3 font-[family-name:var(--font-display)] !text-[22px] !font-bold !leading-[1.2] !tracking-[-0.015em] text-ink">{title ?? d.title}</Tag>
        <span className="mt-3 block text-[15px] leading-snug text-muted">
          <strong className="font-semibold text-ink">{readMinutes(d)} min read</strong>
          <span aria-hidden> · </span>
          {teaser ?? defaultTeaser(d.seo.description)}
        </span>
        <span className="mt-auto pt-4 font-[family-name:var(--font-display)] font-bold text-ink underline-offset-4 group-hover:underline">
          Read article <span aria-hidden>→</span>
        </span>
      </span>
    </Link>
  );
}
