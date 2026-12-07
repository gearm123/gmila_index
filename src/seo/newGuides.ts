import type { Topic } from './topics.ts'

const qa = (qHe: string, qEn: string, aHe: string, aEn: string) => ({ question: { he: qHe, en: qEn }, answer: { he: aHe, en: aEn } })

const SAFETY = {
  he: 'המידע כאן כללי ואינו ייעוץ רפואי. לפני כל החלטה יש להתייעץ עם רופא. במצב חירום מתקשרים למד״א 101, ולתמיכה נפשית לער״ן 1201.',
  en: 'This is general information, not medical advice. Consult a doctor before any decision. In an emergency call Magen David Adom 101, and for emotional support ERAN 1201.',
}

export const newGuides: Topic[] = [
  {
    slug: 'screens-gaming',
    group: 'question',
    published: '2026-12-07',
    h1: { he: 'התמכרות למסכים ולמשחקי מחשב – מדריך להורים', en: 'Screen and gaming addiction – a guide for parents' },
    title: { he: 'התמכרות למסכים ולמשחקי מחשב אצל ילדים ובני נוער – מדריך להורים | GMILA', en: 'Screen and gaming addiction in children and teens – a parents’ guide | GMILA' },
    description: {
      he: 'מדריך להורים על שימוש במסכים ובמשחקי מחשב: מתי כדאי להתייעץ, צעדים ראשונים בבית ולמי פונים.',
      en: 'A parents’ guide to screen and computer game use: when to ask for advice, first steps at home and whom to contact.',
    },
    intro: [
      {
        he: 'כששימוש במסכים או במשחקים מתחיל לפגוע בשינה, בלימודים או בקשרים, כדאי לדבר על כך ולהתייעץ עם איש מקצוע. זמן מסך לבדו אינו אבחנה, ורק איש מקצוע מוסמך יכול להעריך את המצב.',
        en: 'When screen or game use starts to harm sleep, school or relationships, it is worth talking about it and asking a professional. Screen time alone is not a diagnosis, and only a qualified professional can assess the situation.',
      },
      {
        he: 'ארגון הבריאות העולמי כולל את ״הפרעת משחק״ (gaming disorder) בסיווג ICD-11.',
        en: 'The World Health Organization includes “gaming disorder” in its ICD-11 classification.',
      },
    ],
    sections: [
      {
        heading: { he: 'סימנים שכדאי להתייעץ לגביהם', en: 'Signs worth asking about' },
        paragraphs: [
          { he: 'קושי לשלוט בזמן ובתדירות של השימוש, או להפסיק כשסוכם.', en: 'Loss of control: difficulty limiting how long or how often, or stopping when agreed.' },
          { he: 'ויתור על פעילויות אחרות, כמו חברים, תחביבים, לימודים או שינה.', en: 'Giving up other activities, such as friends, hobbies, school or sleep.' },
          { he: 'המשך השימוש למרות פגיעה ברורה.', en: 'Continuing despite clear harm.' },
          { he: 'דפוס שנמשך לאורך זמן ולא רק בתקופה קצרה כמו חופשה.', en: 'A pattern that lasts over a long period, not only a short stretch such as a school break.' },
          { he: 'אלה סיבות להתייעץ, לא אבחנה. לקשיים כאלה יכולים להיות הסברים שונים.', en: 'These are reasons to seek advice, not a diagnosis. Such difficulties can have different explanations.' },
        ],
      },
      {
        heading: { he: 'צעדים ראשונים להורים', en: 'First steps for parents' },
        paragraphs: [
          { he: 'לדבר: לשאול מה הילד או הילדה אוהבים במשחק, ולהקשיב לפני ששופטים.', en: 'Talk: ask what your child enjoys in the game, and listen before judging.' },
          { he: 'לקבוע כללים יחד, למשל לגבי שעות, ארוחות ושינה.', en: 'Agree on rules together, for example about hours, meals and sleep.' },
          { he: 'לא להסתפק בעונשים. כדאי להציע גם חלופות וזמן משותף.', en: 'Avoid relying on punishment alone. Offer alternatives and time together too.' },
          { he: 'לשמש דוגמה בשימוש שלכם בטלפון ובמסכים.', en: 'Model the behavior in your own use of phones and screens.' },
        ],
      },
      {
        heading: { he: 'מתי לפנות לעזרה מקצועית', en: 'When to seek professional help' },
        paragraphs: [
          { he: 'כשהקושי נמשך, פוגע בתפקוד או גורם למתח רב בבית, אפשר לפנות לרופא המשפחה, ליועצת או ליועץ בבית הספר, או לפסיכולוג או פסיכיאטר של ילדים ונוער.', en: 'When the difficulty persists, affects daily functioning or causes serious tension at home, contact the family doctor, the school counselor, or a child and adolescent psychologist or psychiatrist.' },
          SAFETY,
        ],
        links: [
          { to: '/rehab/youth/', he: 'מסגרות לנוער', en: 'Youth programs' },
          { to: '/rehab/youth/#after-list', he: 'מדריך להורים: גמילה לנוער', en: 'Parents’ guide: youth rehab' },
          { to: '/therapists/family-therapy/', he: 'מטפלים בטיפול משפחתי', en: 'Family therapists' },
          { to: '/match/', he: 'שאלון התאמה', en: 'Matching quiz' },
        ],
      },
    ],
    faqs: [
      qa('האם הרבה זמן מסך הוא התמכרות?', 'Is a lot of screen time an addiction?', 'לא בהכרח. חשוב לבדוק אם יש אובדן שליטה ופגיעה בחיים לאורך זמן, ואת זה מעריך איש מקצוע.', 'Not necessarily. What matters is whether there is loss of control and harm over time, which a professional can assess.'),
      qa('האם כדאי לקחת את המכשיר?', 'Should I take the device away?', 'עונש לבדו עלול להגביר עימותים. עדיף לדבר ולקבוע כללים יחד, ולהתייעץ אם זה לא עוזר.', 'Punishment alone can increase conflict. Talk and agree on rules together, and ask for advice if that does not help.'),
      qa('למי פונים קודם?', 'Whom should I contact first?', 'לרופא המשפחה או ליועצת בבית הספר, שיכולים להפנות להמשך.', 'The family doctor or the school counselor, who can refer you onward.'),
    ],
  },
  {
    slug: 'support-groups',
    group: 'question',
    rootPath: true,
    published: '2026-12-07',
    h1: { he: 'קבוצות תמיכה להתמכרויות: AA, NA ו-GA', en: 'Addiction support groups: AA, NA and GA' },
    title: { he: 'קבוצות תמיכה להתמכרויות – אלכוהוליסטים, נרקומנים ומהמרים אנונימיים | GMILA', en: 'Addiction support groups – Alcoholics, Narcotics and Gamblers Anonymous | GMILA' },
    description: {
      he: 'קבוצות עזרה עצמית בישראל לאלכוהול (AA), סמים (NA) והימורים (GA): ללא תשלום, אנונימיות, ואיך מוצאים פגישה.',
      en: 'Self-help groups in Israel for alcohol (AA), drugs (NA) and gambling (GA): free, anonymous, and how to find a meeting.',
    },
    intro: [
      {
        he: 'בישראל פועלות קבוצות עזרה עצמית ללא תשלום ובאנונימיות לאלכוהול (AA), לסמים (NA) ולהימורים (GA). הן משלימות טיפול מקצועי ואינן מחליפות אותו.',
        en: 'Israel has free, anonymous self-help groups for alcohol (AA), drugs (NA) and gambling (GA). They complement professional treatment and do not replace it.',
      },
    ],
    sections: [
      {
        id: 'aa',
        heading: { he: 'AA – אלכוהוליסטים אנונימיים', en: 'AA – Alcoholics Anonymous' },
        paragraphs: [
          { he: 'הקבוצה מיועדת למי שהשתייה פוגעת בחייו ורוצה להפסיק לשתות. ההשתתפות ללא תשלום ואנונימית.', en: 'For people whose drinking is harming their life and who want to stop. Taking part is free and anonymous.' },
        ],
        sourcesLabel: { he: 'איך מוצאים פגישה:', en: 'How to find a meeting:' },
        sources: [
          { href: 'https://www.kolzchut.org.il/he/קבוצות_עזרה_עצמית_לנפגעי_אלכוהול_AA', he: 'כל־זכות: קבוצות AA', en: 'Kol Zchut: AA groups (Hebrew)' },
        ],
      },
      {
        id: 'na',
        heading: { he: 'NA – נרקומנים אנונימיים', en: 'NA – Narcotics Anonymous' },
        paragraphs: [
          { he: 'הקבוצה מיועדת למי שמתמודד עם שימוש בסמים ורוצה להפסיק. ההשתתפות ללא תשלום ואנונימית.', en: 'For people struggling with drug use who want to stop. Taking part is free and anonymous.' },
        ],
        sourcesLabel: { he: 'איך מוצאים פגישה:', en: 'How to find a meeting:' },
        sources: [
          { href: 'https://www.naisrael.org.il/', he: 'אתר NA ישראל', en: 'NA Israel website' },
          { href: 'https://www.kolzchut.org.il/he/קבוצות_עזרה_עצמית_לנפגעי_סמים_NA', he: 'כל־זכות: קבוצות NA', en: 'Kol Zchut: NA groups (Hebrew)' },
        ],
      },
      {
        id: 'ga',
        heading: { he: 'GA – מהמרים אנונימיים', en: 'GA – Gamblers Anonymous' },
        paragraphs: [
          { he: 'הקבוצה מיועדת למי שההימורים פוגעים בחייו ורוצה להפסיק להמר. ההשתתפות ללא תשלום ואנונימית.', en: 'For people whose gambling is harming their life and who want to stop. Taking part is free and anonymous.' },
        ],
        sourcesLabel: { he: 'איך מוצאים פגישה:', en: 'How to find a meeting:' },
        sources: [
          { href: 'https://www.kolzchut.org.il/he/הקפאה:קבוצות_עזרה_עצמית_לנפגעי_הימורים_GA', he: 'כל־זכות: קבוצות GA', en: 'Kol Zchut: GA groups (Hebrew)' },
        ],
      },
      {
        heading: { he: 'למשפחות', en: 'For families' },
        paragraphs: [
          { he: 'גם בני משפחה יכולים לחפש תמיכה. העמוד על קבוצות NA מתייחס גם לבני משפחה, ובמדריך להורים לנוער יש צעדים ראשונים.', en: 'Family members can look for support too. The NA groups page also covers family members, and our parents’ guide for youth has first steps.' },
        ],
        sources: [
          { href: 'https://www.kolzchut.org.il/he/קבוצות_עזרה_עצמית_לנפגעי_סמים_NA', he: 'כל־זכות: קבוצות NA', en: 'Kol Zchut: NA groups (Hebrew)' },
        ],
        links: [{ to: '/rehab/youth/', he: 'מדריך להורים: גמילה לנוער', en: 'Parents’ guide: youth rehab' }],
      },
      {
        heading: { he: 'טיפול מקצועי', en: 'Professional treatment' },
        paragraphs: [
          { he: 'המידע כאן כללי ואינו ייעוץ רפואי. במצב חירום מתקשרים למד״א 101, ולתמיכה נפשית לער״ן 1201.', en: 'This is general information, not medical advice. In an emergency call Magen David Adom 101, and for emotional support ERAN 1201.' },
        ],
        links: [
          { to: '/rehab/alcohol/', he: 'גמילה מאלכוהול', en: 'Alcohol rehab' },
          { to: '/rehab/drugs/', he: 'גמילה מסמים', en: 'Drug rehab' },
          { to: '/rehab/gambling/', he: 'גמילה מהימורים', en: 'Gambling rehab' },
          { to: '/guides/free-rehab/', he: 'איך מקבלים גמילה בחינם', en: 'How to get free rehab' },
          { to: '/match/', he: 'שאלון התאמה למסגרת גמילה', en: 'Rehab matching quiz' },
        ],
      },
    ],
    faqs: [
      qa('האם הקבוצות עולות כסף?', 'Do the groups cost money?', 'לא. ההשתתפות ללא תשלום.', 'No. Taking part is free.'),
      qa('האם ההשתתפות אנונימית?', 'Is taking part anonymous?', 'כן. אנונימיות היא עיקרון בסיסי בקבוצות AA, NA ו-GA.', 'Yes. Anonymity is a basic principle of AA, NA and GA.'),
      qa('האם קבוצה מחליפה טיפול מקצועי?', 'Does a group replace professional treatment?', 'לא. הקבוצות משלימות טיפול מקצועי ואינן מחליפות אותו.', 'No. The groups complement professional treatment and do not replace it.'),
    ],
  },
  {
    slug: 'cannabis',
    group: 'question',
    published: '2026-12-05',
    h1: { he: 'גמילה מקנאביס וסמים קלים', en: 'Rehab for cannabis and “soft” drugs' },
    title: { he: 'גמילה מקנאביס וסמים קלים – אפשרויות טיפול בישראל | GMILA', en: 'Cannabis rehab – treatment options in Israel | GMILA' },
    description: {
      he: 'גמילה מקנאביס וסמים קלים בישראל: טיפול אמבולטורי או עם לינה, מימון ציבורי ופרטי, ואיפה אפשר לפנות.',
      en: 'Cannabis rehab in Israel: outpatient or residential care, public and private funding, and where to turn.',
    },
    intro: [
      {
        he: '״סמים קלים״ הוא כינוי נפוץ, בעיקר לקנאביס, אך הוא אינו אומר שהשימוש תמיד קל לעצירה או חסר השפעה. מי שמרגיש שהשימוש פוגע בעבודה, בלימודים, בקשרים או במצב הרוח, וכן בני משפחה שמודאגים, יכולים לפנות להערכה מקצועית. ההערכה בוחנת את דפוס השימוש, המצב הנפשי והגופני והסביבה, ומסייעת לבחור סוג מסגרת. אפשר להגיע אליה גם בלי להחליט מראש על טיפול.',
        en: '“Soft drugs” is a common label, mostly for cannabis, but it does not mean use is always easy to stop or without effect. Anyone who feels use is harming work, study, relationships or mood, and concerned family members, can ask for a professional assessment. It looks at the pattern of use, mental and physical health and surroundings, and helps choose a type of setting.',
      },
      {
        he: 'טיפול אמבולטורי נעשה בלי לינה: מרפאה, מרכז יום או מטפל, עם פגישות אישיות או קבוצתיות, תוך המשך החיים בבית. מסגרת עם לינה, כמו קהילה טיפולית או פנימייה, שוקלים לרוב כשהסביבה בבית מקשה, כשיש שימוש בכמה חומרים, או כשטיפול ללא לינה לא הספיק. שירותים ציבוריים קיימים דרך היחידה להתמכרויות ברשות המקומית וקופות החולים, ויש גם מסגרות פרטיות בתשלום. תנאי הקבלה, ההשתתפות העצמית וזמני ההמתנה משתנים, ויש לאשר אותם מול המקום. לנוער יש מסגרות ייעודיות, וגיל הקבלה נקבע בכל מקום.',
        en: 'Outpatient care involves no overnight stay: a clinic, day center or therapist, with individual or group meetings while living at home. A residential setting such as a therapeutic community is usually considered when home surroundings make it harder, when several substances are used, or when outpatient care was not enough. Public services exist through the local authority addiction unit and the health funds, and there are paid private programs. Admission terms, copays and waiting times vary and should be confirmed. There are programs for youth, each with its own admission age.',
      },
      SAFETY,
    ],
    faqs: [
      qa('האם חייבים אשפוז?', 'Is a residential stay required?', 'לא תמיד. סוג המסגרת נקבע בהערכה מקצועית.', 'Not always. A professional assessment decides the setting.'),
      qa('יש טיפול במימון ציבורי?', 'Is there publicly funded care?', 'יש שירותים ציבוריים. את הזכאות יש לאשר מול המסגרת או היחידה להתמכרויות.', 'There are public services. Confirm eligibility with the program or addiction unit.'),
      qa('בני משפחה יכולים לפנות?', 'Can family members get in touch?', 'כן, אפשר לפנות כדי לקבל מידע על ליווי למשפחה.', 'Yes, family can ask about guidance for relatives.'),
    ],
    links: [
      { to: '/rehab/drugs/', he: 'מרכזי גמילה מסמים', en: 'Drug rehab centers' },
      { to: '/rehab/clinic/', he: 'מרפאות וטיפול ללא לינה', en: 'Outpatient clinics' },
      { to: '/rehab/free-drugs/', he: 'גמילה מסמים בחינם', en: 'Free drug rehab' },
    ],
  },
  {
    slug: 'prescription-drugs',
    group: 'question',
    published: '2026-12-05',
    h1: { he: 'גמילה מתרופות מרשם ומשככי כאבים', en: 'Rehab for prescription drugs and painkillers' },
    title: { he: 'גמילה מתרופות מרשם, משככי כאבים ואופיאטים | GMILA', en: 'Prescription drug, painkiller and opioid rehab | GMILA' },
    description: {
      he: 'גמילה מתרופות מרשם, משככי כאבים ואופיאטים: הפסקת תרופה רק בפיקוח רפואי, וסוגי המסגרות בישראל.',
      en: 'Prescription drug, painkiller and opioid rehab: stop medication only under medical supervision; settings in Israel.',
    },
    intro: [
      {
        he: 'חשוב לפני הכול: לא מפסיקים ולא משנים תרופה לבד. הפסקת תרופת מרשם, משכך כאבים או אופיאט נעשית רק בפיקוח רפואי, משום שהפסקה ללא ליווי עלולה להיות מסוכנת. הרופא שרשם את התרופה, רופא המשפחה או רופא מומחה הם נקודת הפתיחה.',
        en: 'First of all: do not stop or change a medication on your own. Stopping a prescription drug, painkiller or opioid is done only under medical supervision, because stopping without it can be dangerous. The prescribing doctor, a family doctor or a specialist is the starting point.',
      },
      {
        he: 'תלות יכולה להתפתח גם כשהתרופה ניתנה מסיבה רפואית, ופנייה לעזרה אינה סיבה לאשמה. אם התרופה ניתנה בגלל כאב או קושי נפשי, כדאי שהטיפול יתייחס גם אליהם. בין האפשרויות: אשפוזית לגמילה גופנית עם צוות רפואי, מרפאה ללא לינה, מרכז יום, ובהמשך קהילה טיפולית או מעקב. הרופא קובע מה מתאים. יש מסגרות ציבוריות, שאליהן מגיעים לרוב עם הפניה, ומסגרות פרטיות בתשלום. כדאי להביא לפגישה רשימה של כל התרופות שאתם נוטלים ומסמכים רפואיים, ולשאול את המסגרת על צוות רפואי, תנאי קבלה, מימון והמשך טיפול. בני משפחה יכולים להצטרף לפגישה, אם הפונה מעוניין בכך.',
        en: 'Dependence can develop even when a drug was given for a medical reason, so asking for help carries no blame. If it was prescribed for pain or a mental health difficulty, care should address that too. Options include a detox ward with medical staff, an outpatient clinic, a day center, and later a therapeutic community or follow-up. A doctor decides what fits. There are public settings, usually reached by referral, and paid private ones. Bring a list of all your medications and medical documents, and ask about medical staff, admission terms, funding and aftercare.',
      },
      SAFETY,
    ],
    faqs: [
      qa('אפשר להפסיק את התרופה לבד?', 'Can I stop on my own?', 'לא. הפסקה או שינוי נעשים רק בפיקוח רפואי.', 'No. Stopping or changing it is done only under medical supervision.'),
      qa('למי פונים קודם?', 'Whom should I contact first?', 'לרופא המטפל או לרופא המשפחה בקופת החולים.', 'Your treating doctor or health-fund family doctor.'),
      qa('מהי אשפוזית גמילה?', 'What is a detox ward?', 'מסגרת עם לינה לשלב הגמילה הגופנית בליווי צוות רפואי.', 'A residential setting for physical withdrawal with medical staff.'),
    ],
    links: [{ to: '/rehab/detox/', he: 'אשפוזיות לגמילה גופנית', en: 'Detox wards' }],
  },
  {
    slug: 'free-rehab',
    group: 'question',
    published: '2026-12-06',
    h1: { he: 'איך מקבלים טיפול גמילה בחינם?', en: 'How do you get free rehab treatment?' },
    title: { he: 'גמילה בחינם – איך מקבלים טיפול במימון ציבורי | GMILA', en: 'Free rehab – how to get publicly funded treatment | GMILA' },
    description: {
      he: 'איך מגיעים לטיפול גמילה במימון ציבורי: הפנייה ליחידה לטיפול בהתמכרויות ברשות המקומית, השלבים, מה משפחות יכולות לעשות ומקורות רשמיים.',
      en: 'How to reach publicly funded rehab: contacting the local authority addiction unit, the steps, what families can do, and official sources.',
    },
    intro: [
      {
        he: 'הכתובת הראשונה לטיפול במימון ציבורי היא בדרך כלל היחידה לטיפול בהתמכרויות ברשות המקומית. היא מטפלת באנשים עם התמכרות ובבני משפחתם, ומפנה לטיפול מתאים.',
        en: 'The first address for publicly funded treatment is usually the addiction unit in the local authority. It treats people with addictions and their family members, and refers them to suitable treatment.',
      },
      {
        he: 'בחירום מתקשרים למד״א 101, ולתמיכה נפשית לער״ן 1201. המידע כאן כללי ואינו ייעוץ רפואי.',
        en: 'In an emergency call Magen David Adom 101, and for emotional support ERAN 1201. This is general information, not medical advice.',
      },
    ],
    sections: [
      {
        heading: { he: 'השלבים', en: 'The steps' },
        paragraphs: [
          { he: '1. פונים ליחידה לטיפול בהתמכרויות ברשות המקומית.', en: '1. Contact the addiction unit in the local authority.' },
          { he: '2. היחידה מעריכה את המצב.', en: '2. The unit assesses the situation.' },
          { he: '3. היחידה מפנה למסגרת טיפול מתאימה.', en: '3. The unit refers to a suitable treatment framework.' },
          { he: '4. הקבלה למסגרת. את פרטי הזכאות וההפניה יש לאשר מול היחידה המקומית ומסגרת הטיפול.', en: '4. Admission to the framework. Confirm eligibility and referral details with the local unit and the framework.' },
          { he: 'אשפוזית היא יחידת גמילה גופנית באשפוז, ובדרך כלל השלב הראשון בתהליך הטיפול. לאחריה מגיעים לא פעם קהילה טיפולית, מרכז יום או טיפול אמבולטורי. קיימות אפשרויות במימון ציבורי.', en: 'A detox ward is an inpatient unit for physical withdrawal and is usually the first stage of the treatment process. It is often followed by a therapeutic community, a day center or outpatient care. Publicly funded options exist.' },
        ],
      },
      {
        heading: { he: 'מה משפחות יכולות לעשות', en: 'What families can do' },
        paragraphs: [
          { he: 'בני משפחה יכולים לפנות בעצמם ליחידה לטיפול בהתמכרויות ברשות המקומית, גם אם האדם הקרוב עדיין לא פנה. היחידה מטפלת גם בבני משפחה.', en: 'Family members can contact the local authority addiction unit themselves, even if their relative has not yet asked for help. The unit also treats family members.' },
        ],
      },
      {
        heading: { he: 'מקורות', en: 'Sources' },
        paragraphs: [],
        sources: [
          { href: 'https://www.kolzchut.org.il/he/טיפול_בנפגעי_התמכרויות_ובני_משפחתם_ברשות_המקומית', he: 'כל־זכות: טיפול בנפגעי התמכרויות ובני משפחתם ברשות המקומית', en: 'Kol Zchut: addiction treatment for people and families in the local authority' },
          { href: 'https://www.kolzchut.org.il/he/אשפוזית-_גמילה_גופנית_באשפוז_לנפגעי_סמים', he: 'כל־זכות: אשפוזית, גמילה גופנית באשפוז', en: 'Kol Zchut: inpatient detox ward' },
          { href: 'https://www.gov.il/he/Departments/DynamicCollectors/drug-rehab', he: 'gov.il: מאגר מסגרות גמילה', en: 'gov.il: rehab frameworks directory' },
        ],
      },
    ],
    faqs: [
      qa('למי פונים קודם?', 'Whom should I contact first?', 'בדרך כלל ליחידה לטיפול בהתמכרויות ברשות המקומית.', 'Usually the addiction unit in the local authority.'),
      qa('מה זו אשפוזית?', 'What is a detox ward?', 'יחידת גמילה גופנית באשפוז, בדרך כלל השלב הראשון בתהליך הטיפול.', 'An inpatient unit for physical withdrawal, usually the first stage of treatment.'),
      qa('בני משפחה יכולים לפנות?', 'Can family members get in touch?', 'כן. היחידה ברשות המקומית מטפלת גם בבני משפחה.', 'Yes. The local authority unit also treats family members.'),
    ],
    links: [
      { to: '/rehab/free-alcohol/', he: 'גמילה מאלכוהול בחינם', en: 'Free alcohol rehab' },
      { to: '/rehab/free-drugs/', he: 'גמילה מסמים בחינם', en: 'Free drug rehab' },
      { to: '/rehab/detox/', he: 'אשפוזיות לגמילה גופנית', en: 'Detox wards' },
      { to: '/match/', he: 'שאלון התאמה למסגרת גמילה', en: 'Rehab matching quiz' },
    ],
  },
]
