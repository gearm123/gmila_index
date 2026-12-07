import type { Localized } from '../types/center.ts'

export type CategoryCopy = {
  h1: Localized
  title: Localized
  description: Localized
  intro: Localized[]
  faqs: { question: Localized; answer: Localized }[]
  links?: { to: string; he: string; en: string }[]
}

const qa = (qHe: string, qEn: string, aHe: string, aEn: string) => ({ question: { he: qHe, en: qEn }, answer: { he: aHe, en: aEn } })

/** Hand-written copy that replaces the generated text of a listing page. The address stays. */
export const categoryCopy: Record<'alcohol' | 'dual' | 'women' | 'religious' | 'luxury' | 'centers', CategoryCopy> = {
  alcohol: {
    h1: { he: 'מרכזי גמילה מאלכוהול', en: 'Alcohol rehab centers' },
    title: { he: 'מרכזי גמילה מאלכוהול – אשפוזיות, מכונים ומרכזים פרטיים | GMILA', en: 'Alcohol rehab centers – detox wards and private programs | GMILA' },
    description: {
      he: 'מרכזי גמילה מאלכוהול בישראל: אשפוזית, קהילה, מרכז יום ומרפאה, במסגרות ציבוריות ופרטיות, וייעוץ ראשוני ללא עלות.',
      en: 'Alcohol rehab centers in Israel: detox wards, communities, day centers and clinics, public and private, and a free initial consultation.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין אלכוהול. תמצאו כאן מרכז גמילה, מכון גמילה או מוסד גמילה: השמות משתנים, ולכן כדאי לבדוק בכל כרטיס מהו סוג המסגרת בפועל. אשפוזית גמילה מאלכוהול היא מסגרת עם לינה לשלב הגמילה הגופנית, בליווי צוות רפואי, לתקופה של מספר שבועות. אחריה, או במקומה, יש קהילות טיפוליות לשהות ארוכה יותר, מרכזי יום ומרפאות שאליהן מגיעים מהבית. ההתאמה בין אדם למסגרת נקבעת בהערכה מקצועית, ולא לפי רשימה באינטרנט.',
        en: 'This page lists programs in Israel whose card mentions alcohol. Names vary, from rehab center to institute, so check the actual setting on each card. An alcohol detox ward is a residential setting for the physical withdrawal stage, with medical staff, usually for several weeks. After it, or instead of it, there are therapeutic communities for longer stays, day centers, and clinics attended from home. Which setting fits a person is decided in a professional assessment, not from an online list.',
      },
      {
        he: 'מרכז גמילה ציבורי או פרטי: במסגרות ציבוריות המימון הוא של המדינה או של קופת החולים, ולרוב נדרשים הפניה, בדיקות ולעיתים המתנה. במסגרת פרטית המשלם הוא בדרך כלל האדם או המשפחה, והמחיר נקבע על ידי המקום. העלות תלויה בסוג המסגרת, במשך השהות, בליווי הרפואי ובמה שכלול, ויכולה להגיע לעשרות אלפי שקלים בחודש במסגרות פרטיות. לפני החלטה כדאי לבקש הצעת מחיר כתובה, לברר רישוי ולשאול על טיפול המשך. כדאי גם לשאול מה כולל סדר היום, אם יש ליווי למשפחה ואיך נעשה המעבר לשלב הבא.',
        en: 'Public or private: in public settings the state or the health fund pays, and a referral, tests and sometimes waiting are usually involved. In a private program the person or family usually pays, and the program sets the price. Cost depends on the type of setting, length of stay, medical follow-up and what is included, and can reach tens of thousands of shekels a month privately. Before deciding, ask for a written quote, check licensing and ask about aftercare.',
      },
    ],
    faqs: [
      qa('מהי אשפוזית גמילה מאלכוהול?', 'What is an alcohol detox ward?', 'מסגרת עם לינה לשלב הגמילה הגופנית, בליווי צוות רפואי. תנאי הקבלה ומשך השהות משתנים בין מקומות.', 'A residential setting for the physical withdrawal stage, with medical staff. Admission terms and length of stay vary.'),
      qa('מה ההבדל בין מסגרת ציבורית לפרטית?', 'How do public and private programs differ?', 'בציבורית יש מימון ציבורי ובדרך כלל הפניה. בפרטית המשלם הוא האדם או המשפחה, והמחיר נקבע על ידי המקום.', 'Public programs are publicly funded and usually need a referral. In private ones the person or family pays a price set by the program.'),
      qa('כמה עולה גמילה מאלכוהול?', 'How much does alcohol rehab cost?', 'אין מחיר אחד. העלות תלויה בסוג המסגרת, במשך השהות ובמימון. כדאי לבקש הצעת מחיר ולבדוק זכאות למימון ציבורי.', 'There is no single price. It depends on the setting, length of stay and funding. Ask for a quote and check eligibility for public funding.'),
    ],
    links: [
      { to: '/rehab/free-alcohol/', he: 'גמילה מאלכוהול בחינם ובמימון ציבורי', en: 'Free and publicly funded alcohol rehab' },
      { to: '/guides/rehab-costs/', he: 'כמה עולה גמילה', en: 'What rehab costs' },
    ],
  },
  dual: {
    h1: { he: 'תחלואה כפולה – אשפוזיות ומרכזי טיפול', en: 'Dual diagnosis – detox wards and treatment centers' },
    title: { he: 'אשפוזית תחלואה כפולה – מרכזים לטיפול בתחלואה כפולה | GMILA', en: 'Dual diagnosis detox and treatment centers in Israel | GMILA' },
    description: {
      he: 'תחלואה כפולה: אשפוזיות ומרכזי טיפול בישראל להתמכרות לצד קושי נפשי, ציבוריים ופרטיים, וייעוץ ראשוני ללא עלות.',
      en: 'Dual diagnosis in Israel: detox wards and centers for addiction alongside a mental health condition, public and private, and a free initial consultation.',
    },
    intro: [
      {
        he: 'תחלואה כפולה היא מצב שבו יש לאדם התמכרות, למשל לאלכוהול או לסמים, ובמקביל גם קושי או הפרעה בבריאות הנפש, כמו דיכאון, חרדה, פוסט טראומה או הפרעה אחרת. כל אחד מהשניים יכול להשפיע על השני, ולכן יש מסגרות שמתייחסות לשניהם יחד. האבחון נעשה על ידי איש מקצוע מוסמך, ולא על פי תיאור כללי. העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין תחלואה כפולה.',
        en: 'Dual diagnosis means a person has an addiction, for example to alcohol or drugs, together with a mental health condition such as depression, anxiety, post-trauma or another disorder. Each can affect the other, so some settings address both together. Diagnosis is made by a qualified professional, not from a general description. This page lists programs in Israel whose card mentions dual diagnosis.',
      },
      {
        he: 'בין האפשרויות: אשפוזית תחלואה כפולה לשלב הגמילה הגופנית, מחלקות בבתי חולים לבריאות הנפש, קהילות טיפוליות, הוסטלים, מרכזי יום ומרפאות. לא כל מרכז גמילה, מכון גמילה או מוסד גמילה מתאים לתחלואה כפולה, ולכן יש לשאול במפורש על צוות פסיכיאטרי ועל תנאי הקבלה. במסגרות ציבוריות המימון הוא של המדינה או קופת החולים, ובדרך כלל נדרשים הפניה ומסמכים רפואיים. במסגרות פרטיות המשלם הוא האדם או המשפחה, והמחיר והתנאים משתנים. נקודות פתיחה מקובלות הן פסיכיאטר, רופא המשפחה או היחידה להתמכרויות ברשות המקומית. במצב חירום יש להתקשר למד״א 101, ולתמיכה נפשית לער״ן 1201. כדאי לרכז מראש מסמכים רפואיים ורשימת תרופות.',
        en: 'Options include a dual diagnosis detox ward for the physical withdrawal stage, units in mental health hospitals, therapeutic communities, hostels, day centers and clinics. Not every rehab center or institute is suited to dual diagnosis, so ask directly about psychiatric staff and admission terms. Public settings are funded by the state or the health fund and usually need a referral and medical documents. In private settings the person or family pays, and price and terms vary. Common starting points are a psychiatrist, a family doctor, or the local authority addiction unit. In an emergency call Magen David Adom 101, and for emotional support ERAN 1201.',
      },
    ],
    faqs: [
      qa('מה זו תחלואה כפולה?', 'What is dual diagnosis?', 'התמכרות לצד קושי או הפרעה בבריאות הנפש, אצל אותו אדם. האבחון נעשה על ידי איש מקצוע.', 'An addiction together with a mental health condition in the same person. A professional makes the diagnosis.'),
      qa('יש טיפול ציבורי בתחלואה כפולה?', 'Is there public treatment?', 'יש מסגרות במימון ציבורי. בדרך כלל נדרשים הפניה ומסמכים, ויש לברר זכאות מול המסגרת.', 'Some programs are publicly funded. A referral and documents are usually needed; confirm eligibility with the program.'),
      qa('מה לשאול מסגרת לפני פנייה?', 'What should I ask a program?', 'האם יש פסיכיאטר בצוות, מהם תנאי הקבלה, מה משך השהות, מה המימון ומה קורה בהמשך.', 'Whether there is a psychiatrist on staff, the admission terms, length of stay, funding and aftercare.'),
    ],
  },
  women: {
    h1: { he: 'קהילה טיפולית לנשים ומרכזי גמילה לנשים', en: 'Therapeutic communities and rehab centers for women' },
    title: { he: 'קהילה טיפולית לנשים – מרכזי גמילה לנשים ונערות | GMILA', en: 'Women’s therapeutic communities and rehab for women and girls | GMILA' },
    description: {
      he: 'קהילה טיפולית לנשים ומרכזי גמילה לנשים ונערות בישראל: מסגרות ציבוריות ופרטיות, עם סוג המסגרת וייעוץ ראשוני ללא עלות.',
      en: 'Therapeutic communities and rehab for women and girls in Israel: public and private programs and a free initial consultation.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין נשים. חלקן מיועדות לנשים בלבד וחלקן מעורבות עם מחלקה, קבוצה או מסלול לנשים, ולכן כדאי לברר זאת מראש. קהילה טיפולית לנשים היא מסגרת עם לינה לתקופה של מספר חודשים, שבה החיים המשותפים, הקבוצות והשיחות הם חלק מהתוכנית. לצדה יש אשפוזית לשלב הגמילה הגופנית, מרכזי יום, מרפאות והוסטלים. לגבי נערות, גיל הקבלה משתנה בין המקומות ויש לאשר אותו ישירות, ולעיתים נדרשת הסכמת הורים או הפניה של גורם רווחה.',
        en: 'This page lists programs in Israel whose card mentions women. Some are for women only and some are mixed with a women’s unit, group or track, so check in advance. A women’s therapeutic community is a residential setting lasting several months, where shared living, groups and conversations are part of the program. There are also detox wards for the physical withdrawal stage, day centers, clinics and hostels. For girls, the admission age differs between places and should be confirmed directly; parental consent or a welfare referral may be needed.',
      },
      {
        he: 'מרכז גמילה, מכון גמילה או מוסד גמילה לנשים יכול להיות ציבורי או פרטי. במסגרת ציבורית המימון הוא של המדינה, לעיתים עם דמי השתתפות, והקבלה כרוכה בהפניה. במסגרת פרטית המשלם הוא בדרך כלל האישה או המשפחה. שאלות שכדאי להעלות: האם הצוות והקבוצות לנשים בלבד, האם יש התייחסות לאימהות ולילדים, איך נשמרת הפרטיות ומה ההמשך לאחר השהות. אפשר לפנות ליחידה להתמכרויות ברשות המקומית או לרופא בקופת החולים. אפשר לבקש שיחת היכרות לפני החלטה ולהגיע אליה עם אדם קרוב.',
        en: 'A women’s rehab center or institute can be public or private. Public settings are state funded, sometimes with a copay, and admission involves a referral. In private ones the woman or her family usually pays. Questions worth asking: whether staff and groups are women only, whether motherhood and children are addressed, how privacy is kept and what follows the stay. The local authority addiction unit or a health-fund doctor are possible starting points.',
      },
    ],
    faqs: [
      qa('יש מסגרות לנשים בלבד?', 'Are there women-only programs?', 'יש מסגרות לנשים ויש מסגרות מעורבות עם מסלול לנשים. הפרטים בכרטיס, וכדאי לאשר מול המקום.', 'There are women’s programs and mixed ones with a women’s track. See the card and confirm with the place.'),
      qa('מאיזה גיל מתקבלות נערות?', 'From what age are girls admitted?', 'הגיל משתנה בין המסגרות. יש לאשר אותו ישירות, יחד עם דרישות להפניה ולהסכמת הורים.', 'It differs between programs. Confirm directly, along with referral and parental consent requirements.'),
      qa('האם יש מימון ציבורי?', 'Is public funding available?', 'לחלק מהמסגרות יש מימון ציבורי. את הזכאות ואת ההשתתפות העצמית יש לברר מראש.', 'Some programs are publicly funded. Check eligibility and any copay in advance.'),
    ],
  },
  religious: {
    h1: { he: 'מרכזי גמילה והחלמה לדתיים ולחרדים', en: 'Rehab and recovery centers for religious and Haredi people' },
    title: { he: 'מרכז גמילה לדתיים ולחרדים – החלמה בהתאמה דתית | GMILA', en: 'Religious and Haredi rehab – recovery with religious adaptation | GMILA' },
    description: {
      he: 'מרכז גמילה לדתיים ולחרדים: מסגרות החלמה בישראל בהתאמה דתית, ציבוריות ופרטיות, וייעוץ ראשוני ללא עלות.',
      en: 'Rehab for religious and Haredi people in Israel: recovery programs with religious adaptation, public and private, and a free initial consultation.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות בישראל שהכרטיס שלהן מציין ציבור דתי או חרדי. ההתאמה הדתית שונה ממקום למקום: כשרות, שמירת שבת, זמני תפילה ולימוד, הפרדה בין גברים לנשים, צוות שמכיר את אורח החיים, ולעיתים ליווי רבני. מסגרת אחת יכולה להיות כולה לציבור דתי, ואחרת להציע רק מסלול או קבוצה. לכן כדאי לשאול בדיוק מה כלול. תהליך ההחלמה, או ההבראה כפי שיש המכנים אותו, יכול לכלול אשפוזית, קהילה טיפולית, מרכז יום, מרפאה או הוסטל.',
        en: 'This page lists programs in Israel whose card mentions a religious or Haredi setting. Religious adaptation differs between places: kashrut, Shabbat observance, times for prayer and study, separation of men and women, staff who know the way of life, and sometimes rabbinic guidance. One program may be entirely for a religious public while another offers only a track or group, so ask exactly what is included. Recovery can involve a detox ward, a therapeutic community, a day center, a clinic or a hostel.',
      },
      {
        he: 'מרכז גמילה, מכון גמילה או מוסד גמילה לדתיים יכול להיות ציבורי או פרטי. במסגרות ציבוריות המימון הוא של המדינה, לעיתים עם השתתפות עצמית, ובדרך כלל נדרשת הפניה. במסגרות פרטיות המשלם הוא האדם או המשפחה. מי שחשובה לו דיסקרטיות מוזמן לשאול כיצד נשמרים הפרטים ומי במשפחה או בקהילה מעודכן. אפשר לפנות לרופא בקופת החולים או ליחידה להתמכרויות במחלקה לשירותים חברתיים ברשות המקומית. לפני הפנייה כדאי לרשום מה חשוב לכם בהתאמה הדתית, מהו סוג המסגרת המבוקש ומה אפשרויות המימון, ולהשוות בין כמה מקומות שונים.',
        en: 'A religious rehab center or institute can be public or private. Public settings are state funded, sometimes with a copay, and usually need a referral. In private ones the person or family pays. If discretion matters, ask how details are protected and who in the family or community is informed. A health-fund doctor or the local authority addiction unit are possible starting points.',
      },
    ],
    faqs: [
      qa('מה כוללת התאמה דתית?', 'What does religious adaptation include?', 'זה משתנה: כשרות, שבת, תפילות, הפרדה וצוות מתאים. יש לאשר כל פרט מול המסגרת.', 'It varies: kashrut, Shabbat, prayer, separation and suitable staff. Confirm each detail with the program.'),
      qa('יש מסגרות במימון ציבורי?', 'Are there publicly funded programs?', 'לחלק מהמסגרות יש מימון ציבורי. הזכאות וההשתתפות העצמית נבדקות מול המסגרת.', 'Some are publicly funded. Check eligibility and copay with the program.'),
      qa('איך שומרים על פרטיות?', 'How is privacy kept?', 'כדאי לשאול את המסגרת מי רואה את הפרטים, מה נמסר למשפחה ואיך נעשית הפנייה.', 'Ask the program who sees your details, what the family is told and how contact is handled.'),
    ],
  },
  luxury: {
    h1: { he: 'מרכזי גמילה פרטיים ויוקרתיים', en: 'Private and luxury rehab centers' },
    title: { he: 'מרכזי גמילה פרטיים ויוקרתיים – אשפוזית פרטית | GMILA', en: 'Private and luxury rehab centers – private detox | GMILA' },
    description: {
      he: 'מרכזי גמילה פרטיים עם שהות במקום, שאינם מסומנים במימון ציבורי. אין כאן דירוג יוקרה; פרטים ומחיר כפי שפורסמו.',
      en: 'Private residential rehab centers in Israel not marked as publicly funded. Not a luxury rating; details as published.',
    },
    intro: [
      {
        he: 'העמוד מציג מסגרות בישראל שיש בהן שהות במקום ושהכרטיס שלהן אינו מסומן במימון ציבורי. זה אינו דירוג יוקרה: למדריך אין מדד ליוקרה, והמילה אינה הערכה שלנו לגבי איכות. בין המסגרות אפשר למצוא אשפוזית פרטית לשלב הגמילה הגופנית, בתי איזון וקהילות לשהות ארוכה יותר. כל מרכז גמילה, מכון גמילה או מוסד גמילה מתאר את עצמו אחרת, ולכן כדאי להשוות פרטים ולא כינויים.',
        en: 'This page lists programs in Israel with a residential stay whose card is not marked as publicly funded. It is not a luxury rating: the directory has no luxury measure, and the word is not our assessment of quality. Among them are private detox settings for the physical withdrawal stage and homes or communities for longer stays. Each rehab center or institute describes itself differently, so compare details rather than labels.',
      },
      {
        he: 'ההבדל בין פרטי לציבורי הוא קודם כל במימון ובדרך הקבלה. במסגרת פרטית המשלם הוא בדרך כלל האדם או המשפחה, והמחיר, שיכול להגיע לעשרות אלפי שקלים בחודש, נקבע על ידי המקום. במסגרות ציבוריות המימון הוא של המדינה, והקבלה כרוכה בהפניה ולעיתים בהמתנה. לפני תשלום כדאי לבדוק רישוי, הרכב צוות, ליווי רפואי, תנאי לינה, משך השהות, טיפול המשך, מה כלול במחיר ותנאי הביטול. בקשו את הדברים בכתב. כל פרט בכרטיס מופיע רק כפי שפורסם, ושדה ריק נשאר ריק. אפשר לבקש ביקור או שיחת היכרות לפני החלטה ולהשוות בין כמה מקומות שונים.',
        en: 'Private and public differ first in funding and admission. In a private program the person or family usually pays, and the price, which can reach tens of thousands of shekels a month, is set by the place. Public settings are state funded, and admission involves a referral and sometimes waiting. Before paying, check licensing, staff, medical follow-up, accommodation, length of stay, aftercare, what the price includes and cancellation terms. Ask for it in writing. Card details appear only as published, and an empty field stays empty.',
      },
    ],
    faqs: [
      qa('האם זה דירוג של מרכזים יוקרתיים?', 'Is this a luxury ranking?', 'לא. אלה מסגרות עם שהות במקום שאינן מסומנות במימון ציבורי.', 'No. These are residential programs not marked as publicly funded.'),
      qa('כמה עולה אשפוזית פרטית?', 'How much does private detox cost?', 'כל מקום קובע את המחיר. בקשו הצעה כתובה עם פירוט של מה שכלול.', 'Each place sets its price. Ask for a written quote listing what is included.'),
      qa('מה לבדוק לפני שבוחרים?', 'What should I check first?', 'רישוי, צוות, ליווי רפואי, משך שהות, טיפול המשך ותנאי ביטול.', 'Licensing, staff, medical follow-up, length of stay, aftercare and cancellation terms.'),
    ],
  },
  centers: {
    h1: { he: 'מרכזי גמילה בישראל', en: 'Rehab centers in Israel' },
    title: { he: 'מרכזי גמילה ומכוני גמילה בישראל – רשימה מלאה לפי אזור וסוג טיפול | GMILA', en: 'Rehab centers in Israel – full list by region and treatment type | GMILA' },
    description: {
      he: 'מרכזי גמילה, מכוני גמילה ומוסדות גמילה בישראל, ציבוריים ופרטיים, לפי אזור, עיר וסוג טיפול.',
      en: 'Rehab centers, institutes and facilities in Israel, public and private, by region, city and treatment type.',
    },
    intro: [
      {
        he: 'כאן מרוכזים מרכזי גמילה, מכוני גמילה ומוסדות גמילה בישראל שפורסמו במדריך: אשפוזיות, קהילות טיפוליות, מרכזי יום ומרפאות, ציבוריים ופרטיים. אפשר לסנן לפי אזור, עיר, סוג מסגרת וסוג התמכרות, או לעבור לעמודי האזורים והנושאים שבהמשך. כל פרט בכרטיס מופיע כפי שפורסם, ויש לאשר מימון, זכאות וזמינות ישירות מול המקום.',
        en: 'Rehab centers, institutes and facilities in Israel listed in the directory: detox wards, therapeutic communities, day centers and clinics, public and private. Filter by region, city, setting and addiction, or use the region and topic pages below. Card details appear as published; confirm funding, eligibility and availability with the place.',
      },
    ],
    faqs: [
      qa('מה ההבדל בין מרכז, מכון ומוסד גמילה?', 'Is a center different from an institute?', 'אלה כינויים נפוצים. מה שקובע הוא סוג המסגרת, הרישוי והצוות.', 'They are common labels. What matters is the setting, licensing and staff.'),
      qa('יש מרכזים במימון ציבורי?', 'Are there publicly funded centers?', 'כן, חלק מהכרטיסים מסומנים במימון ציבורי. את הזכאות יש לאשר מול המסגרת.', 'Yes, some cards are marked as publicly funded. Confirm eligibility with the program.'),
      qa('איך מתחילים?', 'How do I start?', 'אפשר לפנות לרופא בקופת החולים, ליחידה להתמכרויות ברשות המקומית או ישירות למסגרת.', 'Contact a health-fund doctor, the local authority addiction unit, or a program directly.'),
    ],
  },
}
