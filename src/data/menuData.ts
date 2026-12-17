export interface MenuTier {
  title: string
  items: string[]
}

export interface MenuCategoryData {
  classic: MenuTier
  premium: MenuTier
}

export interface MenuDataType {
  meat: MenuCategoryData
  fish: MenuCategoryData
  dairy: MenuCategoryData
  extras: string[]
}

export type CategoryKey = 'meat' | 'fish' | 'dairy'

export const menuData: MenuDataType = {
  meat: {
    classic: {
      title: 'בשרי קלאסי — 6 מנות',
      items: [
        "פוקאצ'ה בעבודת יד, שמן זית, בלסמי מיושן, מטבוחה מתוקה, שום קונפי",
        "סלט עלים, תפוח גרני סמית', קולרבי, אגוזי מלך, ויניגרט חרדל-נענע",
        'מגש ירקות צלויים',
        "פרגיות בגלייז מיסו, ירקות מוקפצים בסויה וג'ינג'ר",
        'אונטריב בבישול ארוך, קרם שורשים',
        'קרם שוקולד, שמן זית ומלח גס',
      ],
    },
    premium: {
      title: 'בשרי פרימיום — 8 מנות',
      items: [
        "פוקאצ'ה בעבודת יד, שמן זית, בלסמי מיושן, מטבוחה מתוקה, שום קונפי",
        "סלט עלים, תפוח גרני סמית', קולרבי, אגוזי מלך, ויניגרט חרדל-נענע",
        'סלט מדורה: ברוקולי חרוך, שרי צבעוני, בצל אדום וירוק, צנונית',
        "טרטר פיקניה על קרפצ'יו תמרים, חרדל, צלפים, קורנישונים, שאלוט ועירית",
        'טאקו אסאדו משוך, גוואקמולי, סלסה ורדה, איולי מעושן',
        'סטייק פלאט איירון',
        'פיקניה שלמה, קרם שורשים כתום, שאלוט מזוגג בדמי גלאס, שמן אדום',
        'קרם שוקולד, שמן זית ומלח גס',
      ],
    },
  },
  fish: {
    classic: {
      title: 'דגים קלאסי — 5 מנות',
      items: [
        "פוקאצ'ה בעבודת יד ומטבלים",
        'סלט עלים, ויניגרט חרדל-נענע, גבינה',
        'טארטלט וונטון, טרטר דג לבן, סלסת תירס חריפה, פינגר ליים',
        'פילה דניס, בר בלאן, פירה משי, ברוקולי ושעועית ירוקה, שמן ירוק',
        'טירמיסו קלאסי',
      ],
    },
    premium: {
      title: 'דגים פרימיום — 7 מנות',
      items: [
        "פוקאצ'ה בעבודת יד ומטבלים",
        "ברוסקטה, קרם עגבניות מגי, סטרצ'טלה, בזיליקום, בלסמי מיושן",
        'סשימי דג לבן, לצ׳ה דה טיגרה, שמנים ארומטיים',
        'סיגר דג, איולי הריסה',
        'סלט עגבניות שרי, בצל אדום, עשבי תיבול, צנוברים קלויים, פטה',
        'פילה קוד, קרם כרובית מקורמלת, סלסת תפוח ירוק כבוש, שמן אדום',
        "טארט טאטן, מסקרפונה וניל, ג'ל תפוחים, נענע",
      ],
    },
  },
  dairy: {
    classic: {
      title: "חלבי קלאסי — 5 מנות",
      items: [
        "פוקאצ'ה בעבודת יד ומטבלים",
        'סלט עלים, ויניגרט חרדל-נענע, גבינה',
        "ברוסקטה, קרם עגבניות מגי, סטרצ'טלה, בזיליקום",
        'פסטה טרייה, חמאת לימון, בזיליקום ומרווה, גרנה',
        'טירמיסו קלאסי',
      ],
    },
    premium: {
      title: "חלבי פרימיום — 7 מנות",
      items: [
        "פוקאצ'ה בעבודת יד ומטבלים",
        'כרובית צלויה, קרם פרמזן, חמאה חומה, אגוזי לוז',
        'סלק צלוי, קרם גבינת עיזים, ויניגרט הדרים, שמן ירוק',
        'סלט עגבניות שרי, בצל אדום, עשבי תיבול, צנוברים קלויים, פטה',
        'ניוקי תפוחי אדמה, חמאה חומה ומרווה',
        'ריזוטו פטריות ופרמזן',
        'טארט משמש מקורמל, קרם דיפלומט',
      ],
    },
  },
  extras: [
    'עמדת Raw Bar — דגים טריים, רטבים ותוספות לבחירה',
    'קינוח שף נוסף',
    'התאמת תפריט מלאה / אלרגנים',
    'עוזר מטבח / מלצר',
    'אירועי חברה / לוגיסטיקה בהתאמה',
  ],
}

export const categoryMeta: Record<
  CategoryKey,
  {
    label: string
    icon: string
    desc: string
    bg: string
    border: string
    titleColor: string
    tabActive: string
    glowClass: string
    cardBg: string
  }
> = {
  meat: {
    label: 'בשרי',
    icon: '✦',
    desc: 'חוויית בשר פרימיום — מהגריל לצלחת',
    bg: 'bg-[#0d0808]',
    border: 'border-zinc-700/40',
    titleColor: 'text-zinc-100',
    tabActive: 'bg-red-900/30 text-red-300 border border-red-800/50',
    glowClass: 'hover:shadow-glow-red',
    cardBg: 'bg-[#0a0808]',
  },
  fish: {
    label: 'דגים',
    icon: '✦',
    desc: 'טריות הים — עדינות ים-תיכונית',
    bg: 'bg-[#060910]',
    border: 'border-zinc-700/40',
    titleColor: 'text-zinc-100',
    tabActive: 'bg-blue-900/30 text-blue-300 border border-blue-800/50',
    glowClass: 'hover:shadow-glow-blue',
    cardBg: 'bg-[#080a0c]',
  },
  dairy: {
    label: 'חלבי',
    icon: '✦',
    desc: 'עשירות ושמנת — איטלקי בלב',
    bg: 'bg-[#0b0a07]',
    border: 'border-zinc-700/40',
    titleColor: 'text-zinc-100',
    tabActive: 'bg-amber-900/30 text-amber-300 border border-amber-800/50',
    glowClass: 'hover:shadow-glow-amber',
    cardBg: 'bg-[#0a0906]',
  },
}
