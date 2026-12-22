/** GMILA's official number. Digits only, with country code. */
export const WHATSAPP_NUMBER = '972505961826'

const [, prefix, middle, last] = WHATSAPP_NUMBER.match(/^972(\d{2})(\d{3})(\d{4})$/)!

export const WHATSAPP_DISPLAY = {
  he: `0${prefix}-${middle}-${last}`,
  en: `+972-${prefix}-${middle}-${last}`,
}

const message = {
  he: 'שלום, הגעתי מאתר GMILA ואשמח לייעוץ',
  en: 'Hi, I found you on the GMILA website and would like advice',
}

const about = { he: 'בנוגע ל', en: 'about ' }

/** `subject` is the center or therapist named on the current page. */
export function whatsappUrl(lang: 'he' | 'en', subject?: string): string {
  const text = subject ? `${message[lang]} ${about[lang]}${subject}` : message[lang]
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export const CONTACT_PHONE = '050-596-1826'
export const CONTACT_PHONE_HREF = `tel:+${WHATSAPP_NUMBER}`
export const CONTACT_EMAIL = 'gmilarehab@gmail.com'
