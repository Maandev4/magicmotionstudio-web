import { BookOpen, Compass, Film, Layers, Palette, Sparkles, Volume2 } from "lucide-react";
import { Reveal } from "@/components/case-study/Reveal";

export type CraftCard = {
  title: string;
  body: string;
  icon: "palette" | "book" | "compass" | "film" | "layers" | "sparkles" | "sound";
};

function CraftIcon({ icon }: { icon: CraftCard["icon"] }) {
  const cls = "size-6";
  switch (icon) {
    case "palette":
      return <Palette className={cls} />;
    case "book":
      return <BookOpen className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "film":
      return <Film className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "sound":
      return <Volume2 className={cls} />;
  }
}

/** Craft section: 3–4 short cards with icons, subtle hover elevation, and staggered scroll reveals. */
export function CraftGrid({ items }: { items: CraftCard[] }) {
  return (
    <ul className={`grid gap-6 ${items.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3"}`}>
      {items.map((item, idx) => (
        <li key={item.title}>
          <Reveal delay={idx * 90} className="h-full">
            <div className="group flex h-full flex-col rounded-[24px] border border-line-2 bg-white p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-ink/25 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-ink text-[var(--color-lemon)] transition-transform duration-300 group-hover:scale-105">
                  <CraftIcon icon={item.icon} />
                </span>
                <span className="font-mono text-xs font-bold text-faint">0{idx + 1}</span>
              </div>
              <h3 className="mt-6 font-[family-name:var(--font-display)] text-[22px] font-black leading-snug tracking-[-0.02em] text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{item.body}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
