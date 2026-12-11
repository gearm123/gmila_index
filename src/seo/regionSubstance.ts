import { centers } from '../data/centers.ts'
import { programGroup } from '../lib/centers.ts'
import { centerCountryId } from '../lib/places.ts'
import { cityRegion, type RegionId } from '../lib/regions.ts'
import type { Center, Localized, ProgramGroup } from '../types/center.ts'
import { centerIsFilled } from './filled.ts'
import { metaDescription } from './meta.ts'
import type { Topic } from './topics.ts'

/** A region and substance page needs this many indexable centers. */
const MIN_CENTERS = 5
const MAX_CITIES = 8

const SUBSTANCES = [
  { focus: 'alcohol', he: 'אלכוהול', en: 'alcohol', free: 'free-alcohol' },
  { focus: 'drugs', he: 'סמים', en: 'drugs', free: 'free-drugs' },
] as const

const REGIONS: { region: RegionId; he: string; en: string }[] = [
  { region: 'center', he: 'במרכז', en: 'in central Israel' },
  { region: 'north', he: 'בצפון', en: 'in northern Israel' },
  { region: 'south', he: 'בדרום', en: 'in southern Israel' },
  { region: 'jerusalem', he: 'בירושלים', en: 'in Jerusalem' },
]

const KIND: Record<ProgramGroup, Localized> = {
  detox: { he: 'אשפוזיות לגמילה גופנית', en: 'detox wards' },
  months: { he: 'מסגרות עם שהות של כמה חודשים', en: 'multi-month residential programs' },
  long: { he: 'תוכניות ארוכות', en: 'long programs' },
  day: { he: 'מרכזי יום', en: 'day centers' },
  clinic: { he: 'מרפאות וטיפול ללא לינה', en: 'clinics and care without an overnight stay' },
}

const REGION_NAME = {
  he: (region: RegionId) => REGIONS.find((row) => row.region === region)!.he,
  en: (region: RegionId) => REGIONS.find((row) => row.region === region)!.en,
}

/** Region plus substance pages with enough indexable centers. The slug is region/substance. */
export function regionSubstanceTopics(): Topic[] {
  const rows: Topic[] = []
  for (const area of REGIONS) {
    for (const substance of SUBSTANCES) {
      const match = (center: Center) =>
        centerCountryId(center) === 'il' && cityRegion(center.cityId) === area.region && center.focus.includes(substance.focus)
      const list = centers.filter((center) => match(center) && centerIsFilled(center))
      if (list.length < MIN_CENTERS) continue
      const count = list.length
      const publicCount = list.filter((center) => center.publicFunding).length
      const privateCount = count - publicCount
      const kinds = new Map<ProgramGroup, number>()
      for (const center of list) kinds.set(programGroup(center), (kinds.get(programGroup(center)) ?? 0) + 1)
      const kindList = [...kinds.entries()].sort((a, b) => b[1] - a[1])
      const cityNames = new Map<string, Localized>()
      for (const center of list) if (!cityNames.has(center.cityId)) cityNames.set(center.cityId, center.city)
      const allCities = [...cityNames.values()]
      const cities = allCities.slice(0, MAX_CITIES)
      const more = allCities.length - cities.length
      const kindsHe = kindList.map(([kind, n]) => `${n} ${KIND[kind].he}`).join(', ')
      const kindsEn = kindList.map(([kind, n]) => `${n} ${KIND[kind].en}`).join(', ')
      const citiesHe = cities.map((city) => city.he).join(', ') + (more > 0 ? ` ועוד ${more}` : '')
      const citiesEn = cities.map((city) => city.en).join(', ') + (more > 0 ? ` and ${more} more` : '')
      const slug = `${area.region}/${substance.focus}`
      const h1 = {
        he: `מרכזי גמילה מ${substance.he} ${area.he}`,
        en: `${substance.focus === 'alcohol' ? 'Alcohol' : 'Drug'} rehab centers ${area.en}`,
      }
      rows.push({
        slug,
        group: 'landing',
        match,
        h1,
        title: {
          he: `${h1.he} – ${count} מסגרות | GMILA`,
          en: `${h1.en} – ${count} programs | GMILA`,
        },
        description: {
          he: metaDescription(`${h1.he}: ${count} מסגרות שפורסמו, לפי סוג המסגרת ולפי מימון.`, 'את המימון והזכאות יש לאשר מול המסגרת.'),
          en: metaDescription(`${h1.en}: ${count} published programs, by setting type and funding.`, 'Confirm funding and eligibility with the program.'),
        },
        intro: [
          {
            he: `בעמוד ${count} מסגרות גמילה מ${substance.he} ${area.he}, לפי מה שפורסם בכרטיס של כל מסגרת. לפי סוג המסגרת: ${kindsHe}. מתוכן ${publicCount} מסומנות במימון ציבורי ו־${privateCount} אינן מסומנות כך, ואת הזכאות, ההשתתפות העצמית וזמני ההמתנה יש לאשר מול המסגרת. הערים שמכוסות: ${citiesHe}. הרשימה אינה מפקד של כל המסגרות באזור ואינה המלצה רפואית. בטבלה אפשר להשוות בין המסגרות, ובכל כרטיס הפרטים מופיעים רק כפי שפורסמו.`,
            en: `This page lists ${count} ${substance.en} rehab programs ${area.en}, as published on each program's card. By setting type: ${kindsEn}. Of these, ${publicCount} are marked as publicly funded and ${privateCount} are not; confirm eligibility, any copay and waiting times with the program. Cities covered: ${citiesEn}. The list is not a census of every program in the region and is not a medical recommendation. The table lets you compare the programs, and each card shows details only as published.`,
          },
        ],
        faqs: [
          {
            question: { he: `כמה מסגרות גמילה מ${substance.he} יש ${area.he}?`, en: `How many ${substance.en} rehab programs are there ${area.en}?` },
            answer: {
              he: `במדריך ${count} מסגרות שהכרטיס שלהן מציין ${substance.he} ${area.he}, ב${allCities.length} ערים. זה מה שפורסם במדריך ולא ספירה של כל המסגרות.`,
              en: `The directory lists ${count} programs whose card mentions ${substance.en} ${area.en}, in ${allCities.length} cities. This is what the directory published, not a count of every program.`,
            },
          },
          {
            question: { he: 'אילו מהן ממומנות ציבורית?', en: 'Which of them are publicly funded?' },
            answer: {
              he: `${publicCount} מתוך ${count} מסומנות במימון ציבורי בכרטיס. סימון כזה אינו הבטחה לזכאות, ולכן כדאי לאשר מול המסגרת מה המימון, מה ההשתתפות העצמית ומה נדרש להפניה.`,
              en: `${publicCount} of ${count} are marked as publicly funded on the card. That mark is not a promise of eligibility, so confirm with the program what the funding is, any copay, and what referral is needed.`,
            },
          },
        ],
        links: [
          { to: `/rehab/${area.region}/`, he: `מרכזי גמילה ${REGION_NAME.he(area.region)}`, en: `Rehab centers ${REGION_NAME.en(area.region)}` },
          { to: `/rehab/${substance.focus}/`, he: `גמילה מ${substance.he}`, en: `${substance.focus === 'alcohol' ? 'Alcohol' : 'Drug'} rehab` },
          { to: `/rehab/${substance.free}/`, he: `גמילה מ${substance.he} בחינם ובמימון ציבורי`, en: `Free and publicly funded ${substance.en} rehab` },
        ],
      })
    }
  }
  return rows
}
