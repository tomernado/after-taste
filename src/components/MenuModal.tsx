import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Sparkles } from 'lucide-react'
import { menuData, categoryMeta, type CategoryKey } from '../data/menuData'
import type { BookingPreset } from '../App'

interface Props {
  category: CategoryKey | null
  onClose: () => void
  onPresetBooking: (preset: BookingPreset) => void
}

export default function MenuModal({ category, onClose, onPresetBooking }: Props) {
  const [tier, setTier] = useState<'classic' | 'premium'>('classic')

  // Reset tier when category changes
  useEffect(() => {
    setTier('classic')
  }, [category])

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = category ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [category])

  if (!category) return null

  const meta = categoryMeta[category]
  const data = menuData[category]
  const current = data[tier]

  const categoryLabels: Record<CategoryKey, string> = {
    meat: 'בשרי',
    fish: 'דגים',
    dairy: 'חלבי',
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
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none`}
          >
            <div
              className={`
                relative w-full max-w-lg rounded-2xl border pointer-events-auto
                ${meta.bg} ${meta.border}
                shadow-2xl overflow-hidden
              `}
              onClick={e => e.stopPropagation()}
            >
              {/* Subtle gradient accent at top */}
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-60"
                style={{
                  background:
                    category === 'meat'
                      ? 'linear-gradient(90deg, transparent, rgba(185,28,28,0.8), transparent)'
                      : category === 'fish'
                      ? 'linear-gradient(90deg, transparent, rgba(30,64,175,0.8), transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(180,130,20,0.8), transparent)',
                }}
              />

              <div className="p-6 md:p-8 max-h-[85vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">{meta.icon}</span>
                      <h2 className={`font-serif text-2xl font-bold ${meta.titleColor}`}>
                        {categoryLabels[category]}
                      </h2>
                    </div>
                    <p className="text-zinc-500 text-sm">{meta.desc}</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="text-zinc-500 hover:text-zinc-200 transition-colors w-8 h-8 flex items-center justify-center rounded-lg hover:bg-zinc-800/60"
                    aria-label="סגור"
                  >
                    <X size={18} />
                  </button>
                </div>

                {/* Tier Tabs */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setTier('classic')}
                    className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                      tier === 'classic'
                        ? meta.tabActive
                        : 'bg-zinc-900/50 text-zinc-500 hover:text-zinc-300 border border-transparent'
                    }`}
                  >
                    קלאסי
                  </button>
                  <button
                    onClick={() => setTier('premium')}
                    className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all duration-200 ${
                      tier === 'premium'
                        ? meta.tabActive
                        : 'bg-zinc-900/50 text-zinc-500 hover:text-zinc-300 border border-transparent'
                    }`}
                  >
                    פרימיום ✦
                  </button>
                </div>

                {/* Menu Title */}
                <div className="mb-5">
                  <h3 className="text-zinc-200 font-semibold text-base">{current.title}</h3>
                  <div className={`mt-2 w-12 h-px ${
                    category === 'meat' ? 'bg-red-900/60' : category === 'fish' ? 'bg-blue-900/60' : 'bg-amber-900/60'
                  }`} />
                </div>

                {/* Items */}
                <AnimatePresence mode="wait">
                  <motion.ul
                    key={`${category}-${tier}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-0"
                  >
                    {current.items.map((item, i) => (
                      <li
                        key={i}
                        className={`flex items-start gap-4 py-3 ${
                          i < current.items.length - 1
                            ? `border-b ${
                                category === 'meat'
                                  ? 'border-red-950/40'
                                  : category === 'fish'
                                  ? 'border-blue-950/40'
                                  : 'border-amber-950/40'
                              }`
                            : ''
                        }`}
                      >
                        <span className={`text-xs font-bold mt-0.5 min-w-[20px] ${meta.titleColor} opacity-60`}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-zinc-300 text-sm leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </motion.ul>
                </AnimatePresence>

                {/* Extras */}
                <div className="mt-8 pt-6 border-t border-zinc-800/60">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles size={14} className="text-zinc-500" />
                    <span className="text-zinc-500 text-xs tracking-widest uppercase">תוספות זמינות</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {menuData.extras.map((extra, i) => (
                      <span
                        key={i}
                        className="text-xs text-zinc-400 bg-zinc-900/70 border border-zinc-800 px-3 py-1.5 rounded-full"
                      >
                        {extra}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Disclaimer */}
                <p className="mt-6 text-zinc-600 text-xs leading-relaxed text-center">
                  התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח.
                </p>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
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
