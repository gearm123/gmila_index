import { useMemo, useRef, useState } from 'react'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import CenterCard from '../components/CenterCard.tsx'
import LeadForm from '../components/LeadForm.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { centers } from '../data/centers.ts'
import { directoryOrder } from '../lib/centers.ts'
import { localePath } from '../lib/locale.ts'
import { centerCountryId } from '../lib/places.ts'
import { cityRegion } from '../lib/regions.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { websiteId } from '../seo/organization.ts'
import { absoluteUrl } from '../seo/site.ts'
import type { Center } from '../types/center.ts'

type Lang = 'he' | 'en'
type Option = { id: string; he: string; en: string }
type Question = { key: Key; he: string; en: string; options: Option[] }
type Key = 'who' | 'problem' | 'group' | 'religious' | 'region' | 'funding'
type Answers = Partial<Record<Key, string>>

const o = (id: string, he: string, en: string): Option => ({ id, he, en })

const QUESTIONS: Question[] = [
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

const COPY = {
  he: {
    title: 'שאלון התאמה למסגרת גמילה – 6 שאלות, תוצאה מיידית | GMILA',
    h1: 'איזו מסגרת גמילה מתאימה? שאלון התאמה ב-2 דקות',
    nav: 'שאלון התאמה',
    description: 'שש שאלות קצרות על הצורך, האזור והמימון, ותוצאה מיידית של עד שישה מרכזי גמילה בישראל מתוך המאגר. מדריך כללי, לא ייעוץ רפואי.',
    intro:
      'השאלון הוא מדריך כללי בלבד, ואינו ייעוץ רפואי או אבחון. הוא מסנן את המרכזים במאגר לפי התשובות שלכם ומציג עד שישה מרכזים כנקודת פתיחה. הערכה מקצועית נעשית על ידי רופא או גורם טיפולי, והשאלון אינו מחליף אותה. פרטי הקבלה, הזכאות והמימון יש לאשר מול המסגרת. אם יש פחות משלוש התאמות נרחיב את החיפוש ונציין איזה סינון הוקל. במצב חירום מתקשרים למד״א 101, ולתמיכה נפשית לער״ן 1201.',
    step: (n: number, total: number) => `שאלה ${n} מתוך ${total}`,
    back: 'חזרה',
    restart: 'להתחיל מחדש',
    resultsTitle: 'המרכזים שמתאימים לתשובות שלכם',
    none: 'לא נמצאו מרכזים גם אחרי הרחבת החיפוש. אפשר לשלוח פנייה ונעזור לאתר מסגרת.',
    relaxed: 'כדי להציג מספיק תוצאות הוקלו הסינונים: ',
    filters: { region: 'אזור', funding: 'מימון', religious: 'התאמה דתית', group: 'קבוצה', problem: 'סוג ההתמכרות' } as Record<string, string>,
    formTitle: 'רוצים עזרה בבחירה?',
    summary: 'סיכום שאלון התאמה',
  },
  en: {
    title: 'Rehab matching quiz – 6 questions, instant result | GMILA',
    h1: 'Which rehab setting fits? A 2-minute matching quiz',
    nav: 'Matching quiz',
    description: 'Six short questions about need, area and funding, and an instant result of up to six rehab centers in Israel from the directory. A general guide, not medical advice.',
    intro:
      'This quiz is a general guide only, not medical advice or a diagnosis. It filters the centers in the directory by your answers and shows up to six as a starting point. A professional assessment is done by a doctor or a clinician, and the quiz does not replace it. Confirm admission terms, eligibility and funding with the center. If fewer than three match, we widen the search and say which filter was relaxed. In an emergency call Magen David Adom 101, and for emotional support ERAN 1201.',
    step: (n: number, total: number) => `Question ${n} of ${total}`,
    back: 'Back',
    restart: 'Start over',
    resultsTitle: 'Centers that fit your answers',
    none: 'No centers were found even after widening the search. Send an inquiry and we will help find a setting.',
    relaxed: 'To show enough results these filters were relaxed: ',
    filters: { region: 'area', funding: 'funding', religious: 'religious setting', group: 'group', problem: 'type of addiction' } as Record<string, string>,
    formTitle: 'Want help choosing?',
    summary: 'Matching quiz summary',
  },
}

function track(event: string, data: Record<string, unknown> = {}) {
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

function match(a: Answers): { list: Center[]; relaxed: string[] } {
  const pool = directoryOrder(centers.filter((center) => centerCountryId(center) === 'il'))
  const active = [...RELAX_ORDER]
  const relaxed: string[] = []
  for (;;) {
    const list = pool.filter((center) => active.every((key) => passes(center, key, a)))
    if (list.length >= 3 || active.length === 0) return { list: list.slice(0, 6), relaxed }
    relaxed.push(active.shift()!)
  }
}

const label = (q: Question, id: string | undefined, lang: Lang) => q.options.find((opt) => opt.id === id)?.[lang] ?? ''

export default function MatchPage() {
  const { lang } = useLanguage()
  const c = COPY[lang]
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const started = useRef(false)
  const done = step >= QUESTIONS.length
  const result = useMemo(() => (done ? match(answers) : null), [done, answers])
  const crumbs = [
    { name: lang === 'he' ? 'בית' : 'Home', path: '/' },
    { name: c.nav, path: '/match/' },
  ]

  function choose(key: Key, id: string) {
    if (!started.current) {
      started.current = true
      track('match_start')
    }
    const next = { ...answers, [key]: id }
    setAnswers(next)
    setStep(step + 1)
    if (step + 1 >= QUESTIONS.length) {
      const r = match(next)
      track('match_complete', { ...next, results: r.list.length, relaxed: r.relaxed.join(',') })
    }
  }

  const message = result
    ? `${c.summary}: ` +
      QUESTIONS.map((q) => `${q[lang]} ${label(q, answers[q.key], lang)}`).join('; ') +
      (result.relaxed.length ? ` (${c.relaxed}${result.relaxed.map((k) => c.filters[k]).join(', ')})` : '')
    : ''

  const question = QUESTIONS[step]

  return (
    <>
      <Seo
        title={c.title}
        description={c.description}
        path="/match/"
        jsonLd={[
          {
            '@type': 'WebPage',
            name: c.h1,
            description: c.description,
            url: absoluteUrl(localePath('/match/', lang)),
            inLanguage: lang,
            isPartOf: { '@id': websiteId() },
          },
          breadcrumbJsonLd(crumbs, lang),
        ]}
      />
      <article className="prose">
        <Breadcrumbs items={crumbs} />
        <h1>{c.h1}</h1>
        <p className="lede">{c.intro}</p>
      </article>
      <section className="band match" aria-live="polite">
        {question ? (
          <fieldset className="match__q" key={question.key}>
            <progress className="match__bar" max={QUESTIONS.length} value={step} aria-label={c.step(step + 1, QUESTIONS.length)} />
            <p className="kicker">{c.step(step + 1, QUESTIONS.length)}</p>
            <legend>
              <h2>{question[lang]}</h2>
            </legend>
            <div className="match__options">
              {question.options.map((opt) => (
                <button key={opt.id} type="button" className="site-cta" onClick={() => choose(question.key, opt.id)}>
                  {opt[lang]}
                </button>
              ))}
            </div>
            {step > 0 ? (
              <button type="button" className="text-button" onClick={() => setStep(step - 1)}>
                {c.back}
              </button>
            ) : null}
          </fieldset>
        ) : result ? (
          <>
            <progress className="match__bar" max={QUESTIONS.length} value={QUESTIONS.length} aria-label={c.resultsTitle} />
            <h2>{c.resultsTitle}</h2>
            {result.relaxed.length ? <p className="lede">{c.relaxed + result.relaxed.map((k) => c.filters[k]).join(', ')}.</p> : null}
            {result.list.length === 0 ? <p>{c.none}</p> : null}
            <div className="center-list">
              {result.list.map((center) => (
                <CenterCard key={center.id} center={center} selected={false} onHover={() => {}} heading="h3" />
              ))}
            </div>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setAnswers({})
                setStep(0)
                started.current = false
              }}
            >
              {c.restart}
            </button>
            <h2>{c.formTitle}</h2>
            <LeadForm
              key={message}
              service="phone"
              defaultMessage={message}
              onSent={() => track('match_inquiry_submit', { ...answers })}
            />
          </>
        ) : null}
      </section>
    </>
  )
}
