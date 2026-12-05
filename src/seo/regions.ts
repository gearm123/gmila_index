import type { Localized } from '../types/center.ts'
import type { RegionId } from '../lib/regions.ts'

type RegionSeed = {
  region: RegionId
  h1: Localized
  title: Localized
  description: Localized
  intro: Localized[]
  faqs: { question: Localized; answer: Localized }[]
}

const TYPES: Localized = {
  he: 'סוגי המסגרות במדריך כוללים אשפוזיות לגמילה גופנית של מספר שבועות, קהילות טיפוליות ופנימיות לשהות של כמה חודשים, מרכזי יום שמגיעים אליהם וחוזרים הביתה, ומרפאות לטיפול ללא לינה, כולל מרפאות של קופות החולים ומכונים פרטיים. לא כל סוג קיים בכל עיר, וסוג המסגרת כתוב בכל כרטיס.',
  en: 'The types of frameworks in this directory include detox wards for a physical withdrawal stay of several weeks, therapeutic communities and residential programs lasting several months, day centers that people attend before going home, and clinics for care without an overnight stay, including health-fund clinics and private institutes. Not every type exists in every city, and each card states its type.',
}

const FUNDING: Localized = {
  he: 'לגבי מימון: לפי עמוד האשפוזיות של משרד הבריאות, הטיפול במסגרות הציבוריות ממומן על ידי המשרד ונכלל בסל הבריאות, ואילו במסגרות פרטיות העלות עשויה להגיע לעשרות אלפי שקלים בחודש. בקהילות טיפוליות ובמסגרות המשך של משרד הרווחה ייתכן דמי השתתפות. הפניה למסגרת ציבורית עוברת בדרך כלל דרך רופא בקופת החולים או דרך היחידה להתמכרויות ברשות המקומית. מחיר מופיע בכרטיס רק אם פורסם, ולכן כדאי לברר ישירות מול המסגרת תנאי קבלה, זמני המתנה ועלות.',
  en: 'On funding: according to the Ministry of Health detox-ward page, treatment in public settings is funded by the ministry and included in the health basket, while the cost in private settings can reach tens of thousands of shekels a month. Therapeutic communities and follow-up services of the Welfare Ministry may involve a copay. A referral to a public setting usually goes through a health-fund doctor or the addiction unit of the local authority. A price appears on a card only when it was published, so confirm admission terms, waiting times, and cost directly with the program.',
}

function faqs(where: Localized): RegionSeed['faqs'] {
  return [
    {
      question: { he: `אילו סוגי מסגרות גמילה יש ${where.he}?`, en: `What types of rehab frameworks are there ${where.en}?` },
      answer: {
        he: 'בעמוד מופיעים כרטיסים של אשפוזיות, קהילות טיפוליות, מרכזי יום ומרפאות, לפי מה שפורסם. הרשימה אינה מפקד של כל המסגרות באזור.',
        en: 'The page shows cards for detox wards, therapeutic communities, day centers, and clinics, according to what was published. The list is not a census of every program in the region.',
      },
    },
    {
      question: { he: 'מה ההבדל בין מימון ציבורי למסגרת פרטית?', en: 'How does public funding differ from a private program?' },
      answer: {
        he: 'במסגרת ציבורית המימון הוא של המדינה, ולעיתים יש דמי השתתפות, והקבלה כרוכה בהפניה. במסגרת פרטית המשלם הוא המטופל או המשפחה, והמחיר נקבע על ידי המסגרת.',
        en: 'In a public setting the state funds the care, sometimes with a copay, and admission involves a referral. In a private program the person or family pays, and the program sets the price.',
      },
    },
    {
      question: { he: 'איך פונים למסגרת?', en: 'How do I contact a program?' },
      answer: {
        he: 'פרטי הקשר שפורסמו מופיעים בכל כרטיס. לגבי מסגרות ציבוריות אפשר לפנות לרופא בקופת החולים או ליחידה להתמכרויות במחלקה לשירותים חברתיים ברשות המקומית.',
        en: 'Published contact details appear on each card. For public settings, you can approach a health-fund doctor or the addiction unit in the local authority’s social services department.',
      },
    },
  ]
}

export const regionSeeds: RegionSeed[] = [
  {
    region: 'north',
    h1: { he: 'מרכזי גמילה בצפון', en: 'Rehab centers in northern Israel' },
    title: {
      he: 'מרכזי גמילה מסמים ואלכוהול בצפון | אשפוזיות וקהילות | GMILA',
      en: 'Drug and alcohol rehab in northern Israel | GMILA',
    },
    description: {
      he: 'מרכזי גמילה מסמים ואלכוהול בצפון: אשפוזיות, קהילות טיפוליות, מרכזי יום ומרפאות, מחיפה והגליל ועד אזור חדרה וקיסריה.',
      en: 'Drug and alcohol rehab in northern Israel: detox wards, therapeutic communities, day centers and clinics, from Haifa and the Galilee to Hadera.',
    },
    intro: [
      {
        he: 'העמוד מרכז מסגרות גמילה מסמים, מאלכוהול ומהתמכרויות נוספות שפורסמו בצפון הארץ. הערים והיישובים המכוסים כוללים את חיפה, עכו, קרית אתא, קרית ים, רמת ישי, מגדל העמק, עפולה, טייבה בעמק, עיילבון, טבריה ומלכישוע, וכן את אזור חוף הכרמל ומנשה: חדרה, אור עקיבא, קיסריה, שדות ים, פרדס חנה-כרכור, חריש ובאקה אל-גרביה.',
        en: 'This page gathers rehab frameworks for drug, alcohol, and other addictions that were published in northern Israel. The cities and communities covered include Haifa, Acre, Kiryat Ata, Kiryat Yam, Ramat Yishai, Migdal HaEmek, Afula, Tayibe in the Jezreel Valley, Eilabun, Tiberias, and Malkishua, as well as the Hadera and Carmel coast area: Hadera, Or Akiva, Caesarea, Sdot Yam, Pardes Hanna-Karkur, Harish, and Baqa al-Gharbiyye.',
      },
      TYPES,
      FUNDING,
    ],
    faqs: faqs({ he: 'בצפון', en: 'in the north' }),
  },
  {
    region: 'center',
    h1: { he: 'מרכזי גמילה במרכז', en: 'Rehab centers in central Israel' },
    title: {
      he: 'מרכזי גמילה מסמים ואלכוהול במרכז הארץ | אשפוזיות וקהילות | GMILA',
      en: 'Drug and alcohol rehab in central Israel | GMILA',
    },
    description: {
      he: 'מרכזי גמילה מסמים ואלכוהול במרכז הארץ: אשפוזיות, קהילות טיפוליות, מרכזי יום ומרפאות בגוש דן, בשרון ובשפלה.',
      en: 'Drug and alcohol rehab in central Israel: detox wards, therapeutic communities, day centers and clinics in Gush Dan, the Sharon and the Shfela.',
    },
    intro: [
      {
        he: 'העמוד מרכז מסגרות גמילה מסמים, מאלכוהול ומהתמכרויות נוספות שפורסמו במרכז הארץ. בגוש דן מכוסות תל אביב-יפו, רמת גן, בני ברק, בת ים, חולון, סביון ויהוד. בשרון: נתניה, כפר סבא, רעננה, הוד השרון, רמת השרון, כפר שמריהו, בני ציון, חרוצים, קדימה, אבן יהודה, פרדסיה, כפר יונה, טירה וטייבה. בהמשך המרכז והשפלה: פתח תקווה, ראשון לציון, באר יעקב, לוד, רמלה וקרית עקרון. באזור ירושלים: ירושלים, בית שמש וגבעת שמש.',
        en: 'This page gathers rehab frameworks for drug, alcohol, and other addictions that were published in central Israel. In Gush Dan it covers Tel Aviv-Yafo, Ramat Gan, Bnei Brak, Bat Yam, Holon, Savyon, and Yehud. In the Sharon: Netanya, Kfar Saba, Ra’anana, Hod HaSharon, Ramat Hasharon, Kfar Shmaryahu, Bnei Zion, Harutzim, Kadima, Even Yehuda, Pardesiya, Kfar Yona, Tira, and Tayibe. Further across the center and the Shfela: Petah Tikva, Rishon LeZion, Beer Yaakov, Lod, Ramla, and Kiryat Ekron. In the Jerusalem area: Jerusalem, Beit Shemesh, and Givat Shemesh.',
      },
      TYPES,
      FUNDING,
    ],
    faqs: faqs({ he: 'במרכז הארץ', en: 'in central Israel' }),
  },
  {
    region: 'south',
    h1: { he: 'מרכזי גמילה בדרום', en: 'Rehab centers in southern Israel' },
    title: { he: 'מרכזי גמילה בדרום – באר שבע, אשדוד, אשקלון והסביבה | GMILA', en: 'Rehab in southern Israel – Beer Sheva, Ashdod, Ashkelon | GMILA' },
    description: {
      he: 'מרכזי גמילה בדרום: מסגרות שפורסמו בבאר שבע, אשדוד, אשקלון, קרית גת, רמת נגב ואילת, עם סוג המסגרת ופרטי קשר.',
      en: 'Rehab centers in southern Israel: programs in Beer Sheva, Ashdod, Ashkelon, Kiryat Gat, Ramat Negev and Eilat.',
    },
    intro: [
      {
        he: 'העמוד מרכז מסגרות גמילה מסמים, מאלכוהול ומהתמכרויות נוספות שפורסמו בדרום הארץ: בבאר שבע, באשדוד, באשקלון, בקרית גת, ברמת נגב ובאילת. מרכז גמילה קרוב לבית יכול להקל על ההגעה לטיפול יום או למרפאה, ואילו בשהות עם לינה המרחק משפיע בעיקר על ביקורים והמשך הקשר. כדאי לבדוק בכל כרטיס את סוג המסגרת והמימון, ולאשר זמינות מול המקום.',
        en: 'This page gathers rehab programs for drug, alcohol and other addictions published in southern Israel: Beer Sheva, Ashdod, Ashkelon, Kiryat Gat, Ramat Negev and Eilat. A center close to home can make day care or a clinic easier to attend, while for a residential stay distance mainly affects visits and later contact. Check the setting and funding on each card and confirm availability with the place.',
      },
      TYPES,
      FUNDING,
    ],
    faqs: faqs({ he: 'בדרום', en: 'in the south' }),
  },
]
