import { Fragment } from 'react'
import Link from './LocaleLink.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { faqLinks, type FaqEntry } from '../seo/faqs.ts'

export default function FaqList({ items }: { items: readonly FaqEntry[] }) {
  const { lang } = useLanguage()
  if (items.length === 0) return null
  return (
    <section className="band" aria-labelledby="page-faq">
      <div className="section-head">
        <h2 id="page-faq">{lang === 'he' ? 'שאלות על העמוד הזה' : 'Questions about this page'}</h2>
      </div>
      <div className="faq">
        {items.map((item) => (
          <details key={item.question.he}>
            <summary>
              <h3>{item.question[lang]}</h3>
            </summary>
            <p>
              {item.answer[lang]}
              {faqLinks(item).map((link, index) => (
                <Fragment key={link.path}>
                  {index === 0 ? ' ' : ', '}
                  <Link to={link.path}>{link.label[lang]}</Link>
                </Fragment>
              ))}
              {faqLinks(item).length > 0 ? '.' : null}
            </p>
          </details>
        ))}
      </div>
    </section>
  )
}
