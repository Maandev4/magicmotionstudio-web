import Image from "next/image";
import Link from "next/link";
import site from "@/content/site.json";

type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

// Floating pill nav (DESIGN v4 §1). No JS: dropdown and mobile menu are native <details>.
export function Header() {
  const nav = site.nav as NavItem[];
  return (
    <header className="sticky top-0 z-40 flex justify-center px-4 pt-4">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <nav aria-label="Main" className="flex w-full max-w-[1100px] items-center gap-1 rounded-full border border-line-2 bg-paper/90 py-2 pl-5 pr-2 shadow-[0_8px_30px_rgb(18_18_20/0.08)] backdrop-blur md:w-auto">
        <Link href="/" aria-label="Magic Motion Studio home" className="mr-3 shrink-0">
          <Image src="/brand/logo-ink.png" alt="Magic Motion Studio" width={104} height={26} priority className="h-[26px] w-auto" />
        </Link>
        <ul className="hidden items-center md:flex">
          {nav.map((item) =>
            item.children ? (
              <li key={item.label} className="relative">
                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1 px-3 text-sm hover:text-pink-ink [&::-webkit-details-marker]:hidden">
                    {item.label}
                    <span aria-hidden className="text-faint transition group-open:rotate-180">▾</span>
                  </summary>
                  <ul className="absolute left-0 top-full mt-2 w-56 rounded-2xl border border-line-2 bg-paper p-2 shadow-[0_20px_50px_rgb(18_18_20/0.1)]">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2.5 text-sm hover:bg-panel">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ) : (
              <li key={item.label}>
                <Link href={item.href!} className="flex min-h-11 items-center px-3 text-sm hover:text-pink-ink">
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
        <Link href="/#book" className="ml-auto inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-paper hover:bg-ink-2 md:ml-2">
          Book a call
        </Link>
        <details className="md:hidden">
          <summary aria-label="Menu" className="ml-1 flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-line-2 [&::-webkit-details-marker]:hidden">
            <span aria-hidden className="text-lg leading-none">☰</span>
          </summary>
          <div className="fixed inset-x-4 top-20 rounded-3xl border border-line-2 bg-paper p-4 shadow-[0_20px_50px_rgb(18_18_20/0.12)]">
            <ul className="flex flex-col">
              {nav.flatMap((i): { label: string; href: string }[] => (i.children ? [{ label: i.label, href: "" }, ...i.children] : [{ label: i.label, href: i.href ?? "" }])).map((i, n) =>
                i.href ? (
                  <li key={i.href + n}>
                    <Link href={i.href} className="block rounded-xl px-3 py-3 text-lg">
                      {i.label}
                    </Link>
                  </li>
                ) : (
                  <li key={i.label} className="px-3 pt-3 text-xs font-medium uppercase tracking-wider text-faint">
                    {i.label}
                  </li>
                ),
              )}
            </ul>
          </div>
        </details>
      </nav>
    </header>
  );
}
