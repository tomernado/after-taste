import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const SLIDE_W = 320
const SLIDE_GAP = 16
const STRIDE = SLIDE_W + SLIDE_GAP   // 336 px per slide
const SPEED = 0.55                    // px per frame  (~33 px/s at 60fps)
const DRAG_MULTIPLIER = 1.8          // drag feels faster/more responsive
const CLICK_THRESHOLD = 12           // px — if dragged less than this, treat as tap

const steps = [
  {
    img: '/images/step-1.jpeg',
    title: 'קבלת אורחים',
    bullets: [
      'השף מגיע עם כל הציוד והחומרים הטריים',
      'אווירה חמה ואישית מהרגע הראשון',
      'תיאום קצר ופתיחת הערב',
    ],
  },
  {
    img: '/images/step-2.jpeg',
    title: 'כוסית פתיחה',
    bullets: [
      'קוקטייל פתיחה בהתאמה אישית',
      'ניבלים קטנים לפתיחת התאבון',
      'האווירה מתחילה להתחמם',
    ],
  },
  {
    img: '/images/step-3.jpeg',
    title: 'מנות פתיחה',
    bullets: [
      "טרטר, קרפצ'יו ומנות קרות עדינות",
      'שילובי טעמים מפתיעים ומדויקים',
      'הצגת כל מנה עם סיפור קצר',
    ],
  },
  {
    img: '/images/step-4.jpeg',
    title: 'בישול מול האורחים',
    bullets: [
      'המטבח הפתוח — הלב של הערב',
      'ריחות, קולות וחוויה רב-חושית',
      'שיחות, שאלות ואינטראקציה עם השף',
    ],
  },
  {
    img: '/images/step-5.jpeg',
    title: 'קינוח',
    bullets: [
      'סיום מתוק ומפתיע',
      'קינוח שף יצירתי לפי עונה',
      'האקורד האחרון שזוכרים',
    ],
  },
  {
    img: '/images/step-6.jpeg',
    title: 'עיקריות',
    bullets: [
      'נתחים פרימיום בבישול ארוך ומדויק',
      'הצגה אלגנטית של כל צלחת',
      'שיא הערב — הבנת הטעם האמיתי',
    ],
  },
]

// Duplicate for seamless loop
const allSlides = [...steps, ...steps]
const LOOP_WIDTH = steps.length * STRIDE   // half of duplicated track

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const offsetX = useRef(LOOP_WIDTH)
  const isDragging = useRef(false)
  const isHorizontal = useRef(false)   // confirmed horizontal gesture
  const dragStartClient = useRef(0)
  const dragStartClientY = useRef(0)
  const dragStartOffset = useRef(0)
  const dragDelta = useRef(0)
  const pointerDownStep = useRef<typeof steps[0] | null>(null)
  const rafId = useRef<number>(0)

  const [lightbox, setLightbox] = useState<typeof steps[0] | null>(null)

  useEffect(() => {
    const tick = () => {
      if (!isDragging.current) {
        offsetX.current -= SPEED
        if (offsetX.current <= 0) offsetX.current += LOOP_WIDTH
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${offsetX.current}px)`
      }
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId.current)
  }, [])

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true
    isHorizontal.current = false
    dragStartClient.current = e.clientX
    dragStartClientY.current = e.clientY
    dragStartOffset.current = offsetX.current
    dragDelta.current = 0
    const el = (e.target as HTMLElement).closest('[data-step-index]') as HTMLElement | null
    const idx = el ? parseInt(el.dataset.stepIndex ?? '-1') : -1
    pointerDownStep.current = idx >= 0 ? steps[idx % steps.length] : null
    // Don't capture yet — wait until direction is confirmed horizontal
  }
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return
    const dx = Math.abs(e.clientX - dragStartClient.current)
    const dy = Math.abs(e.clientY - dragStartClientY.current)
    // If direction not yet decided, check if gesture is vertical → cancel drag
    if (!isHorizontal.current) {
      if (dy > dx) { isDragging.current = false; return }
      if (dx > 4) {
        isHorizontal.current = true
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
      } else return
    }
    dragDelta.current = dx
    let next = dragStartOffset.current - (e.clientX - dragStartClient.current) * DRAG_MULTIPLIER
    if (next <= 0) next += LOOP_WIDTH
    if (next > LOOP_WIDTH) next -= LOOP_WIDTH
    offsetX.current = next
  }
  const onPointerUp = () => {
    isDragging.current = false
    if (dragDelta.current < CLICK_THRESHOLD && pointerDownStep.current) {
      setLightbox(pointerDownStep.current)
    }
    pointerDownStep.current = null
    isHorizontal.current = false
  }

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
        style={{ touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={() => { isDragging.current = false; pointerDownStep.current = null }}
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
              data-step-index={i}
              style={{ width: `${SLIDE_W}px`, flexShrink: 0, height: '440px' }}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
            >
              {/* Image */}
              <img
                src={step.img}
                alt={step.title}
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                draggable={false}
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

              {/* Expand hint on hover */}
              <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M1 9L9 1M9 1H4M9 1V6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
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

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <>
            {/* Backdrop */}
            <motion.div
              key="lb-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md"
              onClick={() => setLightbox(null)}
            />

            {/* Content */}
            <motion.div
              key="lb-content"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none"
            >
              <div className="pointer-events-auto w-full max-w-2xl">
                {/* Close */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-px bg-zinc-700" />
                    <span className="text-zinc-400 text-xs tracking-[0.2em] uppercase">חוויה קולינרית</span>
                  </div>
                  <button
                    onClick={() => setLightbox(null)}
                    className="w-9 h-9 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-colors"
                  >
                    <X size={16} />
                  </button>
                </div>

                {/* Image */}
                <div className="relative rounded-2xl overflow-hidden mb-6" style={{ aspectRatio: '16/9' }}>
                  <img
                    src={lightbox.img}
                    alt={lightbox.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <h2 className="absolute bottom-5 right-5 font-serif text-3xl md:text-4xl font-bold text-zinc-100"
                    style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
                    {lightbox.title}
                  </h2>
                </div>

                {/* Bullets */}
                <ul className="space-y-3">
                  {lightbox.bullets.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.07, duration: 0.35 }}
                      className="flex items-start gap-3"
                    >
                      <span className="text-brand-orange mt-1 shrink-0" style={{ fontSize: '6px', lineHeight: 1.8 }}>●</span>
                      <span className="text-zinc-300 text-base leading-relaxed">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
