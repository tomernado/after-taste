import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft } from 'lucide-react'
import { categoryMeta, type CategoryKey } from '../data/menuData'
import MenuModal from './MenuModal'

const categoryKeys: CategoryKey[] = ['meat', 'fish', 'dairy']

export default function Menus() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null)

  return (
    <section id="menus" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, #c84b11 0%, transparent 50%), radial-gradient(circle at 80% 50%, #1e3a5f 0%, transparent 50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="w-8 h-px bg-brand-orange" />
            <span className="text-brand-orange text-sm tracking-[0.2em] uppercase font-medium">
              תפריטים
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">
            התפריטים שלנו
          </h2>
          <p className="text-zinc-400 text-lg max-w-xl leading-relaxed">
            שלוש קטגוריות, כל אחת עולם בפני עצמו. לחצו לצפייה במנות
          </p>
        </motion.div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {categoryKeys.map((key, i) => {
            const meta = categoryMeta[key]
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02, y: -4 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setActiveCategory(key)}
                  className={`
                    w-full text-right rounded-2xl border p-7 cursor-pointer
                    transition-all duration-400 group
                    ${meta.cardBg} ${meta.border}
                    hover:${meta.glowClass.replace('hover:', '')}
                    hover:border-opacity-80
                  `}
                  style={{ display: 'block' }}
                >
                  {/* Icon */}
                  <div className="text-4xl mb-5">{meta.icon}</div>

                  {/* Title */}
                  <h3 className={`font-serif text-2xl font-bold mb-2 ${meta.titleColor}`}>
                    {meta.label}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                    {meta.desc}
                  </p>

                  {/* Tiers preview */}
                  <div className="flex gap-2 mb-6">
                    <span className="text-xs text-zinc-600 bg-zinc-900/60 border border-zinc-800 px-3 py-1 rounded-full">
                      קלאסי
                    </span>
                    <span className="text-xs text-zinc-600 bg-zinc-900/60 border border-zinc-800 px-3 py-1 rounded-full">
                      פרימיום
                    </span>
                  </div>

                  {/* CTA */}
                  <div className={`flex items-center gap-2 text-sm font-medium transition-all duration-300 ${meta.titleColor} opacity-70 group-hover:opacity-100`}>
                    <span>צפייה בתפריט</span>
                    <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" />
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
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-zinc-600 text-sm text-center max-w-2xl mx-auto"
        >
          ✦ התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח.
        </motion.p>
      </div>

      {/* Menu Modal */}
      <MenuModal category={activeCategory} onClose={() => setActiveCategory(null)} />
    </section>
  )
}
