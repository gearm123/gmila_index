import { lazy, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Link from '../components/LocaleLink.tsx'
import PromotedLabel from '../components/PromotedLabel.tsx'
import { isPromoted } from '../lib/promotion.ts'
import { breadcrumbJsonLd, pagedCrumbs } from '../seo/breadcrumbs.ts'
import { providerItemList, providerPageUrl } from '../seo/provider.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { localePath } from '../lib/locale.ts'
import ListingActions from '../components/ListingActions.tsx'
import SafeImage from '../components/SafeImage.tsx'
import InitialsAvatar from '../components/InitialsAvatar.tsx'
import ListingPages from '../components/ListingPages.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { therapists } from '../data/therapists.ts'
import { topicPath, topicsInGroup } from '../seo/topics.ts'
import { therapistCompareEntry } from '../lib/compareEntry.ts'
import { listingPagePath, pageCount, pagedText, pagedTitle, parseListingPage, slicePage } from '../lib/pagination.ts'
import { therapistPath } from '../lib/paths.ts'
const MissingPage = lazy(() => import('./MissingPage.tsx'))

export default function TherapistsPage() {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const { page: pageParam } = useParams()
  const requested = parseListingPage(pageParam)
  const [q, setQ] = useState('')
  const query = q.trim().toLowerCase()
  const pages = pageCount(therapists.length)
  const page = requested ?? 1
  const narrowed = query.length > 0
  const list = useMemo(
    () =>
      therapists.filter((person) => {
        if (!query) return true
        const blob = [person.name.he, person.name.en, person.city.he, person.city.en, person.focus.he, person.focus.en]
          .join(' ')
          .toLowerCase()
        return blob.includes(query)
      }),
    [query],
  )
  useEffect(() => {
    if (pageParam === '1') navigate(localePath('/therapists/', lang), { replace: true })
  }, [pageParam, navigate, lang])
  if (requested == null || (!narrowed && requested > pages)) return <MissingPage />
  const visible = narrowed ? list : slicePage(therapists, page)
  const path = listingPagePath('/therapists/', narrowed ? 1 : page)
  const crumbs = pagedCrumbs(
    [
      { name: t.nav.home, path: '/' },
      { name: t.nav.therapists, path: '/therapists/' },
    ],
    narrowed ? 1 : page,
    t.pager.page,
    path,
  )

  return (
    <>
      <Seo
        title={pagedTitle(
          metaTitle(t.therapists.title, lang === 'he' ? 'בישראל' : 'in Israel', lang === 'he' ? 'לפי עיר ותחום' : 'by city and area'),
          narrowed ? 1 : page,
          t.pager.page,
        )}
        description={pagedText(
          metaDescription(t.therapists.lede),
          narrowed ? 1 : page,
          t.pager.page,
        )}
        path={path}
        index={query.length === 0 && (narrowed || page === 1)}
        jsonLd={[
          breadcrumbJsonLd(crumbs, lang),
          narrowed
            ? null
            : providerItemList(
                t.therapists.title,
                visible.map((person) => ({
                  name: person.name[lang],
                  url: providerPageUrl(therapistPath(person.slug), lang),
                })),
              ),
        ].filter((node) => node != null)}
      />
      <Breadcrumbs items={crumbs} />
      <section className="page-intro">
        <p className="kicker">{t.therapists.kicker}</p>
        <h1>{pagedText(t.therapists.title, narrowed ? 1 : page, t.pager.page)}</h1>
        {narrowed || page === 1 ? <p className="lede">{t.therapists.lede}</p> : null}
        <label className="field field--search">
          <span>{t.filters.search}</span>
          <input value={q} onChange={(event) => setQ(event.target.value)} placeholder={t.therapists.search} />
        </label>
        <p className="filters__count">
          {list.length === 1 ? t.therapists.countOne : `${list.length} ${t.therapists.count}`}
        </p>
      </section>
      <ListingPages
        base="/therapists/"
        page={page}
        pages={narrowed ? 1 : pages}
        label={t.pager.nav}
        prev={t.pager.prev}
        next={t.pager.next}
      />
      <div className="feature-list">
        {visible.map((person) => (
          <article key={person.id} className="center-card">
            {person.image ? (
              <Link to={therapistPath(person.slug)} className="center-card__media">
                <span className="frame">
                  <SafeImage src={person.image} alt={person.name[lang]} />
                </span>
              </Link>
            ) : null}
            <div className="center-card__body">
              {!person.image && person.initialsAvatar ? <InitialsAvatar name={person.name[lang]} /> : null}
              {isPromoted(person) ? <PromotedLabel /> : null}
              <p className="kicker">{person.city[lang]}</p>
              <h2>
                <Link to={therapistPath(person.slug)}>{person.name[lang]}</Link>
              </h2>
              <p className="center-card__summary">{person.credential[lang]}</p>
              {person.summary[lang] ? <p>{person.summary[lang]}</p> : null}
              {person.pricing?.[lang] ? <p className="center-card__quote">{person.pricing[lang]}</p> : null}
              {person.focus[lang] ? <p className="center-card__rating-note">{person.focus[lang]}</p> : null}
              <div className="center-card__actions">
                <ListingActions
                  entry={therapistCompareEntry(person)}
                  contactTo={`${therapistPath(person.slug)}#inquiry`}
                />
                <Link className="site-cta" to={therapistPath(person.slug)}>
                  {t.card.details}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
      {list.length === 0 ? (
        <section className="empty">
          <h2>{t.filters.emptyTitle}</h2>
          <p>{t.filters.emptyText}</p>
        </section>
      ) : null}
      <section className="band">
        <div className="section-head">
          <h2>{lang === 'he' ? 'מטפלים לפי תחום ושיטה' : 'Therapists by area and method'}</h2>
        </div>
        <div className="area-grid">
          {topicsInGroup('therapy').map((topic) => (
            <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
              <strong>{topic.h1[lang]}</strong>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
