import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const SLIDE_W = 320
const SLIDE_GAP = 16
const STRIDE = SLIDE_W + SLIDE_GAP
const SPEED = 0.55
const DRAG_MULTIPLIER = 1.8
const LOOP_SPACER_W = 72

const steps = [
  {
    img: `${import.meta.env.BASE_URL}images/fish/IMG_4758.PNG`,
    title: 'תפריט שנבנה סביבכם',
    body: 'יצירת חוויה קולינרית והתאמה אישית לפי טעם, סגנון ואופי האירוע.',
  },
  {
    img: `${import.meta.env.BASE_URL}images/fish/IMG_4950.jpeg`,
    title: 'חומרי גלם ללא פשרות',
    body: 'שימוש בחומרי גלם הכי טריים שיש והכי רלוונטיים לעונה והתאמה מלאה שלהם לאירוע שלכם.',
  },
  {
    img: `${import.meta.env.BASE_URL}images/IMG_5068.JPG.jpeg`,
    title: 'הגעה למתחם האירוע',
    body: 'פריקה מסודרת של כל הציוד והגלם, פתיחת מתחם עבודה, היכרות והסבר קצר.',
  },
  {
    img: `${import.meta.env.BASE_URL}images/meat/IMG_5097.JPG.jpeg`,
    title: 'עבודה מדויקת לחלל שלכם',
    body: 'התנהלות שקטה, נקייה ולא מורגשת שמותאמת לתנאי הסביבה והמטבח.',
  },
  {
    img: `${import.meta.env.BASE_URL}images/IMG_5184.JPG.jpeg`,
    title: 'זרימה טבעית של הערב',
    body: 'יצירת קצב מתגלגל ותזמון נכון של המנות לאורך כל האירוע. חשיבה על כל אלמנט ויצירת חוויה מושלמת.',
  },
  {
    img: `${import.meta.env.BASE_URL}images/IMG_5181.JPG.jpeg`,
    title: 'ניקיון וסדר מעל הכל',
    body: 'ניקיון מוחלט של מתחם העבודה והמטבח והחזרתו למצב שהיה לפני. ארגון כל הכלים והציוד ולקיחתו ממתחם האירוע.',
  },
]

type SlideItem = typeof steps[0] | null
const allSlides: SlideItem[] = [...steps, null, ...steps, null]
const LOOP_WIDTH  = steps.length * STRIDE + 2 * SLIDE_GAP + LOOP_SPACER_W
const TRACK_WIDTH = 2 * steps.length * STRIDE + SLIDE_GAP + 2 * LOOP_SPACER_W

export default function Experience() {
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const offsetX = useRef(0)
  const isDragging = useRef(false)
  const isInView = useRef(false)
  const rafId = useRef<number>(0)

  // ── Pause when off-screen, reset to start on each entry ──
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isInView.current) {
          offsetX.current = 0
        }
        isInView.current = entry.isIntersecting
      },
      { threshold: 0.15 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // ── RAF auto-scroll ──
  useEffect(() => {
    const tick = () => {
      if (isInView.current && !isDragging.current) {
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

  // ── Native touch — drag only, no lightbox ──
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    let startX = 0, startY = 0, startOffset = 0
    let isH = false, active = false

    const onStart = (e: TouchEvent) => {
      const t = e.touches[0]
      startX = t.clientX
      startY = t.clientY
      startOffset = offsetX.current
      isH = false
      active = true
      isDragging.current = true
    }

    const onMove = (e: TouchEvent) => {
      if (!active) return
      const t = e.touches[0]
      const dx = t.clientX - startX
      const dy = t.clientY - startY

      if (!isH) {
        if (Math.abs(dy) > Math.abs(dx) + 2) {
          isDragging.current = false
          active = false
          return
        }
        if (Math.abs(dx) < 5) return
        isH = true
      }

      e.preventDefault()
      let next = startOffset - dx * DRAG_MULTIPLIER
      if (next <= 0) next += LOOP_WIDTH
      if (next > LOOP_WIDTH) next -= LOOP_WIDTH
      offsetX.current = next
    }

    const onEnd = () => {
      isDragging.current = false
      active = false
      isH = false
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

  // ── Mouse drag (desktop) ──
  const mouseStart = useRef(0)
  const mouseOffset = useRef(0)
  const mouseActive = useRef(false)

  const onMouseDown = (e: React.MouseEvent) => {
    mouseActive.current = true
    mouseStart.current = e.clientX
    mouseOffset.current = offsetX.current
    isDragging.current = true
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (!mouseActive.current) return
    const dx = e.clientX - mouseStart.current
    let next = mouseOffset.current - dx * DRAG_MULTIPLIER
    if (next <= 0) next += LOOP_WIDTH
    if (next > LOOP_WIDTH) next -= LOOP_WIDTH
    offsetX.current = next
  }
  const onMouseUp = () => {
    isDragging.current = false
    mouseActive.current = false
  }

  return (
    <section ref={sectionRef} id="experience" className="py-14 bg-zinc-950 overflow-hidden">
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

      {/* Ticker */}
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
            if (step === null) {
              return <div key={i} style={{ width: `${LOOP_SPACER_W}px`, flexShrink: 0 }} />
            }
            const stepNum = (i % (steps.length + 1)) + 1
            return (
              <div
                key={i}
                style={{ width: `${SLIDE_W}px`, flexShrink: 0, height: '440px' }}
                className="relative rounded-2xl overflow-hidden group"
              >
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-transparent" />

                {/* Step number badge */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-zinc-700/40 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                  <span className="text-[11px] text-zinc-500 tabular-nums">{String(stepNum).padStart(2, '0')}</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange via-brand-ember to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content */}
                <div dir="rtl" className="absolute inset-x-0 p-5" style={{ top: '45%' }}>
                  {/* Fixed-height title box — keeps body aligned across all cards */}
                  <div style={{ minHeight: '88px', marginBottom: '12px' }}>
                    <h3 className="text-zinc-100 text-3xl font-bold leading-snug">{step.title}</h3>
                  </div>
                  <p className="text-zinc-300 text-base leading-relaxed">{step.body}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
