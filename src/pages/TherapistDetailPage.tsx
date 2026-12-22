import { isPromoted } from '../lib/promotion.ts'
import PromotedLabel from '../components/PromotedLabel.tsx'
import { Fragment, lazy } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import { ProviderArticleSection } from '../components/ProviderArticles.tsx'
import LeadForm from '../components/LeadForm.tsx'
import ListingActions from '../components/ListingActions.tsx'
import OfficialVideo from '../components/OfficialVideo.tsx'
import SafeImage from '../components/SafeImage.tsx'
import InitialsAvatar from '../components/InitialsAvatar.tsx'
import Seo from '../components/Seo.tsx'
import { therapistCompareEntry } from '../lib/compareEntry.ts'
import { trackConversion } from '../lib/conversions.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { therapists } from '../data/therapists.ts'
import { therapistPath } from '../lib/paths.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { therapistIsFilled } from '../seo/filled.ts'
import { therapistProviderJsonLd } from '../seo/provider.ts'

const MissingPage = lazy(() => import('./MissingPage.tsx'))

export default function TherapistDetailPage() {
  const { slug } = useParams()
  const { lang, t } = useLanguage()
  const person = therapists.find((item) => item.slug === slug)

  if (!person) return <MissingPage />
  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.therapists, path: '/therapists/' },
    { name: person.name[lang], path: therapistPath(person.slug) },
  ]

  return (
    <>
      <Seo
        title={metaTitle(
          person.name[lang],
          lang === 'he' ? `ב${person.city[lang]}` : `in ${person.city[lang]}`,
          lang === 'he' ? 'מטפל בהתמכרויות, מידע ופנייה' : 'addiction therapist, info',
        )}
        description={metaDescription(
          `${person.name[lang]} ${lang === 'he' ? 'ב' : 'in '}${person.city[lang]}. ${person.summary[lang]}`,
          lang === 'he'
            ? 'לפנייה: השאירו פרטים ל-GMILA.'
            : 'To get in touch, leave your details with GMILA.',
        )}
        path={therapistPath(person.slug)}
        index={therapistIsFilled(person)}
        jsonLd={[therapistProviderJsonLd(person, lang, therapistPath(person.slug)), breadcrumbJsonLd(crumbs, lang)]}
      />
      <article className="prose">
        <Breadcrumbs items={crumbs} />
        <p className="kicker">{person.city[lang]}</p>
        {person.image ? (
          <p className="therapist-portrait">
            <SafeImage src={person.image} alt={person.name[lang]} priority />
          </p>
        ) : person.initialsAvatar ? (
          <InitialsAvatar name={person.name[lang]} />
        ) : null}
        {isPromoted(person) ? <PromotedLabel /> : null}
        <h1 data-wa-subject>{person.name[lang]}</h1>
        <p>{person.credential[lang]}</p>
        {person.summary[lang] ? <p className="lede">{person.summary[lang]}</p> : null}
        {person.description[lang] ? <p>{person.description[lang]}</p> : null}
        {person.video ? <OfficialVideo url={person.video} caption={t.detail.video} /> : null}
        {(
          [
            [t.therapists.focus, person.focus[lang]],
            [t.detail.pricing, person.pricing?.[lang]],
            [t.detail.hours, person.hours[lang]],
            [t.detail.address, person.address[lang]],
            [t.detail.languages, person.spokenLanguages?.[lang]],
            [lang === 'he' ? 'טיפול מקוון' : 'Online sessions', person.online ? (lang === 'he' ? 'כן' : 'Yes') : ''],
          ] as const
        ).map(([heading, value]) =>
          value ? (
            <Fragment key={heading}>
              <h2>{heading}</h2>
              <p>{value}</p>
            </Fragment>
          ) : null,
        )}
        <ProviderArticleSection kind="therapist" id={person.id} />
        <div className="center-card__actions">
          <ListingActions entry={therapistCompareEntry(person)} contactTo="#inquiry" />
        </div>
        <section className="inquiry" id="inquiry">
          <h2>{person.initialsAvatar && lang === 'en' ? 'Request a call back' : t.form.centerTitle}</h2>
          <LeadForm
            key={person.id}
            subject={{ id: person.id, name: person.name[lang] }}
            defaultMessage={`${t.whatsappText} ${person.name[lang]}`}
            onSent={() => trackConversion('contact', { id: person.id, type: 'therapist', name: person.name[lang] }, 'submit')}
          />
        </section>
        {person.source[lang] ? (
          <p>
            <span>{t.detail.source}: </span>
            {person.source[lang]}
          </p>
        ) : null}
      </article>
    </>
  )
}
