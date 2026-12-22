import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext.tsx'
import { therapists } from '../data/therapists.ts'
import { getCenterByPath } from './centers.ts'
import { contentPath } from './locale.ts'

/** Name of the center or therapist whose page is open, if any. */
export function usePageSubject(): string | undefined {
  const { lang } = useLanguage()
  const { pathname } = useLocation()
  const [section, first, second] = contentPath(pathname).split('/').filter(Boolean)
  if (section === 'rehab') return getCenterByPath(first, second)?.name[lang]
  if (section === 'therapists') return therapists.find((person) => person.slug === first)?.name[lang]
  return undefined
}
