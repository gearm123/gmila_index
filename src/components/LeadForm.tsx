import { useId, useState, type FormEvent } from 'react'
import { useLanguage } from '../context/LanguageContext.tsx'
import { clearQuiz, readQuiz } from '../lib/matchQuiz.ts'
import { sendLead } from '../lib/leads.ts'
import { pushLeadEvent } from '../lib/leadEvents.ts'
import { usePageSubject } from '../lib/pageSubject.ts'
import { localePath } from '../lib/locale.ts'
import { WHATSAPP_DISPLAY } from '../config/whatsapp.ts'

export type LeadService = 'phone' | 'meeting' | 'tour' | 'other'

export type LeadFormProps = {
  service?: LeadService
  /** Center or therapist the lead is about. */
  subject?: { id: string; name: string }
  onSent?: () => void
  /** Prefilled text for the message field. */
  defaultMessage?: string
  /** Attach quiz answers kept in sessionStorage (default true). */
  attachQuiz?: boolean
  /** Adds a checkbox that turns the request into a tour request. */
  tourOption?: boolean
}

const text = {
  he: {
    name: 'שם',
    phone: 'טלפון',
    email: 'אימייל (לא חובה)',
    service: 'איך נוכל לעזור?',
    services: {
      phone: 'ייעוץ טלפוני ללא עלות עם מומחה להתמכרויות',
      meeting: 'פגישת ייעוץ פנים אל פנים ללא עלות',
      tour: 'סיור מודרך במרכזים נבחרים',
      other: 'אחר',
    },
    who: 'עבור מי הפנייה?',
    myself: 'עבורי',
    family: 'עבור בן או בת משפחה',
    message: 'הודעה קצרה (לא חובה)',
    consent: 'אני מסכים/ה שתיצרו איתי קשר; ראו את',
    privacy: 'מדיניות הפרטיות',
    submit: 'חזרו אליי',
    tour: 'אשמח לתאם גם סיור במרכז',
    more: 'פרטים נוספים',
    sending: 'שולח...',
    nameError: 'נא למלא שם.',
    phoneError: 'נא למלא מספר טלפון תקין.',
    emailError: 'כתובת האימייל אינה תקינה.',
    consentError: 'נא לאשר שניתן ליצור איתך קשר.',
    sendError: `השליחה נכשלה. התקשרו או שלחו וואטסאפ: \u2066${WHATSAPP_DISPLAY.he}\u2069`,
    thanks: 'תודה, הפנייה נשלחה. ניצור איתך קשר.',
    quizNote: 'התשובות נשלחות אלינו רק יחד עם הפנייה ומשמשות להתאמת ההמלצה.',
  },
  en: {
    name: 'Name',
    phone: 'Phone',
    email: 'Email (optional)',
    service: 'How can we help?',
    services: {
      phone: 'Free phone consultation with an addiction specialist',
      meeting: 'Free face-to-face consultation',
      tour: 'Guided tour of selected centers',
      other: 'Other',
    },
    who: 'Who is it for?',
    myself: 'Myself',
    family: 'A family member',
    message: 'Short message (optional)',
    consent: 'I agree to be contacted; see the',
    privacy: 'privacy policy',
    submit: 'Call me back',
    tour: 'I would also like to tour the center',
    more: 'More details',
    sending: 'Sending...',
    nameError: 'Please enter your name.',
    phoneError: 'Please enter a valid phone number.',
    emailError: 'The email address is not valid.',
    consentError: 'Please agree to be contacted.',
    sendError: `Sending failed. Call or WhatsApp us: ${WHATSAPP_DISPLAY.en}`,
    thanks: 'Thank you, your request was sent. We will contact you.',
    quizNote: 'Your answers are sent to us only together with your inquiry and are used to tailor the recommendation.',
  },
}

export default function LeadForm({ service = 'phone', subject, onSent, defaultMessage, attachQuiz = true, tourOption = false }: LeadFormProps) {
  const { lang } = useLanguage()
  const s = text[lang]
  const errorId = useId()
  const pageSubject = usePageSubject()
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [error, setError] = useState('')

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const value = (key: string) => String(data.get(key) ?? '').trim()
    const fail = (key: string, message: string) => {
      setError(message)
      const field = form.querySelector<HTMLElement>(`[name="${key}"]`)
      const details = field?.closest('details')
      if (details) details.open = true
      field?.focus()
    }
    if (value('name').length < 2) return fail('name', s.nameError)
    if (value('phone').replace(/\D/g, '').length < 9) return fail('phone', s.phoneError)
    if (value('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email'))) return fail('email', s.emailError)
    if (!data.has('consent')) return fail('consent', s.consentError)

    setError('')
    setStatus('sending')
    const quiz = attachQuiz ? readQuiz() : null
    const ok = await sendLead(
      {
        service: s.services[data.has('tour') ? 'tour' : (value('service') as LeadService)],
        name: value('name'),
        phone: value('phone'),
        email: value('email'),
        who: value('who') === 'family' ? s.family : s.myself,
        message: quiz ? `${value('message')}\n\n${quiz.text}`.trim() : value('message'),
        centerName: subject?.name ?? '',
        centerId: subject?.id ?? '',
      },
      value('bot-field'),
    )
    if (!ok) {
      setStatus('idle')
      setError(s.sendError)
      return
    }
    pushLeadEvent('lead_submit', subject?.name ?? pageSubject)
    if (quiz) clearQuiz()
    setStatus('done')
    onSent?.()
  }

  return (
    <>
      {status === 'done' ? (
        <p className="form-success" role="status">
          {s.thanks}
        </p>
      ) : (
        <form className="inquiry" onSubmit={onSubmit} noValidate aria-describedby={error ? errorId : undefined}>
          <div className="hp" aria-hidden="true">
            <input name="bot-field" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="field">
            <span>{s.name}</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>{s.phone}</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
          </label>
          {tourOption ? (
            <div className="method-row">
              <label>
                <input type="checkbox" name="tour" />
                <span>{s.tour}</span>
              </label>
            </div>
          ) : null}
          <details>
            <summary>{s.more}</summary>
            <div className="inquiry">
              <label className="field">
                <span>{s.email}</span>
                <input name="email" type="email" autoComplete="email" />
              </label>
              <label className="field">
                <span>{s.service}</span>
                <select name="service" defaultValue={service}>
                  {Object.entries(s.services).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="field">
                <legend>{s.who}</legend>
                <div className="method-row">
                  <label>
                    <input type="radio" name="who" value="myself" defaultChecked />
                    {s.myself}
                  </label>
                  <label>
                    <input type="radio" name="who" value="family" />
                    {s.family}
                  </label>
                </div>
              </fieldset>
              <label className="field">
                <span>{s.message}</span>
                <textarea name="message" rows={defaultMessage ? 4 : 2} defaultValue={defaultMessage} />
              </label>
            </div>
          </details>
          <div className="method-row">
            <label>
              <input type="checkbox" name="consent" required />
              <span>
                {s.consent}{' '}
                <a href={localePath('/privacy/', lang)} target="_blank" rel="noopener">
                  {s.privacy}
                </a>
              </span>
            </label>
          </div>
          {error ? (
            <p className="form-error" id={errorId} role="alert">
              {error}
            </p>
          ) : null}
          <button className="site-cta site-cta--solid" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? s.sending : s.submit}
          </button>
          {attachQuiz && readQuiz() ? <p className="lead-emergency">{s.quizNote}</p> : null}
        </form>
      )}
    </>
  )
}
