import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Link from '../components/LocaleLink.tsx'
import { localePath } from '../lib/locale.ts'
import CenterCard from '../components/CenterCard.tsx'
import CentersMap from '../components/CentersMap.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { centers } from '../data/centers.ts'
import { therapists } from '../data/therapists.ts'
import { averageRating, centersByArea, filterCenters } from '../lib/centers.ts'
import { rankCenters } from '../lib/ranking.ts'
import { homePromoted } from '../lib/promotion.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { articleCopy } from '../seo/articleCopy.ts'
import { centersForTopic, guideCopy, guideGroups, topicPath, topicsInGroup } from '../seo/topics.ts'
import { AREA_IDS, type AreaId } from '../types/center.ts'
import { areaName, centerAreaId } from '../lib/places.ts'
import { serviceCards } from '../seo/services.ts'

const POPULAR = [
  ['/rehab/north/', 'גמילה בצפון', 'Rehab in the north'],
  ['/rehab/center/', 'גמילה במרכז', 'Rehab in the center'],
  ['/rehab/south/', 'גמילה בדרום', 'Rehab in the south'],
  ['/rehab/alcohol/', 'גמילה מאלכוהול', 'Alcohol rehab'],
  ['/rehab/detox/', 'אשפוזית', 'Detox'],
  ['/rehab/luxury/', 'גמילה פרטית', 'Private rehab'],
  ['/rehab/free-alcohol/', 'גמילה מאלכוהול בחינם', 'Free alcohol rehab'],
  ['/rehab/free-drugs/', 'גמילה מסמים בחינם', 'Free drug rehab'],
  ['/guides/free-rehab/', 'איך מקבלים גמילה בחינם', 'How to get free rehab'],
  ['/rehab/gambling/', 'גמילה מהימורים', 'Gambling rehab'],
  ['/rehab/dual/', 'תחלואה כפולה', 'Dual diagnosis'],
  ['/rehab/religious/', 'גמילה לציבור הדתי', 'Religious rehab'],
  ['/rehab/women/', 'גמילה לנשים', 'Rehab for women'],
  ['/rehab/english-speaking/', 'גמילה עם טיפול באנגלית', 'Rehab for English speakers'],
  ['/rehab/arabic-speaking/', 'גמילה עם טיפול בערבית', 'Rehab in Arabic'],
  ['/guides/lgbtq/', 'גמילה ולהט״ב', 'Rehab and LGBTQ'],
  ['/guides/rehab-costs/', 'כמה עולה גמילה', 'Rehab costs'],
  ['/guides/screens-gaming/', 'התמכרות למסכים ולמשחקים', 'Screen and gaming addiction'],
  ['/support-groups/', 'קבוצות תמיכה AA, NA ו-GA', 'AA, NA and GA support groups'],
] as const

export default function HomePage() {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [mapArea, setMapArea] = useState<AreaId>('israel')
  const featured = useMemo(
    () => rankCenters(filterCenters(centers, { q: '', cityId: '', care: '', focus: '', minRating: 0, sort: 'rating' }, lang)).slice(0, 3),
    [lang],
  )
  const promoted = homePromoted()
  const cityCount = new Set(centers.map((center) => center.cityId)).size
  const mapCenters = centersByArea(mapArea)
  const ratedCount = centers.filter((center) => center.googleRating != null).length

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    navigate(localePath('/centers/', lang), { state: value ? { q: value } : null })
  }

  return (
    <>
      <Seo
        title={metaTitle(t.hero.title, '', lang === 'he' ? 'אשפוזיות, מרפאות ומרכזי יום' : 'detox, clinics, and care')}
        description={metaDescription(
          lang === 'he' ? 'מדריך מרכזי גמילה בישראל: אשפוזיות, קהילות טיפוליות, מרפאות ומטפלים בהתמכרויות – לפי אזור, סוג טיפול ומימון.' : 'Guide to addiction rehab centers in Israel: inpatient detox, therapeutic communities, clinics and therapists – by region, treatment type and funding.',
        )}
        path="/"
        jsonLd={breadcrumbJsonLd([{ name: t.nav.home, path: '/' }], lang)}
      />
      <section className="hero">
        <p className="kicker">{t.hero.kicker}</p>
        <h1>{t.hero.title}</h1>
        <p className="hero__script">{t.hero.script}</p>
        <p className="lede">{t.hero.lede}</p>
        <form className="hero__search" onSubmit={onSearch}>
          <label className="visually-hidden" htmlFor="home-search">
            {t.hero.search}
          </label>
          <input id="home-search" name="q" placeholder={t.hero.search} />
          <button className="site-cta site-cta--solid" type="submit">
            {t.hero.searchButton}
          </button>
        </form>
        <div className="hero__actions">
          <Link className="site-cta site-cta--solid" to="/centers/">
            {t.hero.all}
          </Link>
          <Link className="site-cta site-cta--solid" to="/match/">
            {lang === 'he' ? 'שאלון התאמה – 2 דקות' : 'Matching quiz – 2 minutes'}
          </Link>
          <Link className="site-cta" to="/map/">
            {t.hero.map}
          </Link>
        </div>
      </section>

      <nav className="services" aria-label={lang === 'he' ? 'ייעוץ וסיורים' : 'Consultations and tours'}>
        {serviceCards[lang].map((card) => (
          <Link className="service service-link" to={`/contact/#service-${card.key}`} key={card.key}>
            {card.title}
          </Link>
        ))}
      </nav>

      <section className="stats" aria-label={t.stats.centers}>
        <div>
          <strong>{centers.length}</strong>
          <span>{t.stats.centers}</span>
        </div>
        <div>
          <strong>{cityCount}</strong>
          <span>{t.stats.cities}</span>
        </div>
        <div>
          <strong>{therapists.length}</strong>
          <span>{t.stats.therapists}</span>
        </div>
        <div>
          <strong>{ratedCount ? averageRating(centers).toFixed(1) : '—'}</strong>
          <span>{t.stats.rating}</span>
        </div>
      </section>

      {AREA_IDS.length > 1 ? (
      <section className="band">
        <div className="section-head">
          <p className="kicker">{t.areasKicker}</p>
          <h2>{t.areasTitle}</h2>
        </div>
        <div className="area-grid">
          {AREA_IDS.map((areaId) => (
            <Link key={areaId} className="area-card" to="/centers/">
              <strong>{areaName(areaId, lang)}</strong>
              <span>{centersByArea(areaId).length}</span>
            </Link>
          ))}
        </div>
      </section>
      ) : null}

      {promoted.length > 0 ? (
        <section className="band" aria-labelledby="home-promoted">
          <div className="section-head">
            <h2 id="home-promoted">{lang === 'he' ? 'מרכזים מקודמים' : 'Promoted centers'}</h2>
          </div>
          <div className="feature-list">
            {promoted.map((center) => (
              <CenterCard key={center.id} heading="h3" center={center} promoted selected={false} onHover={() => undefined} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="band">
        <div className="section-head">
          <p className="kicker">{t.featured.kicker}</p>
          <h2>{t.featured.title}</h2>
        </div>
        <div className="feature-list">
          {featured.map((center) => (
            <CenterCard
              key={center.id}
              heading="h3"
              center={center}
              selected={selectedId === center.id}
              onHover={() => undefined}
              onShowOnMap={(id) => {
                const match = centers.find((center) => center.id === id)
                if (match) setMapArea(centerAreaId(match))
                setSelectedId(id)
                document.getElementById('home-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
              }}
            />
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="home-guides">
        <div className="section-head">
          <p className="kicker">{guideCopy[lang].kicker}</p>
          <h2 id="home-guides">{guideCopy[lang].title}</h2>
          <p className="lede">{guideCopy[lang].lede}</p>
        </div>
        {guideGroups.map((group) => {
          const all = topicsInGroup(group.id).filter((topic) => topic.slug !== 'what-we-cover')
          const topics =
            group.id === 'city' ? [...all].sort((a, b) => centersForTopic(b).length - centersForTopic(a).length).slice(0, 15) : all
          if (topics.length === 0) return null
          return (
            <div key={group.id} className="guide-block">
              <h3>{group.label[lang]}</h3>
              <div className="area-grid">
                {topics.map((topic) => (
                  <Link key={topic.slug} className="area-card" to={topicPath(topic)}>
                    <strong>{topic.h1[lang]}</strong>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
        <Link className="site-cta" to="/guides/">
          {guideCopy[lang].nav}
        </Link>{' '}
        <Link className="site-cta" to="/articles/">
          {articleCopy[lang].nav}
        </Link>
      </section>

      <nav className="band" aria-labelledby="home-popular">
        <div className="section-head">
          <h2 id="home-popular">{lang === 'he' ? 'חיפושים נפוצים' : 'Popular searches'}</h2>
        </div>
        <div className="area-grid">
          {POPULAR.map(([to, he, en]) => (
            <Link key={to} className="area-card" to={to}>
              <strong>{lang === 'he' ? he : en}</strong>
            </Link>
          ))}
        </div>
      </nav>

      <section className="band" id="home-map">
        <div className="section-head">
          <p className="kicker">{t.mapBand.kicker}</p>
          <h2>{t.mapBand.title}</h2>
          <p className="lede">{t.mapBand.lede}</p>
        </div>
        {AREA_IDS.length > 1 ? (
        <div className="area-chips" role="group" aria-label={t.areasTitle}>
          {AREA_IDS.map((areaId) => (
            <button key={areaId} type="button" aria-pressed={mapArea === areaId} onClick={() => setMapArea(areaId)}>
              {areaName(areaId, lang)}
            </button>
          ))}
        </div>
        ) : null}
        <CentersMap
          centers={mapCenters}
          highlightedId={selectedId}
          selectedId={selectedId}
          onSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
          onClear={() => setSelectedId(null)}
        />
        <Link className="site-cta" to="/map/">
          {t.mapBand.open}
        </Link>
      </section>

      <section className="points">
        {t.points.map((point) => (
          <article key={point.title}>
            <h2>{point.title}</h2>
            <p>{point.text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
