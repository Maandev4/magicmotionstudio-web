import Link from "next/link";
import { getDoc } from "@/lib/content";
import { RevealHeading } from "@/components/RevealHeading";
import { BlogCard } from "@/components/home/BlogCard";

// Owner-set order, labels and teasers. WordPress categories are all "explainer", so they can't tell these cards apart.
export const POSTS = [
  { path: "/how-much-does-an-explainer-video-really-cost-in-2026/", chip: "Pricing", teaser: "What explainer videos cost in 2026, and what moves the price." },
  { path: "/how-long-should-an-explainer-video-be/", chip: "Length", teaser: "60–90 seconds for a homepage, 15–30 for ads. Here's why." },
  { path: "/how-to-write-an-explainer-video-script/", chip: "Scripting", teaser: "A step-by-step method, plus a free script template." },
];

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
    <section aria-labelledby="learn-before" className="mx-auto max-w-[1200px] px-4 pb-16 pt-4 [contain-intrinsic-size:auto_650px] [content-visibility:auto] sm:px-8 lg:pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div id="learn-before">
        <RevealHeading a="Learn before you" b="buy." />
      </div>
      <p className="mt-4 text-lg leading-relaxed text-muted">Straight answers from the people who make the videos.</p>
      {/* Padding gives tilted and lifted cards room inside the scroll container. */}
      <ul className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-4 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
        {posts.map(({ doc, chip, teaser }, i) => (
          <li key={doc.path} className="min-w-0 shrink-0 basis-[85%] snap-start sm:basis-[60%] lg:basis-auto">
            <BlogCard doc={doc} index={i} chip={chip} teaser={teaser} />
          </li>
        ))}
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
