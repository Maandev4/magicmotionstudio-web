import Image from "next/image";
import Link from "next/link";
import { getDoc } from "@/lib/content";
import { RevealHeading } from "@/components/RevealHeading";
import { readMinutes } from "@/lib/render";

// Owner-set order, labels and teasers. WordPress categories are all "explainer", so they can't tell these cards apart.
const POSTS = [
  { path: "/how-much-does-an-explainer-video-really-cost-in-2026/", chip: "Pricing", teaser: "What explainer videos cost in 2026, and what moves the price." },
  { path: "/how-long-should-an-explainer-video-be/", chip: "Length", teaser: "60–90 seconds for a homepage, 15–30 for ads. Here's why." },
  { path: "/how-to-write-an-explainer-video-script/", chip: "Scripting", teaser: "A step-by-step method, plus a free script template." },
];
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

export function BlogFeature({ allHref }: { allHref: string }) {
  const posts = POSTS.flatMap((p) => {
    const doc = getDoc(p.path);
    return doc ? [{ ...p, doc }] : [];
  });
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Learn before you buy",
    itemListElement: posts.map(({ doc: d }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: d.seo.canonical,
      name: d.title,
    })),
  };
  return (
    <section aria-labelledby="learn-before" className="mx-auto max-w-[1200px] px-4 pb-16 pt-4 sm:px-8 lg:pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div id="learn-before">
        <RevealHeading a="Learn before you" b="buy." />
      </div>
      <p className="mt-4 text-lg leading-relaxed text-muted">Straight answers from the people who make the videos.</p>
      {/* Padding gives tilted and lifted cards room inside the scroll container. */}
      <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {posts.map(({ doc: d, chip, teaser }, i) => {
          const img = d.featuredImage && d.featuredImage.src !== SITE_LOGO ? d.featuredImage : null;
          return (
            <li key={d.path} className="min-w-0 shrink-0 basis-[85%] snap-start sm:basis-[60%] lg:basis-auto">
              <Link
                href={d.path}
                className={`group flex h-full flex-col rounded-[20px] border-2 border-line bg-white p-3 ${TILT[i % 3]} transition duration-300 ease-[var(--ease-out)] hover:rotate-0 hover:border-[var(--color-lemon)] focus-visible:rotate-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink motion-safe:hover:-translate-y-1.5 motion-reduce:transition-none`}
              >
                <span className="relative block aspect-video overflow-hidden rounded-[12px] bg-ink">
                  {img ? (
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 1024px) 360px, 85vw"
                      className="object-cover transition-transform duration-500 ease-[var(--ease-out)] motion-safe:group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                  ) : (
                    <Placeholder index={i} />
                  )}
                </span>
                <span className="flex flex-1 flex-col px-2 pb-2 pt-4">
                  <span className={`self-start rounded-full px-3 py-1 font-[family-name:var(--font-display)] text-[13px] font-bold text-ink ${CHIP_COLOUR[i % 3]}`}>
                      {chip}
                    </span>
                  <h3 className="mt-3 line-clamp-3 font-[family-name:var(--font-display)] text-[22px] font-bold leading-[1.2] tracking-[-0.015em] text-ink">
                    {d.title}
                  </h3>
                  <span className="mt-3 block text-[15px] leading-snug text-muted">
                    <strong className="font-semibold text-ink">{readMinutes(d)} min read</strong>
                    <span aria-hidden> · </span>
                    {teaser}
                  </span>
                  <span className="mt-auto pt-4 font-[family-name:var(--font-display)] font-bold text-ink underline-offset-4 group-hover:underline">
                    Read article <span aria-hidden>→</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-6 flex justify-center">
        <Link
          href={allHref}
          className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-ink px-7 text-ink transition hover:border-[var(--color-lemon)] hover:bg-[var(--color-lemon)] motion-reduce:transition-none"
        >
          Visit the blog <span aria-hidden className="ml-2">→</span>
        </Link>
      </div>
    </section>
  );
}
