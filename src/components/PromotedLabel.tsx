import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'

export default function PromotedLabel() {
  const { lang } = useLanguage()
  const note = lang === 'he' ? 'חלק מהרישומים בתשלום. זה אינו משפיע על ההמלצות שלנו.' : 'Some listings are paid. This does not affect our recommendations.'
  return (
    <Link className="promoted-label" to="/about/#promoted" title={note}>
      {lang === 'he' ? 'ממומן' : 'Sponsored'}
    </Link>
  )
}
