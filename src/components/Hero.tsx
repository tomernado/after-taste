import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface Ember {
  id: number
  left: string
  bottom: string
  size: number
  delay: number
  duration: number
  opacity: number
  travelY: number
  driftX: number
}

export default function
Hero() {
  const embers: Ember[] = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      bottom: `${Math.random() * 90}%`,
      size: Math.random() > 0.65 ? 3 : 2,
      delay: Math.random() * 10,
      duration: 10 + Math.random() * 10,
      opacity: 0.2 + Math.random() * 0.4,
      travelY: 50 + Math.random() * 70,
      driftX: (Math.random() - 0.5) * 20,
    }))
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero.jpeg"
          alt="After Taste"
          className="w-full h-full object-cover object-top"
        />
        {/* Multi-layer overlay for luxury depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/65 to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </div>

      {/* Rising Embers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {embers.map(ember => (
          <motion.div
            key={ember.id}
            className="absolute rounded-full"
            style={{
              left: ember.left,
              bottom: ember.bottom,
              width: ember.size,
              height: ember.size,
              background: `radial-gradient(circle, rgba(232,98,42,${ember.opacity}) 0%, rgba(200,75,17,0.3) 100%)`,
            }}
            animate={{
              y: [0, -(ember.travelY * 0.3), -(ember.travelY * 0.7), -ember.travelY],
              opacity: [0, ember.opacity, ember.opacity * 0.7, 0],
              x: [0, ember.driftX * 0.3, ember.driftX * 0.7, ember.driftX],
              scale: [0.8, 1.1, 1.0, 0.4],
            }}
            transition={{
              repeat: Infinity,
              delay: ember.delay,
              duration: ember.duration,
              ease: 'easeInOut',
              times: [0, 0.25, 0.7, 1],
            }}
          />
        ))}
      </div>

      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' opacity=\'0.4\'/%3E%3C/svg%3E")',
          backgroundSize: '200px 200px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <span className="w-12 h-px bg-gradient-to-l from-brand-orange to-transparent" />
          <span className="text-zinc-400 text-sm tracking-[0.25em] uppercase font-light">
            חוויית שף פרטי
          </span>
          <span className="w-12 h-px bg-gradient-to-r from-brand-orange to-transparent" />
        </motion.div>

        {/* Main Title — knife-slice reveal */}
        <div className="overflow-hidden mb-4">
          <motion.h1
            initial={{ clipPath: 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0)' }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-zinc-50 leading-none tracking-tight"
            style={{ textShadow: '0 0 60px rgba(200,75,17,0.2)' }}
          >
            After Taste
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-zinc-300 text-lg md:text-2xl font-light tracking-wide mb-12"
        >
          אירוח קולינרי בהתאמה אישית
        </motion.p>

        {/* Orange divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.1, duration: 0.8, ease: 'easeOut' }}
          className="w-24 h-px bg-gradient-to-r from-transparent via-brand-orange to-transparent mx-auto mb-12"
        />

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-10 py-4 text-base shadow-glow-orange"
          >
            הזמנת אירוע ✦
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#menus')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost px-8 py-4 text-base"
          >
            צפייה בתפריט
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-zinc-500 text-xs tracking-widest uppercase">גלול</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} className="text-zinc-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
