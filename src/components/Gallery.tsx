import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// ADD MORE IMAGES HERE — just extend this array
const images = [
  { src: '/images/hero.jpeg',      label: 'פתיחת ערב' },
  { src: '/images/step-1.jpeg',    label: 'קבלת אורחים' },
  { src: '/images/step-2.jpeg',    label: 'כוסית פתיחה' },
  { src: '/images/step-3.jpeg',    label: 'מנות פתיחה' },
  { src: '/images/step-4.jpeg',    label: 'המטבח הפתוח' },
  { src: '/images/step-5.jpeg',    label: 'קינוח' },
  { src: '/images/step-6.jpeg',    label: 'עיקריות' },
  { src: '/images/MEET-MENU.jpeg', label: 'תפריט בשרי' },
  { src: '/images/FISH-MENU.jpeg', label: 'תפריט דגים' },
  { src: '/images/MILK-MENU.jpeg', label: 'תפריט חלבי' },
]

// Desktop 4-column span pattern
const spans = [
  { col: 2, row: 2 },
  { col: 1, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 2 },
  { col: 1, row: 1 },
  { col: 2, row: 1 },
  { col: 1, row: 1 },
  { col: 1, row: 2 },
  { col: 1, row: 1 },
  { col: 2, row: 1 },
]

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowLeft') setActive(i => i !== null && i > 0 ? i - 1 : i)
      if (e.key === 'ArrowRight') setActive(i => i !== null && i < images.length - 1 ? i + 1 : i)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  useEffect(() => {
    document.body.style.overflow = active !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [active])

  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative overflow-hidden" dir="rtl">

      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-orange/3 blur-[140px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-10"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-brand-orange" />
              <span className="text-brand-orange text-xs tracking-[0.3em] uppercase font-medium">גלריה</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-zinc-100">רגעים מהמטבח</h2>
          </div>
          <span className="font-serif text-6xl md:text-8xl text-zinc-800/40 leading-none select-none hidden md:block">
            {String(images.length).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Bento Grid */}
        <div
          id="gallery-grid"
          style={{ display: 'grid', gap: '3px', gridTemplateColumns: 'repeat(2, 1fr)', gridAutoRows: '180px', gridAutoFlow: 'dense' }}
        >
          {images.map((img, i) => {
            const sp = spans[i % spans.length]
            const isHovered = hovered === i
            const isDimmed = hovered !== null && !isHovered

            return (
              <motion.div
                key={i}
                className="relative overflow-hidden cursor-pointer group"
                style={{
                  gridColumn: `span ${i === 0 ? 2 : 1}`,
                  gridRow: `span ${i === 0 ? 2 : 1}`,
                }}
                data-col={sp.col}
                data-row={sp.row}
                onClick={() => setActive(i)}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.6 }}
              >
                {/* Image */}
                <img
                  src={img.src}
                  alt={img.label}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  draggable={false}
                />

                {/* Dim layer — darkens when sibling is hovered */}
                <div
                  className="absolute inset-0 transition-opacity duration-400"
                  style={{ background: 'rgba(0,0,0,0.5)', opacity: isDimmed ? 1 : 0 }}
                />

                {/* Base gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Large faint index */}
                <span
                  className="absolute top-3 right-4 font-serif text-5xl leading-none select-none transition-opacity duration-500"
                  style={{ color: 'rgba(255,255,255,0.06)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Label — slides up on hover */}
                <div className="absolute bottom-0 inset-x-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-px bg-brand-orange/80" />
                    <span className="text-zinc-200 text-xs tracking-[0.2em] uppercase">{img.label}</span>
                  </div>
                </div>

                {/* Expand icon */}
                <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm border border-white/15 flex items-center justify-center">
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                      <path d="M1 9L9 1M9 1H4M9 1V6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  </div>
                </div>

                {/* Orange bottom accent on hover */}
                <div className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-brand-orange to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            )
          })}
        </div>

        {/* Desktop grid overrides */}
        <style>{`
          @media (min-width: 768px) {
            #gallery-grid {
              grid-template-columns: repeat(4, 1fr) !important;
              grid-auto-rows: 220px !important;
            }
            #gallery-grid [data-col="2"] { grid-column: span 2; }
            #gallery-grid [data-row="2"] { grid-row: span 2; }
          }
        `}</style>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {active !== null && (
          <>
            <motion.div
              key="lb-bg"
              className="fixed inset-0 z-50 bg-black/98 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActive(null)}
            />

            <motion.div
              key="lb-content"
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pointer-events-auto w-full max-w-4xl flex flex-col items-center">

                {/* Top bar */}
                <div className="w-full flex items-center justify-between mb-4 px-1">
                  <span className="font-serif text-zinc-600 text-sm tracking-widest">
                    — {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')} —
                  </span>
                  <span className="text-zinc-500 text-xs tracking-[0.3em] uppercase">{images[active].label}</span>
                  <button
                    onClick={() => setActive(null)}
                    className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Image */}
                <div className="w-full relative" style={{ maxHeight: '75vh' }}>
                  <img
                    src={images[active].src}
                    alt={images[active].label}
                    className="w-full object-contain"
                    style={{ maxHeight: '75vh' }}
                  />
                  {/* Side nav buttons */}
                  {active > 0 && (
                    <button
                      onClick={() => setActive(a => a !== null ? a - 1 : a)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all duration-200 hidden md:flex"
                    >
                      <ChevronRight size={18} />
                    </button>
                  )}
                  {active < images.length - 1 && (
                    <button
                      onClick={() => setActive(a => a !== null ? a + 1 : a)}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all duration-200 hidden md:flex"
                    >
                      <ChevronLeft size={18} />
                    </button>
                  )}
                </div>

                {/* Mobile nav */}
                <div className="flex gap-4 mt-5 md:hidden">
                  <button
                    disabled={active === 0}
                    onClick={() => setActive(a => a !== null ? a - 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronRight size={18} /></button>
                  <button
                    disabled={active === images.length - 1}
                    onClick={() => setActive(a => a !== null ? a + 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronLeft size={18} /></button>
                </div>

                {/* Dot strip */}
                <div className="flex gap-1.5 mt-5">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActive(i)}
                      className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-1.5 bg-brand-orange' : 'w-1.5 h-1.5 bg-zinc-700 hover:bg-zinc-500'}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
