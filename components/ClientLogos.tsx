import data from "@/content/clients.json";

type Client = { name: string; logo?: string; w?: number; h?: number; height?: number };
const MIN_LOGOS = 4; // below this the marquee would look broken, so it isn't rendered (see content/clients.json)

function Logo({ c }: { c: Client }) {
  // Pre-sized single-tone client logo inside <picture> (next/image would route it through the optimizer).
  return (
    <picture>
      <source type="image/webp" srcSet={`${c.logo}.webp`} />
      <img
        src={`${c.logo}.png`}
        alt={c.name}
        width={c.w}
        height={c.h}
        loading="lazy"
        decoding="async"
        className="h-[var(--lh-m)] w-auto lg:h-[var(--lh)]"
        style={{ "--lh": `${c.height ?? 40}px`, "--lh-m": `${Math.round((c.height ?? 40) * 0.75)}px` } as React.CSSProperties}
      />
    </picture>
  );
}

/** Owner-approved client logos: marquee from 4 logos, static row below that. */
export function ClientLogos() {
  const logos = (data.clients as Client[]).filter((c) => c.logo);
  const strip = (hidden: boolean) =>
    logos.map((c) => (
      <li key={`${c.name}-${hidden}`} aria-hidden={hidden || undefined} className={`flex shrink-0 items-center px-8 lg:px-12 ${hidden ? "motion-reduce:hidden" : ""}`}>
        <Logo c={c} />
      </li>
    ));
  if (!logos.length) return null;
  return (
      <div className="group border-y-2 border-ink py-6 lg:py-8">
        {logos.length >= MIN_LOGOS ? (
          <div className="overflow-hidden">
            <ul
              aria-label="Clients"
              className="flex w-max animate-[marquee_60s_linear_infinite] items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] lg:animate-[marquee_40s_linear_infinite] motion-reduce:w-auto motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-6"
            >
              {strip(false)}
              {strip(true)}
            </ul>
          </div>
        ) : (
          // Fewer than 4 real logos: a calm static row (a 2-logo marquee would look broken).
          <ul aria-label="Clients" className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-4 gap-y-6 px-4 sm:px-8">
            {strip(false)}
          </ul>
        )}
      </div>
  );
}
