// Fails the build if a "missing data" or disclaimer phrase reaches the built site.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const BANNED = [
  /קו חירום/, /ייעוץ רפואי/, /not an emergency/i, /emergency (line|service)/i, /medical advice/i,
  /מידע עצמאי/, /independent info/i,
  /אין דירוג/, /לא נמצא (כרטיס )?(דירוג|גוגל)/, /No (separate |matching )?Google (rating|listing)/i,
  /לא פורס(ם|מו|מה)(?![א-ת])/, /(אינו|אינה|אינם|לא) (מפרסם|מפרט|מציין)(?![א-ת])/, /(אינם|אינן) (מפרסמים|מפרטים|מציינים)/,
  /(not|isn’t|aren’t) (been )?published(?! on)/i, /no [a-z ]{0,20}(price|age|street|hours) (is|was) (published|stated|given)/i,
  /(does|do) not (publish|state|list) (a |an |any )?(price|hours|opening|visiting|age|street|languages|treatment|email)/i,
  /(אינו|אינה) רשימה של כל/, /not a list of every/i, /(המאגר|מאגר משרד הבריאות) אינו/, /The (Health Ministry )?register does not/i,
  /(שדה|השדה) (ריק|נשאר ריק)/, /field (is|stays) empty|empty field/i,
]
// A therapist's statement that no professional license is published stays.
const LICENSE = /רישיון|licen[sc]e/i
// The one medical-advice sentence, shown on the privacy page only.
const PRIVACY = /האתר אינו ייעוץ רפואי|This site is not medical advice/g

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name)
    return entry.isDirectory() ? files(path) : /\.(html|js|csv|txt|xml|json)$/.test(entry.name) ? [path] : []
  })
}

const found = new Map()
for (const path of files('dist')) {
  if (path.replaceAll('\\', '/').startsWith('dist/server/')) continue
  let text = readFileSync(path, 'utf8')
  const privacyPage = /[\\/]privacy[\\/]/.test(path)
  if (privacyPage && (text.split('<body')[1]?.match(PRIVACY)?.length ?? 0) > 1) found.set('privacy sentence repeated', path)
  if (privacyPage || path.endsWith('.js')) text = text.replace(PRIVACY, '')
  for (const sentence of text.split(/(?<=[.!?])\s+|[<>\n]|["'`],/)) {
    if (LICENSE.test(sentence)) continue
    if (BANNED.some((pattern) => pattern.test(sentence))) found.set(sentence.trim().slice(0, 160), path)
  }
}

if (found.size > 0) {
  console.error(`Banned phrases in the build (${found.size}):`)
  for (const [sentence, path] of found) console.error(`  ${path}: ${sentence}`)
  process.exit(1)
}
console.log('Phrase check passed')
