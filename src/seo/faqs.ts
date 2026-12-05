import { copy, type Lang } from '../i18n/copy.ts'
import { hebrewNameOrder } from '../lib/centers.ts'
import { centerPath } from '../lib/paths.ts'
import { cityFacts } from './cityFacts.ts'
import { nearbyCities } from './links.ts'
import { regionSeeds } from './regions.ts'
import { gamblingLanding, landingSeeds } from './landings.ts'
import { centersForTopic, topicPath, topicsInGroup, type Topic } from './topics.ts'
import type { Center } from '../types/center.ts'
import type { Therapist } from '../types/therapist.ts'

export type FaqEntry = {
  question: Record<Lang, string>
  answer: Record<Lang, string>
  link?: { path: string; label: Record<Lang, string> }
  /** Several links, listed after the answer. */
  links?: { path: string; label: Record<Lang, string> }[]
}

const THERAPY_GUIDE = {
  path: '/guides/therapy-types/',
  label: { he: 'שיטות טיפול בהתמכרויות', en: 'Therapy methods for addiction' },
}
function inCards(count: number, lang: Lang): string {
  if (lang === 'en') return count === 1 ? 'on 1 card' : `on ${count} cards`
  return count === 1 ? 'בכרטיס אחד' : `ב-${count} כרטיסים`
}

type FaqLink = { path: string; label: Record<Lang, string> }

const NAMES_LIMIT = 10
const CITIES_LIMIT = 4

function listed(count: number, lang: Lang): string {
  if (lang === 'en') return count === 1 ? '1 program' : `${count} programs`
  return count === 1 ? 'מסגרת אחת' : `${count} מסגרות`
}

function countFaq(where: Record<Lang, string>, list: readonly Center[]): FaqEntry {
  return {
    question: { he: `כמה מסגרות מופיעות בעמוד ${where.he}?`, en: `How many programs are listed ${where.en}?` },
    answer: {
      he: `במדריך מופיעות בעמוד הזה ${listed(list.length, 'he')}. זה מה שפורסם, לא מפקד של כל המסגרות.`,
      en: `The directory lists ${listed(list.length, 'en')} on this page. This is what was published, not a census of every program.`,
    },
  }
}

/** Counts by an attribute of the cards, with a link to each national list that exists. */
function breakdownFaq(
  question: Record<Lang, string>,
  lead: Record<Lang, string>,
  rows: { name: Record<Lang, string>; count: number; topic: Topic | undefined }[],
): FaqEntry | null {
  if (rows.length === 0) return null
  const links = rows.flatMap((row) => (row.topic ? [{ path: topicPath(row.topic), label: row.topic.h1 }] : []))
  const line = (lang: Lang) => {
    const counts = rows.map((row) => `${row.name[lang]} (${row.count})`).join(', ')
    const more = links.length === 0 ? '' : lang === 'he' ? ' רשימות מכל הארץ:' : ' Lists for all of Israel:'
    return `${lead[lang]}: ${counts}.${more}`
  }
  return { question, answer: { he: line('he'), en: line('en') }, links }
}

function typesFaq(list: readonly Center[]): FaqEntry | null {
  return breakdownFaq(
    { he: 'אילו סוגי מסגרות יש כאן?', en: 'Which program types are listed here?' },
    { he: 'לפי הסוג שבכרטיסים', en: 'By the type on the cards' },
    cityFacts(list).types.map((row) => ({
      name: { he: copy.he.program[row.group].title, en: copy.en.program[row.group].title },
      count: row.count,
      topic: topicsInGroup('program').find((item) => item.kind === row.group),
    })),
  )
}

function focusAreasFaq(list: readonly Center[]): FaqEntry | null {
  return breakdownFaq(
    { he: 'אילו תחומים מצוינים בכרטיסים כאן?', en: 'Which subjects do the cards here mention?' },
    { he: 'מספר הכרטיסים לפי תחום', en: 'Number of cards by subject' },
    cityFacts(list).focuses.map((focus) => ({
      name: { he: copy.he.focus[focus], en: copy.en.focus[focus] },
      count: list.filter((center) => center.focus.includes(focus)).length,
      topic: topicsInGroup('focus').find((item) => item.focus === focus),
    })),
  )
}

function fundedFaq(list: readonly Center[]): FaqEntry | null {
  const funded = hebrewNameOrder(list.filter((center) => center.publicFunding))
  if (funded.length === 0) return null
  const shown = funded.slice(0, NAMES_LIMIT)
  const line = (lang: Lang) => {
    const total =
      lang === 'he'
        ? `${listed(funded.length, 'he')} בעמוד הזה ${funded.length === 1 ? 'מסומנת' : 'מסומנות'} כמימון ציבורי.`
        : `${listed(funded.length, 'en')} on this page ${funded.length === 1 ? 'is' : 'are'} marked as publicly funded.`
    if (shown.length === funded.length) return total
    return lang === 'he' ? `${total} ${shown.length} מהן:` : `${total} ${shown.length} of them:`
  }
  return {
    question: { he: 'אילו מסגרות כאן מסומנות במימון ציבורי?', en: 'Which programs here are publicly funded?' },
    answer: { he: line('he'), en: line('en') },
    links: shown.map((center) => ({ path: centerPath(center), label: center.name })),
  }
}

function cityLinks(rows: { city: Topic; count: number }[]): FaqLink[] {
  return rows.map(({ city, count }) => {
    const place = city.place ?? city.h1
    return { path: topicPath(city), label: { he: `${place.he} (${count})`, en: `${place.en} (${count})` } }
  })
}

function biggerNearbyFaq(topic: Topic, list: readonly Center[]): FaqEntry | null {
  const rows = nearbyCities(topic)
    .map((city) => ({ city, count: centersForTopic(city).length }))
    .filter((row) => row.count > list.length)
  if (rows.length === 0 || !topic.place) return null
  return {
    question: {
      he: `באילו ערים קרובות ל${topic.place.he} יש יותר מסגרות?`,
      en: `Which cities near ${topic.place.en} list more programs?`,
    },
    answer: { he: 'ערים עד 80 ק״מ עם יותר כרטיסים במדריך:', en: 'Cities within 80 km with more cards in the directory:' },
    links: cityLinks(rows),
  }
}

function topCitiesFaq(list: readonly Center[]): FaqEntry | null {
  const ids = new Set(list.map((center) => center.id))
  const rows = topicsInGroup('city')
    .map((city) => ({ city, count: centersForTopic(city).filter((center) => ids.has(center.id)).length }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count || a.city.h1.he.localeCompare(b.city.h1.he, 'he'))
    .slice(0, CITIES_LIMIT)
  if (rows.length === 0) return null
  return {
    question: { he: 'באילו ערים יש הכי הרבה מהמסגרות האלה?', en: 'Which cities have the most of these programs?' },
    answer: {
      he: 'מבין הערים שיש להן עמוד, לפי מספר הכרטיסים מהרשימה הזו:',
      en: 'Among cities with their own page, by the number of cards from this list:',
    },
    links: cityLinks(rows),
  }
}

/** Every answer is counted or named from the cards. A question the cards cannot answer is left out. */
function directoryFaqs(topic: Topic, list: readonly Center[]): FaqEntry[] {
  if (list.length === 0) return []
  const items =
    topic.group === 'city' && topic.place
      ? [
          countFaq({ he: `של ${topic.place.he}`, en: `in ${topic.place.en}` }, list),
          typesFaq(list),
          fundedFaq(list),
          biggerNearbyFaq(topic, list),
          focusAreasFaq(list),
        ]
      : [
          countFaq({ he: 'הזה', en: 'on this page' }, list),
          topic.group === 'program' ? focusAreasFaq(list) : typesFaq(list),
          fundedFaq(list),
          topCitiesFaq(list),
        ]
  return items.filter((item) => item != null).slice(0, 4)
}

function therapyFaqs(topic: Topic, people: readonly Therapist[]): FaqEntry[] {
  const dynamic = topic.method === 'dynamic'
  const where = dynamic
    ? { he: 'איפה מוצאים טיפול דינמי בהתמכרויות?', en: 'Where do you find dynamic therapy for addiction?' }
    : { he: 'איפה מוצאים מטפל CBT בהתמכרויות?', en: 'Where do you find a CBT addiction therapist?' }
  const priceQuestion = dynamic
    ? { he: 'כמה עולה מפגש בטיפול דינמי?', en: 'What does a dynamic-therapy session cost?' }
    : { he: 'כמה עולה מפגש CBT?', en: 'What does a CBT session cost?' }
  const priced = people.filter((person) => person.pricing != null)
  const priceAnswer =
    priced.length === 0
      ? {
          he: 'אף כרטיס ברשימה לא מפרסם מחיר מפגש. השדה נשאר ריק.',
          en: 'No card on this list publishes a session price. The field stays empty.',
        }
      : {
          he: `מחיר מפגש פורסם ${inCards(priced.length, 'he')}. השדה ריק ${inCards(people.length - priced.length, 'he')}. ${priced.map((person) => person.pricing?.he).join(' ')}`,
          en: `A session price is published ${inCards(priced.length, 'en')}. The field is empty ${inCards(people.length - priced.length, 'en')}. ${priced.map((person) => person.pricing?.en).join(' ')}`,
        }
  return [
    {
      question: where,
      answer: {
        he: `${people.length === 1 ? 'מטפל אחד פרסם' : `${people.length} מטפלים פרסמו`} את השיטה באתר שלהם. נכנס רק מי שפרסם אותה. זו אינה רשימה של כל המטפלים בישראל.`,
        en: `${people.length === 1 ? '1 therapist published' : `${people.length} therapists published`} the method on their own site. Only someone who published it is included. This is not a list of every therapist in Israel.`,
      },
    },
    {
      question: priceQuestion,
      answer: priceAnswer,
    },
    {
      question: { he: 'CBT או טיפול דינמי?', en: 'CBT or dynamic therapy?' },
      answer: {
        he: 'המדריך לא מדרג שיטות. עמוד נפתח רק כשלפחות שני מטפלים פרסמו את השיטה באתר שלהם. שיטה שפורסמה פעם אחת נשארת בכרטיס.',
        en: 'The directory does not rank methods. A page opens only when at least two therapists published the method on their own site. A method published once stays on that card.',
      },
      link: THERAPY_GUIDE,
    },
  ]
}

/** Questions people ask on a treatment hub or a city page. Answers use only this page's cards. */
export function faqsForTopic(topic: Topic, list: readonly Center[], people: readonly Therapist[]): FaqEntry[] {
  if (topic.faqs) return topic.faqs
  if (topic.slug === gamblingLanding.slug && topic.group === 'focus') return gamblingLanding.faqs
  if (topic.group === 'landing') return landingSeeds.find((seed) => seed.slug === topic.slug)?.faqs ?? []
  if (topic.group === 'city' || topic.group === 'focus' || topic.group === 'program') return directoryFaqs(topic, list)
  if (topic.group === 'therapy') return therapyFaqs(topic, people)
  if (topic.group === 'region') return regionSeeds.find((seed) => seed.region === topic.region)?.faqs ?? []
  return []
}

export function faqLinks(item: FaqEntry) {
  return item.links ?? (item.link ? [item.link] : [])
}

/** The same text the accordion shows. */
export function faqAnswerText(item: FaqEntry, lang: Lang): string {
  const answer = item.answer[lang]
  const links = faqLinks(item)
  if (links.length === 0) return answer
  return `${answer} ${links.map((link) => link.label[lang]).join(', ')}.`
}

export function faqJsonLd(items: readonly FaqEntry[], lang: Lang) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question[lang],
      acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item, lang) },
    })),
  }
}
