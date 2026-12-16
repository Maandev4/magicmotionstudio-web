import { TRAP_FIELD } from "@/lib/leadForm";

/**
 * Honeypot for every lead form. Clipped rather than display:none, because many bots skip display:none fields.
 * Out of the tab order, hidden from screen readers, and ignored by browser autofill and password managers.
 */
export function FormTrap() {
  return (
    <div aria-hidden="true" className="sr-only">
      <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" data-bwignore />
    </div>
  );
}
