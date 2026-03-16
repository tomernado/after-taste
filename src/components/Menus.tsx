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
    topBar: 'linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 70%)',
    shadowHover: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)',
    subLabel: 'VIANDE · LIVE FIRE',
    badgeStyle: 'border-zinc-600/50 text-zinc-400/70 hover:text-zinc-200',
    ornamentColor: 'text-zinc-600',
    dividerColor: 'rgba(255,255,255,0.1)',
  },
  fish: {
    topBar: 'linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 70%)',
    shadowHover: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)',
    subLabel: 'SEAFOOD · MEDITERRANEAN',
    badgeStyle: 'border-zinc-600/50 text-zinc-400/70 hover:text-zinc-200',
    ornamentColor: 'text-zinc-600',
    dividerColor: 'rgba(255,255,255,0.1)',
  },
  dairy: {
    topBar: 'linear-gradient(90deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.06) 55%, transparent 100%)',
    aura: 'radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255,255,255,0.04) 0%, transparent 100%)',
    glowBehind: 'radial-gradient(ellipse 90% 70% at 50% 50%, rgba(255,255,255,0.07) 0%, transparent 70%)',
    shadowHover: '0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.08)',
    subLabel: 'FROMAGE · ITALIAN SOUL',
    badgeStyle: 'border-zinc-600/50 text-zinc-400/70 hover:text-zinc-200',
    ornamentColor: 'text-zinc-600',
    dividerColor: 'rgba(255,255,255,0.1)',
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

        {/* Cards — always 3-col grid */}
        <div className="grid grid-cols-3 gap-2 md:gap-6 mb-12">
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
                  style={{ display: 'flex', flexDirection: 'column', minHeight: 'clamp(200px, 40vw, 420px)', textAlign: 'center', zIndex: 1 }}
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
                  <div className="flex flex-col items-center flex-1 px-2 md:px-7 pt-5 md:pt-11 pb-4 md:pb-7 relative z-20">

                    {/* Ornamental mark — hidden on mobile */}
                    <span className={`hidden md:block text-[10px] tracking-[0.6em] mb-5 ${cfg.ornamentColor}`}>
                      ✦ ✦ ✦
                    </span>

                    {/* Category name */}
                    <h3
                      className={`font-serif font-bold leading-none mb-2 md:mb-3 ${meta.titleColor}`}
                      style={{
                        fontSize: 'clamp(22px, 5vw, 52px)',
                        textShadow: `0 0 30px rgba(255,255,255,0.15), 0 0 60px rgba(255,255,255,0.08)`,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {meta.label}
                    </h3>

                    {/* English sub-label */}
                    <p className="text-zinc-600 text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.25em] uppercase font-medium mb-3 md:mb-7">
                      {cfg.subLabel}
                    </p>

                    {/* Ornamental divider — hidden on mobile */}
                    <div className="hidden md:flex items-center gap-3 w-full mb-7">
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, ${cfg.dividerColor})` }} />
                      <span className={`text-[9px] ${cfg.ornamentColor}`}>◆</span>
                      <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, ${cfg.dividerColor})` }} />
                    </div>

                    {/* Description — hidden on mobile */}
                    <p className="hidden md:block text-zinc-500 text-sm leading-relaxed mb-8">
                      {meta.desc}
                    </p>

                    {/* Tier chips */}
                    <div className="flex flex-col md:flex-row gap-1.5 md:gap-2.5 justify-center mt-auto">
                      <span className={`text-[9px] md:text-[11px] border px-2 md:px-4 py-1 md:py-1.5 rounded-full tracking-wide transition-colors duration-200 ${cfg.badgeStyle}`}>
                        קלאסי
                      </span>
                      <span className={`text-[9px] md:text-[11px] border px-2 md:px-4 py-1 md:py-1.5 rounded-full tracking-wide transition-colors duration-200 ${cfg.badgeStyle}`}>
                        פרימיום
                      </span>
                    </div>
                  </div>

                  {/* Bottom CTA bar */}
                  <div
                    className="relative z-20 px-2 md:px-7 py-2 md:py-4 border-t border-zinc-800/50 flex items-center justify-between
                      opacity-40 group-hover:opacity-100 transition-opacity duration-500"
                  >
                    <span className={`text-[9px] md:text-xs font-medium ${meta.titleColor} flex items-center gap-1 tracking-wide`}>
                      ← פתח
                    </span>
                    <span className="hidden md:block text-[11px] text-zinc-700 group-hover:text-zinc-500 transition-colors tracking-widest uppercase">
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
