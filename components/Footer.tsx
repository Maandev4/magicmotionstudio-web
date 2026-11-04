import Image from "next/image";
import Link from "next/link";
import site from "@/content/site.json";

type L = { label: string; href: string };

const Col = ({ title, links }: { title: string; links: L[] }) => (
  <div>
    <h2 className="text-sm font-semibold text-paper">{title}</h2>
    <ul className="mt-4 flex flex-col gap-2.5 text-[15px]">
      {links.map((l) => (
        <li key={l.href + l.label}>
          <Link href={l.href} className="hover:text-yellow">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

// Ink footer (DESIGN v4 §10). Keeps every unique footer link from the live site (internal link equity).
export function Footer() {
  return (
    <footer className="mt-36 bg-ink text-[#c9c6ce]">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-16 sm:px-8 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
        <div className="flex flex-col gap-3 text-[15px]">
          <Image src="/brand/logo-white.png" alt="Magic Motion Studio" width={136} height={34} className="h-[34px] w-auto self-start" />
          <a href={`mailto:${site.email}`} className="mt-2 hover:text-yellow">
            {site.email}
          </a>
          {/* US phone shows only once the owner supplies a real number (OWNER-INPUT #4). */}
          {!/^\[/.test(site.phone) && <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}>{site.phone}</a>}
          <a href={site.calendly} className="hover:text-yellow">
            Book a Call
          </a>
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="me noopener" className="hover:text-yellow">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        {site.footer.map((c) => (
          <Col key={c.title} {...c} />
        ))}
      </div>
      <div className="mx-auto grid max-w-[1400px] gap-10 border-t border-white/10 px-4 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
        {site.locations.map((c) => (
          <Col key={c.title} {...c} />
        ))}
      </div>
      <div className="mx-auto max-w-[1400px] px-4 pb-10 sm:px-8">
        <h2 className="text-xs font-medium uppercase tracking-wider text-[#8f8c96]">More locations</h2>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {site.moreLocations.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-yellow">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {/* Trust strip: only genuine badges. Clutch appears once a real profile exists (OWNER-INPUT). */}
      <div className="border-t border-white/10">
        <ul className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-8 gap-y-3 px-4 py-6 text-sm sm:px-8">
          <li className="flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-paper">
            <span aria-hidden className="tracking-[2px] text-yellow">★★★★★</span> 5.0 on Google
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-yellow">
              {site.email}
            </a>
          </li>
          {/* Phone renders only once a real number replaces the placeholder in site.json (TODO owner). */}
          {!/^\[/.test(site.phone) && (
            <li>
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="hover:text-yellow">
                {site.phone}
              </a>
            </li>
          )}
          <li className="flex flex-wrap gap-x-5 gap-y-2">
            {site.footer[0].links.slice(0, 4).map((l) => (
              <Link key={l.href} href={l.href} className="inline-block py-1.5 hover:text-yellow">
                {l.label}
              </Link>
            ))}
          </li>
          <li>
            <a href={site.socials[0].href} rel="me noopener" className="hover:text-yellow">
              YouTube ↗
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-sm sm:px-8">
          <span>© {new Date().getFullYear()} Magic Motion Studio</span>
          <ul className="flex gap-5">
            {site.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-yellow">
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
