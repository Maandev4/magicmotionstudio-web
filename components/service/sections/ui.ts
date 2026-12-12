/** Shared layout and type tokens for the service section library (docs/TEMPLATE.md). Colours/type come from DESIGN.md tokens. */
export const WRAP = "mx-auto max-w-[1200px] px-4 sm:px-8";
/** Wider row for the plan cards (owner 2026-12-12): 1280px of content with the same side padding. */
export const WIDE = "mx-auto max-w-[1204px] px-4 sm:px-8";
export const SECTION = `${WRAP} py-14 lg:py-16`;
export const SECTION_LG = `${WRAP} py-14 lg:py-20`;
export const EYEBROW = "font-[family-name:var(--font-display)] text-[15px] font-bold";
export const EYEBROW_PINK = `${EYEBROW} text-pink-ink`;
export const INK_EYEBROW = `${EYEBROW} text-[var(--color-lemon)]`;
export const ON_INK_H2 = "[&_h2]:text-white [&_.text-pink]:!text-[var(--color-lemon)]";
export const H2_LIVE = "max-w-[24ch] [&_span]:font-serif [&_span]:!font-normal";
export const BTN_LEMON =
  "inline-flex min-h-14 items-center justify-center rounded-full bg-[var(--color-lemon)] px-8 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink";
export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
