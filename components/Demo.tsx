import { isProduction } from "@/lib/env";

// Unconfirmed content. Staging shows a visible DEMO badge; production keeps the text so
// scripts/check-placeholders.ts fails the production build until the owner confirms or removes it.
export function Demo({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <span data-demo={note ?? "unconfirmed"} className="relative">
      {children}
      {!isProduction && (
        <span title={note} className="ml-1.5 inline-block -translate-y-px rounded-full bg-ink px-1.5 py-px align-middle text-[10px] font-bold tracking-wider text-yellow">
          DEMO
        </span>
      )}
    </span>
  );
}
