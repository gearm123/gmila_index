import { centerDescription } from '../seo/centerDescription.ts'
import CenterProfileSections from '../components/CenterProfileSections.tsx'
import { referral } from '../lib/referral.ts'
import { lazy, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Link from '../components/LocaleLink.tsx'
import PromotedLabel from '../components/PromotedLabel.tsx'
import { breadcrumbJsonLd, type Crumb } from '../seo/breadcrumbs.ts'
import CenterCard from '../components/CenterCard.tsx'
import CentersMap from '../components/CentersMap.tsx'
import { ProviderArticleSection } from '../components/ProviderArticles.tsx'
import ReviewList from '../components/ReviewList.tsx'
import LeadForm from '../components/LeadForm.tsx'
const MissingPage = lazy(() => import('./MissingPage.tsx'))
import RatingStars from '../components/RatingStars.tsx'
import ListingActions from '../components/ListingActions.tsx'
import OfficialVideo from '../components/OfficialVideo.tsx'
import SafeImage from '../components/SafeImage.tsx'
import Seo from '../components/Seo.tsx'
import { centerCompareEntry } from '../lib/compareEntry.ts'
import { trackConversion } from '../lib/conversions.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import {
  getCenterByPath,
  googleDirectionsUrl,
  googlePlaceUrl,
  telHref,
  whatsappHref,
} from '../lib/centers.ts'
import { centerCountryId, countryName } from '../lib/places.ts'
import { cityRegion } from '../lib/regions.ts'
import { cityTopic, topicBySlug, topicPath } from '../seo/topics.ts'
import { centerPath, cityPathSlug } from '../lib/paths.ts'

import { centerIsFilled } from '../seo/filled.ts'
import { centerFaqJsonLd, centerProviderJsonLd } from '../seo/provider.ts'
import { relatedCenters } from '../seo/links.ts'
import { isPromoted, withPromotedSimilar } from '../lib/promotion.ts'
import type { Center } from '../types/center.ts'

export default function CenterDetailPage() {
  const { city, center: centerSlug } = useParams()
  const center = getCenterByPath(city, centerSlug)
  if (!center) return <MissingPage />
  return <CenterProfile key={center.id} center={center} />
}

function CenterProfile({ center }: { center: Center }) {
  const { lang, t } = useLanguage()
  const [photo, setPhoto] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  const name = center.name[lang]
  const listing = { id: center.id, type: 'center' as const, name }
  const path = centerPath(center)
  const city = cityTopic(cityPathSlug(center.cityId))
  const regionId = cityRegion(center.cityId)
  const tagPages = [
    city,
    regionId ? topicBySlug(regionId, 'region') : undefined,
    ...(['alcohol', 'drugs', 'gambling', 'dual', 'women', 'religious', 'youth'] as const)
      .filter((tag) => center.focus.includes(tag))
      .map((tag) => topicBySlug(tag, 'focus')),
  ].filter((topic) => topic != null)
  const related = withPromotedSimilar(center, relatedCenters(center))
  const crumbs: Crumb[] = [
    { name: t.nav.home, path: '/' },
    { name: t.crumbs.rehab, path: '/centers/' },
  ]
  if (city?.place) crumbs.push({ name: city.place[lang], path: topicPath(city) })
  crumbs.push({ name, path })
  const message = `${t.whatsappText} ${name}`
  const facts = [
    [t.detail.address, center.address[lang]],
    [t.detail.hours, center.hours[lang]],
    [t.detail.languages, center.languages[lang]],
    [t.detail.ages, center.ages[lang]],
    [t.detail.supervision, center.supervision[lang]],
    [t.detail.care, center.care.map((item) => t.care[item]).join(', ')],
    [t.detail.focus, center.focus.map((item) => t.focus[item]).join(', ')],
  ]

  function step(delta: number) {
    setPhoto((current) => (current + delta + center.images.length) % center.images.length)
  }

  return (
    <article className="detail">
      <Seo
        title={lang === 'he' ? `${name} – מרכז גמילה ב${center.city.he} | כתובת, טלפון וביקורות | GMILA` : `${name} – Rehab Center in ${center.city.en} | Address, Phone & Reviews | GMILA`}
        description={centerDescription(name, center.city[lang], center.summary[lang], lang)}
        path={path}
        index={centerIsFilled(center)}
        image={center.images[0]}
        jsonLd={[centerProviderJsonLd(center, lang, path), breadcrumbJsonLd(crumbs, lang), ...(center.faq?.length ? [centerFaqJsonLd(center.faq, lang)] : [])]}
      />
      <Breadcrumbs items={crumbs} />
      <header className="page-intro">
        <p className="kicker">
          {center.city[lang]} · {countryName(centerCountryId(center), lang)} · {center.region[lang]}
        </p>
        {isPromoted(center) ? <PromotedLabel /> : null}
        <h1 data-wa-subject>{name}</h1>
        {center.altNames?.length ? (
          <p className="source-note">
            {lang === 'he' ? 'ידוע גם בשם' : 'Also known as'}: {center.altNames.join(', ')}
          </p>
        ) : null}
        {center.featured ? <span className="badge">{lang === 'he' ? 'מרכז מומלץ' : 'Featured center'}</span> : null}
        {center.googleRating != null ? (
          <RatingStars
            rating={center.googleRating}
            count={center.googleReviewCount ?? undefined}
            label={t.detail.rating}
            reviewsLabel={t.detail.reviews}
          />
        ) : (
          <p className="source-note">{t.detail.noRating}</p>
        )}
        {center.sample ? <p className="inquiry__note">{t.detail.sampleNote}</p> : null}
      </header>

      <div className="detail__gallery">
        <button type="button" className="frame detail__photo" onClick={() => setLightbox(true)}>
          <SafeImage src={center.images[photo]} alt={`${name} ${photo + 1}`} priority />
        </button>
        <div className="detail__thumbs" aria-label={t.detail.gallery}>
          {center.images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              className={index === photo ? 'is-selected' : undefined}
              onClick={() => setPhoto(index)}
            >
              <SafeImage src={image} alt="" />
            </button>
          ))}
        </div>
      </div>
      {center.video ? <OfficialVideo url={center.video} caption={t.detail.video} /> : null}

      <div className="detail__grid">
        <div>
          <h2>{t.detail.about}</h2>
          <p className="lede">{center.summary[lang]}</p>
          <p>{center.description[lang]}</p>
          {center.pricing ? (
            <>
              <h2>{t.detail.pricing}</h2>
              <p>{center.pricing[lang]}</p>
            </>
          ) : null}
          {center.branches.length > 0 ? (
            <>
              <h2>{t.detail.branches}</h2>
              <ul className="branch-list">
                {center.branches.map((branch) => (
                  <li key={`${branch.name.en}-${branch.phone}`}>
                    <h3>{branch.name[lang]}</h3>
                    <p>{branch.detail[lang]}</p>
                    {branch.phone ? (
                      <a
                        {...referral('phone', telHref(branch.phone), listing, () => trackConversion('call', listing))}
                      >
                        {branch.phone}
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <ReviewList center={center} />
          <ProviderArticleSection kind="center" id={center.id} />
          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="source-note">
            {t.detail.source}:{' '}
            {center.sourceUrl ? (
              <a href={center.sourceUrl} target="_blank" rel="noreferrer">
                {center.source[lang]}
              </a>
            ) : (
              center.source[lang]
            )}
          </p>
          <CenterProfileSections center={center} />
          {tagPages.length > 0 ? (
            <nav aria-label={lang === 'he' ? 'עמודים קשורים' : 'Related pages'}>
              <div className="area-grid">
                {tagPages.map((topic) => (
                  <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
                    <strong>{topic.h1[lang]}</strong>
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}
        </div>
        <aside className="detail__contact">
          {center.phone ? (
            <p className="detail__phone">
              <a
                {...referral('phone', telHref(center.phone), listing, () => trackConversion('call', listing))}
              >
                {center.phone}
              </a>
            </p>
          ) : null}
          <div className="detail__actions">
            <ListingActions entry={centerCompareEntry(center)} contactTo="#inquiry" />
            <a className="site-cta" href="#tour">
              {t.card.bookTour}
            </a>
            {center.whatsapp ? (
              <a className="site-cta" {...referral('whatsapp', whatsappHref(center, message), listing)} target="_blank" rel="noreferrer">
                {t.card.whatsapp}
              </a>
            ) : null}
            {center.email ? (
              <a className="site-cta" {...referral('email', `mailto:${center.email}`, listing)}>
                {t.card.email}
              </a>
            ) : null}
            {center.website ? (
              <a className="site-cta" {...referral('website', center.website, listing)} target="_blank" rel={isPromoted(center) ? 'sponsored noopener' : 'noreferrer'}>
                {t.card.website}
              </a>
            ) : null}
            <a className="site-cta" {...referral('maps', googlePlaceUrl(center), listing)} target="_blank" rel="noreferrer">
              {t.detail.google}
            </a>
            <a className="site-cta" {...referral('maps', googleDirectionsUrl(center), listing)} target="_blank" rel="noreferrer">
              {t.detail.directions}
            </a>
          </div>
          {center.social.length > 0 ? (
            <div className="social-row">
              {center.social.map((link) => (
                <a key={link.url} className="site-cta" href={link.url} target="_blank" rel="noreferrer">
                  {t.social[link.network]}
                </a>
              ))}
            </div>
          ) : null}
          <section className="inquiry" id="inquiry">
            <h2>{t.form.centerTitle}</h2>
            <LeadForm subject={{ id: center.id, name }} onSent={() => trackConversion('contact', listing, 'submit')} />
          </section>
          <section className="inquiry" id="tour">
            <h2>{t.form.tourTitle}</h2>
            <LeadForm service="tour" subject={{ id: center.id, name }} />
          </section>
        </aside>
      </div>

      <CentersMap
        centers={[center]}
        highlightedId={center.id}
        selectedId={null}
        onSelect={() => undefined}
        onClear={() => undefined}
      />

      {related.length > 0 || city?.place ? (
        <section className="band">
          <div className="section-head">
            <h2>{t.detail.related}</h2>
            <p>{t.detail.relatedNote}</p>
          </div>
          <div className="feature-list">
            {related.map((item) => (
              <CenterCard key={item.id} heading="h3" center={item} promoted={!isPromoted(center) && item === related[0] && isPromoted(item) && item.promotion?.tier === 'spotlight'} selected={false} onHover={() => undefined} />
            ))}
          </div>
          {city?.place ? (
            <div className="area-grid">
              <Link className="area-card" to={topicPath(city)}>
                <h3>{city.h1[lang]}</h3>
              </Link>
            </div>
          ) : null}
        </section>
      ) : null}

      <div className="mobile-actions">
        <ListingActions entry={centerCompareEntry(center)} contactTo="#inquiry" />
        <a className="site-cta" href="#tour">
          {t.card.bookTour}
        </a>
        {center.whatsapp ? (
          <a className="site-cta" {...referral('whatsapp', whatsappHref(center, message), listing)} target="_blank" rel="noreferrer">
            {t.card.whatsapp}
          </a>
        ) : null}
        <a className="site-cta" {...referral('maps', googleDirectionsUrl(center), listing)} target="_blank" rel="noreferrer">
          {t.detail.directions}
        </a>
      </div>

      {lightbox ? (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t.detail.gallery}>
          <button type="button" className="lightbox__close" onClick={() => setLightbox(false)}>
            {t.map.close}
          </button>
          <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => step(-1)} aria-label="previous">
            ‹
          </button>
          <SafeImage src={center.images[photo]} alt={`${name} ${photo + 1}`} />
          <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => step(1)} aria-label="next">
            ›
          </button>
        </div>
      ) : null}
    </article>
  )
}
