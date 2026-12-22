import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { programGroup } from '../lib/centers.ts'
import { centerPath } from '../lib/paths.ts'
import { centerCountryId, countryName } from '../lib/places.ts'
import type { Center } from '../types/center.ts'
import PromotedLabel from './PromotedLabel.tsx'
import RatingStars from './RatingStars.tsx'
import SafeImage from './SafeImage.tsx'

type CenterCardProps = {
  center: Center
  selected: boolean
  onHover: (id: string | null) => void
  /** h3 when the card sits under a section heading. h2 when the card is the section. */
  heading?: 'h2' | 'h3'
  /** True only in a paid placement. */
  promoted?: boolean
  /** A line specific to the list the card is shown in. */
  note?: string
}

/** Compact card. The whole card is one link to the center page. */
export default function CenterCard({ center, selected, onHover, heading = 'h2', promoted = false, note }: CenterCardProps) {
  const { lang, t } = useLanguage()
  const name = center.name[lang]
  const type = t.program[programGroup(center)].title
  const Title = heading

  return (
    <article
      id={`center-${center.id}`}
      className={`center-card card-compact${promoted ? ' center-card--promoted' : ''}${selected ? ' is-selected' : ''}`}
      onMouseEnter={() => onHover(center.id)}
      onMouseLeave={() => onHover(null)}
    >
      <Link to={centerPath(center)} className="card-compact__link">
        <span className="center-card__media">
          <span className="frame">
            <SafeImage src={center.images[0]} label={type} alt={lang === 'he' ? `${name} – מרכז גמילה ב${center.city.he}` : `${name} – rehab center in ${center.city.en}`} />
          </span>
          <span className="center-card__badges">
            {center.featured ? <span className="badge">{lang === 'he' ? 'מרכז מומלץ' : 'Featured center'}</span> : null}
            {center.sample ? <span className="badge badge--sample">{t.card.sample}</span> : null}
            {center.publicFunding ? <span className="badge">{t.card.funded}</span> : null}
          </span>
        </span>
        <div className="card-compact__body">
          {promoted ? <PromotedLabel /> : null}
          <p className="kicker">
            {center.city[lang]} · {countryName(centerCountryId(center), lang)} · {type}
          </p>
          <Title>{name}</Title>
          {center.googleRating != null ? (
            <RatingStars
              rating={center.googleRating}
              count={center.googleReviewCount ?? undefined}
              label={t.detail.rating}
              reviewsLabel={t.detail.reviews}
            />
          ) : null}
          {note ? <p><strong>{note}</strong></p> : null}
          <p className="card-compact__summary">{center.summary[lang]}</p>
          <span className="site-cta site-cta--solid">{lang === 'he' ? 'לפרטים ותיאום' : 'Details and booking'}</span>
        </div>
      </Link>
    </article>
  )
}
