import type { Plugin } from 'vite'
import { stripContactText } from '../src/lib/contactText.ts'

/**
 * Center and therapist phones, WhatsApp numbers and emails stay in the source data for internal use.
 * This removes them from every build, so they never reach the HTML or the bundles.
 */
function stripCenterContacts(code: string): string {
  return code
    .replace(/(\b(?:phone|whatsapp|email)"?\s*:\s*)('[^'\n]*'|"[^"\n]*")/g, "$1''")
    .replace(
      /(\b(?:he|en|q|a)"?\s*:\s*)('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")/g,
      (match, key: string, literal: string) => {
        const text = literal.slice(1, -1)
        const kept = stripContactText(text)
        return kept === text ? match : `${key}${literal[0]}${kept}${literal[0]}`
      },
    )
}

export function centerContactsPlugin(): Plugin {
  return {
    name: 'gmila-strip-center-contacts',
    enforce: 'pre',
    transform(code, id) {
      if (!/\/src\/data\/(centers|ministryCenters|therapists)\.ts$/.test(id.split('?')[0])) return
      return { code: stripCenterContacts(code), map: null }
    },
  }
}
