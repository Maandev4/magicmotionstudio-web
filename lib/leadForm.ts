import { track } from "@/lib/track";

/** Hidden trap field shared by the forms and /api/contact. The name is one bots fill in and browser autofill ignores. */
export const TRAP_FIELD = "subject";
/** Milliseconds between the form loading and the submit. Measured in the browser, so clock differences don't matter. */
export const ELAPSED_FIELD = "elapsed";
/** Faster than this is treated as a bot. */
export const MIN_FILL_MS = 3_000;

/**
 * Sends a lead form to /api/contact and throws when the server refuses it.
 * GA4 `generate_lead` fires only when the server confirms a delivered lead (`lead: true`). Spam gets a plain
 * `ok: true` without it, so the visitor-facing result looks the same but nothing is counted.
 */
export async function submitLead(data: FormData, loadedAt: number, event: { need: string; location: string }) {
  data.set(ELAPSED_FIELD, String(Math.round(performance.now() - loadedAt)));
  const res = await fetch("/api/contact", { method: "POST", body: data, headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(String(res.status));
  const body = (await res.json().catch(() => null)) as { lead?: boolean } | null;
  if (body?.lead === true) track("generate_lead", event);
}
