import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const SLIDE_W = 320
const SLIDE_GAP = 16
const STRIDE = SLIDE_W + SLIDE_GAP
const SPEED = 0.55
const DRAG_MULTIPLIER = 1.8
const CLICK_THRESHOLD = 12
const LOOP_SPACER_W = 72   // extra-wide gap at loop boundary

const steps = [
  {
    img: `${import.meta.env.BASE_URL}images/fish/IMG_4758.PNG`,
    title: 'קבלת פנים שמכניסה לאווירה',
    bullets: [
      'פתיחה רגועה ונעימה שמגדירה את הטון לערב',
      'ביסים ראשונים ודרינק שמתחילים את החוויה נכון',
    ],
  },
  {
    img: `${import.meta.env.BASE_URL}images/meat/IMG_4762.PNG`,
    title: 'חומרי גלם ללא פשרות',
    bullets: [
      'שימוש בחומרי גלם טריים ועונתיים בלבד',
      'התאמה של המרכיבים לאופי ולרמה של האירוע',
    ],
  },
  {
    img: `${import.meta.env.BASE_URL}images/milk/IMG_4756.PNG`,
    title: 'תפריט שנבנה סביבכם',
    bullets: [
      'התאמה אישית לפי טעם, סגנון ואופי האירוח',
      'יצירת חוויה קולינרית ייחודית לכל ערב',
    ],
  },
  {
    img: `${import.meta.env.BASE_URL}images/fish/IMG_4766.PNG`,
    title: 'עבודה מדויקת בחלל שלכם',
    bullets: [
      'התנהלות שקטה, נקייה ולא מורגשת',
      'התאמה מלאה לתנאי המטבח והסביבה',
    ],
  },
  {
    img: `${import.meta.env.BASE_URL}images/meat/IMG_4809.PNG`,
    title: 'זרימה טבעית של הערב',
    bullets: [
      'תזמון נכון של המנות והמעברים ביניהן',
      'יצירת קצב שמרגיש נכון ונעים לאורך כל האירוע',
    ],
  },
  {
    img: `${import.meta.env.BASE_URL}images/milk/IMG_4788.PNG`,
    title: 'תשומת לב לפרטים הקטנים',
    bullets: [
      'חשיבה על כל אלמנט — מהצלחת ועד ההגשה',
      'יצירת חוויה שלמה ולא רק אוכל טוב',
    ],
  },
]

// null = spacer element (wider gap at loop boundary)
type SlideItem = typeof steps[0] | null
const allSlides: SlideItem[] = [...steps, null, ...steps, null]
// LOOP_WIDTH: 6 slides × STRIDE + 2 extra gaps + spacer width
const LOOP_WIDTH  = steps.length * STRIDE + 2 * SLIDE_GAP + LOOP_SPACER_W
// TRACK_WIDTH: 12 slides × STRIDE + 1 gap + 2 spacers
const TRACK_WIDTH = 2 * steps.length * STRIDE + SLIDE_GAP + 2 * LOOP_SPACER_W

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const offsetX = useRef(0)
  const isDragging = useRef(false)
  const rafId = useRef<number>(0)

  const [lightbox, setLightbox] = useState<typeof steps[0] | null>(null)

  // ── RAF auto-scroll ──
  useEffect(() => {
    const tick = () => {
      if (!isDragging.current) {
        offsetX.current += SPEED
        if (offsetX.current >= LOOP_WIDTH) offsetX.current -= LOOP_WIDTH
      }
      if (trackRef.current) {
        trackRef.current.style.transform = `translateX(-${offsetX.current}px)`
      }
      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId.current)
  }, [])

  // ── Native touch events — passive:false on move so we can preventDefault ──
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let startX = 0, startY = 0, startOffset = 0
    let isH = false, active = false, delta = 0
    let tapStep: typeof steps[0] | null = null

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0]
      startX = t.clientX
      startY = t.clientY
      startOffset = offsetX.current
      isH = false
      active = true
      delta = 0
      isDragging.current = true   // pause auto-scroll immediately on touch
      const target = (e.target as HTMLElement).closest('[data-step-index]') as HTMLElement | null
      const idx = target ? parseInt(target.dataset.stepIndex ?? '-1') : -1
      tapStep = idx >= 0 ? steps[idx % steps.length] : null
    }

    const onMove = (e: TouchEvent) => {
      if (!active) return
      const t = e.touches[0]
      const dx = t.clientX - startX
      const dy = t.clientY - startY

      if (!isH) {
        if (Math.abs(dy) > Math.abs(dx) + 2) {
          // Vertical gesture — release drag, let page scroll
          isDragging.current = false
          active = false
          return
        }
        if (Math.abs(dx) < 5) return   // too small to decide yet
        isH = true
      }

      // Confirmed horizontal — prevent page scroll
      e.preventDefault()
      delta = Math.abs(dx)
      let next = startOffset - dx * DRAG_MULTIPLIER
      if (next <= 0) next += LOOP_WIDTH
      if (next > LOOP_WIDTH) next -= LOOP_WIDTH
      offsetX.current = next
    }

    const onEnd = () => {
      isDragging.current = false
      if (delta < CLICK_THRESHOLD && tapStep) {
        setLightbox(tapStep)
      }
      active = false
      isH = false
      tapStep = null
    }

    el.addEventListener('touchstart', onStart, { passive: true })
    el.addEventListener('touchmove', onMove, { passive: false })
    el.addEventListener('touchend', onEnd, { passive: true })
    el.addEventListener('touchcancel', onEnd, { passive: true })

    return () => {
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
    }
  }, [])

  // ── Mouse drag (desktop only) ──
  const mouseStart = useRef(0)
  const mouseOffset = useRef(0)
  const mouseDelta = useRef(0)
  const mouseActive = useRef(false)
  const mouseStep = useRef<typeof steps[0] | null>(null)

  const onMouseDown = (e: React.MouseEvent) => {
    mouseActive.current = true
    mouseStart.current = e.clientX
    mouseOffset.current = offsetX.current
    mouseDelta.current = 0
    isDragging.current = true
    const target = (e.target as HTMLElement).closest('[data-step-index]') as HTMLElement | null
    const idx = target ? parseInt(target.dataset.stepIndex ?? '-1') : -1
    mouseStep.current = idx >= 0 ? steps[idx % steps.length] : null
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!mouseActive.current) return
    const dx = e.clientX - mouseStart.current
    mouseDelta.current = Math.abs(dx)
    let next = mouseOffset.current - dx * DRAG_MULTIPLIER
    if (next <= 0) next += LOOP_WIDTH
    if (next > LOOP_WIDTH) next -= LOOP_WIDTH
    offsetX.current = next
  }
  const onMouseUp = () => {
    isDragging.current = false
    if (mouseDelta.current < CLICK_THRESHOLD && mouseStep.current) {
      setLightbox(mouseStep.current)
    }
    mouseActive.current = false
    mouseStep.current = null
  }

  // Lock body scroll when lightbox is open
  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  return (
    <section id="experience" className="py-14 bg-zinc-950 overflow-hidden">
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
            חוויית האירוח
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">חוויית After Taste</h2>
        <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
          מתחילה הרבה לפני הצלחת הראשונה, ונמשכת הרבה אחרי הביס האחרון.
          מהרגע שאני נכנס לחלל, הכל מתחיל להיבנות — בקצב נכון, בשקט, ובתשומת לב לפרטים.
        </p>
      </motion.div>

      {/* Ticker — dir=ltr for LTR flex layout + translateX logic */}
      <div
        ref={containerRef}
        dir="ltr"
        className="overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'pan-y' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: `${SLIDE_GAP}px`,
            width: `${TRACK_WIDTH}px`,
            willChange: 'transform',
          }}
        >
          {allSlides.map((step, i) => {
            // Spacer element — wider gap at loop boundary
            if (step === null) {
              return <div key={i} style={{ width: `${LOOP_SPACER_W}px`, flexShrink: 0 }} />
            }
            const stepNum = (i % (steps.length + 1)) + 1  // 1-6 badge number
            return (
              <div
                key={i}
                data-step-index={i}
                style={{ width: `${SLIDE_W}px`, flexShrink: 0, height: '440px' }}
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

                {/* Subtle step number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-zinc-700/40 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                  <span className="font-serif text-[11px] text-zinc-500 tabular-nums">{String(stepNum).padStart(2, '0')}</span>
                </div>

                {/* Expand hint on hover */}
                <div className="absolute top-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-7 h-7 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                      <path d="M1 9L9 1M9 1H4M9 1V6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange via-brand-ember to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content — dir=rtl so Hebrew text + bullets align correctly */}
                <div dir="rtl" className="absolute inset-x-0 p-5" style={{ top: '45%' }}>
                  <h3 className="text-zinc-100 text-4xl font-bold mb-4 font-serif">{step.title}</h3>
                  <ul className="space-y-2">
                    {step.bullets.map((bullet, bi) => (
                      <li key={bi} className="flex items-start gap-2">
                        <span className="text-brand-orange mt-1.5 shrink-0" style={{ fontSize: '6px', lineHeight: 1 }}>●</span>
                        <span className="text-zinc-300 text-base leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && (
          <>
            <motion.div
              key="lb-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md"
              onClick={() => setLightbox(null)}
            />
            <motion.div
              key="lb-content"
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none"
            >
              <div className="pointer-events-auto w-full max-w-2xl">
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
                <div className="relative rounded-2xl overflow-hidden mb-6" style={{ aspectRatio: '16/9' }}>
                  <img src={lightbox.img} alt={lightbox.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <h2
                    className="absolute bottom-5 right-5 font-serif text-3xl md:text-4xl font-bold text-zinc-100"
                    style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
                  >
                    {lightbox.title}
                  </h2>
                </div>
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
