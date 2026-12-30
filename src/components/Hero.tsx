import { useMemo, useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

interface Ember {
  id: number
  left: string
  bottom: string
  w: number
  h: number
  delay: number
  duration: number
  opacity: number
  travelY: number
  driftX: number
  flickerDur: number
  rotateDeg: number
}

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoPlaying, setVideoPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true
    v.setAttribute('muted', '')
    v.setAttribute('playsinline', '')
    v.setAttribute('autoplay', '')

    const tryPlay = () => {
      v.muted = true
      v.play().then(() => setVideoPlaying(true)).catch(() => {})
    }

    tryPlay()
    v.addEventListener('canplay', tryPlay, { once: true })
    v.addEventListener('loadeddata', tryPlay, { once: true })

    // On any user interaction, try again (for Low Power Mode)
    const onInteract = () => {
      if (!videoPlaying) tryPlay()
    }
    document.addEventListener('touchstart', onInteract, { once: true, passive: true })
    document.addEventListener('click', onInteract, { once: true })
    return () => {
      document.removeEventListener('touchstart', onInteract)
      document.removeEventListener('click', onInteract)
    }
  }, [])

  const embers: Ember[] = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const base = 1.5 + Math.random() * 1.5
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 90}%`,
        w: base,
        h: base * 2.4,
        delay: Math.random() * 12,
        duration: 12 + Math.random() * 10,
        opacity: 0.12 + Math.random() * 0.18,
        travelY: 40 + Math.random() * 60,
        driftX: (Math.random() - 0.5) * 12,
        flickerDur: 1.2 + Math.random() * 1.4,
        rotateDeg: (Math.random() - 0.5) * 8,
      }
    })
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-24 md:pt-28 md:pb-28"
    >
      {/* Background Video */}
      <div className="absolute inset-0">
        {/* Static fallback image — always visible, hidden once video plays */}
        <img
          src={`${import.meta.env.BASE_URL}images/site/hero.jpg`}
          alt=""
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ opacity: videoPlaying ? 0 : 1, transition: 'opacity 0.8s ease' }}
        />
        <video
          ref={videoRef}
          src={`${import.meta.env.BASE_URL}images/IMG_5378.mp4`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover object-center"
          style={{ opacity: videoPlaying ? 1 : 0, transition: 'opacity 0.8s ease' }}
        />
        {/* Multi-layer overlay for luxury depth */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
      </div>

      {/* Rising Embers */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {embers.map(ember => (
          <motion.div
            key={ember.id}
            className="absolute"
            style={{
              left: ember.left,
              bottom: ember.bottom,
              width: `${ember.w}px`,
              height: `${ember.h}px`,
              borderRadius: '50% 50% 50% 50% / 15% 15% 60% 60%',
              background: `radial-gradient(ellipse 70% 60% at 50% 75%, rgba(255,200,80,${ember.opacity}) 0%, rgba(220,80,10,${ember.opacity * 0.7}) 50%, transparent 100%)`,
              filter: 'blur(0.6px)',
            }}
            animate={{
              y: [0, -(ember.travelY * 0.3), -(ember.travelY * 0.7), -ember.travelY],
              opacity: [0, 1, 1, 0],
              x: [0, ember.driftX * 0.3, ember.driftX * 0.7, ember.driftX],
              scaleX: [1, 1.15, 0.9, 1],
              rotate: [0, ember.rotateDeg, -ember.rotateDeg * 0.4, 0],
            }}
            transition={{
              y:       { repeat: Infinity, duration: ember.duration,     delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              opacity: { repeat: Infinity, duration: ember.duration,     delay: ember.delay, ease: 'easeInOut', times: [0, 0.2,  0.75, 1] },
              x:       { repeat: Infinity, duration: ember.duration,     delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              scaleX:  { repeat: Infinity, duration: ember.flickerDur,   delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
              rotate:  { repeat: Infinity, duration: ember.flickerDur * 1.3, delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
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
          <span className="w-12 h-px bg-gradient-to-l from-brand-olive to-transparent" />
          <span className="text-zinc-400 text-sm tracking-[0.25em] uppercase font-light">
            חוויית שף פרטי
          </span>
          <span className="w-12 h-px bg-gradient-to-r from-brand-olive to-transparent" />
        </motion.div>

        {/* Main Title — knife-slice reveal */}
        <div className="overflow-visible mb-4">
          <motion.h1
            initial={{ clipPath: 'inset(0 100% 0 -2%)' }}
            animate={{ clipPath: 'inset(0 -2% 0 -2%)' }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="flex justify-center"
          >
            <img
              src="./images/logo.webp"
              alt="After Taste by Ben Liberman"
              className="w-full max-w-[340px] md:max-w-[560px] lg:max-w-[680px] h-auto drop-shadow-[0_0_40px_rgba(114,130,64,0.15)]"
            />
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
          className="w-24 h-px bg-gradient-to-r from-transparent via-brand-olive to-transparent mx-auto mb-12"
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
            className="btn-primary px-10 py-4 text-base shadow-glow-olive"
          >
            הזמנת אירוע ✦
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => document.querySelector('#menus')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost px-8 py-4 text-base"
          >
            לתפריטים שלנו
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 cursor-pointer"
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
