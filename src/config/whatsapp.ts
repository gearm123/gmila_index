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

export function whatsappUrl(lang: 'he' | 'en'): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message[lang])}`
}

export const CONTACT_PHONE = '03-000-0000'
export const CONTACT_EMAIL = 'gmilarehab@gmail.com'
