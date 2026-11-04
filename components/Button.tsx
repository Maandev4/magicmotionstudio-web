import Link from "next/link";
import site from "@/content/site.json";

// One CTA system sitewide (DESIGN v4): yellow = primary "Get a price in 24h" (quote form),
// ink pill = secondary "Book a call" (Calendly), text link with arrow = everything else.
// Never swap the roles: yellow always means "get a price", ink always means "book a call".
const base =
  "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-center font-semibold leading-snug transition";

export function PrimaryCta({ href = "#book", children = "Get a price in 24h", className = "" }: { href?: string; children?: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`${base} bg-yellow text-ink hover:brightness-95 ${className}`}>
      {children}
    </a>
  );
}

export function SecondaryCta({ href = site.calendly, children = "Book a call", className = "" }: { href?: string; children?: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`${base} bg-ink text-paper hover:bg-ink-2 ${className}`}>
      {children}
    </a>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink underline-offset-4 hover:underline ${className}`}>
      {children} <span aria-hidden className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none">→</span>
    </Link>
  );
}
