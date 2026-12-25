import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import Link from '../components/LocaleLink.tsx'
import LeadForm from '../components/LeadForm.tsx'
import SafeImage from '../components/SafeImage.tsx'
import Seo from '../components/Seo.tsx'
import { whatsappUrl } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { HERO_PHOTO, homeCenters, TILES } from '../lib/homeContent.ts'
import { pushLeadEvent } from '../lib/leadEvents.ts'
import { localePath } from '../lib/locale.ts'
import { centerPath } from '../lib/paths.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'

const text = {
  he: {
    support: 'אתם לא לבד – נעזור לכם או לאדם הקרוב אליכם למצוא את המסגרת המתאימה.',
    cta: 'ייעוץ חינם – חזרו אליי',
    whatsapp: 'וואטסאפ',
    quiz: 'לא בטוחים? שאלון התאמה קצר',
    searchTitle: 'חיפוש לפי עיר או שם',
    searchPlaceholder: 'עיר או שם המרכז',
    searchButton: 'חיפוש',
    stepsTitle: 'איך זה עובד',
    steps: ['משאירים פרטים', 'שיחה עם מומחה', 'התאמה וסיור'],
    tilesTitle: 'במה צריך עזרה?',
    centersTitle: 'מרכזי גמילה',
    allCenters: 'לכל המרכזים',
    guidesTitle: 'מדריכים',
    callbackTitle: 'נחזור אליכם',
    guides: [
      ['/guides/rehab-costs/', 'עלות', 'כמה עולה גמילה'],
      ['/guides/free-rehab/', 'גמילה בחינם', 'איך מקבלים טיפול ללא תשלום'],
      ['/guides/help-a-family-member/', 'עזרה לבן משפחה', 'איך לתמוך באדם קרוב'],
    ],
  },
  en: {
    support: 'You are not alone: we will help you, or someone close to you, find the right program.',
    cta: 'Free consultation – call me back',
    whatsapp: 'WhatsApp',
    quiz: 'Not sure? Take the short matching quiz',
    searchTitle: 'Search by city or name',
    searchPlaceholder: 'City or center name',
    searchButton: 'Search',
    stepsTitle: 'How it works',
    steps: ['Leave your details', 'Talk with a specialist', 'Matching and a tour'],
    tilesTitle: 'What do you need help with?',
    centersTitle: 'Rehab centers',
    allCenters: 'All centers',
    guidesTitle: 'Guides',
    callbackTitle: 'We will call you back',
    guides: [
      ['/guides/rehab-costs/', 'Costs', 'What rehab costs'],
      ['/guides/free-rehab/', 'Free rehab', 'How to get treatment at no charge'],
      ['/guides/help-a-family-member/', 'Helping a family member', 'How to support someone close'],
    ],
  },
}

export default function HomePage() {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const s = text[lang]

  function onSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = String(new FormData(event.currentTarget).get('q') ?? '').trim()
    navigate(localePath('/centers/', lang), { state: value ? { q: value } : null })
  }

  return (
    <div className="home">
      <Seo
        title={metaTitle(t.hero.title, '', lang === 'he' ? 'אשפוזיות, מרפאות ומרכזי יום' : 'detox, clinics, and care')}
        description={metaDescription(
          lang === 'he' ? 'מדריך מרכזי גמילה בישראל: אשפוזיות, קהילות טיפוליות, מרפאות ומטפלים בהתמכרויות – לפי אזור, סוג טיפול ומימון.' : 'Guide to addiction rehab centers in Israel: inpatient detox, therapeutic communities, clinics and therapists – by region, treatment type and funding.',
        )}
        path="/"
        jsonLd={breadcrumbJsonLd([{ name: t.nav.home, path: '/' }], lang)}
      />

      <section className="home-hero">
        <SafeImage src={HERO_PHOTO} alt="" priority />
        <div className="home-hero__content">
          <h1>{t.hero.title}</h1>
          <p>{s.support}</p>
          <div className="home-hero__actions">
            <a className="home-btn home-btn--primary" href="#callback">
              {s.cta}
            </a>
            <a
              className="home-btn home-btn--secondary"
              href={whatsappUrl(lang)}
              target="_blank"
              rel="noopener"
              onClick={() => pushLeadEvent('whatsapp_click')}
            >
              {s.whatsapp}
            </a>
          </div>
          <Link className="home-hero__quiz" to="/match/">
            {s.quiz}
          </Link>
        </div>
      </section>

      <section className="band" aria-labelledby="home-search-title">
        <h2 id="home-search-title">{s.searchTitle}</h2>
        <form className="hero__search" role="search" onSubmit={onSearch}>
          <label className="visually-hidden" htmlFor="home-search">
            {s.searchTitle}
          </label>
          <input id="home-search" name="q" placeholder={s.searchPlaceholder} enterKeyHint="search" />
          <button className="site-cta site-cta--solid" type="submit">
            {s.searchButton}
          </button>
        </form>
      </section>

      <section className="band" aria-labelledby="home-steps">
        <h2 id="home-steps">{s.stepsTitle}</h2>
        <ol className="home-steps">
          {s.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="band" aria-labelledby="home-tiles">
        <h2 id="home-tiles">{s.tilesTitle}</h2>
        <div className="home-tiles">
          {TILES.map((tile) => (
            <Link key={tile.to} className="home-tile" to={tile.to}>
              <SafeImage src={tile.photo} alt="" />
              <strong>{tile[lang]}</strong>
            </Link>
          ))}
        </div>
      </section>

      <section className="band" aria-labelledby="home-centers">
        <h2 id="home-centers">{s.centersTitle}</h2>
        <div className="home-cards">
          {homeCenters().map((center) => (
            <Link key={center.id} className="home-card" to={centerPath(center)}>
              <SafeImage src={center.images[0]} alt={center.name[lang]} />
              <h3>{center.name[lang]}</h3>
              <p>{center.city[lang]}</p>
            </Link>
          ))}
        </div>
        <Link className="site-cta" to="/centers/">
          {s.allCenters}
        </Link>
      </section>

      <section className="band" aria-labelledby="home-guides">
        <h2 id="home-guides">{s.guidesTitle}</h2>
        <div className="home-cards">
          {s.guides.map(([to, title, line]) => (
            <Link key={to} className="home-card home-card--text" to={to}>
              <h3>{title}</h3>
              <p>{line}</p>
            </Link>
          ))}
        </div>
      </section>

      {lang === 'he' ? (
        <aside className="band">
          <p>
            <strong>רוצים לעזור למחקר של אוניברסיטת אריאל?</strong> מחפשים מחלימים מהתמכרות לשאלון אנונימי.{' '}
            <Link className="text-button" to="/research/">
              לפרטים ולשאלון
            </Link>
          </p>
        </aside>
      ) : null}

      <section className="band home-callback" id="callback" aria-labelledby="home-callback-title">
        <h2 id="home-callback-title">{s.callbackTitle}</h2>
        <LeadForm />
      </section>
    </div>
  )
}
