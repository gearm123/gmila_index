import type { Lang } from '../i18n/copy.ts'

/** Seo clips at 150 characters, so the whole line has to fit inside that. */
const MAX = 150

export function centerDescription(name: string, city: string, summary: string, lang: Lang, rated: boolean): string {
  const head = lang === 'he' ? `${name} ב${city}: ` : `${name} in ${city}: `
  const tail = lang === 'he' ? `. כתובת${rated ? ', סוגי טיפול וביקורות גוגל' : ' וסוגי טיפול'}.` : `. Address${rated ? ', treatment types and Google reviews' : ' and treatment types'}.`
  const text = summary.replace(/\s+/g, ' ').trim()
  const room = Math.max(0, MAX - head.length - tail.length)
  const fits = text.length <= room ? text : text.slice(0, Math.max(0, text.slice(0, room + 1).lastIndexOf(' ')))
  const short = fits.replace(/[\s.,;:–-]+$/u, '').replace(/\s+(and|or|the|a|an|of|for|in|with|to|עם|של|או)$/iu, '')
  return short ? `${head}${short}${tail}` : `${head.replace(/: $/, '')}${tail}`
}

const TITLE_MAX = 65

/** Rating when the card has one; the long Hebrew tail drops to fit about 65 characters. */
export function centerTitle(name: string, rating: number | null, lang: Lang): string {
  const score = rating != null ? rating.toFixed(1) : ''
  const options =
    lang === 'he'
      ? score
        ? [`${name} – דירוג ${score}, מימון והשוואה | GMILA`]
        : [`${name} – מימון והשוואה למסגרות דומות | GMILA`, `${name} – מימון והשוואה | GMILA`]
      : [`${name} – ${score ? `Rating ${score}, ` : ''}Funding & Comparison | GMILA`]
  return options.find((title) => title.length <= TITLE_MAX) ?? options[options.length - 1]
}
