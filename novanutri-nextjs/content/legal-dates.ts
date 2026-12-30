/**
 * The only place the Terms 2.4 and Privacy Policy 2.8 dates are set.
 * Replace both placeholders before merge. The same two strings are shown
 * on every language version of those pages.
 */
export const LEGAL_LAST_UPDATED = "[LAST UPDATED DATE]";
export const LEGAL_EFFECTIVE_DATE = "[EFFECTIVE DATE]";

export function applyLegalDates(html: string): string {
  return html
    .replaceAll("{{LAST_UPDATED}}", LEGAL_LAST_UPDATED)
    .replaceAll("{{EFFECTIVE}}", LEGAL_EFFECTIVE_DATE);
}
