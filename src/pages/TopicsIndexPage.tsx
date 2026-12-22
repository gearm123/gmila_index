import Link from '../components/LocaleLink.tsx'
import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { centers } from '../data/centers.ts'
import { filterCenters } from '../lib/centers.ts'
import { centerPath } from '../lib/paths.ts'
import { rankCenters } from '../lib/ranking.ts'
import { articleCopy } from '../seo/articleCopy.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { guideCopy } from '../seo/guideCopy.ts'
import { metaDescription, metaTitle } from '../seo/meta.ts'
import { serviceCards } from '../seo/services.ts'
import { guideGroups, topicPath, topicsInGroup } from '../seo/topics.ts'
import type { Localized } from '../types/center.ts'

const POPULAR = [
  ['/rehab/north/', 'גמילה בצפון', 'Rehab in the north'],
  ['/rehab/center/', 'גמילה במרכז', 'Rehab in the center'],
  ['/rehab/south/', 'גמילה בדרום', 'Rehab in the south'],
  ['/rehab/alcohol/', 'גמילה מאלכוהול', 'Alcohol rehab'],
  ['/rehab/detox/', 'אשפוזית', 'Detox'],
  ['/rehab/luxury/', 'גמילה פרטית', 'Private rehab'],
  ['/rehab/free-alcohol/', 'גמילה מאלכוהול בחינם', 'Free alcohol rehab'],
  ['/rehab/free-drugs/', 'גמילה מסמים בחינם', 'Free drug rehab'],
  ['/guides/free-rehab/', 'איך מקבלים גמילה בחינם', 'How to get free rehab'],
  ['/rehab/gambling/', 'גמילה מהימורים', 'Gambling rehab'],
  ['/rehab/dual/', 'תחלואה כפולה', 'Dual diagnosis'],
  ['/rehab/religious/', 'גמילה לציבור הדתי', 'Religious rehab'],
  ['/rehab/women/', 'גמילה לנשים', 'Rehab for women'],
  ['/rehab/english-speaking/', 'גמילה עם טיפול באנגלית', 'Rehab for English speakers'],
  ['/rehab/arabic-speaking/', 'גמילה עם טיפול בערבית', 'Rehab in Arabic'],
  ['/guides/lgbtq/', 'גמילה ולהט״ב', 'Rehab and LGBTQ'],
  ['/guides/rehab-costs/', 'כמה עולה גמילה', 'Rehab costs'],
  ['/guides/screens-gaming/', 'התמכרות למסכים ולמשחקים', 'Screen and gaming addiction'],
  ['/support-groups/', 'קבוצות תמיכה AA, NA ו-GA', 'AA, NA and GA support groups'],
] as const

type Group = { heading: string; links: { to: string; label: string }[] }

export default function TopicsIndexPage() {
  const { lang, t } = useLanguage()
  const title = lang === 'he' ? 'כל הנושאים והערים' : 'All topics and cities'
  const pick = (value: Localized) => value[lang]
  const groups: Group[] = [
    {
      heading: lang === 'he' ? 'חיפושים נפוצים' : 'Popular searches',
      links: POPULAR.map(([to, he, en]) => ({ to, label: lang === 'he' ? he : en })),
    },
    ...guideGroups.map((group) => ({
      heading: pick(group.label),
      links: topicsInGroup(group.id).map((topic) => ({ to: topicPath(topic), label: pick(topic.h1) })),
    })),
    {
      heading: lang === 'he' ? 'לפי אזור' : 'By region',
      links: topicsInGroup('region').map((topic) => ({ to: topicPath(topic), label: pick(topic.h1) })),
    },
    {
      heading: lang === 'he' ? 'חיפושים לפי צורך' : 'By need',
      links: topicsInGroup('landing').map((topic) => ({ to: topicPath(topic), label: pick(topic.h1) })),
    },
    {
      heading: lang === 'he' ? 'מרכזים נבחרים' : 'Selected centers',
      links: rankCenters(filterCenters(centers, { q: '', cityId: '', care: '', focus: '', minRating: 0, sort: 'rating' }, lang))
        .slice(0, 3)
        .map((center) => ({ to: centerPath(center), label: center.name[lang] })),
    },
    {
      heading: lang === 'he' ? 'ייעוץ וסיורים' : 'Consultations and tours',
      links: serviceCards[lang].map((card) => ({ to: `/contact/#service-${card.key}`, label: card.title })),
    },
    {
      heading: lang === 'he' ? 'עוד באתר' : 'More on the site',
      links: [
        { to: '/centers/', label: t.nav.centers },
        { to: '/map/', label: t.nav.map },
        { to: '/match/', label: lang === 'he' ? 'שאלון התאמה' : 'Matching quiz' },
        { to: '/guides/', label: guideCopy[lang].nav },
        { to: '/articles/', label: articleCopy[lang].nav },
      ],
    },
  ]

  return (
    <>
      <Seo
        title={metaTitle(title, '', lang === 'he' ? 'גמילה בישראל' : 'rehab in Israel')}
        description={metaDescription(
          lang === 'he'
            ? 'כל עמודי המדריך במקום אחד: לפי התמכרות, סוג מסגרת, עיר, אזור, שיטת טיפול ושאלות נפוצות.'
            : 'Every page of the directory in one place: by addiction, program type, city, region, therapy method and common questions.',
        )}
        path="/topics/"
        jsonLd={breadcrumbJsonLd([{ name: t.nav.home, path: '/' }, { name: title, path: '/topics/' }], lang)}
      />
      <Breadcrumbs items={[{ name: t.nav.home, path: '/' }, { name: title, path: '/topics/' }]} />
      <section className="page-intro">
        <h1>{title}</h1>
      </section>
      {groups
        .filter((group) => group.links.length > 0)
        .map((group) => (
          <section className="band" key={group.heading}>
            <h2>{group.heading}</h2>
            <div className="area-grid">
              {group.links.map((link) => (
                <Link key={link.to} className="area-card" to={link.to}>
                  <strong>{link.label}</strong>
                </Link>
              ))}
            </div>
          </section>
        ))}
    </>
  )
}
