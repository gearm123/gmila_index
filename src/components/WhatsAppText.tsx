import { WHATSAPP_DISPLAY, whatsappUrl } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { trackWhatsAppClick } from '../lib/whatsappClick.ts'

export default function WhatsAppText() {
  const { lang } = useLanguage()

  return (
    <a href={whatsappUrl(lang)} target="_blank" rel="noopener" onClick={trackWhatsAppClick}>
      {lang === 'he' ? 'וואטסאפ' : 'WhatsApp'}: <bdi dir="ltr">{WHATSAPP_DISPLAY[lang]}</bdi>
    </a>
  )
}
