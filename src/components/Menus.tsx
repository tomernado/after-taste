import { useState } from 'react'
import { motion } from 'framer-motion'
import { categoryMeta, type CategoryKey } from '../data/menuData'
import MenuModal from './MenuModal'
import type { BookingPreset } from '../App'

interface Props {
  onPresetBooking: (preset: BookingPreset) => void
}

const categoryKeys: CategoryKey[] = ['meat', 'fish', 'dairy']

const cardImages: Record<CategoryKey, string> = {
  meat:  '/images/MEET-MENU.jpeg',
  fish:  '/images/FISH-MENU.jpeg',
  dairy: '/images/MILK-MENU.jpeg',
}

const cardCfg: Record<CategoryKey, {
  topBar: string
  aura: string
  glowBehind: string
  shadowHover: string
  subLabel: string
  badgeStyle: string
  ornamentColor: string
  dividerColor: string
}> = {
  meat: {
    topBar: 'linear-gradient(90deg, rgba(180,20,20,0.9) 0%, rgba(180,20,20,0.35) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(185,28,28,0.12) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(185,28,28,0.45) 0%, rgba(185,28,28,0.18) 40%, transparent 70%)',
    shadowHover: '0 40px 100px rgba(185,28,28,0.25), 0 0 0 1px rgba(185,28,28,0.18)',
    subLabel: 'VIANDE · LIVE FIRE',
    badgeStyle: 'border-red-900/35 text-red-400/55 hover:text-red-300/80',
    ornamentColor: 'text-red-800/70',
    dividerColor: 'rgba(185,28,28,0.25)',
  },
  fish: {
    topBar: 'linear-gradient(90deg, rgba(30,60,175,0.9) 0%, rgba(30,60,175,0.35) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(30,64,175,0.12) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(30,64,175,0.45) 0%, rgba(30,64,175,0.18) 40%, transparent 70%)',
    shadowHover: '0 40px 100px rgba(30,64,175,0.25), 0 0 0 1px rgba(30,64,175,0.18)',
    subLabel: 'SEAFOOD · MEDITERRANEAN',
    badgeStyle: 'border-blue-900/35 text-blue-400/55 hover:text-blue-300/80',
    ornamentColor: 'text-blue-800/70',
    dividerColor: 'rgba(30,64,175,0.25)',
  },
  dairy: {
    topBar: 'linear-gradient(90deg, rgba(175,120,15,0.9) 0%, rgba(175,120,15,0.35) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(180,130,20,0.12) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(180,130,20,0.45) 0%, rgba(180,130,20,0.18) 40%, transparent 70%)',
    shadowHover: '0 40px 100px rgba(180,130,20,0.25), 0 0 0 1px rgba(180,130,20,0.18)',
    subLabel: 'FROMAGE · ITALIAN SOUL',
    badgeStyle: 'border-amber-900/35 text-amber-400/55 hover:text-amber-300/80',
    ornamentColor: 'text-amber-800/70',
    dividerColor: 'rgba(180,130,20,0.25)',
  },
}

export default function Menus({ onPresetBooking }: Props) {
  const [activeCategory, setActiveCategory] = useState<CategoryKey | null>(null)

  return (
    <section id="menus" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at 15% 65%, #b01a1a 0%, transparent 50%), radial-gradient(ellipse at 85% 35%, #1a3a7a 0%, transparent 50%)',
        }}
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

        {/* Cards — horizontal scroll on mobile, grid on md+ */}
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 mb-12">
          {categoryKeys.map((key, i) => {
            const meta = categoryMeta[key]
            const cfg = cardCfg[key]
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.65, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex-shrink-0 w-[72vw] sm:w-[56vw] md:w-auto"
              >
                <div className="relative group">
                  {/* Glow halo behind card — blooms on hover */}
                  <div
                    className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none blur-2xl"
                    style={{ background: cfg.glowBehind, zIndex: 0 }}
                  />

                  <motion.button
                  whileHover={{ y: -8, boxShadow: cfg.shadowHover }}
                  whileTap={{ scale: 0.975 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  onClick={() => setActiveCategory(key)}
                  className={`w-full rounded-xl border border-zinc-800/70 overflow-hidden cursor-pointer relative
                    ${meta.cardBg} hover:border-zinc-700/50 transition-colors duration-500`}
                  style={{ display: 'flex', flexDirection: 'column', minHeight: '420px', textAlign: 'center', zIndex: 1 }}
                >
                  {/* Background food image — near-black overlay */}
                  <div className="absolute inset-0 pointer-events-none">
                    <img
                      src={cardImages[key]}
                      alt=""
                      draggable={false}
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 transition-all duration-700"
                      style={{ background: 'rgba(0,0,0,0.94)' }}
                    />
                  </div>

                  {/* Colour top bar */}
                  <div className="h-[2px] w-full flex-shrink-0 relative z-10" style={{ background: cfg.topBar }} />

                  {/* Aura glow — intensifies on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: cfg.aura }}
                  />

                  {/* Sheen sweep on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: 'linear-gradient(118deg, transparent 35%, rgba(255,255,255,0.022) 50%, transparent 65%)',
                    }}
                  />

                  {/* Content */}
                  <div className="flex flex-col items-center flex-1 px-7 pt-11 pb-7 relative z-20">

                    {/* Ornamental mark */}
                    <span className={`text-[10px] tracking-[0.6em] mb-5 ${cfg.ornamentColor}`}>
                      ✦ ✦ ✦
                    </span>

                    {/* Category name — large, bold, with text shadow glow */}
                    <h3
                      className={`font-serif font-bold leading-none mb-3 ${meta.titleColor}`}
                      style={{
                        fontSize: '52px',
                        textShadow: `0 0 40px currentColor, 0 0 80px currentColor`,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {meta.label}
                    </h3>

                    {/* English sub-label */}
                    <p className="text-zinc-600 text-[10px] tracking-[0.25em] uppercase font-medium mb-7">
                      {cfg.subLabel}
                    </p>

                    {/* Ornamental divider */}
                    <div className="flex items-center gap-3 w-full mb-7">
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${cfg.dividerColor})` }} />
                      <span className={`text-[9px] ${cfg.ornamentColor}`}>◆</span>
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${cfg.dividerColor})` }} />
                    </div>

                    {/* Description */}
                    <p className="text-zinc-500 text-sm leading-relaxed mb-8">
                      {meta.desc}
                    </p>

                    {/* Tier chips */}
                    <div className="flex gap-2.5 justify-center mt-auto">
                      <span className={`text-[11px] border px-4 py-1.5 rounded-full tracking-wide transition-colors duration-200 ${cfg.badgeStyle}`}>
                        קלאסי
                      </span>
                      <span className={`text-[11px] border px-4 py-1.5 rounded-full tracking-wide transition-colors duration-200 ${cfg.badgeStyle}`}>
                        פרימיום
                      </span>
                    </div>
                  </div>

                  {/* Bottom CTA bar */}
                  <div
                    className="relative z-20 px-7 py-4 border-t border-zinc-800/50 flex items-center justify-between
                      opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <span className={`text-xs font-medium ${meta.titleColor} flex items-center gap-1.5 tracking-wide`}>
                      ← צפה בתפריט
                    </span>
                    <span className="text-[11px] text-zinc-700 group-hover:text-zinc-500 transition-colors tracking-widest uppercase">
                      Open
                    </span>
                  </div>
                </motion.button>
              </div>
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
          className="text-zinc-700 text-xs text-center max-w-2xl mx-auto tracking-wide"
        >
          ✦ &nbsp; התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח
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
