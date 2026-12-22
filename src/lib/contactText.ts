/** Shared by the build step that removes numbers and by the indexability rule, so both read the same text. */
const NUMBER = /(?<![\w/.=-])(\*\d{4}|1-\d{3}-\d{3}-\d{4}|1-?[78]00-?\d{3}-?\d{3}|0\d{1,2}-?\d{3}-?\d{4,5}|972\d{8,9})(?!\w)/
// "טלפוני" (as in a phone consultation) has no final nun, so it is kept.
const MENTION = /[\w.+-]+@[\w-]+\.[\w.]+|אימייל|מייל\b|\be-?mail\b|טלפון|טלפונים|וואטסאפ|פקס|whats ?app|\bfax\b|\bphones?\b(?! (consultation|desk|advice))/i

// A statement that no professional license is published is kept.
const LICENSE = /רישיון|licen[sc]e/i

/** Drops each sentence that carries a number or points to one. */
export function stripContactText(text: string): string {
  if (!NUMBER.test(text) && !MENTION.test(text)) return text
  return text.split(/(?<=[.!?])\s+/).filter((part) => !NUMBER.test(part) && (!MENTION.test(part) || (LICENSE.test(part) && !part.includes('@')))).join(' ')
}
