import { whatsappUrl } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { pushLeadEvent } from '../lib/leadEvents.ts'
import { usePageSubject } from '../lib/pageSubject.ts'

const labels = { he: 'שליחת הודעה בוואטסאפ', en: 'Message us on WhatsApp' }

export default function WhatsAppButton() {
  const { lang } = useLanguage()
  const subject = usePageSubject()

  return (
    <a
      className="whatsapp-float"
      href={whatsappUrl(lang, subject)}
      target="_blank"
      rel="noopener"
      aria-label={labels[lang]}
      title={labels[lang]}
      onClick={() => pushLeadEvent('whatsapp_click', subject)}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
          d="M3 21l1.6-4.8A9 9 0 1 1 7.8 19.4Z"
        />
        <path
          fill="currentColor"
          d="M9.2 7.6c.3 0 .6 0 .8.5l.8 1.9-.7 1c.8 1.6 2 2.8 3.7 3.600l.9-1 2 .9c0 1.200-.9 2.100-2.100 2.100-3.200 0-7-3.800-7-6.600 0-1.300.8-2.400 1.600-2.400Z"
        />
      </svg>
    </a>
  )
}
