import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const SLIDE_W = 320
const SLIDE_GAP = 16
const STRIDE = SLIDE_W + SLIDE_GAP   // 336 px per slide
const SPEED = 0.55                    // px per frame  (~33 px/s at 60fps)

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
      "טרטר, קרפצ'יו ומנות קרות עדינות",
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

// Duplicate for seamless loop
const allSlides = [...steps, ...steps]
const LOOP_WIDTH = steps.length * STRIDE   // half of duplicated track

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  // Start at LOOP_WIDTH and decrease → translateX(-offset) moves content RIGHT
  const offsetX = useRef(LOOP_WIDTH)
  const isDragging = useRef(false)
  const dragStartClient = useRef(0)
  const dragStartOffset = useRef(0)
  const rafId = useRef<number>(0)

  useEffect(() => {
    const tick = () => {
      if (!isDragging.current) {
        offsetX.current -= SPEED
        if (offsetX.current <= 0) offsetX.current += LOOP_WIDTH  // seamless loop
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${offsetX.current}px)`
      }
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId.current)
  }, [])

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true
    dragStartClient.current = e.clientX
    dragStartOffset.current = offsetX.current
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    // Drag left = increase offset (move content right), drag right = decrease
    let next = dragStartOffset.current - (e.clientX - dragStartClient.current)
    if (next <= 0) next += LOOP_WIDTH
    if (next > LOOP_WIDTH) next -= LOOP_WIDTH
    offsetX.current = next
  }
  const onPointerUp = () => { isDragging.current = false }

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
            הסיפור מאחורה הערב
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">מה זה ערב שף?</h2>
        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
          שישה פרקים של חוויה קולינרית — מרגע הכניסה ועד הביס האחרון
        </p>
      </motion.div>

      {/* Ticker track — dir=ltr so flex flows left→right and translateX works as expected */}
      <div
        dir="ltr"
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: `${SLIDE_GAP}px`,
            width: `${allSlides.length * STRIDE}px`,
            willChange: 'transform',
          }}
        >
          {allSlides.map((step, i) => (
            <div
              key={i}
              style={{ width: `${SLIDE_W}px`, flexShrink: 0, height: '440px' }}
              className="relative rounded-2xl overflow-hidden group"
            >
              {/* Image */}
              <img
                src={step.img}
                alt={step.title}
                className="w-full h-full object-cover object-center"
                draggable={false}
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

              {/* Step badge */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-zinc-600/60 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <span className="font-serif text-xs text-zinc-300 font-bold">{step.num}</span>
              </div>

              {/* Bottom accent line on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange via-brand-ember to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Content — starts at vertical center */}
              <div className="absolute inset-x-0 p-5" style={{ top: '45%' }}>
                <h3 className="text-zinc-100 text-3xl font-bold mb-4 font-serif">{step.title}</h3>
                <ul className="space-y-2">
                  {step.bullets.map((bullet, bi) => (
                    <li key={bi} className="flex items-start gap-2">
                      <span className="text-brand-orange mt-1.5 shrink-0" style={{ fontSize: '5px', lineHeight: 1 }}>●</span>
                      <span className="text-zinc-300 text-sm leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
