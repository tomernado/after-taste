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
  meat:  `${import.meta.env.BASE_URL}images/site/menu-meat.jpg`,
  fish:  `${import.meta.env.BASE_URL}images/site/menu-fish.jpg`,
  dairy: `${import.meta.env.BASE_URL}images/site/menu-dairy.jpg`,
}

// Per-category luxury theme
const theme: Record<CategoryKey, {
  accentColor: string
  accentBg: string
  accentBorder: string
  accentText: string
  dividerColor: string
  diamondColor: string
  titleGlow: string
  headerGradient: string
}> = {
  meat: {
    accentColor: 'rgba(170,48,68,0.95)',
    accentBg: 'rgba(122,28,44,0.22)',
    accentBorder: 'rgba(122,28,44,0.55)',
    accentText: '#e4e4e7',
    dividerColor: 'rgba(255,255,255,0.05)',
    diamondColor: 'rgb(122,28,44)',
    titleGlow: 'none',
    headerGradient: 'linear-gradient(90deg, transparent 0%, rgba(122,28,44,0.9) 50%, transparent 100%)',
  },
  fish: {
    accentColor: 'rgba(120,170,200,0.95)',
    accentBg: 'rgba(120,170,200,0.12)',
    accentBorder: 'rgba(120,170,200,0.35)',
    accentText: '#e4e4e7',
    dividerColor: 'rgba(255,255,255,0.05)',
    diamondColor: 'rgb(120,170,200)',
    titleGlow: 'none',
    headerGradient: 'linear-gradient(90deg, transparent 0%, rgba(120,170,200,0.9) 50%, transparent 100%)',
  },
  dairy: {
    accentColor: 'rgba(222,206,170,0.95)',
    accentBg: 'rgba(222,206,170,0.12)',
    accentBorder: 'rgba(222,206,170,0.35)',
    accentText: '#e4e4e7',
    dividerColor: 'rgba(255,255,255,0.05)',
    diamondColor: 'rgb(222,206,170)',
    titleGlow: 'none',
    headerGradient: 'linear-gradient(90deg, transparent 0%, rgba(222,206,170,0.9) 50%, transparent 100%)',
  },
}


function splitDish(item: string): [string, string] {
  const colon = item.indexOf(':')
  if (colon > 0) return [item.slice(0, colon).trim(), item.slice(colon + 1).trim()]
  const comma = item.indexOf(',')
  if (comma > 0) return [item.slice(0, comma).trim(), item.slice(comma + 1).trim()]
  return [item, '']
}

function groupCourses(items: string[], mains: number) {
  const n = items.length
  const sections = [
    { he: 'לשולחן', en: 'BREAD', items: items.slice(0, 1) },
    { he: 'ראשונות', en: 'STARTERS', items: items.slice(1, n - 1 - mains) },
    { he: mains > 1 ? 'עיקריות' : 'עיקרית', en: 'MAIN', items: items.slice(n - 1 - mains, n - 1) },
    { he: 'קינוח', en: 'DESSERT', items: items.slice(n - 1) },
  ]
  return sections.filter((s) => s.items.length > 0)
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
            className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 pointer-events-none"
          >
            <div
              className={`relative w-full h-full md:h-auto md:max-w-lg md:rounded-2xl pointer-events-auto overflow-hidden shadow-2xl bg-[#0b0b09]`}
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

              <div className="relative z-10 p-5 pt-6 md:p-8 h-full md:h-auto md:max-h-[88vh] overflow-y-auto">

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
                        className={`rounded-full transition-all duration-300 ${k === category ? 'h-1.5 w-7' : 'h-1.5 w-1.5 bg-zinc-700 hover:bg-zinc-500'}`}
                        aria-label={categoryLabels[k]}
                        style={k === category ? { background: t.diamondColor } : undefined}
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
                      className="text-5xl text-zinc-100 mb-2"
                      style={{ fontFamily: '"Frank Ruhl Libre", serif', fontWeight: 500 }}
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
                    {/* Menu card */}
                    <div
                      className="rounded-2xl px-5 py-6 md:px-6"
                      style={{ border: `1px solid ${t.accentBorder}`, background: `radial-gradient(ellipse at top, ${t.accentBg}, rgba(11,11,9,0.96) 70%)` }}
                    >
                      <p className="text-center text-[10px] tracking-[0.35em]" style={{ color: t.accentColor }}>
                        {tier === 'classic' ? 'קלאסי' : 'פרימיום'} · {current.items.length} מנות
                      </p>
                      {groupCourses(current.items, current.mains).map((sec) => (
                        <div key={sec.he}>
                          <div className="flex items-baseline justify-between mt-5 mb-2 pb-2" style={{ borderBottom: '1px dashed rgba(113,113,122,0.45)' }}>
                            <span className="text-zinc-100 text-lg" style={{ fontFamily: '"Frank Ruhl Libre", serif' }}>{sec.he}</span>
                            <span className="text-[10px] tracking-[0.25em]" style={{ color: t.accentColor }}>{sec.en}</span>
                          </div>
                          {sec.items.map((item) => {
                            const [name, desc] = splitDish(item)
                            return (
                              <div key={item} className="flex gap-3 my-3">
                                <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: t.diamondColor }} />
                                <div>
                                  <p className="text-zinc-100 text-[15px] font-medium leading-snug">{name}</p>
                                  {desc && <p className="text-zinc-400 text-[13px] leading-relaxed mt-0.5 font-light">{desc}</p>}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      ))}
                    </div>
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
                  style={{ background: t.diamondColor, color: category === 'meat' ? '#f4f4f5' : '#18181b', boxShadow: 'none' }}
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
