import { useLanguage } from '../context/LanguageContext.tsx'
import type { Crumb } from '../seo/breadcrumbs.ts'
import Link from './LocaleLink.tsx'

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useLanguage()
  if (items.length < 2) return null
  return (
    <nav aria-label={t.crumbs.nav}>
      <ol className="crumbs">
        {items.map((item, index) => (
          <li key={`${item.path}-${item.name}`}>
            <Link to={item.path} {...(index === items.length - 1 ? { 'aria-current': 'page' as const } : {})}>
              <span>{item.name}</span>
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
