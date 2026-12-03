import Breadcrumbs from '../components/Breadcrumbs.tsx'
import LeadForm, { type LeadService } from '../components/LeadForm.tsx'
import Seo from '../components/Seo.tsx'
import WhatsAppButton from '../components/WhatsAppButton.tsx'
import { CONTACT_EMAIL, CONTACT_PHONE } from '../config/whatsapp.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { serviceCards } from '../seo/services.ts'

const text = {
  he: {
    description: 'ייעוץ טלפוני ופנים אל פנים ללא עלות וסיור מודרך במרכזי גמילה בישראל. זה אינו קו חירום והאתר אינו ייעוץ רפואי.',
    choose: 'לבחירה',
    form: 'השאירו פרטים',
    other: 'דרכים נוספות ליצור קשר',
    phone: 'טלפון',
    email: 'אימייל',
  },
  en: {
    description: 'Free phone and face-to-face consultations and guided tours of rehab centers in Israel. Not an emergency line or medical advice.',
    choose: 'Choose',
    form: 'Leave your details',
    other: 'Other ways to reach us',
    phone: 'Phone',
    email: 'Email',
  },
}

function choose(service: LeadService) {
  const select = document.querySelector<HTMLSelectElement>('#lead select[name="service"]')
  if (select) select.value = service
  document.getElementById('lead')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function ContactPage() {
  const { lang, t } = useLanguage()
  const s = text[lang]
  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.contact, path: '/contact/' },
  ]

  return (
    <>
      <Seo
        title={metaTitle(t.contact.title, lang === 'he' ? 'בישראל' : 'in Israel', lang === 'he' ? 'שאלה על המדריך עצמו, לא על מסגרת' : 'a question about this guide')}
        description={metaDescription(s.description)}
        path="/contact/"
        jsonLd={breadcrumbJsonLd(crumbs, lang)}
      />
      <section className="prose prose--contact">
        <Breadcrumbs items={crumbs} />
        <p className="kicker">{t.contact.kicker}</p>
        <h1>{t.contact.title}</h1>
        <div className="services">
          {serviceCards[lang].map((card) => (
            <article className="service" id={`service-${card.key}`} key={card.key}>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
              <button type="button" className="site-cta" onClick={() => choose(card.key)}>
                {s.choose}
              </button>
            </article>
          ))}
        </div>
        <div id="lead">
          <h2>{s.form}</h2>
          <LeadForm />
        </div>
        <h2>{s.other}</h2>
        <p>
          {s.phone}: <a href={`tel:${CONTACT_PHONE.replace(/[^\d+]/g, '')}`} dir="ltr">{CONTACT_PHONE}</a>
        </p>
        <p>
          {s.email}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <WhatsAppButton inline />
        <p className="site-footer__emergency">{t.footer.emergency}</p>
      </section>
    </>
  )
}
