"use client";

import { useEffect, useRef, useState } from "react";

// "No surprises" (owner brief 2026-11-04). Promises match the Terms (§05 ownership) and published pricing
// (up to 3 revision rounds per stage: script, storyboard, animation). Do not change wording without owner approval.
const ROWS = [
  { promise: "You own the final video.", detail: "Full rights to the delivered files once paid. Source files available on request for an additional fee." },
  { promise: "Up to 3 revision rounds per stage.", detail: "Script, storyboard and animation." },
  { promise: "3–4 weeks, brief to final.", detail: "A clear timeline you can plan a launch around." },
  { promise: "One team, start to finish.", detail: "Script, art, voice, animation and sound, with no handoffs." },
];

// Full-bleed ink, straight edges. Rows rise 24px one at a time and their rules draw left→right, once.
// Reduced motion: everything visible, no animation. Transforms + opacity only (CLS 0).
export function NoSurprises({ cta }: { cta: React.ReactNode }) {
  const list = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = list.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setOn(true);
        io.disconnect();
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const anim = "transition-[opacity,transform] duration-700 ease-[var(--ease-out)] motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none";
  return (
    <section aria-labelledby="no-surprises" className="bg-ink text-white">
      <div className="mx-auto max-w-[1200px] px-4 py-[72px] sm:px-8 lg:py-32">
        <h2 id="no-surprises" className="!text-[clamp(56px,6.2vw,88px)] !leading-[1]">
          No <span className="font-serif text-[#fff259]">surprises.</span>
        </h2>
        <p className="mt-5 max-w-[640px] text-[20px] leading-relaxed text-white/75 lg:text-[22px]">Everything you need to know before you say yes.</p>
        <ol ref={list} className="mt-14 lg:mt-20">
          {ROWS.map((r, i) => (
            <li key={r.promise} className="group relative">
              {/* 1.5px rule at ~20% white, drawn left→right on entry. */}
              <span
                aria-hidden
                className={`absolute inset-x-0 top-0 h-[1.5px] origin-left bg-white/20 transition-transform duration-[900ms] ease-[var(--ease-out)] motion-reduce:!scale-x-100 motion-reduce:transition-none ${on ? "scale-x-100" : "scale-x-0"}`}
                style={{ transitionDelay: `${i * 140}ms` }}
              />
              <div
                className={`grid gap-3 py-8 lg:grid-cols-[96px_minmax(0,1fr)_minmax(0,460px)] lg:items-baseline lg:gap-10 lg:py-10 ${anim} ${on ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
                style={{ transitionDelay: `${i * 140}ms` }}
              >
                <span aria-hidden className="font-serif text-[30px] leading-none text-[#fff259]/80 transition-colors duration-300 group-hover:text-[#fff259] lg:text-[40px]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[30px] !font-black leading-[1.08] tracking-[-0.025em] transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none lg:text-[46px] lg:group-hover:translate-x-2">
                  {r.promise}
                </h3>
                <p className="max-w-[460px] text-[18px] leading-relaxed text-white/75 lg:text-[20px]">{r.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        {/* End row */}
        <div className="flex flex-col gap-6 border-t-[1.5px] border-white/20 pt-10 lg:flex-row lg:items-center lg:justify-between">
          <p className="font-[family-name:var(--font-display)] text-[26px] font-black tracking-[-0.02em] lg:text-[32px]">Ready when you are.</p>
          {cta}
        </div>
      </div>
    </section>
  );
}
