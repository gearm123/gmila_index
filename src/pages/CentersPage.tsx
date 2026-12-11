import { lazy, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { localePath } from '../lib/locale.ts'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import CenterCard from '../components/CenterCard.tsx'
import Link from '../components/LocaleLink.tsx'
import { guideGroups, topicBySlug, topicPath, topicsInGroup } from '../seo/topics.ts'
import { breadcrumbJsonLd, pagedCrumbs } from '../seo/breadcrumbs.ts'
import { providerItemList, providerPageUrl } from '../seo/provider.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import FaqList from '../components/FaqList.tsx'
import { categoryCopy } from '../seo/categoryCopy.ts'
import { faqJsonLd } from '../seo/faqs.ts'
import CenterFilters from '../components/CenterFilters.tsx'
import CentersMap from '../components/CentersMap.tsx'
import ListingPages from '../components/ListingPages.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { centers } from '../data/centers.ts'
import {
  centersInScope,
  cityOptions,
  countryOptions,
  directoryOrder,
  featuredFirst,
  filterCenters,
  isCareType,
  isFocusArea,
  isProgramGroup,
  isSortKey,
  isViewMode,
  programGroup,
  type ViewMode,
} from '../lib/centers.ts'
import { listingPagePath, pageCount, pagedText, pagedTitle, parseListingPage, slicePage } from '../lib/pagination.ts'
import { centerPath } from '../lib/paths.ts'
import { isTopRated, rankCenters } from '../lib/ranking.ts'
import { directoryPromoted } from '../lib/promotion.ts'
import { PROGRAM_GROUPS } from '../types/center.ts'
import { isAreaId } from '../lib/places.ts'
import { useViewport } from '../lib/viewport.ts'
const MissingPage = lazy(() => import('./MissingPage.tsx'))

export default function CentersPage({ mode = 'catalog' }: { mode?: 'catalog' | 'map' }) {
  const { lang, t } = useLanguage()
  const location = useLocation()
  const navigate = useNavigate()
  const { page: pageParam } = useParams()
  const pageNumber = parseListingPage(pageParam)
  const sequence = useMemo(() => directoryOrder(centers), [])
  const pages = pageCount(sequence.length)
  const seeded =
    location.state && typeof location.state === 'object' && 'q' in location.state
      ? String((location.state as { q?: string }).q ?? '')
      : ''
  const [q, setQ] = useState(seeded)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const isNarrow = useViewport() === 'mobile'
  const pendingMapScroll = useRef(false)
  const [filters, setFilters] = useState({
    areaId: '',
    countryId: '',
    cityId: '',
    care: '',
    kind: '',
    focus: '',
    funded: '',
    religious: '',
    minRating: '',
    sort: 'rating',
    view: (mode === 'map' ? 'map' : 'split') as ViewMode,
  })
  // The prerendered file has no query, so the address is read only after the first render.
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    setQ(params.get('q') ?? seeded)
    setFilters((prev) => ({
      ...prev,
      cityId: params.get('city') ?? '',
      focus: params.get('type') ?? '',
      kind: params.get('program') ?? '',
      funded: params.get('funded') === '1' ? '1' : '',
      religious: params.get('religious') === '1' ? '1' : '',
      minRating: params.get('rating') ?? '',
      sort: params.get('sort') ?? 'rating',
    }))
  }, [location.search, seeded])

  function writeAddress(next: typeof filters, text: string) {
    const params = new URLSearchParams()
    const rows = [
      ['q', text],
      ['city', next.cityId],
      ['type', next.focus],
      ['program', next.kind],
      ['funded', next.funded],
      ['religious', next.religious],
      ['rating', next.minRating],
      ['sort', next.sort === 'rating' ? '' : next.sort],
    ]
    for (const [key, value] of rows) if (value) params.set(key, value)
    const query = params.toString()
    navigate({ pathname: location.pathname, search: query ? `?${query}` : '' }, { replace: true, preventScrollReset: true })
  }
  const areaId = isAreaId(filters.areaId) ? filters.areaId : ''
  const countryId = filters.countryId
  const cityId = filters.cityId
  const care = isCareType(filters.care) ? filters.care : ''
  const kind = isProgramGroup(filters.kind) ? filters.kind : ''
  const focus = isFocusArea(filters.focus) ? filters.focus : ''
  const funded = filters.funded === '1'
  const religious = filters.religious === '1'
  const minRating = filters.minRating === '4' || filters.minRating === '4.5' ? Number(filters.minRating) : 0
  const sort = isSortKey(filters.sort) ? filters.sort : 'rating'
  const requested: ViewMode = mode === 'map' ? 'map' : filters.view
  const view: ViewMode = isNarrow && requested === 'split' ? 'list' : requested

  const filtered = useMemo(
    () =>
      filterCenters(
        centers,
        {
          q,
          areaId,
          countryId,
          cityId,
          care,
          focus,
          minRating,
          sort,
        },
        lang,
      ),
    [q, areaId, countryId, cityId, care, focus, minRating, sort, lang],
  )
  const listed = useMemo(
    () =>
      (sort === 'rating' ? rankCenters(filtered) : featuredFirst(filtered)).filter(
        (center) =>
          (!kind || programGroup(center) === kind) &&
          (!funded || center.publicFunding) &&
          (!religious || center.focus.includes('religious')),
      ),
    [filtered, sort, kind, funded, religious],
  )

  useEffect(() => {
    if (view !== 'map') return
    const frame = window.requestAnimationFrame(() => {
      document.getElementById('directory-map')?.scrollIntoView({ block: 'start' })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [view])

  useEffect(() => {
    if (!pendingMapScroll.current || view === 'list') return
    pendingMapScroll.current = false
    document.getElementById('directory-map')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [selectedId, view])

  const areaScope = useMemo(() => centersInScope(areaId, ''), [areaId])
  const scope = useMemo(() => centersInScope(areaId, countryId), [areaId, countryId])
  const narrowed = Boolean(q || areaId || countryId || cityId || care || kind || focus || funded || religious || minRating || sort !== 'rating')
  const paging = mode === 'catalog' && !narrowed
  const page = pageNumber ?? 1
  const promoted = paging ? directoryPromoted() : []
  const visible = paging ? slicePage(sequence, page).filter((center) => !promoted.includes(center)) : listed
  const pinned = page === 1 ? promoted : []
  const leading = mode === 'catalog' && sort === 'rating' ? rankCenters(visible.filter((center) => isTopRated(center) || center.featured)) : []
  const grouped = visible.filter((center) => !leading.includes(center))
  const mapped = [...pinned, ...visible]

  useEffect(() => {
    if (mode === 'catalog' && pageParam === '1') navigate(localePath('/centers/', lang), { replace: true })
  }, [mode, pageParam, navigate, lang])

  if (mode === 'catalog' && (pageNumber == null || (!narrowed && pageNumber > pages))) return <MissingPage />

  const catalogPath = listingPagePath('/centers/', paging ? page : 1)
  const crumbs =
    mode === 'map'
      ? [
          { name: t.nav.home, path: '/' },
          { name: t.nav.map, path: '/map/' },
        ]
      : pagedCrumbs(
          [
            { name: t.nav.home, path: '/' },
            { name: t.crumbs.rehab, path: '/centers/' },
          ],
          paging ? page : 1,
          t.pager.page,
          catalogPath,
        )
  const copy = categoryCopy.centers
  const faqItems = mode === 'catalog' && page === 1 ? copy.faqs : []
  const pager = (
    <ListingPages
      base="/centers/"
      page={page}
      pages={paging ? pages : 1}
      label={t.pager.nav}
      prev={t.pager.prev}
      next={t.pager.next}
    />
  )

  // The address keeps a filtered view shareable. Its canonical stays /centers/.
  function setFilter(key: string, value: string) {
    const apply = (prev: typeof filters) => {
      if (key === 'area') return { ...prev, areaId: value, countryId: '', cityId: '' }
      if (key === 'country') return { ...prev, countryId: value, cityId: '' }
      if (key === 'city') return { ...prev, cityId: value }
      if (key === 'care') return { ...prev, care: value }
      if (key === 'kind') return { ...prev, kind: value }
      if (key === 'focus') return { ...prev, focus: value }
      if (key === 'funded') return { ...prev, funded: value }
      if (key === 'religious') return { ...prev, religious: value }
      if (key === 'rating') return { ...prev, minRating: value }
      if (key === 'sort') return { ...prev, sort: value }
      if (key === 'view' && isViewMode(value)) return { ...prev, view: value }
      return prev
    }
    const next = apply(filters)
    setFilters(next)
    if (key !== 'view') writeAddress(next, q)
  }

  function search(value: string) {
    setQ(value)
    writeAddress(filters, value)
  }

  function showOnMap(id: string) {
    setSelectedId(id)
    pendingMapScroll.current = true
    if (isNarrow) setFilter('view', 'map')
  }

  return (
    <div className="catalog">
      <Seo
        title={
          mode === 'map'
            ? metaTitle(lang === 'he' ? 'מפת המרכזים' : 'Map of the centers', lang === 'he' ? 'בישראל' : 'in Israel', lang === 'he' ? 'לפי אזור' : 'by area')
            : pagedTitle(copy.title[lang], paging ? page : 1, t.pager.page)
        }
        description={
          mode === 'map'
            ? metaDescription(lang === 'he' ? 'מפת מרכזי הגמילה בישראל.' : 'A map of rehab centers in Israel.', lang === 'he' ? 'ייעוץ ללא עלות יכול לעזור לבחור.' : 'A free consultation can help you choose.')
            : pagedText(copy.description[lang], paging ? page : 1, t.pager.page)
        }
        path={mode === 'map' ? '/map/' : catalogPath}
        index={mode === 'catalog' && q.trim().length === 0 && (!paging || page === 1)}
        jsonLd={[
          breadcrumbJsonLd(crumbs, lang),
          mode === 'catalog' && paging
            ? providerItemList(
                t.meta.centersH1,
                visible.map((center) => ({
                  name: center.name[lang],
                  url: providerPageUrl(centerPath(center), lang),
                })),
              )
            : null,
          faqItems.length > 0 ? faqJsonLd(faqItems, lang) : null,
        ].filter((node) => node != null)}
      />
      <Breadcrumbs items={crumbs} />
      <header className="page-intro">
        <p className="kicker">{t.nav.centers}</p>
        <p><Link className="site-cta site-cta--solid" to="/match/">{lang === 'he' ? 'לא בטוחים מה מתאים? שאלון התאמה ב-2 דקות' : 'Not sure what fits? 2-minute matching quiz'}</Link></p>
        <h1>{mode === 'map' ? (lang === 'he' ? 'מפת המרכזים בישראל' : 'Map of the centers in Israel') : pagedText(copy.h1[lang], paging ? page : 1, t.pager.page)}</h1>
        {mode === 'map' ? <p className="lede">{lang === 'he' ? 'מפת מרכזי הגמילה בישראל.' : 'A map of rehab centers in Israel.'}</p> : null}
        {mode === 'catalog' && page === 1 ? copy.intro.map((paragraph) => <p key={paragraph.he} className="lede">{paragraph[lang]}</p>) : null}
        {mode === 'catalog' && page === 1 ? <p><Link to="/data/">{lang === 'he' ? 'מרכזי הגמילה בישראל במספרים' : 'Rehab centers in Israel in numbers'}</Link></p> : null}
      </header>
      <CenterFilters
        q={q}
        onQ={search}
        areaId={areaId}
        countryId={countryId}
        cityId={cityId}
        kind={kind}
        focus={focus}
        funded={funded}
        religious={religious}
        minRating={minRating ? String(minRating) : ''}
        sort={sort}
        view={view}
        countries={countryOptions(areaScope, lang)}
        cities={cityOptions(lang, scope)}
        resultCount={listed.length}
        onChange={setFilter}
        onReset={() => {
          setQ('')
          const cleared = {
            areaId: '',
            countryId: '',
            cityId: '',
            care: '',
            kind: '',
            focus: '',
            funded: '',
            religious: '',
            minRating: '',
            sort: 'rating',
            view: (mode === 'map' ? 'map' : 'split') as ViewMode,
          }
          setFilters(cleared)
          writeAddress(cleared, '')
        }}
      />

      {mapped.length === 0 ? (
        <div className="empty">
          <h2>{t.filters.emptyTitle}</h2>
          <p>{t.filters.emptyText}</p>
        </div>
      ) : null}

      {pager}
      <div className={`directory directory--${view}`}>
        <div className="directory__list">
          {pinned.map((center) => (
            <CenterCard
              key={center.id}
              heading="h2"
              center={center}
              promoted
              selected={selectedId === center.id}
              onHover={setHoverId}
              onShowOnMap={showOnMap}
            />
          ))}
          {leading.map((center) => (
            <CenterCard
              key={center.id}
              heading="h2"
              center={center}
              selected={selectedId === center.id}
              onHover={setHoverId}
              onShowOnMap={showOnMap}
            />
          ))}
          {PROGRAM_GROUPS.filter((group) => !kind || group === kind).map((group) => {
            const items = grouped.filter((center) => programGroup(center) === group)
            if (items.length === 0) return null
            return (
              <section key={group} className="program-group" aria-labelledby={`program-${group}`}>
                <header className="program-group__head">
                  <h2 id={`program-${group}`}>
                    {t.program[group].title}
                    <span>{items.length}</span>
                  </h2>
                  <p>{t.program[group].text}</p>
                </header>
                {items.map((center) => (
                  <CenterCard
                    key={center.id}
                    heading="h3"
                    center={center}
                    selected={selectedId === center.id}
                    onHover={setHoverId}
                    onShowOnMap={showOnMap}
                  />
                ))}
              </section>
            )
          })}
        </div>
        {view === 'list' ? null : (
          <div className="directory__map" id="directory-map">
            <CentersMap
              centers={mapped}
              highlightedId={hoverId ?? selectedId}
              selectedId={selectedId}
              onSelect={(id) => {
                setSelectedId((current) => (current === id ? null : id))
                document.getElementById(`center-${id}`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
              }}
              onClear={() => setSelectedId(null)}
            />
          </div>
        )}
      </div>
      {pager}
      {mode === 'catalog' ? (
        <>
        <FaqList items={faqItems} />
        <section className="band" aria-labelledby="centers-regions">
          <div className="section-head">
            <h2 id="centers-regions">{lang === 'he' ? 'לפי אזור' : 'By region'}</h2>
          </div>
          <div className="area-grid">
            {topicsInGroup('region').map((topic) => (
              <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
                <strong>{topic.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
        <section className="band" aria-labelledby="centers-topics">
          <div className="section-head">
            <h2 id="centers-topics">{lang === 'he' ? 'לפי נושא' : 'By topic'}</h2>
          </div>
          <div className="area-grid">
            {[...topicsInGroup('landing').filter((topic) => !topic.slug.includes('/')), ...topicsInGroup('focus').filter((topic) => topic.slug === 'gambling'), ...(['english-speaking', 'arabic-speaking'] as const).map((slug) => topicBySlug(slug, 'rehab')), topicBySlug('lgbtq', 'question')].filter((topic, index, all) => topic != null && all.findIndex((other) => other?.slug === topic.slug) === index).map((topic) => topic!).map((topic) => (
              <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
                <strong>{topic.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
        <section className="band" aria-labelledby="centers-cities">
          <div className="section-head">
            <h2 id="centers-cities">{guideGroups.find((group) => group.id === 'city')?.label[lang]}</h2>
          </div>
          <div className="area-grid">
            {topicsInGroup('city').map((topic) => (
              <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
                <strong>{topic.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
        </>
      ) : null}
    </div>
  )
}
