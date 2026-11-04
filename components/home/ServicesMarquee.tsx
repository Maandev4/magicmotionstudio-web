import Link from "next/link";

const SERVICES: { label: string; href: string }[] = [
  { label: "Explainer Videos", href: "/explainer-video-production/" },
  { label: "2D Animation", href: "/2d-animation-studio/" },
  { label: "Anime Animation", href: "/anime-animation-studio/" },
  { label: "Motion Graphics", href: "/motion-graphics-services/" },
  { label: "Character Animation", href: "/2d-animation-studio/" },
  { label: "Whiteboard", href: "/explainer-video-production/" },
  { label: "Product Videos", href: "/saas-explainer-video/" },
  { label: "Storyboarding", href: "/anime-pilot-production-studio/" },
];

// Services marquee: real links, slow infinite scroll (CSS only), pauses on hover; 2 rows opposite ways on desktop,
// 1 row on mobile; reduced motion = static wrapped list. The second copy of each row is aria-hidden (decorative loop).
function Row({
  reverse = false,
  className = "",
}: {
  reverse?: boolean;
  className?: string;
}) {
  const items = (hidden: boolean) =>
    SERVICES.map((s, i) => (
      <li
        key={`${s.label}-${hidden}`}
        className={`flex shrink-0 items-center ${hidden ? "motion-reduce:hidden" : ""}`}
        aria-hidden={hidden || undefined}
      >
        <Link
          href={s.href}
          tabIndex={hidden ? -1 : undefined}
          className={`inline-flex min-h-11 items-center px-6 text-[clamp(34px,4.6vw,68px)] leading-none tracking-[-0.03em] text-ink hover:text-pink-ink ${i % 2 ? "font-serif italic" : "font-sans font-semibold"}`}
        >
          {s.label}
        </Link>
        <span aria-hidden className="text-[clamp(22px,2.6vw,36px)] text-yellow">
          ✦
        </span>
      </li>
    ));
  return (
    <div className={`group overflow-hidden [contain:content] ${className}`}>
      <ul
        className={`flex w-max motion-safe:animate-[marquee_60s_linear_infinite] group-hover:[animation-play-state:paused] ${reverse ? "motion-safe:[animation-direction:reverse]" : ""} motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4`}
      >
        {items(false)}
        {items(true)}
      </ul>
    </div>
  );
}

export function ServicesMarquee() {
  return (
    <section
      aria-label="Services"
      className="flex flex-col gap-6 border-y border-line py-10 lg:py-14"
    >
      <Row />
      <Row reverse className="hidden lg:block motion-reduce:lg:hidden" />
    </section>
  );
}
