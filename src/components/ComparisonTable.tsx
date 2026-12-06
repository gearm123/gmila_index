import type { Center } from '../types/center.ts'
import Link from './LocaleLink.tsx'
import { programGroup } from '../lib/centers.ts'
import { centerPath } from '../lib/paths.ts'
import { useLanguage } from '../context/LanguageContext.tsx'

const POPULATIONS = ['youth', 'women', 'men', 'religious', 'family'] as const

/** Compact comparison from existing card data. An unknown value says so. */
export default function ComparisonTable({ centers }: { centers: Center[] }) {
  const { lang, t } = useLanguage()
  const rows = centers.slice(0, 15)
  if (rows.length === 0) return null
  const unknown = lang === 'he' ? 'לא ידוע' : 'Unknown'
  const funding = (center: Center) =>
    center.publicFunding ? (lang === 'he' ? 'ציבורי' : 'Public') : center.pricing ? (lang === 'he' ? 'פרטי' : 'Private') : unknown
  const populations = (center: Center) => {
    const list = POPULATIONS.filter((tag) => center.focus.includes(tag)).map((tag) => t.focus[tag])
    return list.length > 0 ? list.join(', ') : unknown
  }
  const head =
    lang === 'he'
      ? ['שם', 'עיר', 'סוג מסגרת', 'מימון', 'אוכלוסיות']
      : ['Name', 'City', 'Framework', 'Funding', 'Populations']
  return (
    <section className="band" aria-label={lang === 'he' ? 'השוואה מהירה' : 'Quick comparison'}>
      <h2>{lang === 'he' ? 'השוואה מהירה' : 'Quick comparison'}</h2>
      <div className="comparison-scroll">
        <table className="comparison-table">
          <thead>
            <tr>
              {head.map((label) => (
                <th key={label} scope="col">{label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((center) => (
              <tr key={center.id}>
                <th scope="row"><Link to={centerPath(center)}>{center.name[lang]}</Link></th>
                <td>{center.city[lang] || unknown}</td>
                <td>{t.program[programGroup(center)].title}</td>
                <td>{funding(center)}</td>
                <td>{populations(center)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
