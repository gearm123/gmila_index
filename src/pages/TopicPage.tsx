import { lazy, useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Link from '../components/LocaleLink.tsx'
import { breadcrumbJsonLd, pagedCrumbs, type Crumb } from '../seo/breadcrumbs.ts'
import { localePath } from '../lib/locale.ts'
import CenterCard from '../components/CenterCard.tsx'
import CityBrief from '../components/CityBrief.tsx'
import CitySection from '../components/CitySection.tsx'
import { citySections } from '../seo/citySections.ts'
import FaqList from '../components/FaqList.tsx'
import FreeAlcoholInfo from '../components/FreeAlcoholInfo.tsx'
import PublishedPrices from '../components/PublishedPrices.tsx'
import CentersMap from '../components/CentersMap.tsx'
import ListingActions from '../components/ListingActions.tsx'
import ListingPages from '../components/ListingPages.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { hebrewNameOrder } from '../lib/centers.ts'
import { TOPIC_FIRST_PAGE_SIZE, listingPagePath, pageCount, pagedText, pagedTitle, parseListingPage, slicePage } from '../lib/pagination.ts'
import { therapistCompareEntry } from '../lib/compareEntry.ts'
import { rankCenters } from '../lib/ranking.ts'
import { centerPath, therapistPath } from '../lib/paths.ts'
import { topicPromoted } from '../lib/promotion.ts'
import { hubsForTopic, nearbyCities } from '../seo/links.ts'
import { faqJsonLd, faqsForTopic } from '../seo/faqs.ts'
import { GUIDE_MODIFIED, GUIDE_PUBLISHED, articleCopy as guideMeta, publishedDateLabel } from '../seo/articleCopy.ts'
import { organizationId } from '../seo/organization.ts'
import { providerItemList, providerPageUrl } from '../seo/provider.ts'
import { absoluteUrl } from '../seo/site.ts'
import {
  articleCopy,
  centersForTopic,
  guideCopy,
  therapistsForTopic,
  topicBySlug,
  topicPath,
  topicShape,
  topicsInGroup,
  type TopicGroup,
} from '../seo/topics.ts'
import { SOBER_SERVICES } from '../seo/landings.ts'
import ComparisonTable from '../components/ComparisonTable.tsx'
const MissingPage = lazy(() => import('./MissingPage.tsx'))

const SUPPORT_GROUPS: Record<string, { id: string; he: string; en: string }> = {
  alcohol: { id: 'aa', he: 'קבוצות תמיכה AA (אלכוהוליסטים אנונימיים)', en: 'AA support groups (Alcoholics Anonymous)' },
  drugs: { id: 'na', he: 'קבוצות תמיכה NA (נרקומנים אנונימיים)', en: 'NA support groups (Narcotics Anonymous)' },
  gambling: { id: 'ga', he: 'קבוצות תמיכה GA (מהמרים אנונימיים)', en: 'GA support groups (Gamblers Anonymous)' },
}

export default function TopicPage({ group, slug: fixed }: { group: TopicGroup | 'rehab'; slug?: string }) {
  const { slug: param, page } = useParams()
  const slug = fixed ?? param
  const topic = topicBySlug(slug, group)
  if (!topic) return <MissingPage />
  return <TopicProfile key={`${topic.slug}-${page ?? '1'}`} topic={topic} />
}

function TopicProfile({ topic }: { topic: NonNullable<ReturnType<typeof topicBySlug>> }) {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const { page: pageParam } = useParams()
  const requested = parseListingPage(pageParam)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const ordered = useMemo(() => rankCenters(hebrewNameOrder(centersForTopic(topic))), [topic])
  const pages = pageCount(ordered.length, TOPIC_FIRST_PAGE_SIZE)
  const page = requested ?? 1
  const pageItems = useMemo(() => slicePage(ordered, page, TOPIC_FIRST_PAGE_SIZE), [ordered, page])
  const matches = useMemo(
    () => rankCenters(pageItems.slice().sort((a, b) => a.name[lang].localeCompare(b.name[lang], lang) || a.id.localeCompare(b.id))),
    [pageItems, lang],
  )
  const promoted = useMemo(() => topicPromoted(topic), [topic])
  const pinned = page === 1 ? promoted : []
  const rest = matches.filter((center) => !promoted.includes(center))
  const shown = [...pinned, ...rest]
  const people = useMemo(() => (page === 1 ? therapistsForTopic(topic) : []), [topic, page])
  const faqItems = useMemo(
    () => {
      if (page !== 1) return []
      const base = (lang === 'he' ? topic.faqsHe : undefined) ?? faqsForTopic(topic, ordered, therapistsForTopic(topic))
      return topic.afterList ? [...base, ...topic.afterList.faqs] : base
    },
    [page, topic, ordered, lang],
  )
  const related =
    topic.group === 'city' ? [] : topicsInGroup(topic.group).filter((item) => item.slug !== topic.slug).slice(0, 8)
  const nearby = page === 1 ? nearbyCities(topic) : []
  const hubs = page === 1 ? hubsForTopic(topic) : []
  const base = topicPath(topic)
  const path = listingPagePath(base, page)
  useEffect(() => {
    if (pageParam === '1') navigate(localePath(base, lang), { replace: true })
  }, [pageParam, base, navigate, lang])
  if (requested == null || requested > pages) return <MissingPage />
  const url = absoluteUrl(localePath(path, lang))
  const shape = topicShape(topic)
  const copy = articleCopy[lang]
  const home: Crumb = { name: t.nav.home, path: '/' }
  const trail: Crumb[] =
    topic.group === 'question'
      ? [home, { name: guideCopy[lang].nav, path: '/guides/' }, { name: topic.h1[lang], path: base }]
      : topic.group === 'therapy'
        ? [home, { name: t.nav.therapists, path: '/therapists/' }, { name: topic.h1[lang], path: base }]
        : topic.group === 'city'
          ? [home, { name: t.crumbs.rehab, path: '/centers/' }, { name: topic.place ? topic.place[lang] : topic.h1[lang], path: base }]
          : [home, { name: topic.h1[lang], path: base }]
  const crumbs = pagedCrumbs(trail, page, t.pager.page, path)
  const listing = providerItemList(
    topic.h1[lang],
    shown.map((center) => ({
      name: center.name[lang],
      url: providerPageUrl(centerPath(center), lang),
    })),
  )
  const article =
    shape === 'article'
      ? {
          '@type': 'Article',
          headline: topic.h1[lang],
          description: topic.description[lang],
          inLanguage: lang === 'he' ? 'he' : 'en',
          mainEntityOfPage: url,
          author: { '@id': organizationId() },
          publisher: { '@id': organizationId() },
          ...(topic.group === 'question'
            ? { datePublished: topic.published ?? GUIDE_PUBLISHED, dateModified: topic.modified ?? topic.published ?? GUIDE_MODIFIED }
            : {}),
        }
      : null
  const structured = [article, breadcrumbJsonLd(crumbs, lang), listing, faqItems.length > 0 ? faqJsonLd(faqItems, lang) : null].filter(
    (item) => item != null,
  )

  const list = shown.length > 0 ? (
    <>
      {page === 1 && (topic.group === 'landing' || topic.group === 'focus' || topic.group === 'program' || topic.group === 'region' || topic.group === 'city') ? (
        <ComparisonTable centers={shown} />
      ) : null}
    <section className="band" aria-label={shape === 'article' ? copy.listHeading : topic.h1[lang]}>
      {shape === 'article' || topic.group === 'city' ? <h2 className="list-heading">{copy.listHeading}</h2> : null}
      <CentersMap
        centers={shown}
        highlightedId={selectedId}
        selectedId={selectedId}
        onSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
        onClear={() => setSelectedId(null)}
      />
      <ListingPages base={base} page={page} pages={pages} label={t.pager.nav} prev={t.pager.prev} next={t.pager.next} />
      <div className="feature-list">
        {shown.map((center) => (
          <CenterCard
            promoted={pinned.includes(center)}
            key={center.id}
            heading={shape === 'article' || topic.group === 'city' ? 'h3' : 'h2'}
            center={center}
            note={topic.slug === 'sober-living' ? SOBER_SERVICES[center.slug]?.[lang] : undefined}
            selected={selectedId === center.id}
            onHover={() => undefined}
          />
        ))}
      </div>
      <ListingPages base={base} page={page} pages={pages} label={t.pager.nav} prev={t.pager.prev} next={t.pager.next} />
    </section>
    </>
  ) : null

  return (
    <>
      <Seo
        title={pagedTitle(topic.title[lang], page, t.pager.page)}
        description={pagedText(topic.description[lang], page, t.pager.page)}
        path={path}
        index={page === 1}
        jsonLd={structured}
      />
      <article className="prose">
        <Breadcrumbs items={crumbs} />
        <h1>{pagedText(topic.h1[lang], page, t.pager.page)}</h1>
        {topic.group !== 'question' ? <p><Link className="site-cta site-cta--solid" to="/match/">{lang === 'he' ? 'לא בטוחים מה מתאים? שאלון התאמה ב-2 דקות' : 'Not sure what fits? 2-minute matching quiz'}</Link></p> : null}
        {topic.group === 'question' ? (
          <p>
            {guideMeta[lang].guideBy} {guideMeta[lang].guidePublished} {publishedDateLabel(topic.published ?? GUIDE_PUBLISHED, lang)}
            {`. ${guideMeta[lang].guideUpdated}: ${publishedDateLabel(topic.modified ?? topic.published ?? GUIDE_MODIFIED, lang)}.`}
          </p>
        ) : null}
        {page === 1 ? topic.intro.map((paragraph) => <p key={paragraph[lang]}>{paragraph[lang]}</p>) : null}
        {lang === 'he' && page === 1 && topic.group === 'city' && citySections[topic.slug] ? <CitySection {...citySections[topic.slug]} /> : null}
        {lang === 'he' && topic.slug === 'support-groups' ? (
          <aside className="research-cards">
            <div className="home-card">
              <h2>רוצים לעזור למחקר של אוניברסיטת אריאל?</h2>
              <p>אם החלמתם מהתמכרות לסמים או לאלכוהול ואתם בני 21 ומעלה, הניסיון שלכם יכול לעזור לאחרים. השאלון אנונימי.</p>
              <Link className="site-cta" to="/research/">
                לפרטים ולשאלון
              </Link>
            </div>
          </aside>
        ) : null}
        {page === 1 && topic.links ? (
          <ul>
            {topic.links.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link[lang]}</Link>
              </li>
            ))}
          </ul>
        ) : null}
        {topic.sections?.map((section) => (
          <section key={section.heading.he} id={section.id}>
            <h2>{section.heading[lang]}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph.he}>{paragraph[lang]}</p>
            ))}
            {section.sources?.map((source) => (
              <p key={source.href}>
                {section.sourcesLabel?.[lang] ?? (lang === 'he' ? 'לפי העמוד:' : 'According to the page:')}{' '}
                <a href={source.href} target="_blank" rel="noreferrer">
                  {source[lang]}
                </a>
              </p>
            ))}
            {section.links ? (
              <ul>
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link[lang]}</Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        {page === 1 && topic.group !== 'question' && topic.group !== 'therapy' && SUPPORT_GROUPS[topic.slug] ? (
          <p>
            <Link to={`/support-groups/#${SUPPORT_GROUPS[topic.slug].id}`}>{SUPPORT_GROUPS[topic.slug][lang]}</Link>
          </p>
        ) : null}
        {topic.slug === 'rehab-costs' ? <PublishedPrices /> : null}
        {topic.group === 'city' && page === 1 && topic.place ? (
          <CityBrief place={topic.place[lang]} centers={ordered} />
        ) : null}
        {page === 1 && shape === 'article' && topic.group === 'focus' ? (
          <>
            <p>{copy.lead}</p>
            <p>{copy.readCard}</p>
            {topic.official ? (
              <p>
                {copy.official}{' '}
                <a href={topic.official.href} target="_blank" rel="noreferrer">
                  {topic.official[lang]}
                </a>
              </p>
            ) : null}
          </>
        ) : null}
        <p>
          <Link to="/about/#method">{lang === 'he' ? 'איך אנחנו בונים את המדריך' : 'How we build the directory'}</Link>
        </p>
      </article>
      {hubs.length > 0 ? (
        <section className="band">
          <div className="section-head">
            <h2>{copy.hubsHeading}</h2>
          </div>
          <div className="area-grid">
            {hubs.map((item) => (
              <Link key={item.slug} className="area-card" to={topicPath(item)}>
                <strong>{item.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {lang === 'he' && topic.slug === 'free-alcohol' && page === 1 ? <FreeAlcoholInfo /> : null}
      {list}
      {page === 1 && topic.afterList ? (
        <article className="prose">
          <h2 id="after-list">{topic.afterList.heading[lang]}</h2>
          {topic.afterList.paragraphs.map((paragraph) => (
            <p key={paragraph.he}>{paragraph[lang]}</p>
          ))}
          {topic.afterList.bullets ? (
            <>
              {topic.afterList.bulletsHeading ? <h3>{topic.afterList.bulletsHeading[lang]}</h3> : null}
              <ul>
                {topic.afterList.bullets.map((item) => (
                  <li key={item.he}>{item[lang]}</li>
                ))}
              </ul>
            </>
          ) : null}
          {topic.afterList.links ? (
            <ul>
              {topic.afterList.links.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link[lang]}</Link>
                </li>
              ))}
            </ul>
          ) : null}
        </article>
      ) : null}
      {people.length > 0 ? (
        <section className="band" aria-label={copy.peopleHeading}>
          {topic.group === 'therapy' ? null : (
            <div className="section-head">
              <h2>{copy.peopleHeading}</h2>
            </div>
          )}
          <div className="feature-list">
            {people.map((person) => (
              <article key={person.id} className="center-card">
                <div className="center-card__body">
                  <p className="kicker">{person.city[lang]}</p>
                  {topic.group === 'therapy' ? (
                    <h2>
                      <Link to={therapistPath(person.slug)}>{person.name[lang]}</Link>
                    </h2>
                  ) : (
                    <h3>
                      <Link to={therapistPath(person.slug)}>{person.name[lang]}</Link>
                    </h3>
                  )}
                  <p>{person.summary[lang] || person.credential[lang]}</p>
                  <div className="center-card__actions">
                    <ListingActions
                      entry={therapistCompareEntry(person)}
                      contactTo={`${therapistPath(person.slug)}#inquiry`}
                    />
                    <Link className="site-cta" to={therapistPath(person.slug)}>
                      {t.card.details}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
      <FaqList items={faqItems} />
      {nearby.length > 0 ? (
        <section className="band">
          <div className="section-head">
            <h2>{copy.nearbyHeading}</h2>
            <p>{copy.nearbyNote}</p>
          </div>
          <div className="area-grid">
            {nearby.map((item) => (
              <Link key={item.slug} className="area-card" to={topicPath(item)}>
                <strong>{item.place ? item.place[lang] : item.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {related.length > 0 ? (
        <section className="band">
          <div className="section-head">
            <h2>{lang === 'he' ? 'עמודים קרובים' : 'Related pages'}</h2>
          </div>
          <div className="area-grid">
            {related.map((item) => (
              <Link key={item.slug} className="area-card" to={topicPath(item)}>
                <strong>{item.h1[lang]}</strong>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {lang === 'he' && topic.slug === 'therapy-types' && page === 1 ? (
        <article className="prose">
          <p>
            החלמתם מהתמכרות? <Link to="/research/">רוצים לעזור למחקר של אוניברסיטת אריאל?</Link>
          </p>
        </article>
      ) : null}
    </>
  )
}
