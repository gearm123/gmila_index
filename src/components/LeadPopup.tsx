import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import PopupQuiz from './PopupQuiz.tsx'
import LeadForm from './LeadForm.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { clearQuiz, readQuiz, track, type StoredQuiz } from '../lib/matchQuiz.ts'
import { contentPath } from '../lib/locale.ts'

const DELAY_MS = 20_000
const MAX_DISMISSALS = 2
const SENT_KEY = 'gmila-lead-sent'

function wasSent() {
  try {
    return Boolean(window.localStorage.getItem(SENT_KEY))
  } catch {
    return false
  }
}

function markSent() {
  try {
    window.localStorage.setItem(SENT_KEY, '1')
  } catch {
    // Storage is blocked; the popup still works.
  }
}

export default function LeadPopup() {
  const { lang } = useLanguage()
  const { pathname } = useLocation()
  const blocked = /^\/(contact|privacy|research)(\/|$)/.test(contentPath(pathname))
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'form' | 'quiz'>('form')
  const [quiz, setQuiz] = useState<StoredQuiz | null>(() => readQuiz())
  const dialogRef = useRef<HTMLDialogElement>(null)
  // Held in memory only, so a reload starts the cycle again.
  const dueRef = useRef(0)
  const dismissalsRef = useRef(0)
  const sentRef = useRef(false)

  useEffect(() => {
    dueRef.current ||= Date.now() + DELAY_MS
    if (blocked || open || dismissalsRef.current >= MAX_DISMISSALS) return undefined
    const timer = window.setTimeout(() => {
      if (!sentRef.current && !wasSent()) setOpen(true)
    }, Math.max(0, dueRef.current - Date.now()))
    return () => window.clearTimeout(timer)
  }, [blocked, open, pathname])

  const visible = open && !blocked

  useEffect(() => {
    if (!visible) return undefined
    const dialog = dialogRef.current
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    dialog?.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [visible])

  if (!visible) return null

  function dismiss() {
    dismissalsRef.current += 1
    dueRef.current = Date.now() + DELAY_MS
    setOpen(false)
  }

  const title = lang === 'he' ? 'צריכים עזרה בבחירה?' : 'Need help choosing?'

  return (
    <dialog
      ref={dialogRef}
      className="lead-popup"
      aria-labelledby="lead-popup-title"
      onCancel={(event) => {
        event.preventDefault()
        dismiss()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss()
      }}
    >
      <div className="lead-popup__body">
        <div className="lead-popup__head">
          <h2 id="lead-popup-title">{title}</h2>
          <button type="button" className="site-cta" onClick={dismiss} aria-label={lang === 'he' ? 'סגירה' : 'Close'}>
            ✕
          </button>
        </div>
        {mode === 'quiz' ? (
          <PopupQuiz
            onExit={() => setMode('form')}
            onDone={(q) => {
              setQuiz(q)
              setMode('form')
            }}
          />
        ) : (
          <>
            {quiz ? (
              <div className="popup-quiz__result" aria-live="polite">
                <p>
                  <strong>
                    {lang === 'he'
                      ? `מצאנו ${quiz.count} מסגרות שמתאימות לכם – השאירו פרטים ויועץ יחזור אליכם עם ההמלצות`
                      : `We found ${quiz.count} options that suit you – leave your details and an advisor will get back to you with recommendations`}
                  </strong>
                </p>
                <ul>
                  {quiz.lines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ) : (
              <button
                type="button"
                className="site-cta"
                onClick={() => {
                  track('popup_quiz_start')
                  setMode('quiz')
                }}
              >
                {lang === 'he'
                  ? '6 שאלות קצרות ונמליץ לכם על מסגרות מתאימות'
                  : '6 quick questions and we\'ll recommend suitable options'}
              </button>
            )}
            <LeadForm
              onSent={() => {
                track('popup_lead_submit')
                clearQuiz()
                sentRef.current = true
                markSent()
              }}
            />
          </>
        )}
      </div>
    </dialog>
  )
}
