import { centers } from '../data/centers.ts'
import { SOBER_SERVICES } from '../seo/landings.ts'
import { centerIsFilled } from '../seo/filled.ts'
import type { Center, FocusArea, Localized } from '../types/center.ts'
import { centerCountryId } from './places.ts'
import { cityRegion } from './regions.ts'

export const DATA_CSV_PATH = '/data/gmila-centers-aggregates.csv'

/** Operator management cards. They describe an organization, not a framework. */
const OFFICE_CARDS = new Set(['beit-or-aviva'])
/** The region pages list these under the center. Here they are counted on their own. */
const JERUSALEM_CITIES = new Set(['jerusalem', 'beit-shemesh', 'givat-shemesh'])

export type StatRow = { label: Localized; count: number }
export type StatTable = {
  id: 'type' | 'region' | 'funding' | 'population' | 'language'
  heading: Localized
  note: Localized
  rows: StatRow[]
}

const L = (he: string, en: string): Localized => ({ he, en })

export function countedCenters(): Center[] {
  return centers.filter((center) => centerCountryId(center) === 'il' && centerIsFilled(center) && !OFFICE_CARDS.has(center.id))
}

/** One row per test, then the cards that matched none of them. */
function tally(list: Center[], tests: [Localized, (center: Center) => boolean][], rest: Localized): StatRow[] {
  return [
    ...tests.map(([label, test]) => ({ label, count: list.filter(test).length })),
    { label: rest, count: list.filter((center) => !tests.some(([, test]) => test(center))).length },
  ]
}

const community = (center: Center) => /קהילה (ה)?טיפולית|קהילת/.test(`${center.name.he} ${center.summary.he} ${center.supervision.he}`)
const statedPrivate = (center: Center) =>
  !center.publicFunding && /בעלות: פרטי|מקום פרטי|מרכז (גמילה )?פרטי/.test(`${center.summary.he} ${center.supervision.he}`)

function states(he: string, en: string) {
  const english = new RegExp(`\\b${en}\\b`, 'i')
  return (center: Center) => {
    const text = center.languages.he
    if (/לא (מפרט|פורסמ)|אינו מפרט|אינם מפרטים|מיועדת ל/.test(text)) return false
    return text.includes(he) || english.test(center.languages.en)
  }
}

export function statTables(): StatTable[] {
  const list = countedCenters()
  const region = (id: string) => (center: Center) => !JERUSALEM_CITIES.has(center.cityId) && cityRegion(center.cityId) === id
  const focus = (id: FocusArea) => (center: Center) => center.focus.includes(id)
  const overlap = L('מסגרת יכולה להיספר ביותר משורה אחת.', 'A framework can be counted in more than one row.')
  return [
    {
      id: 'type',
      heading: L('לפי סוג מסגרת', 'By framework type'),
      note: overlap,
      rows: tally(
        list,
        [
          [L('אשפוזית / גמילה גופנית', 'Inpatient / detox'), (c) => c.care.includes('detox')],
          [L('קהילה טיפולית', 'Therapeutic community'), community],
          [L('מרכז יום', 'Day center'), (c) => c.care.includes('day')],
          [L('מרפאה / טיפול ללא לינה', 'Clinic / outpatient'), (c) => c.care.includes('outpatient')],
          [L('הוסטל / יחידת המשך', 'Sober living / continuation unit'), (c) => c.slug in SOBER_SERVICES],
        ],
        L('מסגרת שהייה אחרת או שסוגה לא צוין', 'Other residential setting, or type not stated'),
      ),
    },
    {
      id: 'region',
      heading: L('לפי אזור', 'By region'),
      note: L('ירושלים כוללת גם את בית שמש וגבעת שמש.', 'Jerusalem includes Beit Shemesh and Givat Shemesh.'),
      rows: tally(
        list,
        [
          [L('צפון', 'North'), region('north')],
          [L('מרכז', 'Center'), region('center')],
          [L('ירושלים והסביבה', 'Jerusalem area'), (c) => JERUSALEM_CITIES.has(c.cityId)],
          [L('דרום', 'South'), region('south')],
        ],
        L('לא ידוע', 'Unknown'),
      ),
    },
    {
      id: 'funding',
      heading: L('לפי מימון', 'By funding'),
      note: L('פרטי נספר רק כשהכרטיס מציין זאת במפורש.', 'Private is counted only when the card says so.'),
      rows: tally(
        list,
        [
          [L('מימון ציבורי', 'Publicly funded'), (c) => c.publicFunding],
          [L('פרטי', 'Private'), statedPrivate],
        ],
        L('לא ידוע / לא צוין', 'Unknown / not stated'),
      ),
    },
    {
      id: 'population',
      heading: L('לפי אוכלוסייה', 'By population served'),
      note: overlap,
      rows: tally(
        list,
        [
          [L('נשים', 'Women'), focus('women')],
          [L('נוער וצעירים', 'Youth'), focus('youth')],
          [L('ציבור דתי', 'Religious'), focus('religious')],
          [L('תחלואה כפולה', 'Dual diagnosis'), focus('dual')],
          [L('הימורים', 'Gambling'), focus('gambling')],
        ],
        L('אף אחת מאלה לא צוינה', 'None of these stated'),
      ),
    },
    {
      id: 'language',
      heading: L('לפי שפת טיפול שצוינה', 'By stated treatment language'),
      note: overlap,
      rows: tally(
        list,
        [
          [L('עברית', 'Hebrew'), states('עברית', 'Hebrew')],
          [L('ערבית', 'Arabic'), states('ערבית', 'Arabic')],
          [L('אנגלית', 'English'), states('אנגלית', 'English')],
          [L('רוסית', 'Russian'), states('רוסית', 'Russian')],
          [L('צרפתית', 'French'), states('צרפתית', 'French')],
          [L('אמהרית', 'Amharic'), states('אמהרית', 'Amharic')],
        ],
        L('לא צוינה', 'Not stated'),
      ),
    },
  ]
}

export function statsCsv(): string {
  const total = countedCenters().length
  const cell = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`
  const rows = [
    ['table', 'category_he', 'category_en', 'count', 'total_centers'],
    ...statTables().flatMap((table) => table.rows.map((row) => [table.id, row.label.he, row.label.en, row.count, total])),
  ]
  return `\uFEFF${rows.map((row) => row.map(cell).join(',')).join('\r\n')}\r\n`
}
