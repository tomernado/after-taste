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
        "קרפצ'יו סינטה, איולי חרדל וצלפים",
        'ירקות שורש צלויים, טחינה חומה',
        'מח עצם צלוי, פירורי לחם',
        'נתח קצבים צרוב, ציר בקר',
        'קרם שוקולד מריר',
        'לחם חם וחמאה',
      ],
    },
    premium: {
      title: 'בשרי פרימיום — 8 מנות',
      items: [
        'טרטר בקר, חלמון כבוש',
        'אנטריקוט, פרמזן וארוגולה',
        'ירקות עונתיים בגריל',
        'מח עצם צלוי, ריבת בצל',
        'פסטה טרייה בציר בקר',
        'אסאדו בבישול ארוך',
        'סינטה על האש',
        'מוס שוקולד חם',
      ],
    },
  },
  fish: {
    classic: {
      title: 'דגים קלאסי — 5 מנות',
      items: [
        'קרודו דג ים',
        'טרטר אינטיאס',
        'דג ים צרוב, עדשים שחורות',
        'סלט עונתי',
        'סורבה לימון ונענע',
      ],
    },
    premium: {
      title: 'דגים פרימיום — 7 מנות',
      items: [
        'טרטר דג לבן',
        'דג ים, ליים וחמאה חומה',
        'סשימי מתובל',
        'מרקון דגים מצומצם',
        'דג ים צלוי על העצם',
        'ירקות ים-תיכוניים',
        'פנה קוטה קוקוס',
      ],
    },
  },
  dairy: {
    classic: {
      title: "חלבי קלאסי — 5 מנות",
      items: [
        "פוקאצ'ה חמה",
        "ברוסקטה עגבניות וסטרצ'טלה",
        'פסטה טרייה, חמאה ולימון',
        'סלט ירוקים',
        'טירמיסו קלאסי',
      ],
    },
    premium: {
      title: "חלבי פרימיום — 7 מנות",
      items: [
        "פוקאצ'ה בעבודת יד",
        'חמאה מתובלת / שמן זית',
        'רביולי ריקוטה',
        'ניוקי תפוחי אדמה, חמאה חומה',
        'פטריות צלויות',
        'סלט ירוקים ויניגרט',
        'עוגת גבינה אפויה',
      ],
    },
  },
  extras: [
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
    border: 'border-red-900/40',
    titleColor: 'text-red-200/90',
    tabActive: 'bg-red-900/30 text-red-300 border border-red-800/50',
    glowClass: 'hover:shadow-glow-red',
    cardBg: 'bg-gradient-to-b from-[#130a0a] to-[#080505]',
  },
  fish: {
    label: 'דגים',
    icon: '✦',
    desc: 'טריות הים — עדינות ים-תיכונית',
    bg: 'bg-[#060910]',
    border: 'border-blue-900/40',
    titleColor: 'text-blue-200/90',
    tabActive: 'bg-blue-900/30 text-blue-300 border border-blue-800/50',
    glowClass: 'hover:shadow-glow-blue',
    cardBg: 'bg-gradient-to-b from-[#080c18] to-[#050609]',
  },
  dairy: {
    label: 'חלבי',
    icon: '✦',
    desc: 'עשירות ושמנת — איטלקי בלב',
    bg: 'bg-[#0b0a07]',
    border: 'border-amber-900/40',
    titleColor: 'text-amber-200/90',
    tabActive: 'bg-amber-900/30 text-amber-300 border border-amber-800/50',
    glowClass: 'hover:shadow-glow-amber',
    cardBg: 'bg-gradient-to-b from-[#120e06] to-[#080706]',
  },
}
