import { useState } from 'react'
import { motion } from 'framer-motion'
import { categoryMeta, type CategoryKey } from '../data/menuData'
import MenuModal from './MenuModal'
import type { BookingPreset } from '../App'

interface Props {
  onPresetBooking: (preset: BookingPreset) => void
}

const categoryKeys: CategoryKey[] = ['meat', 'fish', 'dairy']

const cardCfg: Record<CategoryKey, {
  topBar: string
  iconGlow: string
  tagline: string
  divider: string
  badge: string
  shadowHover: string
}> = {
  meat: {
    topBar: 'linear-gradient(90deg, rgba(185,28,28,0.95) 0%, rgba(185,28,28,0.35) 55%, transparent 100%)',
    iconGlow: 'rgba(200,28,28,0.22)',
    tagline: 'Prime Cuts · Live Fire',
    divider: 'from-red-800/50 via-red-900/20 to-transparent',
    badge: 'bg-red-950/70 border-red-800/40 text-red-300/80',
    shadowHover: '0 32px 80px rgba(185,28,28,0.24), 0 0 0 1px rgba(185,28,28,0.18)',
  },
  fish: {
    topBar: 'linear-gradient(90deg, rgba(30,64,175,0.95) 0%, rgba(30,64,175,0.35) 55%, transparent 100%)',
    iconGlow: 'rgba(30,80,200,0.22)',
    tagline: 'Ocean Fresh · Mediterranean',
    divider: 'from-blue-800/50 via-blue-900/20 to-transparent',
    badge: 'bg-blue-950/70 border-blue-800/40 text-blue-300/80',
    shadowHover: '0 32px 80px rgba(30,64,175,0.24), 0 0 0 1px rgba(30,64,175,0.18)',
  },
  dairy: {
    topBar: 'linear-gradient(90deg, rgba(180,130,20,0.95) 0%, rgba(180,130,20,0.35) 55%, transparent 100%)',
    iconGlow: 'rgba(200,145,20,0.22)',
    tagline: 'Artisan Craft · Italian Soul',
    divider: 'from-amber-800/50 via-amber-900/20 to-transparent',
    badge: 'bg-amber-950/70 border-amber-800/40 text-amber-300/80',
    shadowHover: '0 32px 80px rgba(180,130,20,0.24), 0 0 0 1px rgba(180,130,20,0.18)',
  },
}

export default function Menus({ onPresetBooking }: Props) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null)

  return (
    <section id="menus" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 20% 60%, #c84b11 0%, transparent 55%), radial-gradient(ellipse at 80% 40%, #1e3a5f 0%, transparent 55%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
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
        <div className="grid md:grid-cols-3 gap-6 mb-14">
          {categoryKeys.map((key, i) => {
            const meta = categoryMeta[key]
            const cfg = cardCfg[key]
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 44 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: i * 0.13, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.button
                  whileHover={{ y: -10, boxShadow: cfg.shadowHover }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  onClick={() => setActiveCategory(key)}
                  className={`w-full rounded-2xl border border-zinc-800 overflow-hidden cursor-pointer group relative
                    bg-gradient-to-b ${meta.cardBg}
                    hover:border-zinc-700 transition-colors duration-500`}
                  style={{ display: 'flex', flexDirection: 'column', minHeight: '400px', textAlign: 'center' }}
                >
                  {/* Top bar */}
                  <div className="h-[3px] w-full flex-shrink-0" style={{ background: cfg.topBar }} />

                  {/* Main content */}
                  <div className="flex flex-col items-center pt-10 pb-6 px-7 flex-1">
                    {/* Icon with glow ring */}
                    <div className="relative mb-7">
                      <div
                        className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-600"
                        style={{ background: cfg.iconGlow, transform: 'scale(2.2)' }}
                      />
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        className={`w-[72px] h-[72px] rounded-full border-2 flex items-center justify-center relative z-10
                          ${meta.border} transition-all duration-500`}
                        style={{ background: 'rgba(0,0,0,0.5)' }}
                      >
                        <span className="text-[34px] leading-none">{meta.icon}</span>
                      </motion.div>
                    </div>

                    {/* Category name */}
                    <h3 className={`font-serif text-4xl font-bold mb-1.5 ${meta.titleColor}`}>
                      {meta.label}
                    </h3>

                    {/* English tagline */}
                    <p className="text-zinc-600 text-[11px] tracking-[0.2em] uppercase font-medium mb-6">
                      {cfg.tagline}
                    </p>

                    {/* Divider */}
                    <div className={`w-full h-px bg-gradient-to-r ${cfg.divider} mb-6`} />

                    {/* Description */}
                    <p className="text-zinc-500 text-sm leading-relaxed mb-7 text-right w-full">
                      {meta.desc}
                    </p>

                    {/* Tier badges */}
                    <div className="flex gap-2.5 justify-center">
                      <span className={`text-xs border px-4 py-1.5 rounded-full tracking-wide ${cfg.badge}`}>
                        קלאסי
                      </span>
                      <span className={`text-xs border px-4 py-1.5 rounded-full tracking-wide ${cfg.badge}`}>
                        פרימיום ✦
                      </span>
                    </div>
                  </div>

                  {/* Bottom CTA bar */}
                  <div
                    className={`px-7 py-4 border-t border-zinc-800/60 flex items-center justify-between
                      opacity-50 group-hover:opacity-100 transition-all duration-400`}
                  >
                    <span className={`text-xs font-semibold ${meta.titleColor} flex items-center gap-1.5`}>
                      ← צפה בתפריט
                    </span>
                    <span className="text-xs text-zinc-600 group-hover:text-zinc-400 transition-colors">
                      לחץ לפתיחה
                    </span>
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
        categories={categoryKeys}
        onClose={() => setActiveCategory(null)}
        onNavigate={setActiveCategory}
        onPresetBooking={onPresetBooking}
      />
    </section>
  )
}
