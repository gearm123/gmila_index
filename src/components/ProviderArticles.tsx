import { referral } from '../lib/referral.ts'
import { centers } from '../data/centers.ts'
import { articlesFor, type ProviderArticle } from '../data/providerArticles.ts'
import { therapists } from '../data/therapists.ts'
import { useLanguage } from '../context/LanguageContext.tsx'
import { centerPath, therapistPath } from '../lib/paths.ts'
import { articleCopy, publishedDateLabel } from '../seo/articleCopy.ts'
import Link from './LocaleLink.tsx'

type ProviderRef = { kind: 'center' | 'therapist'; id: string; name: string; path: string }

function providerOf(article: ProviderArticle, lang: 'he' | 'en'): ProviderRef | null {
  if (article.provider.kind === 'center') {
    const center = centers.find((item) => item.id === article.provider.id)
    if (!center) return null
    const path = centerPath(center)
    return { kind: 'center', id: center.id, name: center.name[lang], path }
  }
  const person = therapists.find((item) => item.id === article.provider.id)
  if (!person) return null
  const path = therapistPath(person.slug)
  return { kind: 'therapist', id: person.id, name: person.name[lang], path }
}

export function ProviderArticleList({ articles, heading, linked = true }: { articles: ProviderArticle[]; heading: 'h2' | 'h3'; linked?: boolean }) {
  const { lang } = useLanguage()
  const copy = articleCopy[lang]
  const Title = heading
  return (
    <>
      {articles.map((article) => {
        const provider = providerOf(article, lang)
        if (!provider) return null
        return (
          <article key={article.id} className="center-card">
            <div className="center-card__body">
              <p className="kicker">
                <Link to={provider.path}>{provider.name}</Link>
              </p>
              <Title>
                {linked ? (
                  <a {...referral('website', article.url, { id: provider.id, type: provider.kind, name: provider.name })} target="_blank" rel="noreferrer">
                    {article.title[lang]}
                  </a>
                ) : (
                  article.title[lang]
                )}
              </Title>
              <p>{article.note[lang]}</p>
              {article.byline ? (
                <p>
                  {copy.byline}: {article.byline}
                </p>
              ) : null}
              {article.published ? (
                <p>
                  {copy.published} {publishedDateLabel(article.published, lang)}
                  {article.modified ? `. ${copy.updated} ${publishedDateLabel(article.modified, lang)}` : ''}
                </p>
              ) : null}
              {linked ? (
                <p>
                  <a {...referral('website', article.url, { id: provider.id, type: provider.kind, name: provider.name })} target="_blank" rel="noreferrer">
                    {copy.onSite}
                  </a>
                </p>
              ) : null}
            </div>
          </article>
        )
      })}
    </>
  )
}

export function ProviderArticleSection({ kind, id }: { kind: 'center' | 'therapist'; id: string }) {
  const { lang } = useLanguage()
  const articles = articlesFor(kind, id)
  if (articles.length === 0) return null
  return (
    <section className="band" aria-label={articleCopy[lang].title}>
      <h2>{articleCopy[lang].title}</h2>
      <div className="feature-list">
        <ProviderArticleList articles={articles} heading="h3" linked={false} />
      </div>
    </section>
  )
}
