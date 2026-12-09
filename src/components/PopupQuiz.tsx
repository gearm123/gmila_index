import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext.tsx'
import { QUESTIONS, match, saveQuiz, track, type Answers, type Key, type StoredQuiz } from '../lib/matchQuiz.ts'

/** Compact version of the /match/ quiz, using the same questions and matching logic. */
export default function PopupQuiz({ onDone, onExit }: { onDone: (quiz: StoredQuiz) => void; onExit: () => void }) {
  const { lang } = useLanguage()
  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const q = QUESTIONS[step]
  const he = lang === 'he'

  function choose(key: Key, id: string) {
    const next = { ...answers, [key]: id }
    setAnswers(next)
    if (step + 1 >= QUESTIONS.length) {
      const quiz = saveQuiz(next, lang, match(next).list.length)
      track('popup_quiz_complete')
      onDone(quiz)
    } else setStep(step + 1)
  }

  return (
    <fieldset className="match__q popup-quiz" key={q.key}>
      <progress className="match__bar" max={QUESTIONS.length} value={step} aria-label={`${step + 1}/${QUESTIONS.length}`} />
      <p className="kicker">{he ? `שאלה ${step + 1} מתוך ${QUESTIONS.length}` : `Question ${step + 1} of ${QUESTIONS.length}`}</p>
      <legend>
        <h3>{q[lang]}</h3>
      </legend>
      <div className="match__options">
        {q.options.map((opt) => (
          <button key={opt.id} type="button" className="site-cta" onClick={() => choose(q.key, opt.id)}>
            {opt[lang]}
          </button>
        ))}
      </div>
      <button type="button" className="text-button" onClick={() => (step > 0 ? setStep(step - 1) : onExit())}>
        {he ? 'חזרה' : 'Back'}
      </button>
    </fieldset>
  )
}
