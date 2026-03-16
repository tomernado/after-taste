import { useState } from 'react'
import { motion } from 'framer-motion'
import { categoryMeta, type CategoryKey } from '../data/menuData'
import MenuModal from './MenuModal'
import type { BookingPreset } from '../App'

interface Props {
  onPresetBooking: (preset: BookingPreset) => void
}

const categoryKeys: CategoryKey[] = ['meat', 'fish', 'dairy']

const cardAccents: Record<CategoryKey, { glow: string; line: string; numColor: string; badge: string }> = {
  meat:  { glow: '0 8px 40px rgba(127,29,29,0.35)',  line: 'from-red-900/60 via-red-700/30 to-transparent',   numColor: 'text-red-900/20',  badge: 'bg-red-950/60 border-red-900/40 text-red-300/80'   },
  fish:  { glow: '0 8px 40px rgba(30,58,138,0.35)',  line: 'from-blue-900/60 via-blue-700/30 to-transparent',  numColor: 'text-blue-900/20', badge: 'bg-blue-950/60 border-blue-900/40 text-blue-300/80'  },
  dairy: { glow: '0 8px 40px rgba(120,53,15,0.35)',  line: 'from-amber-900/60 via-amber-700/30 to-transparent', numColor: 'text-amber-900/20',badge: 'bg-amber-950/60 border-amber-900/40 text-amber-300/80' },
}

export default function Menus({ onPresetBooking }: Props) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null)

  return (
    <section id="menus" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #c84b11 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1e3a5f 0%, transparent 50%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-px bg-brand-orange" />
            <span className="text-brand-orange text-sm tracking-[0.2em] uppercase font-medium">תפריטים</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">התפריטים שלנו</h2>
          <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
            שלוש קטגוריות, כל אחת עולם בפני עצמו — בחרו את הסגנון שמדבר אליכם
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {categoryKeys.map((key, i) => {
            const meta = categoryMeta[key]
            const acc = cardAccents[key]
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
              >
                <motion.button
                  whileHover={{ y: -6, boxShadow: acc.glow }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveCategory(key)}
                  className={`w-full text-right rounded-2xl border overflow-hidden cursor-pointer group transition-all duration-300 ${meta.cardBg} ${meta.border}`}
                  style={{ display: 'block' }}
                >
                  {/* Top accent line */}
                  <div className={`h-0.5 w-full bg-gradient-to-l ${acc.line}`} />

                  <div className="p-7 relative">
                    {/* Big decorative number in background */}
                    <span
                      className={`absolute left-4 top-2 font-serif font-bold select-none pointer-events-none leading-none ${acc.numColor}`}
                      style={{ fontSize: '96px' }}
                    >
                      {i + 1}
                    </span>

                    {/* Icon */}
                    <div className="text-3xl mb-5 relative z-10">{meta.icon}</div>

                    {/* Title */}
                    <h3 className={`font-serif text-3xl font-bold mb-1 relative z-10 ${meta.titleColor}`}>
                      {meta.label}
                    </h3>

                    {/* Desc */}
                    <p className="text-zinc-500 text-sm leading-relaxed mb-6 relative z-10">
                      {meta.desc}
                    </p>

                    {/* Tier badges */}
                    <div className="flex gap-2 mb-7 relative z-10">
                      <span className={`text-xs border px-3 py-1 rounded-full ${acc.badge}`}>
                        קלאסי
                      </span>
                      <span className={`text-xs border px-3 py-1 rounded-full ${acc.badge}`}>
                        פרימיום
                      </span>
                    </div>

                    {/* Divider */}
                    <div className={`w-full h-px bg-gradient-to-l ${acc.line} mb-5 relative z-10`} />

                    {/* CTA row */}
                    <div className={`flex items-center justify-between relative z-10`}>
                      <motion.span
                        className={`text-xs font-semibold flex items-center gap-1.5 ${meta.titleColor} opacity-60 group-hover:opacity-100 transition-opacity duration-300`}
                      >
                        ← פתיחת תפריט
                      </motion.span>
                      <span className={`text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors`}>
                        לחץ לצפייה
                      </span>
                    </div>
                  </div>
                </motion.button>
              </motion.div>
            )
          })}
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-zinc-600 text-sm text-center max-w-2xl mx-auto"
        >
          ✦ התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח.
        </motion.p>
      </div>

      <MenuModal
        category={activeCategory}
        onClose={() => setActiveCategory(null)}
        onPresetBooking={onPresetBooking}
      />
    </section>
  )
}
