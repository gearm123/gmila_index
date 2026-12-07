import { centers } from '../data/centers.ts'
import { centerCountryId } from '../lib/places.ts'
import type { Center, Localized } from '../types/center.ts'
import type { Topic } from './topics.ts'

const L = (he: string, en: string): Localized => ({ he, en })
const qa = (qHe: string, qEn: string, aHe: string, aEn: string) => ({ question: L(qHe, qEn), answer: L(aHe, aEn) })

export type AfterList = {
  heading: Localized
  /** Two-sentence direct answer, then practical paragraphs. */
  paragraphs: Localized[]
  bullets?: Localized[]
  bulletsHeading?: Localized
  links?: { to: string; he: string; en: string }[]
  faqs: { question: Localized; answer: Localized }[]
}

const SAFETY = L(
  'המידע כאן כללי ואינו ייעוץ רפואי. במצב חירום מתקשרים למד״א 101, ולתמיכה נפשית לער״ן 1201.',
  'This is general information, not medical advice. In an emergency call Magen David Adom 101, and for emotional support ERAN 1201.',
)
const FREE = { to: '/guides/free-rehab/', he: 'איך מקבלים טיפול גמילה בחינם?', en: 'How do you get free rehab treatment?' }
const MATCH = { to: '/match/', he: 'שאלון התאמה למסגרת גמילה', en: 'Rehab matching quiz' }
const CONTACT = { to: '/contact/', he: 'צרו קשר', en: 'Contact us' }

/** Guides appended below the list of an existing /rehab/ page, keyed by slug. */
export const afterListBySlug: Record<string, AfterList> = {
  religious: {
    heading: L('מה לשאול מסגרת כשמחפשים התאמה דתית', 'What to ask a program when looking for a religious setting'),
    paragraphs: [
      L(
        'התאמה דתית מורכבת מפרטים רבים, והדרך הבטוחה לבדוק אותה היא לשאול את המסגרת ישירות לפני הקבלה. הרשימה למעלה כוללת רק מסגרות שהכרטיס שלהן מציין התאמה לציבור דתי או חרדי, ואת הפרטים בפועל יש לאשר מול כל מסגרת.',
        'A religious fit is made of many details, and the safe way to check it is to ask the program directly before admission. The list above includes only programs whose card mentions a religious or Haredi setting, and the actual details should be confirmed with each program.',
      ),
      L('אלו שאלות לשאול, לא עובדות על מסגרת מסוימת. התשובות משתנות בין מקומות.', 'These are questions to ask, not facts about any particular program. Answers differ from place to place.'),
    ],
    bulletsHeading: L('שאלות לשאול', 'Questions to ask'),
    bullets: [
      L('כשרות: איזו השגחה יש על המטבח, והאם אפשר להביא אוכל מהבית?', 'Kashrut: what supervision does the kitchen have, and can food be brought from home?'),
      L('שבת וחגים: מה סדר היום בשבת ובחגים, והאם הטיפול נמשך בהם?', 'Shabbat and holidays: what is the routine on Shabbat and holidays, and does treatment continue?'),
      L('זמני תפילה: האם יש מניין ומקום לתפילה, ואיך משתלבים בו מטופלים?', 'Prayer times: is there a minyan and a place to pray, and how do residents take part?'),
      L('הפרדה בין המינים: איך מאורגנים החדרים, הקבוצות והמפגשים?', 'Gender separation: how are rooms, groups and sessions organized?'),
      L('צוות: האם יש אנשי צוות דתיים, ומי מהם זמין לשיחה?', 'Staff: is religious staff available, and who can I speak with?'),
      L('ביקורי משפחה: מתי ואיך אפשר לבקר, ומה נהוג בשבת ובחגים?', 'Family visits: when and how can family visit, including on Shabbat and holidays?'),
    ],
    links: [MATCH],
    faqs: [
      qa('איך יודעים אם מסגרת מתאימה לציבור דתי?', 'How do I know if a program suits a religious person?', 'שואלים אותה ישירות. הכרטיס מציין רק מה שפורסם, ולכן כדאי לאשר כל פרט לפני הקבלה.', 'Ask the program directly. The card states only what was published, so confirm each detail before admission.'),
      qa('האם התאמה דתית מבטיחה טיפול מתאים?', 'Does a religious fit guarantee suitable care?', 'לא. התאמה דתית היא היבט אחד, ובחירת מסגרת נשענת גם על סוג הטיפול, הצוות והמימון.', 'No. A religious fit is one aspect; choosing a program also depends on the type of care, staff and funding.'),
      qa('אפשר לשאול לפני שמחליטים?', 'Can I ask before deciding?', 'כן. אפשר להתקשר, לשאול ולבקר לפני הקבלה.', 'Yes. You can call, ask and visit before admission.'),
    ],
  },
  youth: {
    heading: L('מדריך להורים', 'A guide for parents'),
    paragraphs: [
      L(
        'אם אתם מודאגים מנער או נערה, אפשר לפנות לייעוץ כבר עכשיו, גם בלי אבחון ובלי שהוחלט על טיפול. היחידה לטיפול בהתמכרויות ברשות המקומית מטפלת גם בבני משפחה, ולכן אפשר להתחיל בה כהורים.',
        'If you are worried about a teenager, you can ask for guidance now, without a diagnosis and before any decision about treatment. The local authority addiction unit also serves family members, so parents can start there.',
      ),
      L(
        'סימנים כלליים שכדאי לשים לב אליהם: שינוי פתאומי בשינה, בלימודים או בחברים, התרחקות מהמשפחה, סודיות, שינויי מצב רוח או כסף שנעלם. סימנים אלו יכולים לנבוע ממגוון סיבות ואינם מוכיחים שימוש בחומרים. אין בהם אבחנה, ואיש מקצוע יכול לעזור להבין את התמונה.',
        'General signs worth noticing: a sudden change in sleep, school or friends, pulling away from family, secrecy, mood changes or money going missing. These can have many causes and do not prove substance use. They are not a diagnosis, and a professional can help make sense of the picture.',
      ),
      L(
        'צעדים ראשונים: שיחה רגועה עם הנער או הנערה, מתוך הקשבה ובלי האשמה; פנייה ליחידה להתמכרויות ברשות המקומית; ובדיקת מסגרות לנוער, כולל תנאי קבלה וגיל מינימום, שנקבעים בכל מסגרת בנפרד.',
        'First steps: a calm conversation with the teenager, listening without blame; contacting the addiction unit in the local authority; and checking youth programs, including admission terms and minimum age, which each program sets separately.',
      ),
    ],
    bulletsHeading: L('שאלות לשאול מסגרת לנוער', 'Questions to ask a youth program'),
    bullets: [
      L('מהו טווח הגילאים, והאם יש הפרדה בין צעירים ובוגרים?', 'What is the age range, and are younger and older participants kept apart?'),
      L('האם יש לימודים או שילוב במערכת החינוך בזמן הטיפול?', 'Is there schooling or contact with the education system during treatment?'),
      L('איך מעורבים ההורים, ומה מידת המידע שהם מקבלים?', 'How are parents involved, and how much information do they receive?'),
      L('מי הצוות, ואילו הכשרות יש לו לעבודה עם נוער?', 'Who is the staff, and what training do they have for working with youth?'),
      L('מה העלות, מי מממן, ומה קורה בתום התוכנית?', 'What does it cost, who funds it, and what happens when the program ends?'),
    ],
    links: [{ to: '/guides/screens-gaming/', he: 'התמכרות למסכים ולמשחקי מחשב – מדריך להורים', en: 'Screen and gaming addiction – a guide for parents' }, FREE, MATCH],
    faqs: [
      qa('מתי כדאי לפנות לעזרה?', 'When is it time to ask for help?', 'כשההורים מודאגים, אפשר לפנות. אין צורך לחכות לאבחון או להוכחה.', 'When parents are worried, they can reach out. There is no need to wait for a diagnosis or proof.'),
      qa('למי פונים קודם?', 'Whom should I contact first?', 'ליחידה לטיפול בהתמכרויות ברשות המקומית, שמטפלת גם בבני משפחה, או לרופא המשפחה.', 'The addiction unit in the local authority, which also serves family members, or the family doctor.'),
      qa('האם כל המסגרות כאן מיועדות לנוער?', 'Are all programs here for youth?', 'לא. הרשימה כוללת מסגרות שהכרטיס שלהן מציין נוער, וגיל הקבלה מופיע רק אם פורסם. יש לאשר אותו מול המסגרת.', 'No. The list includes programs whose card mentions youth, and an admission age appears only if published. Confirm it with the program.'),
    ],
  },
}

function stating(test: (center: Center) => boolean) {
  return centers.filter((center) => centerCountryId(center) === 'il' && test(center))
}
const isEnglish = (center: Center) => /\bEnglish\b/i.test(center.languages.en) || center.languages.he.includes('אנגלית')
const isArabic = (center: Center) => /\bArabic\b/i.test(center.languages.en) || center.languages.he.includes('ערבית')

const NOT_ENOUGH = (he: string, en: string) => L(he, en)

function languagePage(opts: {
  slug: string
  test: (center: Center) => boolean
  h1: Localized
  titleEn: (count: number) => string
  titleHe: (count: number) => string
  description: Localized
  intro: Localized[]
  sections: Topic['sections']
  faqs: Topic['faqs']
}): Topic {
  const count = stating(opts.test).length
  const listed = count >= 3
  const note = listed
    ? L(`${count} מסגרות מציינות בכרטיס את השפה, והן מופיעות למטה.`, `${count} programs state the language on their card, and they are listed below.`)
    : NOT_ENOUGH(
        `כרגע ${count < 1 ? 'אין' : count === 1 ? 'מסגרת אחת' : `${count} מסגרות`} במדריך ${count < 1 ? 'שמציינות' : 'שמציינת'} את השפה בכרטיס, ולכן אין כאן רשימה. אם אתם מחפשים טיפול בשפה הזו, אפשר ליצור קשר ונעזור לברר.`,
        `Currently ${count === 0 ? 'no program' : count === 1 ? 'one program' : `${count} programs`} in the directory ${count === 1 ? 'states' : 'state'} this language on the card, so there is no list here. If you are looking for care in this language, contact us and we will help you check.`,
      )
  return {
    slug: opts.slug,
    group: listed ? 'landing' : 'question',
    rehabPath: true,
    published: '2026-12-06',
    match: listed ? opts.test : undefined,
    h1: opts.h1,
    title: L(opts.titleHe(count), opts.titleEn(count)),
    description: opts.description,
    intro: [...opts.intro, note],
    sections: opts.sections,
    faqs: opts.faqs,
    links: [FREE, MATCH, CONTACT],
  }
}

let cachedAudience: Topic[] | null = null

export function audienceTopics(): Topic[] {
  if (cachedAudience) return cachedAudience
  const english = languagePage({
    slug: 'english-speaking',
    test: isEnglish,
    h1: L('מרכזי גמילה עם טיפול באנגלית', 'Rehab in Israel for English speakers'),
    titleEn: (count) => (count >= 3 ? `Rehab in Israel for English Speakers – ${count} Centers | GMILA` : 'Rehab in Israel for English Speakers – A Guide | GMILA'),
    titleHe: (count) => (count >= 3 ? `מרכזי גמילה עם טיפול באנגלית – ${count} מסגרות | GMILA` : 'מרכזי גמילה עם טיפול באנגלית – מדריך | GMILA'),
    description: L(
      'מדריך למי שמחפש גמילה בישראל בשפה האנגלית: איך המערכת בנויה, ומה לשאול לפני שבוחרים. כולל אפשרות ליצור קשר.',
      'A guide for olim, tourists and English-speaking families looking for rehab in Israel: how the system works and what to ask before choosing.',
    ),
    intro: [
      L(
        'אם אתם עולים, תיירים או משפחה דוברת אנגלית, כדאי לברר מראש באיזו שפה מתנהל הטיפול עצמו, ולא רק איך משוחחים בפנייה הראשונה. העמוד מציג רק מסגרות שהכרטיס שלהן מציין אנגלית.',
        'If you are an oleh, a visitor or an English-speaking family, ask in advance in which language the treatment itself is held, not only the first phone call. This page lists only programs whose card states English.',
      ),
    ],
    sections: [
      {
        heading: L('איך המערכת בנויה, בקווים כלליים', 'How the system works, in general terms'),
        paragraphs: [
          L('יש מסגרות ציבוריות, שהגישה אליהן היא בדרך כלל דרך היחידה להתמכרויות ברשות המקומית או דרך הפניה, ויש מסגרות פרטיות בתשלום. הזכאות, ההשתתפות העצמית וזמני ההמתנה נקבעים בכל מקום ויש לאשר אותם מולו.', 'There are public programs, usually reached through the local authority addiction unit or by referral, and paid private programs. Eligibility, copays and waiting times are set by each place and should be confirmed with it.'),
          L('התהליך מתחיל לא פעם באשפוזית לגמילה גופנית, ואחריה עוברים לקהילה טיפולית, למרכז יום או לטיפול ללא לינה בקהילה. לא כל אדם עובר את כל השלבים, והרופא או איש הטיפול קובעים מה מתאים.', 'The process often starts in an inpatient detox ward, followed by a therapeutic community, a day center or outpatient care in the community. Not everyone goes through every stage, and a doctor or clinician decides what fits.'),
        ],
      },
      {
        heading: L('מה לשאול לפני שבוחרים', 'What to ask before choosing'),
        paragraphs: [
          L('באיזו שפה מתקיימות השיחות הפרטניות והקבוצות, ומי בצוות מנחה אותן?', 'In which language are individual sessions and groups held, and who on the staff leads them?'),
          L('האם החומרים, ההסכמות והמסמכים זמינים באנגלית, ואילו מסמכים נדרשים: זיהוי, סיכומים רפואיים, ומסמכי ביטוח?', 'Are materials, consent forms and documents available in English, and which documents are needed: ID, medical summaries and insurance papers?'),
          L('האם הביטוח הפרטי או ביטוח הנסיעות מכסים חלק מהעלות, ואילו אישורים המסגרת יכולה להנפיק?', 'Do private or travel insurance cover part of the cost, and which confirmations can the program issue?'),
          L('איך אפשר לערב בני משפחה מחו״ל: שיחות מרחוק, עדכונים ומועדי ביקור?', 'How can family abroad be involved: remote calls, updates and visiting times?'),
        ],
      },
      { heading: L('הערה', 'Note'), paragraphs: [SAFETY] },
    ],
    faqs: [
      qa('איך יודעים שהטיפול באנגלית?', 'How do I know care is in English?', 'שואלים את המסגרת ישירות. כרטיס מציין שפה רק אם פורסמה, ושדה ריק אינו אומר שאין.', 'Ask the program directly. A card states a language only when published, and an empty field does not mean it is not offered.'),
      qa('האם אפשר לקבל טיפול ציבורי כתייר?', 'Can a visitor get public treatment?', 'הזכאות משתנה. יש לברר מול המסגרת או היחידה להתמכרויות ברשות המקומית.', 'Eligibility varies. Check with the program or the local authority addiction unit.'),
      qa('מה עושים אם אין מסגרת ברשימה?', 'What if no program is listed?', 'אפשר ליצור איתנו קשר, ונעזור לברר אפשרויות.', 'You can contact us and we will help check options.'),
    ],
  })
  const arabic = languagePage({
    slug: 'arabic-speaking',
    test: isArabic,
    h1: L('מרכזי גמילה עם טיפול בערבית', 'Rehab centers with treatment in Arabic'),
    titleEn: (count) => (count >= 3 ? `Rehab in Arabic in Israel – ${count} Centers | GMILA` : 'Rehab in Arabic in Israel – A Guide | GMILA'),
    titleHe: (count) => (count >= 3 ? `מרכזי גמילה עם טיפול בערבית – ${count} מסגרות | GMILA` : 'מרכזי גמילה עם טיפול בערבית – מדריך | GMILA'),
    description: L(
      'גמילה בערבית בישראל: למה חשוב לקבל טיפול בשפה שלכם, מה לשאול מסגרת, וכיצד לברר זכאות. הרשימה כוללת רק מסגרות שציינו ערבית.',
      'Rehab in Arabic in Israel: why care in your own language matters, what to ask a program, and how to check eligibility. Only programs that state Arabic are listed.',
    ),
    intro: [
      L(
        'טיפול בשפה שבה אתם חושבים ומרגישים מקל לתאר קשיים, להבין הנחיות ולהשתתף בקבוצות. העמוד כולל רק מסגרות שהכרטיס שלהן מציין ערבית, ואינו מסיק זאת ממיקום המסגרת.',
        'Care in the language you think and feel in makes it easier to describe difficulties, follow instructions and take part in groups. This page includes only programs whose card states Arabic, and does not infer it from where a program is located.',
      ),
    ],
    sections: [
      {
        heading: L('מה לשאול לפני שבוחרים', 'What to ask before choosing'),
        paragraphs: [
          L('באיזו שפה מתקיימות השיחות הפרטניות והקבוצות, ומי בצוות מנחה אותן?', 'In which language are individual sessions and groups held, and who on the staff leads them?'),
          L('האם החומרים והמסמכים זמינים בערבית, והאם אפשר לקבל הסבר בעל פה?', 'Are materials and documents available in Arabic, and can things be explained orally?'),
          L('איך ניתן לערב בני משפחה, ובאיזו שפה מתקיימים המפגשים איתם?', 'How can family be involved, and in which language are family meetings held?'),
          L('מה תנאי הקבלה, העלות והמימון, ומה קורה בתום התוכנית?', 'What are the admission terms, cost and funding, and what happens when the program ends?'),
        ],
      },
      {
        heading: L('איפה מתחילים', 'Where to start'),
        paragraphs: [
          L('היחידה לטיפול בהתמכרויות ברשות המקומית מטפלת גם בבני משפחה, ואפשר לשאול אותה אם היא פועלת בערבית. מידע על מסלול ציבורי מופיע במדריך על גמילה בחינם.', 'The addiction unit in the local authority also serves family members, and you can ask whether it operates in Arabic. Information on the public route is in the guide on free rehab.'),
          SAFETY,
        ],
      },
    ],
    faqs: [
      qa('איך יודעים שהטיפול בערבית?', 'How do I know care is in Arabic?', 'שואלים את המסגרת ישירות. הכרטיס מציין שפה רק אם פורסמה.', 'Ask the program directly. A card states a language only when published.'),
      qa('על מה מבוססת הרשימה?', 'What is the list based on?', 'רק על שפה שצוינה בכרטיס, ולא על מיקום המסגרת. מסגרת שלא פרסמה שפה אינה מופיעה.', 'Only on a language stated on the card, not on where a program is. A program that did not publish a language is not listed.'),
      qa('מה עושים אם אין מסגרת ברשימה?', 'What if no program is listed?', 'אפשר ליצור איתנו קשר, או לפנות ליחידה להתמכרויות ברשות המקומית.', 'You can contact us, or approach the addiction unit in your local authority.'),
    ],
  })
  const lgbtq: Topic = {
    slug: 'lgbtq',
    group: 'question',
    published: '2026-12-06',
    h1: L('גמילה ולהט״ב: איך לבחור מסגרת בטוחה', 'Rehab and LGBTQ: how to choose a safe program'),
    title: L('גמילה ולהט״ב – איך לבחור מסגרת בטוחה | GMILA', 'Rehab and LGBTQ – how to choose a safe program | GMILA'),
    description: L(
      'מדריך לבחירת מסגרת גמילה בטוחה: פרטיות וסודיות, שאלות על חדרים וזהות מגדרית, הכשרת צוות, טיפול בתלונות ושילוב בן או בת זוג.',
      'A guide to choosing a safe rehab program: privacy and confidentiality, questions on rooming and gender identity, staff training, complaints, and partner involvement.',
    ),
    intro: [
      L(
        'מסגרת בטוחה היא מסגרת שמוכנה לענות בבירור על שאלות בנושא פרטיות, חדרים, צוות וטיפול בתלונות, ואפשר לשאול אותה כבר לפני הקבלה. המדריך אינו ממליץ על מסגרת מסוימת ואינו קובע מה מציעה מסגרת כלשהי.',
        'A safe program is one that can answer clearly about privacy, rooming, staff and complaints, and you can ask it before admission. This guide does not recommend any program and does not state what any program offers.',
      ),
    ],
    sections: [
      {
        heading: L('פרטיות וסודיות', 'Privacy and confidentiality'),
        paragraphs: [
          L('מי רואה את התיק שלי ומה נרשם בו?', 'Who sees my file and what is recorded in it?'),
          L('מה מועבר לבני משפחה, למעסיק או לחברת הביטוח, ובאילו תנאים, ומי מחליט?', 'What is shared with family, an employer or an insurer, under what conditions, and who decides?'),
          L('האם אפשר להחליט בעצמי מי יקבל מידע, ולשנות החלטה בהמשך?', 'Can I decide who receives information, and change that later?'),
        ],
      },
      {
        heading: L('שאלות לשאול את המסגרת', 'Questions to ask a program'),
        paragraphs: [
          L('חדרים וזהות מגדרית: איך משבצים בחדרים, ואיך מתחשבים בזהות מגדרית ובשם ובכינוי שאני מבקש או מבקשת?', 'Rooming and gender identity: how are rooms assigned, and how are gender identity and my name and pronouns taken into account?'),
          L('הכשרת צוות: האם הצוות עבר הדרכה בנושא, ומי מוסמך לענות על שאלות כאלה?', 'Staff training: has the staff had training on the subject, and who is able to answer such questions?'),
          L('תלונות על אפליה: איך מגישים תלונה, מי מטפל בה, ומה קורה אחר כך?', 'Discrimination complaints: how is a complaint made, who handles it, and what happens next?'),
          L('בן או בת זוג ומשפחה: האם אפשר לשלב בן או בת זוג או בני משפחה לפי בחירתי, ובאילו מפגשים?', 'Partner and family: can a partner or family members of my choosing take part, and in which sessions?'),
        ],
      },
      {
        heading: L('אפשר לשאול לפני הקבלה', 'You can ask before admission'),
        paragraphs: [
          L('שיחת היכרות, סיור או שאלות בטלפון הם בקשות סבירות. אם התשובות אינן ברורות, מותר להמשיך לבדוק מסגרות אחרות. הרשימות והשאלון באתר עוזרים להשוות.', 'An introductory call, a visit or questions by phone are reasonable requests. If the answers are not clear, you may keep checking other programs. The lists and the quiz on this site help compare.'),
          SAFETY,
        ],
      },
    ],
    faqs: [
      qa('האם אפשר לשאול על כל זה לפני הקבלה?', 'Can I ask all this before admission?', 'כן. שאלות על פרטיות, חדרים וצוות הן חלק סביר מבחירת מסגרת.', 'Yes. Questions on privacy, rooming and staff are a reasonable part of choosing a program.'),
      qa('האם המדריך ממליץ על מסגרת?', 'Does the guide recommend a program?', 'לא. המדריך כולל שאלות, ואינו קובע מה מציעה מסגרת מסוימת.', 'No. It offers questions and does not state what any particular program offers.'),
      qa('מה עושים אם התשובות לא ברורות?', 'What if the answers are not clear?', 'אפשר לבקש תשובה בכתב, להמשיך לשאול, או לבדוק מסגרת אחרת.', 'You can ask for an answer in writing, keep asking, or check another program.'),
    ],
    links: [FREE, MATCH],
  }
  cachedAudience = [english, arabic, lgbtq]
  return cachedAudience
}
