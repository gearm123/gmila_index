import { centerCountryId } from '../lib/places.ts'
import type { Center, Localized } from '../types/center.ts'

type LandingSeed = {
  slug: string
  h1: Localized
  title: Localized
  description: Localized
  intro: Localized[]
  faqs: { question: Localized; answer: Localized }[]
}

const inIsrael = (center: Center) => centerCountryId(center) === 'il'

export const landingSeeds: (LandingSeed & { match: (center: Center) => boolean })[] = [
  {
    slug: 'luxury',
    match: (center) => inIsrael(center) && !center.publicFunding && center.care.includes('residential'),
    h1: { he: 'מרכזי גמילה יוקרתיים', en: 'Luxury rehab centers' },
    title: { he: 'מרכזי גמילה יוקרתיים ופרטיים בישראל | GMILA', en: 'Luxury and private rehab centers in Israel | GMILA' },
    description: {
      he: 'מרכזי גמילה פרטיים בישראל עם שהות במקום: מסגרות שאינן מסומנות במימון ציבורי, עם הפרטים והמחיר כפי שפורסמו.',
      en: 'Private residential rehab centers in Israel: programs not marked as publicly funded, with details and prices as published.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות גמילה בישראל שיש בהן שהות במקום ושהכרטיס שלהן אינו מסומן במימון ציבורי. במדריך אין דירוג של יוקרה, ולכן הכינוי "יוקרתי" אינו הערכה שלנו של רמת האירוח או של איכות הטיפול. הופעה ברשימה פירושה רק שמדובר במסגרת עם לינה שלא סומנה כממומנת על ידי המדינה.',
        en: 'This page shows rehab programs in Israel that offer a residential stay and whose card is not marked as publicly funded. The directory has no luxury rating, so the word “luxury” is not our assessment of the accommodation or of the quality of care. Appearing on the list only means the program has overnight stays and was not marked as state funded.',
      },
      {
        he: 'בין מסגרות פרטיות יש הבדלים בגודל הבית, בחדרים, בצוות, בליווי הרפואי, במשך השהות ובטיפול ההמשך. כל פרט מופיע בכרטיס רק כפי שפורסם באתר המסגרת או במאגר, ושדה ריק נשאר ריק. כדאי להשוות כמה מסגרות, לבקר במקום אם אפשר, ולשאול מי אחראי על הטיפול ביום ובלילה.',
        en: 'Private programs differ in house size, rooms, staff, medical follow-up, length of stay, and aftercare. Each detail appears on a card only as published on the program’s site or in a register, and an empty field stays empty. It helps to compare several programs, visit if possible, and ask who is responsible for care by day and by night.',
      },
      {
        he: 'לגבי תשלום: במסגרת פרטית המשלם הוא בדרך כלל המטופל או המשפחה. לפי עמוד האשפוזיות של משרד הבריאות, העלות במסגרות פרטיות עשויה להגיע לעשרות אלפי שקלים בחודש. זו אמירה כללית, לא מחיר של מסגרת מסוימת. לפני התקשרות כדאי לבקש הצעת מחיר בכתב, לברר מה כלול בה, מהם תנאי הביטול וההחזר, איזה רישוי יש למסגרת, והאם ביטוח פרטי מכסה חלק מהעלות.',
        en: 'On payment: in a private program the person or the family usually pays. According to the Ministry of Health detox-ward page, the cost in private settings can reach tens of thousands of shekels a month. That is a general statement, not the price of a particular program. Before committing, ask for a written quote, what it includes, the cancellation and refund terms, which license the program holds, and whether private insurance covers part of the cost.',
      },
    ],
    faqs: [
      {
        question: { he: 'מה נחשב כאן למרכז גמילה פרטי?', en: 'What counts here as a private rehab center?' },
        answer: { he: 'מסגרת בישראל עם שהות במקום, שהכרטיס שלה אינו מסומן במימון ציבורי. כדאי לאשר מול המסגרת את אופן המימון.', en: 'A program in Israel with a residential stay whose card is not marked as publicly funded. Confirm the funding arrangement with the program.' },
      },
      {
        question: { he: 'כמה עולה מסגרת פרטית?', en: 'How much does a private program cost?' },
        answer: { he: 'המחיר נקבע על ידי כל מסגרת. הוא מופיע בכרטיס רק אם פורסם, ולכן יש לבקש הצעת מחיר ישירות.', en: 'Each program sets its price. It appears on the card only if published, so ask the program for a quote directly.' },
      },
      {
        question: { he: 'מה כדאי לברר לפני שבוחרים?', en: 'What should I check before choosing?' },
        answer: { he: 'רישוי, הרכב הצוות, ליווי רפואי, משך השהות, טיפול המשך, מה כלול במחיר ותנאי הביטול.', en: 'Licensing, staff, medical follow-up, length of stay, aftercare, what the price includes, and cancellation terms.' },
      },
    ],
  },
  {
    slug: 'free-alcohol',
    match: (center) => inIsrael(center) && center.publicFunding && center.focus.includes('alcohol'),
    h1: { he: 'גמילה מאלכוהול בחינם', en: 'Free alcohol rehab' },
    title: { he: 'גמילה מאלכוהול בחינם ובמימון ציבורי | GMILA', en: 'Free and publicly funded alcohol rehab in Israel | GMILA' },
    description: {
      he: 'מסגרות גמילה מאלכוהול בישראל שמסומנות במימון ציבורי. את הזכאות, ההשתתפות העצמית וזמני ההמתנה יש לאשר מול המסגרת.',
      en: 'Alcohol rehab programs in Israel marked as publicly funded. Confirm eligibility, any copay, and waiting times with the program.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין אלכוהול וגם מסומן במימון ציבורי. חלק מהמסגרות להתמכרויות ממומנות, במלואן או בחלקן, על ידי משרד הבריאות או קופות החולים, וחלק מהשירותים פועלים דרך משרד הרווחה והרשויות המקומיות.',
        en: 'This page shows programs in Israel whose card mentions alcohol and is also marked as publicly funded. Some addiction programs are funded, fully or partly, by the Ministry of Health or the health funds (kupot holim), and some services run through the Welfare Ministry and local authorities.',
      },
      {
        he: 'מימון ציבורי אינו אומר שכל אדם זכאי, או שאין שום תשלום. תנאי הקבלה משתנים בין מסגרות: גיל, מקום מגורים, הפניה, בדיקות מוקדמות וזמינות מקום. במסגרות מסוימות, ובהן קהילות טיפוליות ושירותי המשך, ייתכנו דמי השתתפות. לכן חשוב לאשר את הזכאות ואת העלות ישירות מול המסגרת לפני שמסתמכים על הרשימה.',
        en: 'Public funding does not mean everyone is eligible or that nothing is ever paid. Admission terms vary between programs: age, place of residence, referral, preliminary tests, and available places. Some settings, including therapeutic communities and follow-up services, may charge a copay. Confirm eligibility and cost directly with the program before relying on this list.',
      },
      {
        he: 'נקודות פתיחה מקובלות הן רופא המשפחה בקופת החולים, או היחידה להתמכרויות במחלקה לשירותים חברתיים ברשות המקומית. הם יכולים להסביר אילו מסמכים נדרשים ואיך מקבלים הפניה. הרשימה כוללת רק את מה שפורסם, ואינה מפקד של כל המסגרות הציבוריות. בכל כרטיס מופיעים סוג המסגרת, העיר ופרטי הקשר שפורסמו. כדאי להתקשר ולשאול אם המסגרת מקבלת כעת פונים, מאיזה אזור ובאיזה גיל, כמה זמן ממתינים, האם יש לינה, ומה קורה בסיום התוכנית. מסגרת שאינה מופיעה כאן עשויה בכל זאת לקבל מימון, אם הדבר לא פורסם בכרטיס.',
        en: 'Common starting points are a family doctor at the health fund, or the addiction unit in the local authority’s social services department. They can explain which documents are needed and how to get a referral. The list includes only what was published and is not a census of every public program. Each card shows the setting type, city, and published contact details. Call and ask whether the program is currently accepting people, from which area and age, how long the wait is, whether there are overnight stays, and what happens when the program ends.',
      },
    ],
    faqs: [
      {
        question: { he: 'האם הגמילה מאלכוהול באמת בחינם?', en: 'Is alcohol rehab really free?' },
        answer: { he: 'חלק מהמסגרות ממומנות על ידי משרד הבריאות או קופות החולים. ייתכנו דמי השתתפות או תנאים, ויש לאשר זאת מול המסגרת.', en: 'Some programs are funded by the Ministry of Health or the health funds. A copay or conditions may apply, so confirm with the program.' },
      },
      {
        question: { he: 'איך בודקים זכאות?', en: 'How do I check eligibility?' },
        answer: { he: 'פונים למסגרת עצמה, לרופא בקופת החולים או ליחידה להתמכרויות ברשות המקומית.', en: 'Ask the program itself, a health-fund doctor, or the addiction unit of the local authority.' },
      },
      {
        question: { he: 'האם צריך הפניה?', en: 'Is a referral needed?' },
        answer: { he: 'במסגרות ציבוריות רבות נדרשת הפניה או בדיקה מוקדמת. הדרישות משתנות, ולכן יש לברר מראש.', en: 'Many public settings require a referral or preliminary tests. Requirements vary, so ask in advance.' },
      },
    ],
  },
]

const freeAlcohol = landingSeeds.find((seed) => seed.slug === 'free-alcohol')!

landingSeeds.push({
  slug: 'free-drugs',
  match: (center) => inIsrael(center) && center.publicFunding && center.focus.includes('drugs'),
  h1: { he: 'גמילה מסמים בחינם', en: 'Free drug rehab' },
  title: { he: 'גמילה מסמים בחינם ובמימון ציבורי | GMILA', en: 'Free and publicly funded drug rehab in Israel | GMILA' },
  description: {
    he: 'מסגרות גמילה מסמים בישראל שמסומנות במימון ציבורי. את הזכאות, ההשתתפות העצמית וזמני ההמתנה יש לאשר מול המסגרת.',
    en: 'Drug rehab programs in Israel marked as publicly funded. Confirm eligibility, any copay, and waiting times with the program.',
  },
  intro: [
    {
      he: 'העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין סמים וגם מסומן במימון ציבורי. ברשימה יכולים להופיע אשפוזיות לגמילה גופנית, קהילות טיפוליות, מרכזי יום ומרפאות. כל מרכז גמילה מפרסם פרטים אחרים, ולכן כדאי לבדוק בכרטיס את סוג המסגרת, הכתובת והטלפון.',
      en: 'This page shows programs in Israel whose card mentions drugs and is also marked as publicly funded. The list can include detox wards, therapeutic communities, day centers and clinics. Each center publishes different details, so check the setting, address and phone on the card.',
    },
    freeAlcohol.intro[1],
    freeAlcohol.intro[2],
  ],
  faqs: [
    { question: { he: 'האם הגמילה מסמים באמת בחינם?', en: 'Is drug rehab really free?' }, answer: freeAlcohol.faqs[0].answer },
    freeAlcohol.faqs[1],
    freeAlcohol.faqs[2],
  ],
})

/** The hostel or continuation unit each card lists as a service. Operator office cards are left out. */
export const SOBER_SERVICES: Record<string, Localized> = {
  'avivim-hostel': { he: 'הוסטל המשך', en: 'An aftercare hostel' },
  'ben-yair-hasharon': { he: 'הוסטל שיקומי', en: 'A rehabilitation hostel' },
  'elpatam': { he: 'כולל הוסטל', en: 'Includes a hostel' },
  'malkishua': { he: 'כולל הוסטלים', en: 'Includes hostels' },
  'ruach-bamidbar': { he: 'כולל הוסטל בבאר שבע (לפי מידעון 2020)', en: 'Includes a hostel in Beer Sheva (per the 2020 guide)' },
  'victoria': { he: 'כולל יחידת המשך', en: 'Includes a continuation unit' },
}

landingSeeds.push({
  slug: 'sober-living',
  match: (center) => center.slug in SOBER_SERVICES,
  h1: { he: "הוסטלים ודירות מעבר לאחר גמילה", en: "Sober living: hostels and continuation units after rehab" },
  title: { he: "הוסטלים ודירות מעבר לאחר גמילה | GMILA", en: "Sober living and hostels after rehab in Israel | GMILA" },
  description: { he: "הוסטלים ויחידות המשך לאחר גמילה בישראל: מסגרות שהכרטיס שלהן מציין הוסטל או יחידת המשך.", en: "Hostels and continuation units after rehab in Israel: programs whose card mentions a hostel or a continuation unit." },
  intro: [
    { he: "הוסטל או יחידת המשך הם שלב שאחרי הגמילה והטיפול הראשוני, שבו חוזרים בהדרגה לחיים עצמאיים. ברשימה מופיעות מסגרות שהכרטיס שלהן מציין הוסטל או יחידת המשך. בחלקן זו רק אחת מכמה יחידות. תנאי הקבלה, משך השהות, המימון ומקומות פנויים יש לאשר ישירות.", en: "A hostel or continuation unit is a stage after detox and initial treatment, with a gradual return to independent living. The list shows programs whose card mentions a hostel or a continuation unit. For some it is only one of several units. Confirm admission terms, length of stay, funding and vacancies directly." },
  ],
  faqs: [
    { question: { he: "מתי עוברים להוסטל?", en: "When does someone move to a hostel?" }, answer: { he: "בדרך כלל אחרי גמילה וטיפול, לפי תנאי הקבלה של כל מקום.", en: "Usually after detox and treatment, according to each place’s admission terms." } },
    { question: { he: "האם יש מימון ציבורי?", en: "Is public funding available?" }, answer: { he: "זה משתנה בין המסגרות. יש לברר מול המקום או מול היחידה להתמכרויות ברשות המקומית.", en: "It varies. Check with the place or the local authority addiction unit." } },
  ],
})

/** Replaces the copy of the existing /rehab/gambling/ page. */
export const gamblingLanding: LandingSeed = {
  slug: 'gambling',
  h1: { he: 'גמילה מהימורים', en: 'Gambling rehab' },
  title: { he: 'גמילה מהימורים – מרכזים ומטפלים בישראל | GMILA', en: 'Gambling rehab: centers and therapists in Israel | GMILA' },
  description: {
    he: 'גמילה מהימורים בישראל: מרכזים ומטפלים שפרסמו טיפול בהימורים, עם סוג המסגרת, פרטי הקשר ומידע על מימון.',
    en: 'Gambling rehab in Israel: centers and therapists that published gambling care, with setting type, contacts, and funding information.',
  },
  intro: [
    {
      he: 'העמוד מציג מרכזים שהכרטיס שלהם מציין הימורים, ולצדם מטפלים שאתר שלהם מפרסם טיפול בנושא. הכוונה להימורים מכל סוג שהמסגרת עצמה ציינה, ובדרך כלל הפרטים המדויקים, כמו הימורים מקוונים או הימורי ספורט, מופיעים רק אם פורסמו.',
      en: 'This page shows centers whose card mentions gambling, along with therapists whose own site publishes care for it. It covers whatever kinds of gambling the program itself named; specifics such as online or sports betting appear only when published.',
    },
    {
      he: 'סוגי המסגרות כוללים מרפאות וטיפול ללא לינה, מרכזי יום, ובחלק מהמקרים פנימיות או קהילות טיפוליות. לפי עמוד הגמילה של משרד הבריאות, התמכרויות התנהגותיות כגון הימורים מטופלות בעיקר במרפאה. טיפול יכול לכלול שיחות פרטניות, קבוצות וליווי למשפחה, אך ההרכב שונה בכל מקום, וכדאי לשאול עליו ישירות.',
      en: 'Settings include clinics and care without an overnight stay, day centers, and in some cases residential programs or therapeutic communities. According to the Ministry of Health rehab page, behavioral addictions such as gambling are treated mainly in a clinic. Care can include individual sessions, groups, and family support, but the mix differs from place to place, so ask directly.',
    },
    {
      he: 'לגבי מימון: יש שירותים ציבוריים, למשל דרך היחידה להתמכרויות במחלקה לשירותים חברתיים ברשות המקומית, ויש מרפאות ומטפלים פרטיים בתשלום. זכאות, השתתפות עצמית וזמני המתנה משתנים, ויש לאשר אותם מול המסגרת. מחיר מופיע בכרטיס רק אם פורסם. הרשימה אינה דירוג ואינה המלצה על מסגרת מסוימת. בפנייה ראשונה אפשר לשאול מי מעביר את הטיפול, באיזו תדירות נפגשים, האם יש קבוצה ייעודית להימורים, האם משתפים בני משפחה, והאם הטיפול מתקיים גם מרחוק. כדאי גם לברר מהו משך התוכנית ומה כלול בעלות.',
      en: 'On funding: there are public services, for example through the addiction unit in the local authority’s social services department, and there are paid private clinics and therapists. Eligibility, copays, and waiting times vary and should be confirmed with the program. A price appears on a card only if published. The list is not a ranking or a recommendation of any program. On first contact you can ask who provides the care, how often sessions meet, whether there is a gambling-specific group, whether family takes part, and whether remote sessions are offered.',
    },
  ],
  faqs: [
    {
      question: { he: 'היכן מטפלים בהתמכרות להימורים?', en: 'Where is gambling addiction treated?' },
      answer: { he: 'במרפאות, במרכזי יום, אצל מטפלים ובחלק מהמסגרות עם לינה. סוג המסגרת כתוב בכל כרטיס.', en: 'In clinics, day centers, with therapists, and in some residential programs. Each card states the setting.' },
    },
    {
      question: { he: 'האם יש טיפול במימון ציבורי?', en: 'Is there publicly funded care?' },
      answer: { he: 'יש שירותים ציבוריים. את הזכאות ואת ההשתתפות העצמית יש לאשר מול המסגרת או מול היחידה להתמכרויות ברשות.', en: 'There are public services. Confirm eligibility and any copay with the program or the local authority’s addiction unit.' },
    },
    {
      question: { he: 'האם בני משפחה יכולים לפנות?', en: 'Can family members get in touch?' },
      answer: { he: 'אפשר לפנות למסגרת או ליחידה להתמכרויות ולשאול על ליווי למשפחה. לא כל מקום מציע זאת.', en: 'Family can contact a program or the addiction unit and ask about family support. Not every place offers it.' },
    },
  ],
}
