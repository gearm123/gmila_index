import { useMemo, useRef, useState } from 'react'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import CenterCard from '../components/CenterCard.tsx'
import LeadForm from '../components/LeadForm.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { localePath } from '../lib/locale.ts'
import { QUESTIONS, label, match, track, type Answers, type Key } from '../lib/matchQuiz.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { websiteId } from '../seo/organization.ts'
import { absoluteUrl } from '../seo/site.ts'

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
              attachQuiz={false}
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
