import Breadcrumbs from '../components/Breadcrumbs.tsx'
import Link from '../components/LocaleLink.tsx'
import Seo from '../components/Seo.tsx'
import { useLanguage } from '../context/LanguageContext.tsx'
import { localePath } from '../lib/locale.ts'
import { DATA_CSV_PATH, countedCenters, statTables, type StatTable } from '../lib/stats.ts'
import { breadcrumbJsonLd } from '../seo/breadcrumbs.ts'
import { organizationId } from '../seo/organization.ts'
import { absoluteUrl } from '../seo/site.ts'

export default function DataPage() {
  const { lang, t } = useLanguage()
  const he = lang === 'he'
  const total = countedCenters().length
  const tables = statTables()
  // The last row of each table is its unknown count. A mostly unknown breakdown is not shown.
  const shown = tables.filter((table) => table.rows.at(-1)!.count / total <= 0.7)
  const isShown = (id: StatTable['id']) => shown.some((table) => table.id === id)
  const url = absoluteUrl(localePath('/data/', lang))
  const month = new Intl.DateTimeFormat(he ? 'he-IL' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(__BUILD_DATE__))
  const h1 = he ? 'מרכזי הגמילה בישראל במספרים' : 'Rehab centers in Israel in numbers'
  const title = he
    ? 'מרכזי הגמילה בישראל במספרים – נתונים לפי אזור, מימון וסוג טיפול | GMILA'
    : 'Rehab centers in Israel in numbers – by region, funding and care type | GMILA'
  const description = he
    ? `נתונים מצטברים על ${total} מסגרות גמילה במדריך GMILA: לפי סוג, אזור, מימון ואוכלוסייה, עם קובץ CSV להורדה.`
    : `Aggregate figures on ${total} rehab frameworks listed on GMILA: by type, region, funding and population, with a CSV download.`
  const crumbs = [
    { name: t.nav.home, path: '/' },
    { name: h1, path: '/data/' },
  ]

  const count = (id: StatTable['id'], row: number) => tables.find((table) => table.id === id)!.rows[row].count
  const percent = (value: number) => Math.round((value / total) * 100)
  const unstated = (id: StatTable['id']) => tables.find((table) => table.id === id)!.rows.at(-1)!.count
  const findings: { id: StatTable['id']; text: string }[] = [
    {
      id: 'funding',
      text: he
        ? `${count('funding', 0)} מסגרות מציינות מימון ציבורי, ${count('funding', 1)} מציינות שהן פרטיות, ולגבי ${unstated('funding')} המימון אינו מצוין.`
        : `${count('funding', 0)} frameworks state public funding, ${count('funding', 1)} state they are private, and for ${unstated('funding')} funding is not stated.`,
    },
    {
      id: 'type',
      text: he
        ? `${count('type', 3)} מתוך ${total} המסגרות מציעות מרפאה או טיפול ללא לינה, ו-${count('type', 0)} מציעות גמילה גופנית.`
        : `${count('type', 3)} of ${total} frameworks offer clinic or outpatient care, and ${count('type', 0)} offer detox.`,
    },
    {
      id: 'region',
      text: he
        ? `באזור המרכז רשומות ${count('region', 1)} מסגרות, בצפון ${count('region', 0)}, בדרום ${count('region', 3)} ובאזור ירושלים ${count('region', 2)}.`
        : `The center has ${count('region', 1)} listed frameworks, the north ${count('region', 0)}, the south ${count('region', 3)} and the Jerusalem area ${count('region', 2)}.`,
    },
    {
      id: 'language',
      text: he
        ? `ב-${percent(unstated('language'))}% מהמסגרות לא צוינה שפת טיפול.`
        : `${percent(unstated('language'))}% of frameworks state no treatment language.`,
    },
  ]
  const dataset = {
    '@type': 'Dataset',
    name: h1,
    description,
    url,
    inLanguage: lang,
    creator: { '@type': 'Organization', '@id': organizationId(), name: 'GMILA' },
    dateModified: __BUILD_DATE__,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: absoluteUrl(DATA_CSV_PATH) },
  }

  return (
    <>
      <Seo title={title} description={description} path="/data/" jsonLd={[dataset, breadcrumbJsonLd(crumbs, lang)]} />
      <article className="prose">
        <Breadcrumbs items={crumbs} />
        <h1>{h1}</h1>
        <p>{he ? `סך הכול ${total} מסגרות גמילה בישראל במדריך GMILA, נכון לחודש ${month}.` : `${total} rehab frameworks in Israel are listed on GMILA, as of ${month}.`}</p>
        <h2>{he ? 'ממצאים מרכזיים' : 'Key findings'}</h2>
        <ul>
          {findings.filter((finding) => isShown(finding.id)).map((finding) => (
            <li key={finding.id}>
              {finding.text} <a href={`#${finding.id}`}>{he ? 'לטבלה' : 'See table'}</a>
            </li>
          ))}
        </ul>
        {shown.map((table) => (
          <section key={table.id} id={table.id}>
            <h2>{table.heading[lang]}</h2>
            <table className="stat-table">
              <thead>
                <tr>
                  <th scope="col">{he ? 'קטגוריה' : 'Category'}</th>
                  <th scope="col">{he ? 'מסגרות' : 'Frameworks'}</th>
                  <td aria-hidden="true" />
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.label.en}>
                    <th scope="row">{row.label[lang]}</th>
                    <td>{row.count}</td>
                    <td className="stat-table__track" aria-hidden="true">
                      <span className="stat-table__bar" style={{ width: `${percent(row.count)}%` }} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>{table.note[lang]}</p>
          </section>
        ))}
        <p>
          <a href={DATA_CSV_PATH} download>{he ? 'הורדת הטבלאות המצטברות (CSV)' : 'Download the aggregate tables (CSV)'}</a>
        </p>
        <h2>{he ? 'מתודולוגיה' : 'Methodology'}</h2>
        <p>
          {he
            ? `הנתונים נאספו מאתרים רשמיים של המרכזים, ממאגר משרד הבריאות ומכרטיסי גוגל ציבוריים, נכון לחודש ${month}. הספירה מתייחסת למסגרות הרשומות ב-GMILA ואינה מפקד רשמי. כרטיסי הנהלה וכרטיסים שאינם באינדקס אינם נספרים. פרט שלא פורסם מופיע כלא ידוע, בלי הערכה.`
            : `Data was compiled from centers’ official websites, the Ministry of Health registry and public Google listings, as of ${month}. Counts cover centers listed on GMILA and are not an official census. Management office cards and non-indexed cards are not counted. A detail that was not published is shown as unknown, never estimated.`}
        </p>
        <p><Link to="/about/#method">{he ? 'איך אנחנו בונים את המדריך' : 'How we build the directory'}</Link></p>
        <h2>{he ? 'איך לצטט' : 'How to cite'}</h2>
        <p>{`GMILA, “${h1}”, ${month}, ${url} (CC BY 4.0)`}</p>
        <p className="site-footer__emergency">{t.footer.emergency}</p>
      </article>
    </>
  )
}
