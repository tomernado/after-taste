import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react'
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

const topBarGradient: Record<CategoryKey, string> = {
  meat:  'linear-gradient(90deg, rgba(185,28,28,0.95) 0%, rgba(185,28,28,0.4) 55%, transparent 100%)',
  fish:  'linear-gradient(90deg, rgba(30,64,175,0.95) 0%, rgba(30,64,175,0.4) 55%, transparent 100%)',
  dairy: 'linear-gradient(90deg, rgba(180,130,20,0.95) 0%, rgba(180,130,20,0.4) 55%, transparent 100%)',
}

const activeDotColor: Record<CategoryKey, string> = {
  meat:  'bg-red-500',
  fish:  'bg-blue-500',
  dairy: 'bg-amber-500',
}

const itemDividerColor: Record<CategoryKey, string> = {
  meat:  'border-red-950/50',
  fish:  'border-blue-950/50',
  dairy: 'border-amber-950/50',
}

const diamondColor: Record<CategoryKey, string> = {
  meat:  'text-red-700',
  fish:  'text-blue-700',
  dairy: 'text-amber-700',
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
    enter: (d: number) => ({ x: d > 0 ? -50 : 50, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit:  (d: number) => ({ x: d > 0 ? 50 : -50, opacity: 0 }),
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
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal-shell"
            initial={{ opacity: 0, y: 70, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.94 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className={`relative w-full max-w-lg rounded-2xl border pointer-events-auto overflow-hidden shadow-2xl ${meta.bg} ${meta.border}`}
              onClick={e => e.stopPropagation()}
            >
              {/* Category color top bar */}
              <div className="h-[3px] w-full flex-shrink-0" style={{ background: topBarGradient[category] }} />

              <div className="p-6 md:p-8 max-h-[88vh] overflow-y-auto">

                {/* ── Nav header ── */}
                <div className="flex items-center justify-between mb-6">
                  {/* Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => navigate(-1)}
                      disabled={!hasPrev}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        hasPrev
                          ? 'border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-100 hover:bg-zinc-800/60'
                          : 'border-zinc-800/50 text-zinc-700 cursor-not-allowed'
                      }`}
                      aria-label="קודם"
                    >
                      <ChevronRight size={15} />
                    </button>
                    <button
                      onClick={() => navigate(1)}
                      disabled={!hasNext}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 ${
                        hasNext
                          ? 'border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-100 hover:bg-zinc-800/60'
                          : 'border-zinc-800/50 text-zinc-700 cursor-not-allowed'
                      }`}
                      aria-label="הבא"
                    >
                      <ChevronLeft size={15} />
                    </button>
                  </div>

                  {/* Category indicator dots */}
                  <div className="flex gap-2 items-center">
                    {categories.map((k, i) => (
                      <button
                        key={k}
                        onClick={() => { setDirection(i > currentIdx ? 1 : -1); onNavigate(k) }}
                        className={`rounded-full transition-all duration-350 ${
                          k === category
                            ? `h-1.5 w-6 ${activeDotColor[category]}`
                            : 'h-1.5 w-1.5 bg-zinc-700 hover:bg-zinc-500'
                        }`}
                        aria-label={categoryLabels[k]}
                      />
                    ))}
                  </div>

                  {/* Close */}
                  <button
                    onClick={onClose}
                    className="text-zinc-500 hover:text-zinc-100 transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-zinc-800/60"
                    aria-label="סגור"
                  >
                    <X size={17} />
                  </button>
                </div>

                {/* ── Category header (animated on navigate) ── */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`cat-header-${category}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="mb-6"
                  >
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`text-[11px] tracking-[0.4em] ${
                        category === 'meat' ? 'text-red-800/80' : category === 'fish' ? 'text-blue-800/80' : 'text-amber-800/80'
                      }`}>✦</span>
                      <h2 className={`font-serif text-2xl font-bold ${meta.titleColor}`}>
                        {categoryLabels[category]}
                      </h2>
                    </div>
                    <p className="text-zinc-500 text-sm">{meta.desc}</p>
                  </motion.div>
                </AnimatePresence>

                {/* ── Tier tabs ── */}
                <div className="flex gap-2 mb-7">
                  {(['classic', 'premium'] as const).map(t => (
                    <button
                      key={t}
                      onClick={() => setTier(t)}
                      className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 border ${
                        tier === t
                          ? meta.tabActive
                          : 'bg-zinc-900/50 text-zinc-500 hover:text-zinc-300 border-transparent'
                      }`}
                    >
                      {t === 'classic' ? 'קלאסי' : 'פרימיום ✦'}
                    </button>
                  ))}
                </div>

                {/* ── Menu content (animated on category or tier change) ── */}
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`content-${category}-${tier}`}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                  >
                    {/* Menu title */}
                    <div className="mb-5">
                      <h3 className="text-zinc-200 font-semibold text-[15px]">{current.title}</h3>
                      <div className={`mt-2 w-10 h-0.5 ${
                        category === 'meat' ? 'bg-red-800/70' : category === 'fish' ? 'bg-blue-800/70' : 'bg-amber-800/70'
                      }`} />
                    </div>

                    {/* Items with ◆ diamonds */}
                    <ul>
                      {current.items.map((item, i) => (
                        <li
                          key={i}
                          className={`flex items-start gap-3.5 py-3.5 ${
                            i < current.items.length - 1 ? `border-b ${itemDividerColor[category]}` : ''
                          }`}
                        >
                          <span className={`mt-[3px] text-[9px] flex-shrink-0 ${diamondColor[category]}`}>◆</span>
                          <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

                {/* ── Extras ── */}
                <div className="mt-8 pt-6 border-t border-zinc-800/60">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={13} className="text-zinc-500" />
                    <span className="text-zinc-500 text-xs tracking-widest uppercase">תוספות זמינות</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {menuData.extras.map((extra, i) => (
                      <span
                        key={i}
                        className="text-xs text-zinc-400 bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-full"
                      >
                        {extra}
                      </span>
                    ))}
                  </div>
                </div>

                {/* ── Disclaimer ── */}
                <p className="mt-5 text-zinc-600 text-xs leading-relaxed text-center">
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
                  className="w-full mt-6 btn-primary py-3.5 text-sm"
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
