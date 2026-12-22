import type { Center } from '../types/center.ts'

/** Facts that only the replaced descriptions held. */
export const olderFacts: Record<string, NonNullable<Center['extraFacts']>> = {
  'retorno': [
    { label: { he: 'עוד שירותים', en: 'Other services' }, value: { he: 'טיפול אמבולטורי, טיפול יום, מניעה וטיפול בטראומה', en: 'Outpatient care, day treatment, prevention and trauma care' } },
  ],
  'retorno-ella': [
    { label: { he: 'צוות', en: 'Team' }, value: { he: 'רופאים, פסיכיאטרים, אחיות, עובדות סוציאליות, מדריכות ומורות', en: 'Doctors, psychiatrists, nurses, social workers, guides and teachers' } },
    { label: { he: 'פעילויות', en: 'Activities' }, value: { he: 'רכיבה, יוגה, אומנות וספורט', en: 'Riding, yoga, art and sport' } },
    { label: { he: 'הפניה', en: 'Referral' }, value: { he: 'אישית, מההורים, מרופא, ממורה, מגורם סוציאלי או מצו בית משפט', en: 'Self-referral, or from parents, a doctor, a teacher, social services or a court order' } },
    { label: { he: 'המשך טיפול', en: 'Continued care' }, value: { he: 'מומלץ להמשיך בקהילת הנערות או הבוגרות', en: 'Continuing in the girls’ or women’s community is recommended' } },
  ],
  'malkishua': [
    { label: { he: 'קו חם', en: 'Hotline' }, value: { he: 'ייעוץ והכוונה', en: 'Advice and guidance' } },
  ],
  'haderech': [
    { label: { he: 'ותק', en: 'Experience' }, value: { he: 'יותר משלושה עשורים', en: 'More than three decades' } },
    { label: { he: 'מטפלים ב', en: 'Treats' }, value: { he: 'סמים, אלכוהול, הימורים, מין והתנהגויות ממכרות אחרות', en: 'Drugs, alcohol, gambling, sex and other addictive behaviors' } },
    { label: { he: 'צוות', en: 'Team' }, value: { he: 'עובדים סוציאליים, פסיכולוגים, מדריכים ומטפלי הבעה ויצירה', en: 'Social workers, psychologists, guides and expressive arts therapists' } },
    { label: { he: 'ליווי', en: 'Support' }, value: { he: 'רגשי ומשפחתי', en: 'Emotional and family support' } },
  ],
  'derech-ariela': [
    { label: { he: 'הטיפול כולל', en: 'Care includes' }, value: { he: 'גמילה פיזית לפי החומר, טיפול רפואי ופסיכיאטרי ובדיקות רפואת נשים', en: 'Physical detox by substance, medical and psychiatric care, and women’s health checks' } },
    { label: { he: 'מסגרות נוספות', en: 'Also' }, value: { he: 'אשפוזית', en: 'An inpatient detox unit' } },
  ],
  'kfar-izun': [
    { label: { he: 'קיבולת', en: 'Capacity' }, value: { he: 'עד 42 מטופלים', en: 'Up to 42 residents' } },
    { label: { he: 'שיטות טיפול', en: 'Methods' }, value: { he: 'טיפול קבוצתי, פרטני ומשפחתי, עם מעקב פסיכיאטרי, במרחב פתוח', en: 'Group, individual and family therapy with psychiatric follow-up, in an open setting' } },
    { label: { he: 'מסגרות נוספות של העמותה', en: 'Other programs by the association' }, value: { he: 'בתים מאזנים בקיסריה, חאן איזון ובית בהודו', en: 'Balancing homes in Caesarea, Khan Izun and a house in India' } },
  ],
  'hartuv': [
    { label: { he: 'מטרה', en: 'Goal' }, value: { he: 'חזרה לתעסוקה ולחיים עצמאיים', en: 'Return to work and independent living' } },
  ],
  'efshar': [
    { label: { he: 'מטפלים גם ב', en: 'Also treats' }, value: { he: 'אלכוהול', en: 'Alcohol' } },
    { label: { he: 'עוד בעמותה', en: 'The association also runs' }, value: { he: 'מרכזי הגנה לילדים ולנוער', en: 'Protection centers for children and youth' } },
  ],
  'mila': [
    { label: { he: 'מטפלים גם ב', en: 'Also treats' }, value: { he: 'גיימינג', en: 'Gaming' } },
    { label: { he: 'עוד שירותים', en: 'Other services' }, value: { he: 'קו חם, ייעוץ פיננסי ומשפטי וליווי תעסוקתי', en: 'A hotline, financial and legal advice and employment support' } },
    { label: { he: 'נתוני החלמה', en: 'Recovery figures' }, value: { he: 'לפי מיל״ה, 50% מהמכורים להימורים בישראל שמגיעים לטיפול ומתמידים בו מצליחים להשתקם', en: 'According to Mila, 50% of people in Israel addicted to gambling who enter treatment and stay with it recover' } },
  ],
  'ruach-bamidbar': [
    { label: { he: 'פעילויות', en: 'Activities' }, value: { he: 'ספורט ופנאי', en: 'Sport and leisure' } },
    { label: { he: 'המתחם', en: 'Grounds' }, value: { he: 'יותר מ־40 דונם', en: 'More than 40 dunams' } },
    { label: { he: 'התמחות הצוות', en: 'Team training' }, value: { he: 'גם פוסט טראומה', en: 'Including post-trauma' } },
    { label: { he: 'הוסטל', en: 'Hostel' }, value: { he: 'באר שבע, רחוב גיבור דניס 13', en: '13 Gibor Dennis Street, Beer Sheva' } },
  ],
  'dolphin': [
    { label: { he: 'קיבולת', en: 'Capacity' }, value: { he: 'כ־20 מטופלים', en: 'About 20 residents' } },
    { label: { he: 'מטפלים ב', en: 'Treats' }, value: { he: 'סמים, תרופות מרשם ואלכוהול', en: 'Drugs, prescription drugs and alcohol' } },
    { label: { he: 'הטיפול כולל', en: 'Care includes' }, value: { he: 'טיפול תרופתי, קבוצות 12 הצעדים, טיפול פרטני וליווי משפחות', en: 'Medication, 12-step groups, individual therapy and family support' } },
    { label: { he: 'המשך טיפול', en: 'Continued care' }, value: { he: 'הפניה לקהילה טיפולית, למרכז יום או להוסטל', en: 'Referral to a therapeutic community, day center or hostel' } },
    { label: { he: 'תנאי קבלה', en: 'Admission requirements' }, value: { he: 'צילום חזה, סיכום רפואי, אק״ג ובדיקות דם', en: 'Chest X-ray, medical summary, ECG and blood tests' } },
  ],
  'beer-sheva-dual-detox': [
    { label: { he: 'הטיפול כולל', en: 'Care includes' }, value: { he: 'גמילה גופנית בפיקוח רפואי עם טיפול תרופתי קצר, ואחריה המשך טיפול ושיקום', en: 'Medically supervised physical detox with short drug treatment, followed by continued treatment and rehabilitation' } },
  ],
  'moh-37620': [
    { label: { he: 'מסגרות נוספות', en: 'Also' }, value: { he: 'מרפאות מבוגרים ותכנית מעג״ל', en: 'Adult clinics and the Maagal program' } },
    { label: { he: 'הטיפול כולל', en: 'Care includes' }, value: { he: 'טיפול רפואי, פרטני, קבוצתי וזוגי או משפחתי', en: 'Medical, individual, group, and couples or family care' } },
    { label: { he: 'מטפלים גם ב', en: 'Also treats' }, value: { he: 'קנאביס, פורנוגרפיה ומין, תחלואה כפולה', en: 'Cannabis, pornography and sex, dual diagnosis' } },
    { label: { he: 'למשפחות', en: 'For families' }, value: { he: 'קבוצה לבני משפחה', en: 'A group for family members' } },
  ],
  'moh-15631': [
    { label: { he: 'יחידות ומסלולים', en: 'Units and tracks' }, value: { he: 'יחידת ויקטוריה (אלכוהול וסמים שאינם אופיאטים), יחידת רנסנס (סמים), מסלול לתושבי חוץ ויחידת המשך לבוגרי אשפוז', en: 'Victoria unit (alcohol and non-opiate drugs), Renaissance unit (drugs), a track for foreign residents and a continuation unit for inpatient graduates' } },
    { label: { he: 'צוות', en: 'Team' }, value: { he: 'פסיכיאטרים, רופאים, אחיות 24/7, עובדים סוציאליים ופסיכותרפיסטים', en: 'Psychiatrists, doctors, nurses 24/7, social workers and psychotherapists' } },
  ],
}
