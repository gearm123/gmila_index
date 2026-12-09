import { centers } from '../data/centers.ts'
import { directoryOrder } from './centers.ts'
import { centerCountryId } from './places.ts'
import { cityRegion } from './regions.ts'
import type { Center } from '../types/center.ts'

export type Lang = 'he' | 'en'
export type Option = { id: string; he: string; en: string }
export type Question = { key: Key; he: string; en: string; options: Option[] }
export type Key = 'who' | 'problem' | 'group' | 'religious' | 'region' | 'funding'
export type Answers = Partial<Record<Key, string>>

const o = (id: string, he: string, en: string): Option => ({ id, he, en })

export const QUESTIONS: Question[] = [
  { key: 'who', he: 'עבור מי מחפשים?', en: 'Who is it for?', options: [o('self', 'עבורי', 'Myself'), o('family', 'בן משפחה', 'A family member')] },
  {
    key: 'problem',
    he: 'ממה רוצים להיגמל?',
    en: 'What is the addiction?',
    options: [o('drugs', 'סמים', 'Drugs'), o('alcohol', 'אלכוהול', 'Alcohol'), o('gambling', 'הימורים', 'Gambling'), o('dual', 'תחלואה כפולה', 'Dual diagnosis'), o('unsure', 'לא בטוח', 'Not sure')],
  },
  { key: 'group', he: 'גיל וקבוצה', en: 'Age and group', options: [o('men', 'גבר', 'Man'), o('women', 'אישה', 'Woman'), o('youth', 'נוער', 'Youth')] },
  { key: 'religious', he: 'האם חשובה התאמה דתית?', en: 'Is a religious setting important?', options: [o('yes', 'חשוב', 'Important'), o('no', 'לא חשוב', 'Not important')] },
  {
    key: 'region',
    he: 'באיזה אזור?',
    en: 'Which area?',
    options: [o('north', 'צפון', 'North'), o('center', 'מרכז', 'Center'), o('jerusalem', 'ירושלים', 'Jerusalem'), o('south', 'דרום', 'South'), o('any', 'לא משנה', 'Does not matter')],
  },
  { key: 'funding', he: 'איך מתכננים לממן?', en: 'How will it be funded?', options: [o('public', 'מימון ציבורי', 'Public funding'), o('private', 'פרטי', 'Private'), o('unknown', 'לא יודע', 'Not sure')] },
]


export function track(event: string, data: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  const host = window as Window & { dataLayer?: Record<string, unknown>[] }
  host.dataLayer = host.dataLayer ?? []
  host.dataLayer.push({ event, ...data })
}

const inRegion = (center: Center, region: string) =>
  region === 'jerusalem'
    ? center.cityId === 'jerusalem' || center.region.he.includes('ירושלים')
    : cityRegion(center.cityId) === region && center.cityId !== 'jerusalem'

function passes(center: Center, key: string, a: Answers): boolean {
  switch (key) {
    case 'problem':
      return !a.problem || a.problem === 'unsure' || center.focus.includes(a.problem as never)
    case 'group':
      if (a.group === 'women') return center.focus.includes('women')
      if (a.group === 'youth') return center.focus.includes('youth')
      return center.focus.includes('men') || !(center.focus.includes('women') || center.focus.includes('youth'))
    case 'religious':
      return a.religious !== 'yes' || center.focus.includes('religious')
    case 'region':
      return !a.region || a.region === 'any' || inRegion(center, a.region)
    case 'funding':
      return a.funding === 'public' ? center.publicFunding : a.funding === 'private' ? !center.publicFunding : true
    default:
      return true
  }
}

const RELAX_ORDER = ['region', 'funding', 'religious', 'group', 'problem']

export function match(a: Answers): { list: Center[]; relaxed: string[] } {
  const pool = directoryOrder(centers.filter((center) => centerCountryId(center) === 'il'))
  const active = [...RELAX_ORDER]
  const relaxed: string[] = []
  for (;;) {
    const list = pool.filter((center) => active.every((key) => passes(center, key, a)))
    if (list.length >= 3 || active.length === 0) return { list: list.slice(0, 6), relaxed }
    relaxed.push(active.shift()!)
  }
}

export const label = (q: Question, id: string | undefined, lang: Lang) => q.options.find((opt) => opt.id === id)?.[lang] ?? ''


const QUIZ_KEY = 'gmila-quiz'
export type StoredQuiz = { text: string; count: number; lines: string[] }

/** Answers stay in sessionStorage only; they are sent solely inside the inquiry. */
export function saveQuiz(a: Answers, lang: Lang, count: number) {
  const lines = QUESTIONS.map((q) => `${q[lang]} ${label(q, a[q.key], lang)}`)
  const head = lang === 'he' ? 'תשובות שאלון התאמה' : 'Matching quiz answers'
  const tail = lang === 'he' ? `מסגרות מתאימות: ${count}` : `Matching centers: ${count}`
  const stored: StoredQuiz = { text: `${head}: ${lines.join('; ')}; ${tail}`, count, lines }
  try {
    window.sessionStorage.setItem(QUIZ_KEY, JSON.stringify(stored))
  } catch {
    // Storage is blocked; the quiz still works for this popup session.
  }
  return stored
}

export function readQuiz(): StoredQuiz | null {
  try {
    const raw = window.sessionStorage.getItem(QUIZ_KEY)
    return raw ? (JSON.parse(raw) as StoredQuiz) : null
  } catch {
    return null
  }
}

export function clearQuiz() {
  try {
    window.sessionStorage.removeItem(QUIZ_KEY)
  } catch {
    // Nothing to clear.
  }
}
