import { useCallback, useEffect } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const steps = [
  {
    img: '/images/step-1.jpeg',
    num: '01',
    title: 'קבלת אורחים',
    bullets: [
      'השף מגיע עם כל הציוד והחומרים הטריים',
      'אווירה חמה ואישית מהרגע הראשון',
      'תיאום קצר ופתיחת הערב',
    ],
  },
  {
    img: '/images/step-2.jpeg',
    num: '02',
    title: 'כוסית פתיחה',
    bullets: [
      'קוקטייל פתיחה בהתאמה אישית',
      'ניבלים קטנים לפתיחת התאבון',
      'האווירה מתחילה להתחמם',
    ],
  },
  {
    img: '/images/step-3.jpeg',
    num: '03',
    title: 'מנות פתיחה',
    bullets: [
      'טרטר, קרפצ\'יו ומנות קרות עדינות',
      'שילובי טעמים מפתיעים ומדויקים',
      'הצגת כל מנה עם סיפור קצר',
    ],
  },
  {
    img: '/images/step-4.jpeg',
    num: '04',
    title: 'בישול מול האורחים',
    bullets: [
      'המטבח הפתוח — הלב של הערב',
      'ריחות, קולות וחוויה רב-חושית',
      'שיחות, שאלות ואינטראקציה עם השף',
    ],
  },
  {
    img: '/images/step-5.jpeg',
    num: '05',
    title: 'עיקריות',
    bullets: [
      'נתחים פרימיום בבישול ארוך ומדויק',
      'הצגה אלגנטית של כל צלחת',
      'שיא הערב — הבנת הטעם האמיתי',
    ],
  },
  {
    img: '/images/step-6.jpeg',
    num: '06',
    title: 'קינוח',
    bullets: [
      'סיום מתוק ומפתיע',
      'קינוח שף יצירתי לפי עונה',
      'האקורד האחרון שזוכרים',
    ],
  },
]

export default function Experience() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: 'rtl',
    loop: true,
    align: 'start',
    slidesToScroll: 1,
    dragFree: true,
    duration: 60,   // slow elegant glide (default ~25)
  })

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  // Auto-advance every 4s — pauses if user is interacting
  useEffect(() => {
    if (!emblaApi) return
    const id = setInterval(() => emblaApi.scrollNext(), 4000)
    const pause = () => { clearInterval(id) }
    emblaApi.on('pointerDown', pause)
    return () => { clearInterval(id); emblaApi.off('pointerDown', pause) }
  }, [emblaApi])

  return (
    <section id="experience" className="py-24 bg-zinc-950 overflow-hidden">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="px-4 max-w-7xl mx-auto mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <span className="w-8 h-px bg-brand-orange" />
          <span className="text-brand-orange text-sm tracking-[0.2em] uppercase font-medium">
            הסיפור מאחורי הערב
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
          מה זה ערב שף?
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
          שישה פרקים של חוויה קולינרית — מרגע הכניסה ועד הביס האחרון
        </p>
      </motion.div>

      {/* Carousel */}
      <div
        className="overflow-hidden px-4"
        ref={emblaRef}
        style={{ direction: 'rtl' }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            gap: '16px',
          }}
        >
          {steps.map((step) => (
            <div
              key={step.num}
              style={{
                flex: '0 0 320px',
                minWidth: 0,
              }}
              className="relative rounded-2xl overflow-hidden group cursor-grab active:cursor-grabbing select-none"
            >
              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: '440px' }}>
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />

                {/* Gradient overlays — darkened for luxury feel */}
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

                {/* Step number badge */}
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-zinc-600/60 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                  <span className="font-serif text-xs text-zinc-300 font-bold">{step.num}</span>
                </div>

                {/* Orange bottom line on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange via-brand-ember to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content at bottom */}
                <div className="absolute bottom-0 inset-x-0 p-5">
                  {/* Title */}
                  <h3 className="text-zinc-100 text-2xl font-bold mb-3 font-serif">{step.title}</h3>

                  {/* Bullet points */}
                  <ul className="space-y-1.5">
                    {step.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="text-brand-orange mt-1.5 shrink-0" style={{ fontSize: '5px', lineHeight: 1 }}>●</span>
                        <span className="text-zinc-300 text-sm leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-end gap-3 mt-8 px-4 max-w-7xl mx-auto">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollPrev}
          className="w-11 h-11 rounded-full border border-zinc-700 bg-zinc-900 hover:border-brand-orange hover:text-brand-orange text-zinc-400 flex items-center justify-center transition-all duration-200"
          aria-label="הקודם"
        >
          <ChevronRight size={17} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollNext}
          className="w-11 h-11 rounded-full border border-zinc-700 bg-zinc-900 hover:border-brand-orange hover:text-brand-orange text-zinc-400 flex items-center justify-center transition-all duration-200"
          aria-label="הבא"
        >
          <ChevronLeft size={17} />
        </motion.button>
      </div>
    </section>
  )
}
