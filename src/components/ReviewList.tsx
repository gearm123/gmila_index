import type { Center } from '../types/center.ts'
import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'

export default function ReviewList({ center }: { center: Center }) {
  const { lang, t } = useLanguage()
  const items = center.quotes
  if (items.length === 0) return null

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
                  {item.detail ? (
                    <>
                      <span className="quote__more quote__more--open">{t.detail.reviewOpen}</span>
                      <span className="quote__more quote__more--close">{t.detail.reviewClose}</span>
                    </>
                  ) : null}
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
