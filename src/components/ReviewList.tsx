import type { Center, CenterQuote } from '../types/center.ts'
import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'

function publishedNote(center: Center): CenterQuote {
  return {
    quote: center.summary,
    by: {
      he: 'תיאור המסגרת',
      en: 'About the program',
    },
    detail: {
      he: center.description.he,
      en: center.description.en,
    },
    sourceUrl: center.sourceUrl,
  }
}

export default function ReviewList({ center }: { center: Center }) {
  const { lang, t } = useLanguage()
  const items = [...center.quotes, publishedNote(center)]

  return (
    <>
      <h2>{t.detail.quotes}</h2>
      <p className="review-note">
        {t.detail.reviewNote} <Link to="/about/#reviews">{t.detail.reviewPolicy}</Link>
      </p>
      <ul className="quotes">
        {items.map((item, index) => {
          const detail = item.detail?.[lang] ?? item.by[lang]
          const href = item.sourceUrl || center.sourceUrl
          return (
            <li key={`${item.by.en}-${index}`}>
              <details className="quote">
                <summary>
                  <blockquote>
                    <p>{item.quote[lang]}</p>
                    <footer>{item.by[lang]}</footer>
                  </blockquote>
                  <span className="quote__more quote__more--open">{t.detail.reviewOpen}</span>
                  <span className="quote__more quote__more--close">{t.detail.reviewClose}</span>
                </summary>
                <div className="quote__detail">
                  <p>{detail}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer">
                      {t.detail.source}
                    </a>
                  ) : null}
                </div>
              </details>
            </li>
          )
        })}
      </ul>
    </>
  )
}
