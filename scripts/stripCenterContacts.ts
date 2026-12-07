import type { Plugin } from 'vite'

/**
 * Center phone and WhatsApp numbers stay in the source data for internal use.
 * This removes them from every build, so they never reach the HTML or the bundles.
 */
const NUMBER = /(?<![\w/.=-])(\*\d{4}|1-\d{3}-\d{3}-\d{4}|1-?[78]00-?\d{3}-?\d{3}|0\d{1,2}-?\d{3}-?\d{4,5}|972\d{8,9})(?!\w)/
// "טלפוני" (as in a phone consultation) has no final nun, so it is kept.
const MENTION = /טלפון|טלפונים|וואטסאפ|פקס|whats ?app|\bfax\b|\bphones?\b(?! (consultation|desk|advice))/i

function stripCenterContacts(code: string): string {
  return code
    .replace(/(\b(?:phone|whatsapp)"?\s*:\s*)('[^'\n]*'|"[^"\n]*")/g, "$1''")
    .replace(
      /(\b(?:he|en|q|a)"?\s*:\s*)('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")/g,
      (match, key: string, literal: string) => {
        const text = literal.slice(1, -1)
        if (!NUMBER.test(text) && !MENTION.test(text)) return match
        const kept = text.split(/(?<=[.!?])\s+/).filter((part) => !NUMBER.test(part) && !MENTION.test(part))
        return `${key}${literal[0]}${kept.join(' ')}${literal[0]}`
      },
    )
}

export function centerContactsPlugin(): Plugin {
  return {
    name: 'gmila-strip-center-contacts',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/data\/(centers|ministryCenters)\.ts$/.test(id.split('?')[0])) return
      return { code: stripCenterContacts(code), map: null }
    },
  }
}
