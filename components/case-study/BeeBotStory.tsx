"use client";

import { useState } from "react";
import { Anchor, ChevronLeft, ChevronRight, Compass, Flag, Gem, Hammer, Heart, PawPrint, Sparkles } from "lucide-react";

type SessionStop = {
  id: number;
  label: string;
  short: string;
  focus: string;
  icon: "anchor" | "gem" | "paw" | "hammer" | "heart" | "flag";
  featured?: boolean;
};

const SESSIONS: SessionStop[] = [
  {
    id: 1,
    label: "Session 1: Set Sail",
    short: "Set Sail",
    focus: "Introduces the word VESSEL, establishes Treasure Island, and invites children to turn their physical Bee-Bot into a boat.",
    icon: "anchor",
    featured: true,
  },
  {
    id: 2,
    label: "Session 2: The Gem",
    short: "The Gem",
    focus: "Builds foundational sequencing and directional commands as Bee-Bot navigates the island in search of treasure.",
    icon: "gem",
  },
  {
    id: 3,
    label: "Session 3: Animal Friends",
    short: "Animal Friends",
    focus: "Deepens collaborative problem-solving and directional language through playful island encounters.",
    icon: "paw",
  },
  {
    id: 4,
    label: "Session 4: Build a Bridge",
    short: "Build a Bridge",
    focus: "Challenges young learners to debug routes, plan multi-step sequences, and overcome obstacles together.",
    icon: "hammer",
  },
  {
    id: 5,
    label: "Session 5: Emotions",
    short: "Emotions",
    focus: "Connects expressive character storytelling with social-emotional vocabulary and group reflection.",
    icon: "heart",
  },
  {
    id: 6,
    label: "Session 6: Design a Flag",
    short: "Design a Flag",
    focus: "Brings the 6-session arc home with creative design thinking and a celebratory classroom finale.",
    icon: "flag",
  },
];

type Beat = {
  num: string;
  scene: string;
  title: string;
  cue: string;
  body: string;
};

const BEATS: Beat[] = [
  {
    num: "01",
    scene: "SC_001 · Welcome",
    title: "Opening",
    cue: "Explorer hat & binoculars",
    body: "Bee-Bot wearing an explorer hat and binoculars welcomes young learners and introduces the Treasure Island adventure.",
  },
  {
    num: "02",
    scene: "SC_003 · Ocean reveal",
    title: "The Journey Begins",
    cue: "Background shift to sea",
    body: "Background changes to the ocean with a tiny island in the distance. Bee-Bot asks children if they can spot Treasure Island.",
  },
  {
    num: "03",
    scene: "SC_004 · Vocabulary",
    title: "Vocabulary Moment",
    cue: "Key word: VESSEL",
    body: "Bee-Bot introduces the word VESSEL and teaches children that a vessel is a boat. Bee-Bot drops a clue about the perfect vessel.",
  },
  {
    num: "04",
    scene: "SC_005–007 · Participation",
    title: "Riddle and Reveal",
    cue: "Yellow, black & fast",
    body: "Bee-Bot describes itself: yellow, black, and fast. Children are invited to guess who the mystery vessel could be before the reveal.",
  },
  {
    num: "05",
    scene: "SC_007 · Floor handover",
    title: "Activity Introduction",
    cue: "Screen-to-floor activity",
    body: "Bee-Bot invites children to work together using their supplies to turn their own Bee-Bot into a vessel and set sail to Treasure Island.",
  },
];

function StopIcon({ icon, className = "size-5" }: { icon: SessionStop["icon"]; className?: string }) {
  switch (icon) {
    case "anchor":
      return <Anchor className={className} />;
    case "gem":
      return <Gem className={className} />;
    case "paw":
      return <PawPrint className={className} />;
    case "hammer":
      return <Hammer className={className} />;
    case "heart":
      return <Heart className={className} />;
    case "flag":
      return <Flag className={className} />;
  }
}

/**
 * Bespoke visual storytelling device for the Bee-Bot case study:
 * 1) Interactive 6-Session Treasure Island Adventure Map
 * 2) Interactive Session 1 Storyboard Beat Scrubber (01 -> 05)
 */
export function BeeBotStory() {
  const [activeStop, setActiveStop] = useState(0);
  const [activeBeat, setActiveBeat] = useState(0);

  const stop = SESSIONS[activeStop];
  const beat = BEATS[activeBeat];
  const progressPct = ((activeBeat + 1) / BEATS.length) * 100;

  return (
    <div className="space-y-12">
      {/* PART A: 6-Session Treasure Island Voyage Map */}
      <div className="overflow-hidden rounded-[28px] border border-white/15 bg-stage-2 p-6 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-9 items-center justify-center rounded-full bg-[var(--color-lemon)]/15 text-[var(--color-lemon)]">
              <Compass className="size-5" />
            </span>
            <div>
              <p className="font-[family-name:var(--font-display)] text-xs font-bold uppercase tracking-[0.1em] text-[var(--color-lemon)]">
                6-Session Series Arc
              </p>
              <p className="font-[family-name:var(--font-display)] text-lg font-bold text-white">
                Treasure Island Voyage Map
              </p>
            </div>
          </div>
          <p className="text-sm text-on-stage-muted">Select any island stop to explore the curriculum arc</p>
        </div>

        {/* Interactive winding voyage rail */}
        <div className="relative mt-8">
          {/* Desktop dashed SVG sea route */}
          <svg
            aria-hidden
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-6 right-6 top-7 hidden h-12 w-[calc(100%-48px)] lg:block"
          >
            <path
              d="M 10 30 Q 110 6, 200 30 T 400 30 T 600 30 T 800 30 T 990 30"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="2.5"
              strokeDasharray="7 8"
              strokeLinecap="round"
            />
            <path
              d="M 10 30 Q 110 6, 200 30 T 400 30 T 600 30 T 800 30 T 990 30"
              fill="none"
              stroke="#fff259"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={`${Math.max(4, (activeStop / (SESSIONS.length - 1)) * 100)} 100`}
              className="transition-[stroke-dasharray] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
          </svg>

          <ol className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SESSIONS.map((s, idx) => {
              const isSelected = idx === activeStop;
              const isPast = idx < activeStop;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveStop(idx)}
                    aria-pressed={isSelected}
                    className={`group flex w-full flex-col items-center rounded-[20px] border p-4 text-center transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] ${
                      isSelected
                        ? "border-[var(--color-lemon)] bg-[var(--color-lemon)]/12 text-white"
                        : "border-white/10 bg-ink/50 text-white/75 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <span
                      className={`flex size-12 items-center justify-center rounded-full border-2 transition-transform duration-300 group-hover:scale-105 ${
                        isSelected
                          ? "border-[var(--color-lemon)] bg-[var(--color-lemon)] text-ink"
                          : isPast
                            ? "border-[var(--color-lemon)]/60 bg-ink text-[var(--color-lemon)]"
                            : "border-white/25 bg-stage-2 text-white/80"
                      }`}
                    >
                      <StopIcon icon={s.icon} className="size-5" />
                    </span>
                    <span className="mt-3 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-white/55">
                      0{s.id}
                    </span>
                    <span className="mt-0.5 font-[family-name:var(--font-display)] text-[14px] font-bold leading-snug text-white">
                      {s.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Active session spotlight */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-col justify-between gap-4 rounded-[20px] border border-white/10 bg-ink/80 p-5 sm:flex-row sm:items-center sm:p-6"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[var(--color-lemon)] px-3 py-1 font-[family-name:var(--font-display)] text-xs font-black uppercase text-ink">
                {stop.label}
              </span>
              {stop.featured && (
                <span className="inline-flex items-center gap-1 rounded-full border border-pink/40 bg-pink/15 px-3 py-1 font-[family-name:var(--font-display)] text-xs font-bold text-[#ff87cb]">
                  <Sparkles className="size-3.5" /> Featured film above
                </span>
              )}
            </div>
            <p className="mt-3 max-w-[68ch] text-[17px] leading-relaxed text-white/85">{stop.focus}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveStop((i) => (i - 1 + SESSIONS.length) % SESSIONS.length)}
              aria-label="Previous session"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveStop((i) => (i + 1) % SESSIONS.length)}
              aria-label="Next session"
              className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>
      </div>

      {/* PART B: Interactive Session 1 Story Beat Scrubber (01 -> 05) */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left: Active kinetic beat monitor */}
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(155deg,#1d1d38_0%,#111126_100%)] p-7 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-lemon)]">
                {beat.scene}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/75">
                Beat {beat.num} / 05
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-4">
              <span
                aria-hidden
                className="font-[family-name:var(--font-display)] text-[clamp(56px,6vw,84px)] font-black leading-none tracking-[-0.05em] text-[var(--color-lemon)] tabular-nums"
              >
                {beat.num}
              </span>
              <span className="rounded-full bg-[#60a5f5]/15 px-3.5 py-1.5 font-[family-name:var(--font-display)] text-xs font-bold text-[#8cc2ff]">
                {beat.cue}
              </span>
            </div>

            <p className="mt-4 font-[family-name:var(--font-display)] text-[26px] font-black leading-tight text-white">
              {beat.title}
            </p>
            <p className="mt-3 text-[17px] leading-relaxed text-white/80">{beat.body}</p>

            {/* Scrubber progress track */}
            <div className="mt-8">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-[var(--color-lemon)] transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveBeat((i) => (i - 1 + BEATS.length) % BEATS.length)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/20 px-4 font-[family-name:var(--font-display)] text-sm font-bold text-white transition hover:border-[var(--color-lemon)] hover:text-[var(--color-lemon)]"
                >
                  <ChevronLeft className="size-4" /> Prev beat
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBeat((i) => (i + 1) % BEATS.length)}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--color-lemon)] px-5 font-[family-name:var(--font-display)] text-sm font-bold text-ink transition hover:brightness-95"
                >
                  Next beat <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: All 5 Session 1 story beats (100% in DOM, clickable to scrub) */}
        <ol className="flex flex-col gap-3 lg:col-span-7">
          {BEATS.map((b, idx) => {
            const on = idx === activeBeat;
            return (
              <li key={b.num}>
                <button
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  aria-pressed={on}
                  className={`group flex w-full items-start gap-5 rounded-[22px] border p-5 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-lemon)] sm:p-6 ${
                    on
                      ? "border-[var(--color-lemon)] bg-stage-2 shadow-[0_12px_36px_rgb(0_0_0/0.35)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <span
                    className={`flex size-12 shrink-0 items-center justify-center rounded-2xl font-[family-name:var(--font-display)] text-lg font-black tabular-nums transition-colors ${
                      on ? "bg-[var(--color-lemon)] text-ink" : "bg-white/10 text-white/80 group-hover:bg-white/15"
                    }`}
                  >
                    {b.num}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-[family-name:var(--font-display)] text-[19px] font-bold text-white">
                        {b.title}
                      </h3>
                      <span className="font-mono text-xs text-white/50">{b.scene}</span>
                    </div>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-on-stage-muted">{b.body}</p>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
