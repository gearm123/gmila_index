import { WHATSAPP_DISPLAY, whatsappUrl } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { pushLeadEvent } from '../lib/leadEvents.ts'
import { usePageSubject } from '../lib/pageSubject.ts'

export default function WhatsAppText() {
  const { lang } = useLanguage()
  const subject = usePageSubject()

  return (
    <a href={whatsappUrl(lang, subject)} target="_blank" rel="noopener" onClick={() => pushLeadEvent('whatsapp_click', subject)}>
      {lang === 'he' ? 'וואטסאפ' : 'WhatsApp'}: <bdi dir="ltr">{WHATSAPP_DISPLAY[lang]}</bdi>
    </a>
  )
}
