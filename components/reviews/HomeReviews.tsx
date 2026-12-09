import { getHome } from "@/lib/home";
import copy from "@/content/copy/home.json";
import { ReviewsSection, LARRY_PROJECT, type ReviewItem } from "@/components/reviews/ReviewsSection";

/**
 * The homepage review set on the locked testimonial design (owner 2026-11-19: "reviews on every page", one verified set).
 * Same reviews and order everywhere: Angelo C. pulled out large with the Larry N' Leonard card, then Tiny Pixel, Azhar,
 * Ulmeken and the rest. Reviews are verbatim from the homepage. A page may keep its own live heading and eyebrow, and its own
 * confirmed reviews (`extra`, content/reviews-confirmed.json) lead the carousel.
 */
export function HomeReviews({ heading, eyebrow, after, extra = [], labelledBy = "reviews", homeSet = true, extraLast = false }: { /** The page's own reviews follow the homepage set instead of leading it (owner 2026-12-01, 2D page). */ extraLast?: boolean; heading?: React.ReactNode; eyebrow?: string; after?: React.ReactNode; extra?: ReviewItem[]; labelledBy?: string; /** false: only the page's own reviews, for a second review section on the same page (owner, 2026-12-01). */ homeSet?: boolean }) {
  const all = getHome().reviews.items;
  const pick = (n: string) => all.find((r) => r.name.startsWith(n));
  const lead = pick("Angelo");
  const first = ["Tiny Pixel", "Azhar", "Ulmeken"];
  const others = [...first.map(pick).filter((r) => r !== undefined), ...all.filter((r) => r !== lead && !first.some((f) => r.name.startsWith(f)))];
  return (
    <ReviewsSection
      labelledBy={labelledBy}
      eyebrow={eyebrow}
      heading={
        heading ?? (
          <>
            {copy.reviews.h2} <span className="font-serif text-[var(--color-lemon)]">{copy.reviews.h2Accent}</span>
          </>
        )
      }
      lead={homeSet && lead ? { ...lead, project: LARRY_PROJECT } : undefined}
      // A page's own confirmed review wins over the homepage copy of the same person: it carries that page's
      // headline, project line and date, which the owner's 2026-11-23 rule keeps (and dropping it lost "Samsara
      // anime short film teaser" and "Sep 2023" from the Chicago page). The lead card stays the homepage one.
      reviews={homeSet ? (extraLast ? [...others, ...extra.filter((x) => ![lead?.name ?? "", ...others.map((r) => r.name)].some((n) => n.replace(/[.\s]/g, "").toLowerCase() === x.name.replace(/[.\s]/g, "").toLowerCase()))] : [...extra.filter((x) => x.name !== lead?.name), ...others.filter((r) => !extra.some((x) => x.name === r.name))]) : extra}
      after={after}
    />
  );
}
