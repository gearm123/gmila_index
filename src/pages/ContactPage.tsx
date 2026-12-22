import Breadcrumbs from '../components/Breadcrumbs.tsx'
import LeadForm, { type LeadService } from '../components/LeadForm.tsx'
import Seo from '../components/Seo.tsx'
import WhatsAppText from '../components/WhatsAppText.tsx'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from '../config/whatsapp.ts'
import { pushLeadEvent } from '../lib/leadEvents.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { serviceCards } from '../seo/services.ts'

const text = {
  he: {
    title: 'ייעוץ ללא עלות',
    description: 'קבלו ייעוץ ללא עלות בגמילה מהתמכרויות: השאירו שם וטלפון ונחזור אליכם. ייעוץ טלפוני ופנים אל פנים ללא עלות וסיור מודרך במרכזי גמילה בישראל. זה אינו קו חירום.',
    choose: 'לבחירה',
    form: 'השאירו פרטים',
    other: 'דרכים נוספות ליצור קשר',
    phone: 'טלפון',
    email: 'אימייל',
  },
  en: {
    title: 'Get a free consultation',
    description: 'Get a free addiction rehab consultation: leave your name and phone and we will call you back. Phone or face-to-face. Not an emergency line.',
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
        title={metaTitle(s.title, lang === 'he' ? 'בישראל' : 'in Israel', lang === 'he' ? 'גמילה מהתמכרויות' : 'addiction rehab')}
        description={metaDescription(s.description)}
        path="/contact/"
        jsonLd={breadcrumbJsonLd(crumbs, lang)}
      />
      <section className="prose prose--contact">
        <Breadcrumbs items={crumbs} />
        <p className="kicker">{t.contact.kicker}</p>
        <h1>{t.contact.title}</h1>
        <div id="lead">
          <h2>{s.form}</h2>
          <LeadForm />
        </div>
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
        <h2>{s.other}</h2>
        <p>
          {s.phone}: <a href={CONTACT_PHONE_HREF} onClick={() => pushLeadEvent('phone_click')} dir="ltr">{CONTACT_PHONE}</a>
        </p>
        <p>
          {s.email}: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>
          <WhatsAppText />
        </p>
        <p className="site-footer__emergency">{t.footer.emergency}</p>
      </section>
    </>
  )
}
