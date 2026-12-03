import type { Lang } from '../i18n/copy.ts'

/** The day the guide text was published in this directory. Change the modified date when a guide is revised. */
export const GUIDE_PUBLISHED = '2026-11-23'
export const GUIDE_MODIFIED = '2026-11-23'

export function publishedDateLabel(iso: string, lang: Lang): string {
  const [year, month, day] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat(lang === 'he' ? 'he-IL' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))
}

export const articleCopy: Record<
  Lang,
  {
    nav: string
    kicker: string
    title: string
    lede: string
    empty: string
    onSite: string
    published: string
    updated: string
    byline: string
    guideBy: string
    guidePublished: string
    guideUpdated: string
  }
> = {
  he: {
    nav: 'מאמרים',
    kicker: 'לקריאה נוספת',
    title: 'מאמרים',
    lede: 'מאמרים של מרכזים ומטפלים על התמכרות וטיפול.',
    empty: 'לכרטיס הזה אין מאמר פומבי ברשימה.',
    onSite: 'למאמר באתר שלהם',
    published: 'פורסם',
    updated: 'עודכן',
    byline: 'חתימה בעמוד',
    guideBy: 'מאת GMILA.',
    guidePublished: 'פורסם',
    guideUpdated: 'עודכן',
  },
  en: {
    nav: 'Articles',
    kicker: 'Further reading',
    title: 'Articles',
    lede: 'Articles by centers and therapists on addiction and treatment.',
    empty: 'This card has no public article in the list.',
    onSite: 'Read it on their site',
    published: 'Published',
    updated: 'Updated',
    byline: 'Signed on the page',
    guideBy: 'By GMILA.',
    guidePublished: 'Published',
    guideUpdated: 'Updated',
  },
}
