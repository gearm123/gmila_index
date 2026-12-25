import { Navigate } from 'react-router-dom'
import Seo from '../components/Seo.tsx'
import { PARTNER_LOGO_SRC } from '../config/research.ts'
import { useLanguage } from '../context/LanguageContext.tsx'

const SURVEYS = [
  {
    title: 'החלמתי ללא טיפול מקצועי',
    text: 'לבד, בעזרת NA/AA, משפחה או חברים',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSddVIcG4htribw-WB5P9pEch0L7-4Hb7QF3a7S86yLYbenI7w/viewform',
  },
  {
    title: 'החלמתי אחרי טיפול מקצועי',
    text: 'ביחידה להתמכרויות או בקהילה טיפולית',
    href: 'https://docs.google.com/forms/d/e/1FAIpQLSe1BOarddOINc63pw8ibVnXrDIKmYY6az4fr_abwdi7gYgSEw/viewform',
  },
]

export default function ResearchPage() {
  const { lang } = useLanguage()
  // The study is in Hebrew only.
  if (lang !== 'he') return <Navigate to="/he/research/" replace />

  return (
    <>
      <Seo
        title="מחקר על החלמה מהתמכרות – שאלון למחלימים | GMILA"
        description="מחלימים מהתמכרות לסמים או לאלכוהול, בני 21 ומעלה: מלאו שאלון אנונימי למחקר של חוקרים מאוניברסיטת אריאל על דרכי ההחלמה."
        path="/research/"
      />
      <article className="prose">
        <p className="research-label">
          {PARTNER_LOGO_SRC ? <img src={PARTNER_LOGO_SRC} alt="אוניברסיטת אריאל" /> : null}
          <span className="kicker">בשיתוף חוקרים מאוניברסיטת אריאל</span>
        </p>
        <h1>עוזרים למחקר על החלמה מהתמכרות</h1>
        <p>
          GMILA מסייעת לחוקרים מאוניברסיטת אריאל להגיע למחלימים מהתמכרות לסמים ולאלכוהול. הניסיון שלכם יכול לעזור
          לאחרים שמתמודדים עם התמכרות.
        </p>
        <div className="home-cards research-cards">
          {SURVEYS.map((survey) => (
            <section className="home-card" key={survey.href}>
              <h2>{survey.title}</h2>
              <p>{survey.text}</p>
              <a className="site-cta" href={survey.href} target="_blank" rel="noopener">
                למילוי השאלון
              </a>
            </section>
          ))}
        </div>
        <p>
          <strong>מי יכול להשתתף:</strong> מחלימים בני 21 ומעלה. יש למלא שאלון אחד בלבד.
        </p>
        <p>
          <strong>פרטיות:</strong> השאלון אנונימי וההשתתפות מרצון. התשובות מגיעות ישירות לחוקרים ולא ל-GMILA.
        </p>
      </article>
    </>
  )
}
