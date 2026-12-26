"use client";

import { useEffect, useRef, useState } from "react";
import { ELAPSED_FIELD, TRAP_FIELD } from "@/lib/leadForm";
import { TALENT_NOTE_MAX, TALENT_ROLES, TALENT_SOFTWARE, TALENT_SUCCESS } from "@/lib/careers";

const FIELD =
  "peer mt-1 block w-full rounded-t-md border-0 border-b-2 border-ink/35 bg-transparent px-1 py-3 text-base text-ink placeholder:text-muted/60 transition-colors focus:border-pink focus:bg-pink-tint/40 focus:outline-none user-invalid:border-[#b0124f]";
const LABEL = "text-sm font-medium text-ink-2";
const ERR = "mt-1.5 hidden text-[13px] text-[#b0124f] peer-user-invalid:block";

/** Talent pool form (/careers/). Links only, no uploads. Posts to /api/talent, which emails careers@. */
export function TalentForm() {
  const loadedAt = useRef(0);
  useEffect(() => {
    loadedAt.current = performance.now();
  }, []);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [noteLen, setNoteLen] = useState(0);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const data = new FormData(e.currentTarget);
    data.set(ELAPSED_FIELD, String(Math.round(performance.now() - loadedAt.current)));
    try {
      const res = await fetch("/api/talent", { method: "POST", body: data, headers: { Accept: "application/json" } });
      setState(res.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  };

  if (state === "sent")
    return (
      <p role="status" className="rounded-2xl bg-[var(--color-lemon)] p-6 font-[family-name:var(--font-display)] text-[20px] font-bold text-ink">
        {TALENT_SUCCESS}
      </p>
    );

  return (
    <form onSubmit={submit} className="grid gap-5" noValidate={false}>
      {/* Trap field: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={LABEL}>
          Name
          <input name="name" type="text" autoComplete="name" required maxLength={120} className={FIELD} />
          <span className={ERR}>Please add your name.</span>
        </label>
        <label className={LABEL}>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254} className={FIELD} />
          <span className={ERR}>Please add a valid email.</span>
        </label>
        <label className={LABEL}>
          Role
          <select name="role" required defaultValue="" className={`${FIELD} min-h-12`}>
            <option value="" disabled>
              Choose a role
            </option>
            {TALENT_ROLES.map((r) => (
              <option key={r.role} value={r.role}>
                {r.role}
              </option>
            ))}
          </select>
          <span className={ERR}>Please choose a role.</span>
        </label>
        <label className={LABEL}>
          Country
          <input name="country" type="text" autoComplete="country-name" required maxLength={80} className={FIELD} />
          <span className={ERR}>Please add your country.</span>
        </label>
      </div>
      <label className={LABEL}>
        Portfolio or reel link
        <input name="portfolio" type="url" required maxLength={500} placeholder="https://" className={FIELD} />
        <span className={ERR}>Please add a link that starts with https://</span>
      </label>
      <fieldset>
        <legend className={LABEL}>Software (optional)</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {TALENT_SOFTWARE.map((s) => (
            <label key={s} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 border-ink/20 px-4 text-[15px] font-medium text-ink has-[:checked]:border-ink has-[:checked]:bg-[var(--color-lemon)]">
              <input type="checkbox" name="software" value={s} className="size-4 accent-ink" />
              {s}
            </label>
          ))}
        </div>
      </fieldset>
      <label className={LABEL}>
        Rate (optional)
        <input name="rate" type="text" maxLength={120} placeholder="Your usual rate, in your own words" className={FIELD} />
      </label>
      <label className={LABEL}>
        Short note (optional)
        <textarea
          name="note"
          rows={4}
          maxLength={TALENT_NOTE_MAX}
          onChange={(e) => setNoteLen(e.target.value.length)}
          className={`${FIELD} resize-y`}
        />
        <span className="mt-1 block text-right text-[13px] text-muted">
          {noteLen}/{TALENT_NOTE_MAX}
        </span>
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="min-h-12 rounded-full bg-[var(--color-lemon)] px-7 font-[family-name:var(--font-display)] text-[17px] font-bold text-ink hover:brightness-95 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send my work"}
      </button>
      {state === "error" && (
        <p role="alert" className="text-[15px] text-[#b0124f]">
          Something went wrong. Please try again, or email your link to{" "}
          <a className="underline" href="mailto:careers@magicmotionstudio.com">
            careers@magicmotionstudio.com
          </a>
          .
        </p>
      )}
    </form>
  );
}
