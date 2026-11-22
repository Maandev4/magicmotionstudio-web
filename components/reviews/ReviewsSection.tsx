import Image from "next/image";
import site from "@/content/site.json";
import Link from "next/link";
import { ReviewCarousel } from "@/components/home/ReviewCarousel";

/**
 * LOCKED testimonial design (owner 2026-11-19, docs/TEMPLATE.md): the homepage "What clients say after we deliver." section.
 * Ink stage, H2 + rating line, one review pulled out large (with its project card when there is one), the rest in the
 * 3-up card carousel (stars, quote mark, highlighted phrase, "Read more", dots + arrows). Every page with testimonials
 * uses this component; reviews are always verbatim.
 */
export type ReviewItem = { name: string; role: string; text: string;
  /** Live review cards carry their own headline above the quote and a project line under the name. */
  headline?: string; meta?: string[] };
export type LeadReview = ReviewItem & { project?: { href: string; image: string; alt: string } };

export function ReviewsSection({
  heading,
  eyebrow,
  rating,
  lead,
  reviews,
  after,
  labelledBy,
}: {
  /** H2 content (accent span in Pacifico lemon). */
  heading: React.ReactNode;
  eyebrow?: string;
  /** Rating line; defaults to the verified "5.0 Google reviews". */
  rating?: React.ReactNode;
  lead?: LeadReview;
  reviews: ReviewItem[];
  /** Below the carousel (e.g. a page's own review footnote or video testimonials). */
  after?: React.ReactNode;
  labelledBy?: string;
}) {
  return (
    <div className="stage">
      {/* No content-visibility here: axe/Lighthouse misread the stage background in skipped sections. */}
      <section aria-labelledby={labelledBy} className="mx-auto max-w-[1200px] px-4 py-16 sm:px-8 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            {eyebrow && <p className="mb-2 font-[family-name:var(--font-display)] text-[15px] font-bold text-[var(--color-lemon)]">{eyebrow}</p>}
            <h2 id={labelledBy}>{heading}</h2>
          </div>
          <p className="text-sm text-on-stage-muted">
            {rating ?? (
              <>
                <span aria-hidden className="mr-1.5 tracking-[2px] text-star">
                  ★★★★★
                </span>
                <strong className="text-on-stage">{site.rating.value}</strong> {site.rating.label}
              </>
            )}
          </p>
        </div>
        {lead && (
          <figure className={`mt-10 grid items-center gap-8 border-y hair py-10 sm:py-14 ${lead.project ? "lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-12" : ""}`}>
            <div>
              <span aria-label="5 out of 5 stars" className="text-lg tracking-[3px] text-star">★★★★★</span>
              <blockquote className="mt-4 font-[family-name:var(--font-display)] text-[clamp(24px,2.6vw,36px)] font-bold leading-[1.2] tracking-[-0.02em] text-on-stage">
                {lead.text}
              </blockquote>
              <figcaption className="mt-6 text-base">
                <strong className="font-semibold">{lead.name}</strong>
                <span className="text-on-stage-muted"> · {lead.role}</span>
              </figcaption>
            </div>
            {lead.project && (
              <Link href={lead.project.href} className="group block overflow-hidden rounded-[16px] border hair bg-[#d8d8d8]">
                <Image
                  src={lead.project.image}
                  alt={lead.project.alt}
                  width={640}
                  height={360}
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="flex min-h-11 items-center justify-between bg-stage-2 px-4 py-3 text-sm font-semibold text-on-stage">
                  See the project <span aria-hidden>→</span>
                </span>
              </Link>
            )}
          </figure>
        )}
        {reviews.length > 0 && <ReviewCarousel reviews={reviews} />}
        {after}
      </section>
    </div>
  );
}

/** The Larry N' Leonard project card used with Angelo C.'s review. */
export const LARRY_PROJECT = { href: "/larry-n-leonard-adult-animated-comedy-pilot/", image: "/video/larry-n-leonard-poster.webp", alt: "Larry N' Leonard pilot, the project behind this review" };
