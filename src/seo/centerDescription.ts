import type { Lang } from '../i18n/copy.ts'

/** Seo clips at 150 characters, so the whole line has to fit inside that. */
const MAX = 150

export function centerDescription(name: string, city: string, summary: string, lang: Lang): string {
  const head = lang === 'he' ? `${name} ב${city}: ` : `${name} in ${city}: `
  const tail = lang === 'he' ? '. כתובת, טלפון, סוגי טיפול וביקורות גוגל.' : '. Address, phone, treatment types and Google reviews.'
  const text = summary.replace(/\s+/g, ' ').trim()
  const room = Math.max(0, MAX - head.length - tail.length)
  const fits = text.length <= room ? text : text.slice(0, Math.max(0, text.slice(0, room + 1).lastIndexOf(' ')))
  const short = fits.replace(/[\s.,;:–-]+$/u, '').replace(/\s+(and|or|the|a|an|of|for|in|with|to|עם|של|או)$/iu, '')
  return short ? `${head}${short}${tail}` : `${head.replace(/: $/, '')}${tail}`
}
