import Image from "next/image";
import Link from "next/link";
import site from "@/content/site.json";
import { FooterEstimate } from "@/components/FooterEstimate";

type L = { label: string; href: string };

const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
const HEADING = "font-[family-name:var(--font-display)] !text-base !font-semibold !leading-normal !tracking-normal text-white";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)]";

const ICONS: Record<string, React.ReactNode> = {
  YouTube: <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8A26 26 0 0 0 2 12c0 1.6.1 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.3-1.6.4-3.2.4-4.8s-.1-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z" />,
  Instagram: <path fillRule="evenodd" d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm5-3.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z" />,
  LinkedIn: <path d="M4 9h3.5v11H4V9Zm1.8-5.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM10 9h3.3v1.5h.1c.5-.9 1.6-1.8 3.3-1.8 3.5 0 4.3 2.3 4.3 5.3v6h-3.5v-5.3c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V20H10V9Z" />,
  X: <path d="M17.5 3h3.2l-7 8 8.3 10h-6.5l-5-6.2L4.8 21H1.6l7.5-8.6L1.2 3h6.6l4.6 5.7L17.5 3Zm-1.1 16.2h1.8L6.7 4.7H4.8l11.6 14.5Z" />,
  Facebook: <path d="M14 21v-8h2.7l.4-3.2H14v-2c0-.9.3-1.6 1.6-1.6h1.7V3.3c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H8V13h2.7v8H14Z" />,
};
const SOCIAL_ORDER = ["YouTube", "Instagram", "LinkedIn", "X", "Facebook"];
const socials = SOCIAL_ORDER.map((n) => site.socials.find((s) => s.label === n)).filter((s) => s !== undefined);

const Col = ({ title, links }: { title: string; links: L[] }) => (
  <div>
    <h2 className={HEADING}>{title}</h2>
    <ul className="mt-2 flex flex-col text-[15px] lg:mt-3">
      {links.map((l) => (
        <li key={l.label}>
          <Link href={l.href} className={`inline-flex min-h-11 items-center text-white/70 transition-colors hover:text-white lg:min-h-0 lg:py-1.5 ${FOCUS}`}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const LOCATION_LINK = `inline-flex min-h-11 items-center text-white/60 transition-colors hover:text-white lg:min-h-8 ${FOCUS}`;

// Keeps each location link in the HTML (closed <details>) so it stays crawlable.
function Locations() {
  const columns = site.locations.map((c) => ({ title: c.title, links: c.links.slice(0, 6) }));
  const overflow = site.locations.flatMap((c) => c.links.slice(6).map((l) => ({ ...l, label: `Studio ${l.label}` })));
  return (
    <details className="group border-t border-white/10">
      <summary className={`flex min-h-14 cursor-pointer list-none items-center gap-3 text-sm text-white/60 transition-colors hover:text-white [&::-webkit-details-marker]:hidden ${FOCUS}`}>
        Locations
        <span aria-hidden className="text-base leading-none transition group-open:rotate-45 motion-reduce:transition-none">+</span>
      </summary>
      <div className="grid grid-cols-2 gap-x-6 gap-y-8 pb-8 pt-2 text-sm lg:grid-cols-4">
        {columns.map((c) => (
          <div key={c.title} className="min-w-0">
            <h2 className="!text-sm !font-medium !leading-snug !tracking-normal text-white/80">{c.title}</h2>
            <ul className="mt-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={LOCATION_LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <details className="group/more pb-8 text-sm">
        <summary className={`inline-flex min-h-11 cursor-pointer list-none items-center gap-2 text-white/60 transition-colors hover:text-white [&::-webkit-details-marker]:hidden ${FOCUS}`}>
          More locations
          <span aria-hidden className="leading-none transition group-open/more:rotate-45 motion-reduce:transition-none">+</span>
        </summary>
        <ul className="mt-2 grid grid-cols-2 gap-x-6 lg:grid-cols-4">
          {[...overflow, ...site.moreLocations].map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={LOCATION_LINK}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </details>
  );
}

export function Footer() {
  const hasPhone = !/^\[/.test(site.phone);
  const google = (
    <>
      <span aria-hidden className="tracking-[2px] text-ink">★★★★★</span> {site.rating.value} {site.rating.label}
    </>
  );
  const badge = "inline-flex h-14 items-center gap-2 rounded-xl bg-white px-5 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink";
  return (
    <footer className="mt-36 bg-stage text-white">
      <div className={`${WRAP} grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-3 lg:grid-cols-[1.5fr_repeat(3,minmax(0,0.85fr))_1.35fr] lg:gap-x-8 lg:py-16`}>
        <div className="col-span-2 flex flex-col items-start md:col-span-3 lg:col-span-1">
          <Image src="/brand/logo-white.png" alt="Magic Motion Studio" width={192} height={48} className="h-12 w-auto" />
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-white/70">Animated explainer videos that drive demos and sign-ups.</p>
          <a href={`mailto:${site.email}`} className={`mt-2 inline-flex min-h-11 items-center text-[15px] text-white hover:text-[var(--color-lemon)] ${FOCUS}`}>
            {site.email}
          </a>
          {hasPhone && (
            <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={`inline-flex min-h-11 items-center text-[15px] text-white hover:text-[var(--color-lemon)] ${FOCUS}`}>
              {site.phone}
            </a>
          )}
          {site.location && <p className="py-2 text-[15px] text-white/70">{site.location}</p>}
          <ul className="mt-3 flex flex-wrap gap-2">
            {socials.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  rel="me noopener"
                  aria-label={`Magic Motion Studio on ${s.label}`}
                  className={`flex size-11 items-center justify-center rounded-full border border-white text-white transition-colors hover:border-[var(--color-lemon)] hover:bg-[var(--color-lemon)] hover:text-ink lg:size-10 ${FOCUS}`}
                >
                  <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]" fill="currentColor">
                    {ICONS[s.label]}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5">
          <span className={badge}>{google}</span>
          </div>
        </div>
        {site.footer.map((c) => (
          <Col key={c.title} {...c} />
        ))}
        <div className="col-span-2 flex flex-col items-start self-start rounded-[20px] border border-white/15 bg-stage-2 p-5 md:col-span-3 lg:col-span-1">
          <h2 className={HEADING}>Start a project</h2>
          <p className="mt-2 text-[15px] leading-snug text-white/70">Price in 24h. Reply within 1 business day.</p>
          <FooterEstimate className={`mt-4 inline-flex min-h-12 w-full items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-lemon)] px-3 font-[family-name:var(--font-display)] text-[15px] font-bold text-ink transition hover:brightness-95 ${FOCUS}`} />
          <a href={site.calendly} className={`mt-1 inline-flex min-h-11 items-center self-center text-[15px] text-white underline underline-offset-4 hover:text-[var(--color-lemon)] ${FOCUS}`}>
            or book a 30-min call
          </a>
        </div>
      </div>
      <div className={WRAP}>
        <Locations />
      </div>
      <div className="bg-[#07070f]">
        {/* The mobile sticky CTA bar (48px tall, 12px from the bottom) sat over this row, so the last row clears
            the bar and the home-button inset underneath it (owner, 2026-11-24). */}
        <div
          className={`${WRAP} flex flex-col items-center gap-1 pb-[calc(76px+env(safe-area-inset-bottom))] pt-4 text-center text-sm text-white/70 md:pb-4 lg:flex-row lg:justify-between lg:text-left`}
        >
          <span>© {new Date().getFullYear()} Magic Motion Studio. All rights reserved.</span>
          <ul className="flex flex-wrap items-center justify-center">
            {site.legal.map((l, i) => (
              <li key={l.href} className="flex items-center">
                {i > 0 && <span aria-hidden className="px-2">·</span>}
                <Link href={l.href} className={`inline-flex min-h-11 items-center transition-colors hover:text-white ${FOCUS}`}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
