import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Link from '../components/LocaleLink.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'

export default function AboutPage() {
  const { lang, t } = useLanguage()
  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about/' },
  ]

  return (
    <>
      <Seo
        title={metaTitle(t.about.title, lang === 'he' ? 'בישראל' : 'in Israel', lang === 'he' ? 'עזרה במציאת טיפול' : 'help finding care')}
        description={metaDescription(
          t.about.summary,
          lang === 'he' ? 'ייעוץ ללא עלות לבחירת מסגרת.' : 'A free consultation to help you choose.',
        )}
        path="/about/"
        jsonLd={breadcrumbJsonLd(crumbs, lang)}
      />
      <article className="prose">
        <Breadcrumbs items={crumbs} />
        <p className="kicker">{t.about.kicker}</p>
        <h1>{t.about.title}</h1>
        <p className="hero__script">{t.about.script}</p>
        {t.about.sections.map((section) => (
          <section key={section.heading} id={section.id}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
        <p>
          <Link to="/data/">{lang === 'he' ? 'מרכזי הגמילה בישראל במספרים' : 'Rehab centers in Israel in numbers'}</Link>
        </p>
        <p className="site-footer__emergency">{t.footer.emergency}</p>
      </article>
    </>
  )
}
