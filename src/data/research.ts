import type { Center } from '../types/center.ts'
import type { Therapist } from '../types/therapist.ts'

/** Research import of 2026-12-22. */

/** Fields that replace the ones on an existing card, keyed by center id. */
export const centerUpdates: Record<string, Partial<Center>> = {
  "moh-16716": {
    "description": {
      "he": "מרכז גמילה פרטי בבאר שבע, במבנה עות׳מאני משוחזר, בקבוצה קטנה של עד 15 מטופלים. התוכנית בנויה משלושה שלבים: גמילה פיזית ואיזון בליווי רפואי, טיפול בשורש ההתמכרות והכנה לחיים עצמאיים, עם אפשרות לליווי בקהילה לבוגרים.",
      "en": "A private rehab center in Beer Sheva, in a restored Ottoman building, for groups of up to 15. The three-stage program covers medically supervised detox, treatment of the root causes and preparation for independent life, with community aftercare for eligible graduates."
    },
    "address": {
      "he": "גרשון דובנבוים 24, באר שבע",
      "en": "24 Gershon Dubenbaum, Beer Sheva"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "פרטי, משרד הביטחון (אגף השיקום), ביטוח לאומי לנפגעי פעולות איבה",
      "en": "Private, Ministry of Defense (rehabilitation department), National Insurance for victims of hostile acts"
    },
    "staff": [
      {
        "name": "ד״ר איגור גורז׳לצן",
        "nameEn": "Dr. Igor Gorzhaltsan",
        "role": {
          "he": "מנהל רפואי, פסיכיאטר ונרקולוג",
          "en": "Medical director, psychiatrist and addiction physician"
        }
      },
      {
        "name": "שרון צוק",
        "nameEn": "Sharon Tzuk",
        "role": {
          "he": "מנהלת הטיפול",
          "en": "Treatment director"
        }
      },
      {
        "name": "רינה מרקו",
        "nameEn": "Rina Marko",
        "role": {
          "he": "אחות מוסמכת",
          "en": "Registered nurse"
        }
      },
      {
        "name": "שירה וליאור סלפטר",
        "nameEn": "Shira and Lior Salpeter",
        "role": {
          "he": "מייסדים",
          "en": "Founders"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "קיבולת",
          "en": "Capacity"
        },
        "value": {
          "he": "עד 15 מטופלים",
          "en": "Up to 15 residents"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, הימורים, קנאביס, קוקאין, קטמין, תרופות מרשם, משככי כאבים",
          "en": "Drugs, Alcohol, Gambling, Cannabis, Cocaine, Ketamine, Prescription drugs, Painkillers"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "גישה מוטיבציונית, CBT, טיפול ממוקד יחסים, מיינדפולנס, תרפיה באומנות, 12 הצעדים, קבוצות טיפוליות, הדרכת משפחות",
          "en": "Motivational approach, CBT, Relationship-focused therapy, Mindfulness, Art therapy, 12 steps, Therapy groups, Family guidance"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "רישיון משולב 16716, משרד הבריאות ומשרד הרווחה",
          "en": "Combined license 16716, Ministry of Health and Ministry of Welfare"
        }
      }
    ],
    "images": [
      "/images/opt/d0afe781578a.webp",
      "/images/opt/fdf60238586c.webp",
      "/images/opt/7ec1b29ae900.webp",
      "/images/opt/fe36b461820f.webp"
    ],
    "imageAlts": [
      {
        "he": "חצר מרכז שבטיא",
        "en": "Courtyard at the Shivtia center"
      },
      {
        "he": "פינת ישיבה במרכז שבטיא",
        "en": "Seating area at the Shivtia center"
      },
      {
        "he": "מעגל כריות בחצר שבטיא",
        "en": "Cushion circle in the Shivtia courtyard"
      },
      {
        "he": "חדר האוכל במרכז שבטיא",
        "en": "Dining room at the Shivtia center"
      }
    ],
    "summary": {
      "he": "מרכז גמילה פרטי בבאר שבע, במבנה עות׳מאני משוחזר, בקבוצה קטנה של עד 15 מטופלים. התוכנית בנויה משלושה שלבים: גמילה פיזית ואיזון בליווי רפואי, טיפול בשורש ההתמכרות והכנה לחיים עצמאיים, עם אפשרות לליווי בקהילה לבוגרים.",
      "en": "A private rehab center in Beer Sheva, in a restored Ottoman building, for groups of up to 15. The three-stage program covers medically supervised detox, treatment of the root causes and preparation for independent life, with community aftercare for eligible graduates."
    },
    "care": [
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling"
    ]
  },
  "moh-37619": {
    "description": {
      "he": "מרכז לטיפול בהתמכרויות בבית שמש, עם בית מאזן לגברים שכולל מחלקה אשפוזית לתחלואה כפולה, ולצדו מרפאה לטיפול יומי. התוכנית אישית וכוללת עבודה עם בני המשפחה וליווי אחרי הטיפול.",
      "en": "An addiction treatment center in Beit Shemesh with a men’s residence that includes a dual-diagnosis inpatient unit, alongside a day clinic. Programs are personal and include family work and follow-up after treatment."
    },
    "address": {
      "he": "ההדס 4, בית שמש",
      "en": "4 HaHadas, Beit Shemesh"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח באשפוזית, שיתוף פעולה עם קופות החולים",
      "en": "Public, 600 NIS co-pay in the inpatient unit, Works with the health funds"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים (בית מאזן ואשפוזית)",
          "en": "Men (balancing home and inpatient unit)"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "בית מאזן, אשפוזית, מרפאה / טיפול יומי",
          "en": "Balancing home, Inpatient unit, Clinic / day treatment"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, הימורים, מין ופורנוגרפיה, מסכים, תחלואה כפולה",
          "en": "Drugs, Alcohol, Gambling, Sex and pornography, Screens, Dual diagnosis"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "טיפול מכוון טראומה, CBT, מיינדפולנס, טיפול באמנויות, פסיכודרמה, טיפול משפחתי",
          "en": "Trauma-focused therapy, CBT, Mindfulness, Arts therapies, Psychodrama, Family therapy"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "פועל ברישיון משרד הבריאות",
          "en": "Licensed by the Ministry of Health"
        }
      }
    ],
    "images": [
      "/images/opt/e8635aa123a5.webp",
      "/images/opt/1e2fb9b8a57b.webp"
    ],
    "imageAlts": [
      {
        "he": "הסלון במרכז דרך אחרת",
        "en": "Living room at the Derech Acheret center"
      },
      {
        "he": "הכניסה למרפאה במרכז דרך אחרת",
        "en": "Clinic entrance at the Derech Acheret center"
      }
    ],
    "summary": {
      "he": "מרכז לטיפול בהתמכרויות בבית שמש, עם בית מאזן לגברים שכולל מחלקה אשפוזית לתחלואה כפולה, ולצדו מרפאה לטיפול יומי. התוכנית אישית וכוללת עבודה עם בני המשפחה וליווי אחרי הטיפול.",
      "en": "An addiction treatment center in Beit Shemesh with a men’s residence that includes a dual-diagnosis inpatient unit, alongside a day clinic. Programs are personal and include family work and follow-up after treatment."
    },
    "care": [
      "outpatient",
      "detox",
      "residential",
      "day"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling",
      "dual"
    ]
  },
  "moh-15631": {
    "description": {
      "he": "מרכז גמילה פרטי באשפוז מלא בראשון לציון, פעיל מאז 1998. הצוות הרפואי במקום 24 שעות ביממה, והשהות נמשכת בין 28 ימים לשישה שבועות.",
      "en": "A private full-inpatient rehab center in Rishon LeZion, operating since 1998. Medical staff are on site 24 hours a day, and a stay lasts from 28 days to six weeks."
    },
    "address": {
      "he": "בנימין שמוטקין 6, ראשון לציון",
      "en": "6 Binyamin Shmotkin, Rishon LeZion"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "hours": {
      "he": "צוות 24/7",
      "en": "Staff 24/7"
    },
    "languages": {
      "he": "עברית, אנגלית, רוסית, צרפתית, ערבית",
      "en": "Hebrew, English, Russian, French, Arabic"
    },
    "funding": {
      "he": "פרטי",
      "en": "Private"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "28 ימים עד 6 שבועות",
          "en": "28 days to 6 weeks"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, קנאביס, קוקאין, משככי כאבים, תרופות מרשם",
          "en": "Drugs, Alcohol, Cannabis, Cocaine, Painkillers, Prescription drugs"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "רישיון לגמילה מסמים ומאלכוהול",
          "en": "Licensed for drug and alcohol detox"
        }
      }
    ],
    "images": [
      "/images/opt/8635a0ba2139.webp",
      "/images/opt/6b360a5764b4.webp",
      "/images/opt/1f92b25de9eb.webp"
    ],
    "imageAlts": [
      {
        "he": "חלל המגורים בוויקטוריה רנסנס",
        "en": "Living area at Victoria Renaissance"
      },
      {
        "he": "חדר מטופלים בוויקטוריה רנסנס",
        "en": "Residents' room at Victoria Renaissance"
      },
      {
        "he": "חדר שינה בוויקטוריה רנסנס",
        "en": "Bedroom at Victoria Renaissance"
      }
    ],
    "pricing": null,
    "summary": {
      "he": "מרכז גמילה פרטי באשפוז מלא בראשון לציון, פעיל מאז 1998. הצוות הרפואי במקום 24 שעות ביממה, והשהות נמשכת בין 28 ימים לשישה שבועות.",
      "en": "A private full-inpatient rehab center in Rishon LeZion, operating since 1998. Medical staff are on site 24 hours a day, and a stay lasts from 28 days to six weeks."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol"
    ]
  },
  "moh-15624": {
    "description": {
      "he": "מרכז גמילה פרטי בראשון לציון לסמים, אלכוהול והימורים, עם תוכנית אישית וצוות רב־מקצועי. יש גם אכסניית המשך וקבוצות תמיכה למשפחות.",
      "en": "A private rehab center in Rishon LeZion for drugs, alcohol and gambling, with a personal program and a multidisciplinary team. It also runs a transition hostel and family support groups."
    },
    "address": {
      "he": "שבטי ישראל 29, ראשון לציון",
      "en": "29 Shivtei Yisrael, Rishon LeZion"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "פרטי",
      "en": "Private"
    },
    "staff": [
      {
        "name": "לאוניד שיינין",
        "nameEn": "Leonid Sheinin",
        "role": {
          "he": "רופא מומחה להתמכרויות",
          "en": "Addiction medicine specialist"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, הימורים, תרופות מרשם, אופיאטים, קנאביס",
          "en": "Drugs, Alcohol, Gambling, Prescription drugs, Opiates, Cannabis"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "רישיון משרד הבריאות 15624",
          "en": "Ministry of Health license 15624"
        }
      },
      {
        "label": {
          "he": "שירותים נוספים",
          "en": "Also offered"
        },
        "value": {
          "he": "אכסניית המשך, קבוצות תמיכה למשפחות, מסלול VIP, מסלול לתיירים",
          "en": "Transition hostel, Family support groups, VIP track, Track for visitors from abroad"
        }
      }
    ],
    "images": [
      "/images/opt/57bb2c35bf92.webp",
      "/images/opt/e386fcff211b.webp"
    ],
    "imageAlts": [
      {
        "he": "הפרגולה במרכז פניקס",
        "en": "Pergola at the Phoenix center"
      },
      {
        "he": "הכניסה למרכז פניקס",
        "en": "Entrance to the Phoenix center"
      }
    ],
    "pricing": null,
    "summary": {
      "he": "מרכז גמילה פרטי בראשון לציון לסמים, אלכוהול והימורים, עם תוכנית אישית וצוות רב־מקצועי. יש גם אכסניית המשך וקבוצות תמיכה למשפחות.",
      "en": "A private rehab center in Rishon LeZion for drugs, alcohol and gambling, with a personal program and a multidisciplinary team. It also runs a transition hostel and family support groups."
    },
    "lat": 31.973,
    "lng": 34.792,
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling"
    ]
  },
  "moh-16625": {
    "description": {
      "he": "המסגרת הטיפולית והשיקומית של מרכז פניקס בראשון לציון, להמשך טיפול בהתמכרות לסמים, אלכוהול והימורים, עם תוכנית אישית ותמיכה למשפחה.",
      "en": "The treatment and recovery program of the Phoenix center in Rishon LeZion, for continued treatment of drug, alcohol and gambling addiction, with a personal plan and family support."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "פרטי",
      "en": "Private"
    },
    "staff": [
      {
        "name": "לאוניד שיינין",
        "nameEn": "Leonid Sheinin",
        "role": {
          "he": "רופא מומחה להתמכרויות",
          "en": "Addiction medicine specialist"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, הימורים, תרופות מרשם, אופיאטים, קנאביס",
          "en": "Drugs, Alcohol, Gambling, Prescription drugs, Opiates, Cannabis"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "רישיון מוסד משולב, בתוקף עד 2028",
          "en": "Combined-institution license, valid until 2028"
        }
      },
      {
        "label": {
          "he": "שירותים נוספים",
          "en": "Also offered"
        },
        "value": {
          "he": "אכסניית המשך, קבוצות תמיכה למשפחות, מסלול VIP, מסלול לתיירים",
          "en": "Transition hostel, Family support groups, VIP track, Track for visitors from abroad"
        }
      }
    ],
    "images": [
      "/images/opt/57bb2c35bf92.webp",
      "/images/opt/e386fcff211b.webp"
    ],
    "imageAlts": [
      {
        "he": "הפרגולה במרכז פניקס",
        "en": "Pergola at the Phoenix center"
      },
      {
        "he": "הכניסה למרכז פניקס",
        "en": "Entrance to the Phoenix center"
      }
    ],
    "summary": {
      "he": "המסגרת הטיפולית והשיקומית של מרכז פניקס בראשון לציון, להמשך טיפול בהתמכרות לסמים, אלכוהול והימורים, עם תוכנית אישית ותמיכה למשפחה.",
      "en": "The treatment and recovery program of the Phoenix center in Rishon LeZion, for continued treatment of drug, alcohol and gambling addiction, with a personal plan and family support."
    },
    "care": [
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling"
    ]
  },
  "moh-15630": {
    "description": {
      "he": "אשפוזית גמילה לנשים בלבד ביהוד, עם צוות נשי שמלווה את המטופלות 24 שעות ביממה. הטיפול כולל אבחון, גמילה פיזית, תמיכה פרטנית וקבוצתית והפניה להמשך טיפול.",
      "en": "A women-only detox unit in Yehud, with an all-female team present 24 hours a day. Care includes assessment, physical detox, individual and group support, and referral to continued treatment."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "hours": {
      "he": "צוות 24/7",
      "en": "Staff 24/7"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח",
      "en": "Public, 600 NIS co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "נשים, מותאם גם לטרנסג׳נדריות",
          "en": "Women, also suited to transgender women"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "רישיון משרד הבריאות 15/6/30",
          "en": "Ministry of Health license 15/6/30"
        }
      },
      {
        "label": {
          "he": "תנאי קבלה",
          "en": "Admission requirements"
        },
        "value": {
          "he": "נדרשות בדיקות דם, א.ק.ג, צילום חזה וסיכום רפואי מרופא משפחה",
          "en": "Blood tests, ECG, chest X-ray and a medical summary from a family doctor are required"
        }
      }
    ],
    "images": [
      "/images/opt/890823c5c072.webp",
      "/images/opt/9ed523f4a800.webp",
      "/images/opt/2363b95f08bb.webp",
      "/images/opt/238e7e78ae19.webp"
    ],
    "imageAlts": [
      {
        "he": "הסלון באשפוזית לצידך",
        "en": "Living room at the Letzidcha unit"
      },
      {
        "he": "חדר מטופלות באשפוזית לצידך",
        "en": "Residents' room at the Letzidcha unit"
      },
      {
        "he": "חדר באשפוזית לצידך",
        "en": "A room at the Letzidcha unit"
      },
      {
        "he": "חדר שיחה באשפוזית לצידך",
        "en": "Talk room at the Letzidcha unit"
      }
    ],
    "pricing": null,
    "summary": {
      "he": "אשפוזית גמילה לנשים בלבד ביהוד, עם צוות נשי שמלווה את המטופלות 24 שעות ביממה. הטיפול כולל אבחון, גמילה פיזית, תמיכה פרטנית וקבוצתית והפניה להמשך טיפול.",
      "en": "A women-only detox unit in Yehud, with an all-female team present 24 hours a day. Care includes assessment, physical detox, individual and group support, and referral to continued treatment."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "women"
    ]
  },
  "moh-15642": {
    "description": {
      "he": "מרכז גמילה באשפוז מלא בקריית מטלון, פתח תקווה, לסמים, אלכוהול, תרופות והימורים. למסיימים יש בית חם כתוכנית המשך, ויש גם טיפול ערב ללא אשפוז.",
      "en": "A full-inpatient rehab center in Kiryat Matalon, Petah Tikva, for drugs, alcohol, medication and gambling. Graduates can continue to a halfway home, and there is an evening program without admission."
    },
    "address": {
      "he": "נתן בירנבוים 23א, פתח תקווה",
      "en": "23A Natan Birnbaum, Petah Tikva"
    },
    "hours": {
      "he": "קבלת קהל א׳–ה׳ 10:00–18:00; קבלת מטופלים בכל ימי השבוע 8:00–23:00",
      "en": "Reception Sun–Thu 10:00–18:00; patient intake every day 8:00–23:00"
    },
    "staff": [
      {
        "name": "ד״ר טטיאנה פטריק",
        "nameEn": "Dr. Tatiana Patrik",
        "role": {
          "he": "רופאה נרקולוגית",
          "en": "Addiction physician"
        }
      },
      {
        "name": "ד״ר ז׳אנה יקירביץ׳",
        "nameEn": "Dr. Zhanna Yakirevich",
        "role": {
          "he": "פסיכיאטרית",
          "en": "Psychiatrist"
        }
      },
      {
        "name": "רחל קור",
        "nameEn": "Rachel Kor",
        "role": {
          "he": "עובדת סוציאלית",
          "en": "Social worker"
        }
      },
      {
        "name": "גלית סרברניק חי",
        "nameEn": "Galit Serebrenik Chai",
        "role": {
          "he": "עו״ס, טיפול בפוסט טראומה",
          "en": "Social worker, post-trauma therapy"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוז מלא, טיפול ערב ללא אשפוז, הוסטל המשך",
          "en": "Full inpatient, Evening program without admission, Halfway house"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, הימורים, תרופות מרשם, משככי כאבים, קנאביס, מתדון",
          "en": "Drugs, Alcohol, Gambling, Prescription drugs, Painkillers, Cannabis, Methadone"
        }
      }
    ],
    "summary": {
      "he": "מרכז גמילה באשפוז מלא בקריית מטלון, פתח תקווה, לסמים, אלכוהול, תרופות והימורים. למסיימים יש בית חם כתוכנית המשך, ויש גם טיפול ערב ללא אשפוז.",
      "en": "A full-inpatient rehab center in Kiryat Matalon, Petah Tikva, for drugs, alcohol, medication and gambling. Graduates can continue to a halfway home, and there is an evening program without admission."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling"
    ]
  },
  "moh-15707": {
    "description": {
      "he": "מוסד פרטי לגמילה ושיקום בקריית אתא, שנוסד ב־2001. האשפוזית מיועדת לגמילה גופנית מסמים, אלכוהול וכדורים, ונמשכת בין שלושה שבועות לחודש וחצי.",
      "en": "A private detox and rehabilitation facility in Kiryat Ata, founded in 2001. The inpatient unit provides physical detox from drugs, alcohol and pills, over three to six weeks."
    },
    "address": {
      "he": "שטנד 1, קריית אתא",
      "en": "1 Shtand, Kiryat Ata"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "פרטי",
      "en": "Private"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "3 שבועות עד חודש וחצי",
          "en": "3 weeks to a month and a half"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית, הוסטל, מרכז יום, מרפאה, וילת החלמה",
          "en": "Inpatient unit, Hostel, Day center, Clinic, Recovery villa"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, תרופות מרשם, תחלואה כפולה",
          "en": "Drugs, Alcohol, Prescription drugs, Dual diagnosis"
        }
      },
      {
        "label": {
          "he": "שירותים נוספים",
          "en": "Also offered"
        },
        "value": {
          "he": "ייעוץ וימי עיון למשפחות",
          "en": "Counseling and seminars for families"
        }
      }
    ],
    "summary": {
      "he": "מוסד פרטי לגמילה ושיקום בקריית אתא, שנוסד ב־2001. האשפוזית מיועדת לגמילה גופנית מסמים, אלכוהול וכדורים, ונמשכת בין שלושה שבועות לחודש וחצי.",
      "en": "A private detox and rehabilitation facility in Kiryat Ata, founded in 2001. The inpatient unit provides physical detox from drugs, alcohol and pills, over three to six weeks."
    },
    "care": [
      "detox",
      "residential",
      "day",
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "dual"
    ]
  },
  "moh-37712": {
    "description": {
      "he": "המרכז האמבולטורי של בית חם בקריית אתא, לטיפול בהתמכרויות ללא שהייה מלאה במוסד.",
      "en": "The outpatient center of Beit Ham in Kiryat Ata, for addiction treatment without a full stay."
    },
    "address": {
      "he": "שטנד 1, קריית אתא",
      "en": "1 Shtand, Kiryat Ata"
    },
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      }
    ],
    "summary": {
      "he": "המרכז האמבולטורי של בית חם בקריית אתא, לטיפול בהתמכרויות ללא שהייה מלאה במוסד.",
      "en": "The outpatient center of Beit Ham in Kiryat Ata, for addiction treatment without a full stay."
    },
    "care": [
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol"
    ]
  },
  "moh-37620": {
    "description": {
      "he": "״נטע״, מרפאת הנוער של המרכז הישראלי להתמכרויות בנתניה, לבני 14–17. הטיפול פרטני, קבוצתי ומשפחתי, עם הדרכת הורים ומענה להפרעות נלוות.",
      "en": "Neta, the youth clinic of the Israeli Center on Addiction in Netanya, for ages 14–17. Treatment is individual, group and family-based, with parent guidance and care for co-occurring conditions."
    },
    "address": {
      "he": "הצורן 2, אזור התעשייה פולג, נתניה",
      "en": "2 HaTzoran, Poleg Industrial Zone, Netanya"
    },
    "ages": {
      "he": "14–17",
      "en": "14–17"
    },
    "funding": {
      "he": "מסובסד",
      "en": "Subsidized"
    },
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      }
    ],
    "care": [
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "youth",
      "dual",
      "family"
    ]
  },
  "moh-37614": {
    "description": {
      "he": "מרפאת ההתמכרויות והתחלואה הכפולה של ICA ובית החולים לב השרון בנתניה. סל הטיפולים כולל מענה רפואי, פרטני, קבוצתי, זוגי ומשפחתי, ובו סדנאות גמילה מקנאביס וקבוצה לנשים.",
      "en": "The addiction and dual-diagnosis clinic of ICA and Lev Hasharon hospital in Netanya. Care covers medical, individual, group, couples and family treatment, including cannabis workshops and a women’s group."
    },
    "address": {
      "he": "הצורן 2, אזור התעשייה פולג, נתניה",
      "en": "2 HaTzoran, Poleg Industrial Zone, Netanya"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "טופס 17 מקופת החולים, אפשר גם בתשלום",
      "en": "Health fund commitment (Form 17), Self-pay is also possible"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, קנאביס, מין ופורנוגרפיה, תחלואה כפולה",
          "en": "Drugs, Alcohol, Cannabis, Sex and pornography, Dual diagnosis"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "גישה מוטיבציונית, טיפול מיודע טראומה, חיזוק קהילתי (CRA), מזעור נזקים",
          "en": "Motivational approach, Trauma-informed care, Community reinforcement (CRA), Harm reduction"
        }
      },
      {
        "label": {
          "he": "זמן המתנה",
          "en": "Waiting time"
        },
        "value": {
          "he": "מעל 6 חודשים לפי טופס הפנייה של המרפאה",
          "en": "More than 6 months, according to the clinic's referral form"
        }
      }
    ],
    "summary": {
      "he": "מרפאת ההתמכרויות והתחלואה הכפולה של ICA ובית החולים לב השרון בנתניה. סל הטיפולים כולל מענה רפואי, פרטני, קבוצתי, זוגי ומשפחתי, ובו סדנאות גמילה מקנאביס וקבוצה לנשים.",
      "en": "The addiction and dual-diagnosis clinic of ICA and Lev Hasharon hospital in Netanya. Care covers medical, individual, group, couples and family treatment, including cannabis workshops and a women’s group."
    },
    "care": [
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "dual"
    ]
  },
  "efshar": {
    "description": {
      "he": "היחידה להתמכרויות של עמותת אפש״ר ברמת גן, לטיפול פרטני וקבוצתי בהימורים, קניות, עבודה ושימוש יתר באינטרנט, גם לבני משפחה.",
      "en": "The addictions unit of the Efshar association in Ramat Gan, offering individual and group treatment for gambling, shopping, work and internet overuse, including for family members."
    },
    "address": {
      "he": "ארלוזורוב 1, רמת גן",
      "en": "1 Arlozorov, Ramat Gan"
    },
    "pricing": {
      "he": "300 ש״ח למפגש, עם אפשרויות סבסוד, בעיקר בהימורים",
      "en": "300 NIS per session, with subsidy options, mainly for gambling"
    },
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "הימורים, קניות, מסכים",
          "en": "Gambling, Shopping, Screens"
        }
      },
      {
        "label": {
          "he": "סניפים",
          "en": "Branches"
        },
        "value": {
          "he": "רחובות, ירושלים, ראש פינה",
          "en": "Rehovot, Jerusalem, Rosh Pina"
        }
      }
    ],
    "care": [
      "outpatient"
    ],
    "focus": [
      "alcohol",
      "gambling"
    ]
  },
  "mila": {
    "description": {
      "he": "עמותת מיל״ה מאבחנת ומטפלת בהתמכרות להימורים, למהמרים ולבני משפחותיהם. הטיפול פרטני, קבוצתי ומשפחתי, עם ייעוץ פסיכיאטרי.",
      "en": "Mila diagnoses and treats gambling addiction, for gamblers and their families. Treatment is individual, group and family-based, with psychiatric consultation."
    },
    "pricing": {
      "he": "300 ש״ח לחודש, כולל טיפול פרטני, קבוצתי ומשפחתי",
      "en": "300 NIS per month, including individual, group and family therapy"
    },
    "staff": [
      {
        "name": "ד״ר אמנון מיכאל",
        "nameEn": "Dr. Amnon Michael",
        "role": {
          "he": "מנהל",
          "en": "Director"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "הימורים",
          "en": "Gambling"
        }
      },
      {
        "label": {
          "he": "סניפים",
          "en": "Branches"
        },
        "value": {
          "he": "תל אביב, חיפה, באר שבע, כרמיאל, נתניה",
          "en": "Tel Aviv, Haifa, Beer Sheva, Karmiel, Netanya"
        }
      }
    ],
    "care": [
      "outpatient"
    ],
    "focus": [
      "gambling",
      "family"
    ]
  },
  "moh-15626": {
    "description": {
      "he": "היחידה לגמילה פיזית במלכישוע, לנוער ולצעירים עד גיל 30. השהות נמשכת עד שלושה חודשים, ומתאימה גם להפניה בצו או כחלופת מעצר.",
      "en": "The physical detox unit at Malkishua, for teens and young adults up to age 30. Stays last up to three months, and court-ordered referrals are accepted."
    },
    "ages": {
      "he": "נוער וצעירים עד 30",
      "en": "Teens and young adults up to 30"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח",
      "en": "Public, 600 NIS co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "עד 3 חודשים",
          "en": "Up to 3 months"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית",
          "en": "Inpatient unit"
        }
      }
    ],
    "pricing": null,
    "summary": {
      "he": "היחידה לגמילה פיזית במלכישוע, לנוער ולצעירים עד גיל 30. השהות נמשכת עד שלושה חודשים, ומתאימה גם להפניה בצו או כחלופת מעצר.",
      "en": "The physical detox unit at Malkishua, for teens and young adults up to age 30. Stays last up to three months, and court-ordered referrals are accepted."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "youth"
    ]
  },
  "malkishua": {
    "description": {
      "he": "כפר טיפולי בגלבוע עם רצף מסגרות: גמילה פיזית, קהילות לנוער, לצעירים ולמבוגרים, קהילת נשים והוסטלים.",
      "en": "A therapeutic village on Mount Gilboa with a full range of programs: detox, communities for teens, young adults and adults, a women’s community and hostels."
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית",
      "en": "Public, with a co-pay"
    },
    "programs": [
      {
        "name": {
          "he": "קהילת הנוער",
          "en": "Youth community"
        },
        "description": {
          "he": "עד גיל 18",
          "en": "Up to age 18"
        },
        "duration": {
          "he": "3 חודשים עד שנתיים",
          "en": "3 months to 2 years"
        }
      },
      {
        "name": {
          "he": "הבית בעמק",
          "en": "HaBayit BaEmek (The House in the Valley)"
        },
        "description": {
          "he": "נערות דתיות וחרדיות, 14–18",
          "en": "Religious and Haredi girls, 14–18"
        }
      },
      {
        "name": {
          "he": "אפיק",
          "en": "Afik"
        },
        "description": {
          "he": "צעירים 17–24",
          "en": "Young adults 17–24"
        },
        "duration": {
          "he": "שנה עד שנה וחצי",
          "en": "1 to 1.5 years"
        }
      },
      {
        "name": {
          "he": "קהילת המבוגרים",
          "en": "Adult community"
        },
        "description": {
          "he": "18+",
          "en": "18+"
        }
      },
      {
        "name": {
          "he": "בית מיכל",
          "en": "Beit Michal"
        },
        "description": {
          "he": "נשים 18+, כולל אימהות, DBT",
          "en": "Women 18+, including mothers, DBT"
        }
      }
    ],
    "extraFacts": [],
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "youth",
      "women",
      "men"
    ]
  },
  "haderech": {
    "description": {
      "he": "עמותת הדרך מפעילה בצפון מחלקה לגמילה פיזית של עד 25 מטופלים, קהילה טיפולית לפי 12 הצעדים והוסטל המשך לגברים.",
      "en": "Haderech runs a northern detox unit for up to 25 people, a 12-step therapeutic community and a follow-on hostel for men."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח בגמילה הפיזית",
      "en": "Public, 600 NIS co-pay for physical detox"
    },
    "staff": [
      {
        "name": "ד״ר אמנון מיכאל",
        "nameEn": "Dr. Amnon Michael",
        "role": {
          "he": "מנכ״ל",
          "en": "CEO"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים, בנפרד בגמילה הפיזית",
          "en": "Men and women, separately during physical detox"
        }
      },
      {
        "label": {
          "he": "קיבולת",
          "en": "Capacity"
        },
        "value": {
          "he": "עד 25 בגמילה הפיזית",
          "en": "Up to 25 in physical detox"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "עד 21 יום בגמילה הפיזית; 4–6 חודשים בהוסטל",
          "en": "Up to 21 days in physical detox; 4–6 months in the hostel"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "12 הצעדים, טיפול פרטני וקבוצתי",
          "en": "12 steps, Individual and group therapy"
        }
      }
    ],
    "care": [
      "detox",
      "residential",
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling",
      "women",
      "men",
      "family"
    ]
  },
  "moh-15638": {
    "description": {
      "he": "אשפוזית לנשים של עמותת הדרך בחיפה, עם טיפול רפואי, פסיכיאטרי ורגשי בתהליך הגמילה וקשר רציף עם הגורמים המטפלים בקהילה.",
      "en": "Haderech’s inpatient detox unit for women in Haifa, with medical, psychiatric and emotional care and ongoing contact with community services."
    },
    "address": {
      "he": "הנמל 40, חיפה",
      "en": "40 HaNamal, Haifa"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "ציבורי",
      "en": "Public"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "נשים",
          "en": "Women"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית",
          "en": "Inpatient unit"
        }
      }
    ],
    "summary": {
      "he": "אשפוזית לנשים של עמותת הדרך בחיפה, עם טיפול רפואי, פסיכיאטרי ורגשי בתהליך הגמילה וקשר רציף עם הגורמים המטפלים בקהילה.",
      "en": "Haderech’s inpatient detox unit for women in Haifa, with medical, psychiatric and emotional care and ongoing contact with community services."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "women"
    ]
  },
  "derech-ariela": {
    "description": {
      "he": "קהילה טיפולית לנשים של עמותת הדרך, בגישה מודעת־טראומה, עם טיפול פרטני וקבוצתי ועבודת 12 הצעדים.",
      "en": "Haderech’s therapeutic community for women, using a trauma-informed approach with individual and group therapy and 12-step work."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית",
      "en": "Public, with a co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "נשים",
          "en": "Women"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "קהילה טיפולית",
          "en": "Therapeutic community"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "טיפול מודע טראומה, 12 הצעדים",
          "en": "Trauma-informed care, 12 steps"
        }
      }
    ],
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "women"
    ]
  },
  "retorno-ella": {
    "description": {
      "he": "מחלקה אשפוזית לנערות ולנשים צעירות בגילאי 13–35 בגבעת שמש. הטיפול נמשך כשלושה חודשים, ולמטופלות עד גיל 21 יש גם מסגרת לימודית.",
      "en": "An inpatient unit for girls and young women aged 13–35 at Givat Shemesh. Treatment lasts about three months, and residents up to 21 also attend a school program."
    },
    "ages": {
      "he": "13–35",
      "en": "13–35"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח",
      "en": "Public, 600 NIS co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "נערות ונשים",
          "en": "Girls and women"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "כ־3 חודשים",
          "en": "About 3 months"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית",
          "en": "Inpatient unit"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול, מין",
          "en": "Drugs, Alcohol, Sex"
        }
      }
    ],
    "pricing": null,
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "women",
      "youth"
    ]
  },
  "retorno": {
    "description": {
      "he": "ארגון לטיפול בהתמכרויות לציבור הדתי והחרדי, עם אשפוזיות, קהילת צעירים, קהילת מבוגרים והוסטל המשך.",
      "en": "An addiction treatment organization for the religious and Haredi public, with inpatient units, young-adult and adult communities and a halfway house."
    },
    "funding": {
      "he": "במימון ובפיקוח משרד הרווחה (הקהילות)",
      "en": "Funded and supervised by the Ministry of Welfare (the communities)"
    },
    "staff": [
      {
        "name": "הרב איתן אקשטיין",
        "nameEn": "Rabbi Eitan Eckstein",
        "role": {
          "he": "הנהלה",
          "en": "Management"
        }
      }
    ],
    "programs": [
      {
        "name": {
          "he": "קהילת צעירים",
          "en": "Young adults community"
        },
        "description": {
          "he": "17–24, קבוצות נפרדות לגברים ולנשים",
          "en": "17–24, separate groups for men and women"
        },
        "duration": {
          "he": "8–12 חודשים",
          "en": "8–12 months"
        }
      },
      {
        "name": {
          "he": "קהילת מבוגרים",
          "en": "Adult community"
        },
        "description": {
          "he": "24+",
          "en": "24+"
        },
        "duration": {
          "he": "כ־7 חודשים",
          "en": "About 7 months"
        }
      }
    ],
    "extraFacts": [],
    "care": [
      "residential",
      "outpatient",
      "day"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "gambling",
      "religious",
      "youth",
      "women",
      "men"
    ]
  },
  "moh-37612": {
    "description": {
      "he": "יחידת הטיפול ״מפגשים״ של רטורנו בבית שמש. כאן פועלת גם תוכנית ״מצפן״, כחצי שנה, לטיפול בהתמכרות למין.",
      "en": "Retorno’s Mifgashim treatment unit in Beit Shemesh. It also runs Matzpen, a program of about six months for sex addiction."
    },
    "funding": {
      "he": "תוכנית מצפן במימון משרד הבריאות",
      "en": "The Matzpen program is funded by the Ministry of Health"
    },
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "מרפאה",
          "en": "Clinic"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "מין",
          "en": "Sex"
        }
      }
    ],
    "summary": {
      "he": "יחידת הטיפול ״מפגשים״ של רטורנו בבית שמש. כאן פועלת גם תוכנית ״מצפן״, כחצי שנה, לטיפול בהתמכרות למין.",
      "en": "Retorno’s Mifgashim treatment unit in Beit Shemesh. It also runs Matzpen, a program of about six months for sex addiction."
    },
    "care": [
      "outpatient"
    ],
    "focus": [
      "drugs",
      "alcohol"
    ]
  },
  "beer-sheva-dual-detox": {
    "description": {
      "he": "יחידה לגמילה מסמים ומאלכוהול במרכז לבריאות הנפש באר שבע, למי שמתמודדים גם עם מצב נפשי כמו דיכאון, חרדה או פוסט טראומה. האשפוז נמשך כחודש.",
      "en": "A drug and alcohol detox unit at the Beer Sheva Mental Health Center, for people who also live with a condition such as depression, anxiety or PTSD. Admission lasts about a month."
    },
    "ages": {
      "he": "18–67",
      "en": "18–67"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית 600 ש״ח",
      "en": "Public, 600 NIS co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "כחודש",
          "en": "About a month"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית",
          "en": "Inpatient unit"
        }
      }
    ],
    "hours": {
      "he": "",
      "en": ""
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "dual"
    ]
  },
  "dolphin": {
    "description": {
      "he": "אשפוזית גמילה באשדוד, פעילה מאז 2009, לתושבי העיר ולפונים מכל הארץ.",
      "en": "A detox unit in Ashdod, operating since 2009, for city residents and people from all over Israel."
    },
    "address": {
      "he": "העבודה 61, אשדוד",
      "en": "61 HaAvoda, Ashdod"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "בעיקר ציבורי, עם השתתפות עצמית",
      "en": "Mainly public, with a co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "אשפוזית",
          "en": "Inpatient unit"
        }
      }
    ],
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "women",
      "men",
      "family"
    ]
  },
  "moh-15731": {
    "description": {
      "he": "מוסד פרטי בסביון לגמילה מסמים ולטיפול במצבים כמו חרדה קשה, פוסט טראומה ודיכאון, בשיתוף אגף השיקום במשרד הביטחון.",
      "en": "A private facility in Savyon for drug detox and for conditions such as severe anxiety, PTSD and depression, working with the Ministry of Defense rehabilitation department."
    },
    "address": {
      "he": "הגבעה 35, סביון",
      "en": "35 HaGiv'a, Savyon"
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "פרטי, משרד הביטחון",
      "en": "Private, Ministry of Defense"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "רישיון",
          "en": "License"
        },
        "value": {
          "he": "בפיקוח משרד הבריאות",
          "en": "Supervised by the Ministry of Health"
        }
      }
    ],
    "summary": {
      "he": "מוסד פרטי בסביון לגמילה מסמים ולטיפול במצבים כמו חרדה קשה, פוסט טראומה ודיכאון, בשיתוף אגף השיקום במשרד הביטחון.",
      "en": "A private facility in Savyon for drug detox and for conditions such as severe anxiety, PTSD and depression, working with the Ministry of Defense rehabilitation department."
    },
    "care": [
      "detox",
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol"
    ]
  },
  "ruach-bamidbar": {
    "description": {
      "he": "כפר שיקומי בנגב של עמותת יחדיו, בתנאי פנימייה וברוח 12 הצעדים. מסלולים לצעירים ולבוגרים, עם טיפול פרטני וקבוצתי, מענה רפואי ושיקום תעסוקתי.",
      "en": "A residential recovery village in the Negev run by Yachdav, based on the 12 steps. It has tracks for young adults and adults, with individual and group therapy, medical care and vocational rehabilitation."
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית",
      "en": "Public, with a co-pay"
    },
    "staff": [
      {
        "name": "יאיר באר",
        "nameEn": "Yair Beer",
        "role": {
          "he": "מנכ״ל העמותה",
          "en": "CEO of the association"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "קהילה טיפולית",
          "en": "Therapeutic community"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול",
          "en": "Drugs, Alcohol"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "12 הצעדים, טיפולים אלטרנטיביים, שיקום תעסוקתי",
          "en": "12 steps, Alternative therapies, Vocational rehabilitation"
        }
      }
    ],
    "care": [
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "youth",
      "women",
      "men"
    ]
  },
  "hartuv": {
    "description": {
      "he": "קהילה טיפולית לגברים ליד בית שמש, שהוקמה ב־1987 והייתה הראשונה בישראל. הדגש הוא על הכשרה ותעסוקה ועל הקשר עם המשפחה.",
      "en": "A therapeutic community for men near Beit Shemesh, founded in 1987 as the first in Israel. It focuses on training, work and family ties."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית",
      "en": "Public, with a co-pay"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים",
          "en": "Men"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "קהילה טיפולית",
          "en": "Therapeutic community"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "סמים, אלכוהול",
          "en": "Drugs, Alcohol"
        }
      }
    ],
    "care": [
      "residential"
    ],
    "focus": [
      "drugs",
      "alcohol",
      "men",
      "family"
    ]
  },
  "shiluv": {
    "description": {
      "he": "יחידה טיפולית של בית אור אביבה במתחם אילנות, למי שמתמודדים עם התמכרות לסמים או לאלכוהול לצד הפרעה נפשית מאובחנת.",
      "en": "A Beit Or Aviva unit on the Ilanot campus, for people with drug or alcohol addiction alongside a diagnosed mental health condition."
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "funding": {
      "he": "ציבורי, השתתפות עצמית; בהפניית משרד הבריאות נדרשת זכאות לסל שיקום",
      "en": "Public, with a co-pay; a Ministry of Health referral requires eligibility for the rehabilitation basket"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "תחלואה כפולה",
          "en": "Dual diagnosis"
        }
      }
    ],
    "care": [
      "residential"
    ],
    "focus": [
      "dual",
      "drugs",
      "alcohol"
    ]
  },
  "kfar-izun": {
    "description": {
      "he": "כפר טיפולי בשדות ים לגילאי 18–40 במשבר נפשי או תפקודי על רקע שימוש בחומרים. התוכנית נמשכת כחמישה חודשים ומשלבת טיפול רפואי, רגשי ומשפחתי.",
      "en": "A therapeutic village in Sdot Yam for ages 18–40 in an emotional or functional crisis linked to substance use. The program lasts about five months and combines medical, emotional and family care."
    },
    "ages": {
      "he": "18–40",
      "en": "18–40"
    },
    "funding": {
      "he": "פרטי, משרד הרווחה לזכאי סל שיקום, משרד הביטחון לנכי צה״ל",
      "en": "Private, Ministry of Welfare for those eligible for the rehabilitation basket, Ministry of Defense for disabled IDF veterans"
    },
    "staff": [
      {
        "name": "ד״ר אורית שפירו",
        "nameEn": "Dr. Orit Shapiro",
        "role": {
          "he": "מנכ״לית",
          "en": "CEO"
        }
      }
    ],
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "משך השהות",
          "en": "Length of stay"
        },
        "value": {
          "he": "כ־5 חודשים",
          "en": "About 5 months"
        }
      }
    ],
    "care": [
      "residential"
    ],
    "focus": [
      "dual",
      "drugs",
      "youth"
    ]
  }
}

export const addedCenters: Center[] = [
  {
    "id": "ruach-yam",
    "slug": "ruach-yam",
    "sample": false,
    "countryId": "il",
    "areaId": "israel",
    "cityId": "herzliya",
    "name": {
      "he": "רוח ים – בית מאזן",
      "en": "Ruach Yam"
    },
    "city": {
      "he": "הרצליה",
      "en": "Herzliya"
    },
    "region": {
      "he": "",
      "en": ""
    },
    "address": {
      "he": "רמת ים 77, הרצליה",
      "en": "77 Ramat Yam, Herzliya"
    },
    "lat": NaN,
    "lng": NaN,
    "phone": "",
    "whatsapp": "",
    "email": "",
    "website": "",
    "googleRating": null,
    "googleReviewCount": null,
    "images": [
      "/images/opt/ea21e013b895.webp",
      "/images/opt/145f0fc7bc81.webp",
      "/images/opt/d9f63111e09d.webp",
      "/images/opt/44a5662a9b2d.webp"
    ],
    "care": [
      "residential",
      "day"
    ],
    "focus": [],
    "languages": {
      "he": "",
      "en": ""
    },
    "hours": {
      "he": "",
      "en": ""
    },
    "ages": {
      "he": "18+",
      "en": "18+"
    },
    "supervision": {
      "he": "",
      "en": ""
    },
    "pricing": null,
    "social": [],
    "quotes": [],
    "branches": [],
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": "",
    "publicFunding": false,
    "summary": {
      "he": "בית מאזן מול הים בהרצליה, כחלופה לאשפוז פסיכיאטרי למבוגרים במשבר נפשי, עם מרכז יום לטיפול בהתמכרויות. הצוות כולל פסיכיאטרים, עובדים סוציאליים, אחות מוסמכת ומטפלים משלימים.",
      "en": "A seaside balancing home in Herzliya, an alternative to psychiatric hospitalization for adults in crisis, with a day center for addiction treatment. The team includes psychiatrists, social workers, a registered nurse and complementary therapists."
    },
    "description": {
      "he": "בית מאזן מול הים בהרצליה, כחלופה לאשפוז פסיכיאטרי למבוגרים במשבר נפשי, עם מרכז יום לטיפול בהתמכרויות. הצוות כולל פסיכיאטרים, עובדים סוציאליים, אחות מוסמכת ומטפלים משלימים.",
      "en": "A seaside balancing home in Herzliya, an alternative to psychiatric hospitalization for adults in crisis, with a day center for addiction treatment. The team includes psychiatrists, social workers, a registered nurse and complementary therapists."
    },
    "funding": {
      "he": "פרטי, משרד הביטחון (אגף השיקום)",
      "en": "Private, Ministry of Defense (rehabilitation department)"
    },
    "extraFacts": [
      {
        "label": {
          "he": "למי מיועד",
          "en": "Who it is for"
        },
        "value": {
          "he": "גברים ונשים",
          "en": "Men and women"
        }
      },
      {
        "label": {
          "he": "מסגרות טיפול",
          "en": "Care settings"
        },
        "value": {
          "he": "בית מאזן, מרכז יום",
          "en": "Balancing home, Day center"
        }
      },
      {
        "label": {
          "he": "מטפלים ב",
          "en": "Treats"
        },
        "value": {
          "he": "משבר נפשי, התמכרויות (מרכז יום), פוסט טראומה",
          "en": "Mental health crisis, Addictions (day center), Post-trauma"
        }
      },
      {
        "label": {
          "he": "שיטות טיפול",
          "en": "Methods"
        },
        "value": {
          "he": "טיפול פסיכיאטרי, טיפול פסיכוסוציאלי, טיפול בים, פסיכודרמה, מיינדפולנס, יוגה",
          "en": "Psychiatric care, Psychosocial therapy, Sea therapy, Psychodrama, Mindfulness, Yoga"
        }
      },
      {
        "label": {
          "he": "שנת ייסוד",
          "en": "Founded"
        },
        "value": {
          "he": "2019",
          "en": "2019"
        }
      }
    ],
    "imageAlts": [
      {
        "he": "החצר בבית מאזן רוח ים",
        "en": "Courtyard at the Ruach Yam balancing home"
      },
      {
        "he": "מבט על הבית וגינת הגג ברוח ים",
        "en": "The house and roof garden at Ruach Yam"
      },
      {
        "he": "הסלון בבית מאזן רוח ים",
        "en": "Living room at the Ruach Yam balancing home"
      },
      {
        "he": "הנוף לים מבית מאזן רוח ים",
        "en": "Sea view from the Ruach Yam balancing home"
      }
    ]
  }
]

export const addedTherapists: Therapist[] = [
  {
    "id": "nava-shalmon",
    "slug": "nava-shalmon",
    "initialsAvatar": true,
    "name": {
      "he": "נאוה שלמון",
      "en": "Nava Shalmon"
    },
    "credential": {
      "he": "עובדת סוציאלית, טיפול בהתמכרויות",
      "en": "Social worker, addiction treatment"
    },
    "city": {
      "he": "רמת גן, גבעתיים",
      "en": "Ramat Gan, Givatayim"
    },
    "cityIds": [
      "ramat-gan"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "תלות במערכות יחסים, סמים, מין, אוכל",
      "en": "Relationship dependency, Drugs, Sex, Food"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "מעל 30 שנות ניסיון, מהן כ־20 בניהול יחידה לטיפול בהתמכרויות.",
      "en": "Over 30 years of experience, about 20 of them managing an addiction treatment unit."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "ilan-volkov",
    "slug": "ilan-volkov",
    "initialsAvatar": true,
    "name": {
      "he": "ד״ר אילן וולקוב",
      "en": "Dr. Ilan Volkov"
    },
    "credential": {
      "he": "פסיכיאטר ומטפל בהתמכרויות",
      "en": "Psychiatrist, addiction treatment"
    },
    "city": {
      "he": "תל אביב",
      "en": "Tel Aviv"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, קשב וריכוז",
      "en": "Anxiety, Depression, Attention and concentration (ADHD)"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, רוסית, אנגלית",
      "en": "Hebrew, Russian, English"
    },
    "summary": {
      "he": "המנהל הרפואי של מרכז MindMe.",
      "en": "Medical director of the MindMe center."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "amichai-rotem",
    "slug": "amichai-rotem",
    "initialsAvatar": true,
    "name": {
      "he": "עמיחי רותם",
      "en": "Amichai Rotem"
    },
    "credential": {
      "he": "פסיכותרפיסט בגישה פסיכואנליטית",
      "en": "Psychoanalytic psychotherapist"
    },
    "city": {
      "he": "תל אביב, גבעתיים, רמת גן",
      "en": "Tel Aviv, Givatayim, Ramat Gan"
    },
    "cityIds": [
      "tel-aviv",
      "ramat-gan"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, טראומה",
      "en": "Anxiety, Depression, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "vered-briga",
    "slug": "vered-briga",
    "initialsAvatar": true,
    "name": {
      "he": "ורד בריגה",
      "en": "Vered Briga"
    },
    "credential": {
      "he": "פסיכותרפיסטית CBT ו־EMDR",
      "en": "CBT and EMDR psychotherapist"
    },
    "city": {
      "he": "באר שבע, תל אביב",
      "en": "Beer Sheva, Tel Aviv"
    },
    "cityIds": [
      "beer-sheva",
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, פוסט טראומה",
      "en": "Anxiety, Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "elad-zada",
    "slug": "elad-zada",
    "initialsAvatar": true,
    "name": {
      "he": "אלעד זאדה",
      "en": "Elad Zada"
    },
    "credential": {
      "he": "עובד סוציאלי ופסיכותרפיסט גוף־נפש",
      "en": "Social worker, body-mind psychotherapist"
    },
    "city": {
      "he": "תל אביב, רמת גן, גבעתיים",
      "en": "Tel Aviv, Ramat Gan, Givatayim"
    },
    "cityIds": [
      "tel-aviv",
      "ramat-gan"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, ויסות רגשי",
      "en": "Trauma, Anxiety, Emotional regulation"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "efrat-bar",
    "slug": "efrat-bar",
    "initialsAvatar": true,
    "name": {
      "he": "אפרת בר",
      "en": "Efrat Bar"
    },
    "credential": {
      "he": "פסיכותרפיסטית",
      "en": "Psychotherapist"
    },
    "city": {
      "he": "ראשון לציון, נס ציונה, רחובות",
      "en": "Rishon LeZion, Ness Ziona, Rehovot"
    },
    "cityIds": [
      "rishon-lezion"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, פוסט טראומה",
      "en": "Anxiety, Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "sharon-adler",
    "slug": "sharon-adler",
    "initialsAvatar": true,
    "name": {
      "he": "שרון אדלר",
      "en": "Sharon Adler"
    },
    "credential": {
      "he": "עו״ס קלינית, מטפלת EMDR",
      "en": "Clinical social worker, EMDR"
    },
    "city": {
      "he": "גבעתיים, רמת גן, פתח תקווה, ראשון לציון",
      "en": "Givatayim, Ramat Gan, Petah Tikva, Rishon LeZion"
    },
    "cityIds": [
      "ramat-gan",
      "petah-tikva",
      "rishon-lezion"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, משברי חיים",
      "en": "Trauma, Anxiety, Life crises"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "batel-huslaker",
    "slug": "batel-huslaker",
    "initialsAvatar": true,
    "name": {
      "he": "בתאל חוסלקר",
      "en": "Batel Huslaker"
    },
    "credential": {
      "he": "עו״ס קלינית",
      "en": "Clinical social worker"
    },
    "city": {
      "he": "תל אביב",
      "en": "Tel Aviv"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, מיניות וזהות",
      "en": "Trauma, Anxiety, Sexuality and identity"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "lilach-weintraub",
    "slug": "lilach-weintraub",
    "initialsAvatar": true,
    "name": {
      "he": "לילך וינטראוב",
      "en": "Lilach Weintraub"
    },
    "credential": {
      "he": "פסיכותרפיסטית קלינית",
      "en": "Clinical psychotherapist"
    },
    "city": {
      "he": "קרית טבעון, יקנעם, עפולה",
      "en": "Kiryat Tivon, Yokneam, Afula"
    },
    "cityIds": [
      "kiryat-tivon",
      "afula"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, זוגיות",
      "en": "Anxiety, Depression, Relationships"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "טיפול דינמי בשילוב מיינדפולנס ו־CBT.",
      "en": "Dynamic therapy combined with mindfulness and CBT."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "efrat-gabay",
    "slug": "efrat-gabay",
    "initialsAvatar": true,
    "name": {
      "he": "אפרת גבאי",
      "en": "Efrat Gabay"
    },
    "credential": {
      "he": "פסיכולוגית, CBT אינטגרטיבי",
      "en": "Psychologist, integrative CBT"
    },
    "city": {
      "he": "חיפה, קרית טבעון",
      "en": "Haifa, Kiryat Tivon"
    },
    "cityIds": [
      "haifa",
      "kiryat-tivon"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, טראומה",
      "en": "Anxiety, Depression, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "lilach-yishai",
    "slug": "lilach-yishai",
    "initialsAvatar": true,
    "name": {
      "he": "לילך ישי",
      "en": "Lilach Yishai"
    },
    "credential": {
      "he": "פסיכותרפיסטית",
      "en": "Psychotherapist"
    },
    "city": {
      "he": "חיפה, נשר",
      "en": "Haifa, Nesher"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה חברתית, טראומה, אכילה רגשית",
      "en": "Social anxiety, Trauma, Emotional eating"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "iris-lubman",
    "slug": "iris-lubman",
    "initialsAvatar": true,
    "name": {
      "he": "איריס לובמן",
      "en": "Iris Lubman"
    },
    "credential": {
      "he": "פסיכותרפיסטית וקרימינולוגית קלינית",
      "en": "Psychotherapist, clinical criminologist"
    },
    "city": {
      "he": "חיפה",
      "en": "Haifa"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, מערכות יחסים",
      "en": "Trauma, Anxiety, Relationships"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, רוסית",
      "en": "Hebrew, Russian"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "liat-tayar",
    "slug": "liat-tayar",
    "initialsAvatar": true,
    "name": {
      "he": "ליאת טייר",
      "en": "Liat Tayar"
    },
    "credential": {
      "he": "קרימינולוגית קלינית, פסיכותרפיסטית",
      "en": "Clinical criminologist, psychotherapist"
    },
    "city": {
      "he": "קרית טבעון, יקנעם",
      "en": "Kiryat Tivon, Yokneam"
    },
    "cityIds": [
      "kiryat-tivon"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, טראומה",
      "en": "Anxiety, Depression, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "naor-mishali",
    "slug": "naor-mishali",
    "initialsAvatar": true,
    "name": {
      "he": "נאור משעלי",
      "en": "Naor Mishali"
    },
    "credential": {
      "he": "עו״ס קליני, CBT",
      "en": "Clinical social worker, CBT"
    },
    "city": {
      "he": "חיפה",
      "en": "Haifa"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "סמים קלים, חרדה, OCD",
      "en": "Soft drugs, Anxiety, OCD"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "shiri-ben-shachar",
    "slug": "shiri-ben-shachar",
    "initialsAvatar": true,
    "name": {
      "he": "שירי בן שחר",
      "en": "Shiri Ben Shachar"
    },
    "credential": {
      "he": "תרפיסטית באמנות",
      "en": "Art therapist"
    },
    "city": {
      "he": "חיפה",
      "en": "Haifa"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "משברי חיים, הדרכת הורים",
      "en": "Life crises, Parent guidance"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "sof-kidron",
    "slug": "sof-kidron",
    "initialsAvatar": true,
    "name": {
      "he": "סוף קדרון",
      "en": "Sof Kidron"
    },
    "credential": {
      "he": "עו״ס קלינית ופסיכותרפיסטית",
      "en": "Clinical social worker, psychotherapist"
    },
    "city": {
      "he": "ירושלים, מוצא עילית",
      "en": "Jerusalem, Motza Illit"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "גמילה, פוסט טראומה, זהות ומיניות",
      "en": "Detox and recovery, Post-trauma, Identity and sexuality"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "idan-ben-simon",
    "slug": "idan-ben-simon",
    "initialsAvatar": true,
    "name": {
      "he": "עידן בן סימון",
      "en": "Idan Ben Simon"
    },
    "credential": {
      "he": "עו״ס קליני ופסיכותרפיסט דינמי",
      "en": "Clinical social worker, dynamic psychotherapist"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "דיכאון, חרדה, פוסט טראומה",
      "en": "Depression, Anxiety, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "yochai-kalimian",
    "slug": "yochai-kalimian",
    "initialsAvatar": true,
    "name": {
      "he": "יוחאי קלימיאן",
      "en": "Yochai Kalimian"
    },
    "credential": {
      "he": "פסיכולוג בהתמחות קלינית",
      "en": "Psychologist in clinical residency"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "דיכאון, משברי חיים, מתבגרים",
      "en": "Depression, Life crises, Adolescents"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "amit-eliasi",
    "slug": "amit-eliasi",
    "initialsAvatar": true,
    "name": {
      "he": "עמית אליאסי",
      "en": "Amit Eliasi"
    },
    "credential": {
      "he": "עו״ס קליני ופסיכותרפיסט",
      "en": "Clinical social worker, psychotherapist"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "דיכאון, פוסט טראומה",
      "en": "Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "yonatan-elkins",
    "slug": "yonatan-elkins",
    "initialsAvatar": true,
    "name": {
      "he": "יונתן אלקינס",
      "en": "Yonatan Elkins"
    },
    "credential": {
      "he": "עו״ס קליני",
      "en": "Clinical social worker"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, פוסט טראומה",
      "en": "Anxiety, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "neria-teitz",
    "slug": "neria-teitz",
    "initialsAvatar": true,
    "name": {
      "he": "נריה טייץ",
      "en": "Neria Teitz"
    },
    "credential": {
      "he": "עו״ס קליני ופסיכותרפיסט",
      "en": "Clinical social worker, psychotherapist"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, פוסט טראומה",
      "en": "Anxiety, Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "ספק של משרד הביטחון.",
      "en": "A Ministry of Defense provider."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "eyal-menes",
    "slug": "eyal-menes",
    "initialsAvatar": true,
    "name": {
      "he": "איל מנס",
      "en": "Eyal Menes"
    },
    "credential": {
      "he": "עו״ס קליני ופסיכותרפיסט",
      "en": "Clinical social worker, psychotherapist"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, טראומה",
      "en": "Anxiety, Depression, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "chai-elterez",
    "slug": "chai-elterez",
    "initialsAvatar": true,
    "name": {
      "he": "חי אלטרז",
      "en": "Chai Elterez"
    },
    "credential": {
      "he": "פסיכותרפיסט",
      "en": "Psychotherapist"
    },
    "city": {
      "he": "ירושלים, מבשרת ציון",
      "en": "Jerusalem, Mevaseret Zion"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, השפעות המלחמה",
      "en": "Trauma, Anxiety, Effects of the war"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "מטפל גם בפונים דרך משרד הביטחון.",
      "en": "Also treats people referred through the Ministry of Defense."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "moria-cohen-gildin",
    "slug": "moria-cohen-gildin",
    "initialsAvatar": true,
    "name": {
      "he": "מוריה כהן גילדין",
      "en": "Moria Cohen Gildin"
    },
    "credential": {
      "he": "מטפלת בפסיכודרמה",
      "en": "Psychodrama therapist"
    },
    "city": {
      "he": "ירושלים, חיפה",
      "en": "Jerusalem, Haifa"
    },
    "cityIds": [
      "jerusalem",
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "פוסט טראומה, אובדן",
      "en": "Post-trauma, Loss"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "esti-nuboesler",
    "slug": "esti-nuboesler",
    "initialsAvatar": true,
    "name": {
      "he": "אסתי נובוסלר",
      "en": "Esti Nobosler"
    },
    "credential": {
      "he": "עו״ס קלינית",
      "en": "Clinical social worker"
    },
    "city": {
      "he": "ירושלים, אפרת",
      "en": "Jerusalem, Efrat"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, הורות, מתבגרים",
      "en": "Trauma, Parenting, Adolescents"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "david-benisho",
    "slug": "david-benisho",
    "initialsAvatar": true,
    "name": {
      "he": "דוד בנישו",
      "en": "David Benisho"
    },
    "credential": {
      "he": "קרימינולוג קליני",
      "en": "Clinical criminologist"
    },
    "city": {
      "he": "ירושלים, כפר סבא",
      "en": "Jerusalem, Kfar Saba"
    },
    "cityIds": [
      "jerusalem",
      "kfar-saba"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, פוסט טראומה",
      "en": "Anxiety, Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, צרפתית",
      "en": "Hebrew, French"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "asaf-nehorai",
    "slug": "asaf-nehorai",
    "initialsAvatar": true,
    "name": {
      "he": "אסף נהוראי",
      "en": "Asaf Nehorai"
    },
    "credential": {
      "he": "פסיכותרפיסט, טיפול בהתמכרויות",
      "en": "Psychotherapist, addiction treatment"
    },
    "city": {
      "he": "מודיעין",
      "en": "Modiin"
    },
    "cityIds": [],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, זוגיות",
      "en": "Trauma, Relationships"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית, אנגלית",
      "en": "Hebrew, English"
    },
    "summary": {
      "he": "כ־20 שנות ניסיון, כולל הנחיית קבוצות.",
      "en": "About 20 years of experience, including group facilitation."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "samah-abbas",
    "slug": "samah-abbas",
    "initialsAvatar": true,
    "name": {
      "he": "סמאח עבאס",
      "en": "Samah Abbas"
    },
    "credential": {
      "he": "עו״ס קלינית ופסיכותרפיסטית",
      "en": "Clinical social worker, psychotherapist"
    },
    "city": {
      "he": "ירושלים",
      "en": "Jerusalem"
    },
    "cityIds": [
      "jerusalem"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "טראומה, חרדה, דיכאון",
      "en": "Trauma, Anxiety, Depression"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "ערבית",
      "en": "Arabic"
    },
    "summary": {
      "he": "טיפול במבוגרים דוברי ערבית.",
      "en": "Therapy for Arabic-speaking adults."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "tzofnat-nesimi",
    "slug": "tzofnat-nesimi",
    "initialsAvatar": true,
    "name": {
      "he": "צפנת נסימי",
      "en": "Tzofnat Nesimi"
    },
    "credential": {
      "he": "עו״ס קלינית",
      "en": "Clinical social worker"
    },
    "city": {
      "he": "פרדס חנה-כרכור, חדרה, בנימינה, חריש",
      "en": "Pardes Hanna-Karkur, Hadera, Binyamina, Harish"
    },
    "cityIds": [
      "pardes-hanna",
      "hadera",
      "harish"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חומרים, התנהגויות, חרדה, טראומה",
      "en": "Substances, Behaviors, Anxiety, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "מתבגרים וצעירים עם התמכרות ותלות.",
      "en": "Adolescents and young adults with addiction and dependency."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "matan-bokris",
    "slug": "matan-bokris",
    "initialsAvatar": true,
    "name": {
      "he": "מתן בוקריס",
      "en": "Matan Bokris"
    },
    "credential": {
      "he": "פסיכולוג בהתמחות קלינית",
      "en": "Psychologist in clinical residency"
    },
    "city": {
      "he": "תל אביב, נהריה",
      "en": "Tel Aviv, Nahariya"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, טראומה",
      "en": "Anxiety, Depression, Trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "amit-levin",
    "slug": "amit-levin",
    "initialsAvatar": true,
    "name": {
      "he": "עמית לוין",
      "en": "Amit Levin"
    },
    "credential": {
      "he": "קרימינולוג קליני, CBT וביופידבק",
      "en": "Clinical criminologist, CBT and biofeedback"
    },
    "city": {
      "he": "תל אביב",
      "en": "Tel Aviv"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "בריאות הנפש",
      "en": "Mental health"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "כעשר שנות עבודה בתחום ההתמכרויות.",
      "en": "About ten years of work in the addiction field."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "afik-ark",
    "slug": "afik-ark",
    "initialsAvatar": true,
    "name": {
      "he": "אפיק ארק",
      "en": "Afik Ark"
    },
    "credential": {
      "he": "עו״ס קליני, EMDR",
      "en": "Clinical social worker, EMDR"
    },
    "city": {
      "he": "תל אביב",
      "en": "Tel Aviv"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, פוסט טראומה",
      "en": "Anxiety, Depression, Post-trauma"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "noam-levinger",
    "slug": "noam-levinger",
    "initialsAvatar": true,
    "name": {
      "he": "נועם לוינגר",
      "en": "Noam Levinger"
    },
    "credential": {
      "he": "עו״ס קליני",
      "en": "Clinical social worker"
    },
    "city": {
      "he": "תל אביב",
      "en": "Tel Aviv"
    },
    "cityIds": [
      "tel-aviv"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "הקהילה הגאה, חרדה, דיכאון",
      "en": "LGBTQ+ community, Anxiety, Depression"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "alon-tzimhoni",
    "slug": "alon-tzimhoni",
    "initialsAvatar": true,
    "name": {
      "he": "אלון צמחוני",
      "en": "Alon Tzimhoni"
    },
    "credential": {
      "he": "פסיכולוג קליני",
      "en": "Clinical psychologist"
    },
    "city": {
      "he": "חיפה",
      "en": "Haifa"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חרדה, דיכאון, זוגיות",
      "en": "Anxiety, Depression, Relationships"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "rimon-addiction-center",
    "slug": "rimon-addiction-center",
    "institute": true,
    "initialsAvatar": true,
    "name": {
      "he": "המרכז לטיפול בהתמכרויות – מרכז רימון",
      "en": "Rimon Addiction Treatment Center"
    },
    "credential": {
      "he": "מרכז טיפול פרטי, בניהול עו״ס קלינית הילה בוצ׳ן",
      "en": "Private treatment center led by clinical social worker Hila Buchan"
    },
    "city": {
      "he": "אור יהודה, יהוד, סביון",
      "en": "Or Yehuda, Yehud, Savyon"
    },
    "cityIds": [
      "yehud",
      "savyon"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "חומרים, אלכוהול, תרופות מרשם, התמכרויות התנהגותיות",
      "en": "Substances, Alcohol, Prescription drugs, Behavioral addictions"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "online": true,
    "summary": {
      "he": "למנהלת מעל 10 שנות ניסיון בניהול מסגרות לטיפול בהתמכרויות.",
      "en": "The director has over 10 years of experience managing addiction treatment programs."
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  },
  {
    "id": "dr-tal-haifa",
    "slug": "dr-tal-haifa",
    "institute": true,
    "initialsAvatar": true,
    "name": {
      "he": "מרכז ד״ר טל – סניף חיפה",
      "en": "Dr. Tal Center, Haifa"
    },
    "credential": {
      "he": "מרפאה פרטית, בניהול עו״ס גלית רוזנברג־נעים",
      "en": "Private clinic led by social worker Galit Rosenberg-Naim"
    },
    "city": {
      "he": "חיפה",
      "en": "Haifa"
    },
    "cityIds": [
      "haifa"
    ],
    "address": {
      "he": "",
      "en": ""
    },
    "phone": "",
    "email": "",
    "website": "",
    "hours": {
      "he": "",
      "en": ""
    },
    "focus": {
      "he": "אלכוהול, סמים, הימורים, מסכים, עישון",
      "en": "Alcohol, Drugs, Gambling, Screens, Smoking"
    },
    "focusAreas": [],
    "methods": [],
    "pricing": null,
    "spokenLanguages": {
      "he": "עברית",
      "en": "Hebrew"
    },
    "summary": {
      "he": "",
      "en": ""
    },
    "description": {
      "he": "",
      "en": ""
    },
    "source": {
      "he": "",
      "en": ""
    },
    "sourceUrl": ""
  }
]
