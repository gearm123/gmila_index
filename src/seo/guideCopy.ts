import type { Lang } from '../i18n/copy.ts'

export const guideCopy: Record<Lang, { kicker: string; title: string; lede: string; nav: string }> = {
  he: {
    kicker: 'לפי מה שמחפשים',
    title: 'סוגי טיפול, ערים ושאלות',
    lede: 'מידע על גמילה מאלכוהול, מסמים ומהימורים, על סוגי טיפול ועל מסגרות לפי עיר. ייעוץ ללא עלות יכול לעזור לבחור.',
    nav: 'מדריכים',
  },
  en: {
    kicker: 'By the search',
    title: 'Treatment types, cities, and questions',
    lede: 'Information on alcohol, drug, and gambling rehab, types of treatment, and programs by city. A free consultation can help you choose.',
    nav: 'Guides',
  },
}
