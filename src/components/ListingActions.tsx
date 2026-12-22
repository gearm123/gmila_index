import Link from './LocaleLink.tsx'
import { useCompare, type CompareEntry } from '../context/CompareContext.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { trackConversion } from '../lib/conversions.ts'

type ListingActionsProps = {
  entry: CompareEntry
  /** A path on this site, or a #hash on this page. */
  contactTo?: string
}

export default function ListingActions({ entry, contactTo }: ListingActionsProps) {
  const { lang, t } = useLanguage()
  const compare = useCompare()
  const selected = compare.has(entry.kind, entry.id)
  const listing = { id: entry.id, type: entry.kind, name: entry.name[lang] }
  const contactClass = 'site-cta site-cta--solid'
  const onContact = () => trackConversion('contact', listing)

  return (
    <>
      {contactTo === undefined ? null : contactTo.startsWith('/') ? (
        <Link className={contactClass} to={contactTo} onClick={onContact}>
          {t.card.contactGmila}
        </Link>
      ) : (
        <a className={contactClass} href={contactTo} onClick={onContact}>
          {t.card.contactGmila}
        </a>
      )}
      <button
        type="button"
        className="site-cta"
        aria-pressed={selected}
        onClick={() => {
          if (compare.toggle(entry)) trackConversion('compare', listing)
        }}
      >
        {selected ? t.card.compared : t.card.compare}
      </button>
    </>
  )
}
