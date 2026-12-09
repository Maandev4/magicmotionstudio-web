import Link from "next/link";
import { WorkRows, type WorkRow } from "@/components/home/WorkRows";

/**
 * Portfolio rows (the homepage "Work that did a job" rows) with industry tabs and the "Explainers for:" links line.
 * 3 rows on desktop, 1 on mobile, the rest behind "See more work" (all rows stay in the HTML).
 */
export function PortfolioSection({
  heading,
  rows,
  filters,
  industryLinks,
  after,
  currentPath,
}: {
  heading: React.ReactNode;
  rows: WorkRow[];
  filters?: { id: string; label: string }[];
  industryLinks?: { label: string; links: { label: string; href: string }[] };
  /** Rendered after the rows inside the same ink band (live pages: the live project cards). */
  after?: React.ReactNode;
  currentPath?: string;
}) {
  const links = (industryLinks?.links ?? []).filter((l) => l.href !== currentPath);
  return (
    <div className="stage">
      <WorkRows
        location="service_work"
        rows={rows}
        initial={3}
        initialMobile={1}
        filters={filters}
        heading={heading}
        afterTabs={
          industryLinks && links.length > 0 ? (
            <p className="mt-4 text-[14px] text-white/70">
              {industryLinks.label}{" "}
              {links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && <span aria-hidden> · </span>}
                  <Link href={l.href} className="underline-offset-4 transition-colors hover:text-[var(--color-lemon)] hover:underline">
                    {l.label}
                  </Link>
                </span>
              ))}
            </p>
          ) : undefined
        }
      />
      {after}
    </div>
  );
}
