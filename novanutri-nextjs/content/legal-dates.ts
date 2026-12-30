/**
 * The only place the Terms 2.4 and Privacy Policy 2.8 dates are set.
 * Replace both placeholders before merge. Use YYYY-MM-DD for both dates
 * so the same strings work in every language, for example 2027-01-15.
 * The same two strings are shown on every language version of those pages.
 */
export const LEGAL_LAST_UPDATED = "[LAST UPDATED DATE]";
export const LEGAL_EFFECTIVE_DATE = "[EFFECTIVE DATE]";

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function applyLegalDates(html: string): string {
  return html
    .replaceAll("{{LAST_UPDATED}}", LEGAL_LAST_UPDATED)
    .replaceAll("{{EFFECTIVE}}", LEGAL_EFFECTIVE_DATE);
}

function currentDateInMadrid(today = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(today);
}

/** True once LEGAL_EFFECTIVE_DATE is a YYYY-MM-DD date and that date has arrived in Europe/Madrid. */
export function effectiveDateHasArrived(today = new Date()): boolean {
  if (!ISO_DATE.test(LEGAL_EFFECTIVE_DATE)) return false;
  return currentDateInMadrid(today) >= LEGAL_EFFECTIVE_DATE;
}
