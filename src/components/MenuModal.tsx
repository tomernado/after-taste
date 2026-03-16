import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { menuData, categoryMeta, type CategoryKey } from '../data/menuData'
import type { BookingPreset } from '../App'

interface Props {
  category: CategoryKey | null
  categories: CategoryKey[]
  onClose: () => void
  onNavigate: (key: CategoryKey) => void
  onPresetBooking: (preset: BookingPreset) => void
}

const categoryLabels: Record<CategoryKey, string> = {
  meat: 'בשרי',
  fish: 'דגים',
  dairy: 'חלבי',
}

const cardImages: Record<CategoryKey, string> = {
  meat:  '/images/MEET-MENU.jpeg',
  fish:  '/images/FISH-MENU.jpeg',
  dairy: '/images/MILK-MENU.jpeg',
}

// Per-category luxury theme
const theme: Record<CategoryKey, {
  accentColor: string        // CSS color for glow / ornaments
  accentBg: string           // tab active bg
  accentBorder: string       // tab active border
  accentText: string         // tab active text
  dividerColor: string       // item separator
  diamondColor: string       // ◆ color
  titleGlow: string          // text-shadow on big title
  headerGradient: string     // top gradient bar
}> = {
  meat: {
    accentColor: 'rgba(185,28,28,1)',
    accentBg: 'rgba(120,10,10,0.35)',
    accentBorder: 'rgba(185,28,28,0.5)',
    accentText: '#fca5a5',
    dividerColor: 'rgba(185,28,28,0.12)',
    diamondColor: '#991b1b',
    titleGlow: '0 0 40px rgba(185,28,28,0.35), 0 0 80px rgba(185,28,28,0.15)',
    headerGradient: 'linear-gradient(90deg, rgba(185,28,28,0.9) 0%, rgba(185,28,28,0.3) 60%, transparent 100%)',
  },
  fish: {
    accentColor: 'rgba(30,64,175,1)',
    accentBg: 'rgba(10,25,100,0.4)',
    accentBorder: 'rgba(59,130,246,0.4)',
    accentText: '#93c5fd',
    dividerColor: 'rgba(59,130,246,0.1)',
    diamondColor: '#1d4ed8',
    titleGlow: '0 0 40px rgba(59,130,246,0.3), 0 0 80px rgba(59,130,246,0.12)',
    headerGradient: 'linear-gradient(90deg, rgba(30,64,175,0.9) 0%, rgba(30,64,175,0.3) 60%, transparent 100%)',
  },
  dairy: {
    accentColor: 'rgba(180,130,20,1)',
    accentBg: 'rgba(100,70,5,0.35)',
    accentBorder: 'rgba(251,191,36,0.35)',
    accentText: '#fde68a',
    dividerColor: 'rgba(251,191,36,0.1)',
    diamondColor: '#b45309',
    titleGlow: '0 0 40px rgba(251,191,36,0.28), 0 0 80px rgba(251,191,36,0.1)',
    headerGradient: 'linear-gradient(90deg, rgba(180,130,20,0.9) 0%, rgba(180,130,20,0.3) 60%, transparent 100%)',
  },
}

const activeDot: Record<CategoryKey, string> = {
  meat:  'bg-red-500',
  fish:  'bg-blue-500',
  dairy: 'bg-amber-400',
}

export default function MenuModal({ category, categories, onClose, onNavigate, onPresetBooking }: Props) {
  const [tier, setTier] = useState<'classic' | 'premium'>('classic')
  const [direction, setDirection] = useState<1 | -1>(1)

  useEffect(() => { setTier('classic') }, [category])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { onClose(); return }
      if (!category) return
      const idx = categories.indexOf(category)
      if (e.key === 'ArrowLeft' && idx < categories.length - 1) {
        setDirection(1); onNavigate(categories[idx + 1])
      } else if (e.key === 'ArrowRight' && idx > 0) {
        setDirection(-1); onNavigate(categories[idx - 1])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, category, categories, onNavigate])

  useEffect(() => {
    document.body.style.overflow = category ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [category])

  if (!category) return null

  const meta = categoryMeta[category]
  const data = menuData[category]
  const current = data[tier]
  const t = theme[category]
  const currentIdx = categories.indexOf(category)
  const hasPrev = currentIdx > 0
  const hasNext = currentIdx < categories.length - 1

  const navigate = (dir: 1 | -1) => {
    const newIdx = currentIdx + dir
    if (newIdx < 0 || newIdx >= categories.length) return
    setDirection(dir)
    onNavigate(categories[newIdx])
  }

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? -40 : 40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d: number) => ({ x: d > 0 ? 40 : -40, opacity: 0 }),
  }

  return (
    <AnimatePresence>
      {category && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 bg-black/92 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal-shell"
            initial={{ opacity: 0, y: 60, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className={`relative w-full max-w-lg rounded-2xl pointer-events-auto overflow-hidden shadow-2xl ${meta.bg}`}
              style={{ border: `1px solid ${t.accentBorder}` }}
              onClick={e => e.stopPropagation()}
            >
              {/* Food image background — very dark */}
              <div className="absolute inset-0 pointer-events-none">
                <img src={cardImages[category]} alt="" className="w-full h-full object-cover object-center opacity-20" />
                <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.82)' }} />
                <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(255,255,255,0.02) 0%, transparent 70%)' }} />
              </div>

              {/* Accent top bar */}
              <div className="h-[3px] w-full relative z-10" style={{ background: t.headerGradient }} />

              <div className="relative z-10 p-6 md:p-8 max-h-[88vh] overflow-y-auto">

                {/* ── Nav header ── */}
                <div className="flex items-center justify-between mb-7">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(-1)}
                      disabled={!hasPrev}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        hasPrev ? 'border-zinc-700 text-zinc-400 hover:border-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50' : 'border-zinc-800/40 text-zinc-800 cursor-not-allowed'
                      }`}
                    ><ChevronRight size={14} /></button>
                    <button
                      onClick={() => navigate(1)}
                      disabled={!hasNext}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        hasNext ? 'border-zinc-700 text-zinc-400 hover:border-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50' : 'border-zinc-800/40 text-zinc-800 cursor-not-allowed'
                      }`}
                    ><ChevronLeft size={14} /></button>
                  </div>

                  {/* Dots */}
                  <div className="flex gap-2 items-center">
                    {categories.map((k, i) => (
                      <button
                        key={k}
                        onClick={() => { setDirection(i > currentIdx ? 1 : -1); onNavigate(k) }}
                        className={`rounded-full transition-all duration-300 ${k === category ? `h-1.5 w-7 ${activeDot[category]}` : 'h-1.5 w-1.5 bg-zinc-700 hover:bg-zinc-500'}`}
                        aria-label={categoryLabels[k]}
                      />
                    ))}
                  </div>

                  <button
                    onClick={onClose}
                    className="w-8 h-8 rounded-full border border-zinc-700/60 flex items-center justify-center text-zinc-500 hover:text-zinc-100 hover:border-zinc-500 transition-colors"
                  ><X size={15} /></button>
                </div>

                {/* ── Category title ── */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`header-${category}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="mb-7 text-center"
                  >
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, ${t.accentColor}50, transparent)` }} />
                      <span className="text-[10px] tracking-[0.5em]" style={{ color: t.accentColor }}>✦ ✦ ✦</span>
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, ${t.accentColor}50, transparent)` }} />
                    </div>
                    <h2
                      className={`font-serif text-5xl font-bold mb-2 ${meta.titleColor}`}
                      style={{ textShadow: t.titleGlow, letterSpacing: '-0.01em' }}
                    >
                      {categoryLabels[category]}
                    </h2>
                    <p className="text-zinc-500 text-xs tracking-[0.22em] uppercase">{meta.desc}</p>
                  </motion.div>
                </AnimatePresence>

                {/* ── Tier tabs ── */}
                <div className="flex gap-2 mb-7 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  {(['classic', 'premium'] as const).map(tab => (
                    <button
                      key={tab}
                      onClick={() => setTier(tab)}
                      className="flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-250"
                      style={tier === tab ? {
                        background: t.accentBg,
                        border: `1px solid ${t.accentBorder}`,
                        color: t.accentText,
                      } : {
                        background: 'transparent',
                        border: '1px solid transparent',
                        color: '#71717a',
                      }}
                    >
                      {tab === 'classic' ? 'קלאסי' : '✦ פרימיום'}
                    </button>
                  ))}
                </div>

                {/* ── Menu items ── */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`content-${category}-${tier}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter" animate="center" exit="exit"
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                  >
                    {/* Menu title */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-1 h-5 rounded-full" style={{ background: t.accentColor }} />
                      <h3 className="text-zinc-200 font-semibold text-sm tracking-wide">{current.title}</h3>
                    </div>

                    {/* Items */}
                    <ul className="space-y-0">
                      {current.items.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-center gap-4 py-3.5"
                          style={{ borderBottom: i < current.items.length - 1 ? `1px solid ${t.dividerColor}` : 'none' }}
                        >
                          <span
                            className="text-[8px] flex-shrink-0 font-mono"
                            style={{ color: t.diamondColor }}
                          >◆</span>
                          <span className="text-zinc-300 text-sm leading-relaxed flex-1">{item}</span>
                          <span className="text-zinc-700 font-mono text-[10px] flex-shrink-0 tabular-nums">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* ── Extras ── */}
                <div className="mt-8 pt-5" style={{ borderTop: `1px solid rgba(255,255,255,0.06)` }}>
                  <p className="text-zinc-600 text-[10px] tracking-[0.3em] uppercase mb-3">ניתן להוסיף</p>
                  <div className="flex flex-wrap gap-2">
                    {menuData.extras.map((extra, i) => (
                      <span
                        key={i}
                        className="text-xs text-zinc-500 px-3 py-1.5 rounded-full"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        {extra}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ── Disclaimer ── */}
                <p className="mt-5 text-zinc-700 text-xs leading-relaxed text-center">
                  התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח.
                </p>

                {/* ── CTA ── */}
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    onPresetBooking({ menuType: categoryLabels[category], level: tier === 'classic' ? 'קלאסי' : 'פרימיום' })
                    onClose()
                    setTimeout(() => {
                      document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })
                    }, 200)
                  }}
                  className="w-full mt-6 btn-primary py-4 text-sm font-medium"
                >
                  הזמן ערב עם תפריט זה ←
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
