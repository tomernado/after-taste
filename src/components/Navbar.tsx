import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Instagram, MessageCircle, Phone } from 'lucide-react'

const navLinks = [
  { label: 'אודות', href: '#about' },
  { label: 'חוויית האירוח', href: '#experience' },
  { label: 'תפריטים', href: '#menus' },
  { label: 'תמונות', href: '#gallery' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = navLinks.map(l => l.href.slice(1))
    const observers = ids.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
        { rootMargin: '-20% 0px -60% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const bgClass = scrolled
    ? 'bg-zinc-950/92 backdrop-blur-md border-b border-zinc-800/70 shadow-lg shadow-black/30'
    : 'bg-zinc-950/80 backdrop-blur-md'

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${bgClass}`}
    >
      {/* ── Desktop ── */}
      <div className="hidden md:block max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.a
            href="#hero"
            onClick={e => { e.preventDefault(); scrollTo('#hero') }}
            className="select-none hover:opacity-80 transition-opacity duration-300"
            whileHover={{ scale: 1.02 }}
          >
            <img src="./images/logo-wordmark.webp" alt="After Taste" className="h-11 w-auto" />
          </motion.a>

          <nav className="flex items-center gap-8">
            {navLinks.map(link => {
              const id = link.href.slice(1)
              const isActive = activeSection === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                  className={`text-sm font-medium tracking-wide transition-all duration-300 relative group inline-block ${isActive ? 'text-zinc-100' : 'text-zinc-400 hover:text-zinc-100'}`}
                  style={{ transform: isActive ? 'scale(1.07)' : 'scale(1)' }}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 right-0 w-0 h-px bg-brand-olive transition-all duration-300 group-hover:w-full" />
                  <span
                    className="absolute -bottom-2.5 left-1/2 w-1 h-1 rounded-full bg-brand-olive transition-all duration-300"
                    style={{ opacity: isActive ? 1 : 0, transform: `translateX(-50%) scale(${isActive ? 1 : 0})` }}
                  />
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <motion.a
              href="https://www.instagram.com/aftertaste_byben?igsh=MXhnNTJpaWFxNW93NQ=="
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-colors duration-200"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </motion.a>
            <motion.a
              href="https://wa.me/972502313602"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-colors duration-200"
              aria-label="WhatsApp"
            >
              <MessageCircle size={16} />
            </motion.a>
            <motion.a
              href="tel:+972502313602"
              whileHover={{ scale: 1.08 }}
              className="w-9 h-9 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-colors duration-200"
              aria-label="שיחה"
            >
              <Phone size={16} />
            </motion.a>
            <button onClick={() => scrollTo('#menus')} className="btn-ghost text-sm">
              לתפריטים שלנו
            </button>
            <motion.button
              onClick={() => scrollTo('#booking')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary text-sm shadow-glow-olive"
            >
              הזמנת אירוע ✦
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── Mobile: שורה אחת — כל הפריטים ב-justify-between ── */}
      <div className="md:hidden border-b border-zinc-800/40 px-2">
        <div
          className="flex items-center justify-between h-11 w-full gap-1"
          style={{ direction: 'rtl' }}
        >
          {navLinks.map(link => {
            const id = link.href.slice(1)
            const isActive = activeSection === id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                className="relative font-medium transition-all duration-300 text-center px-1"
                style={{ fontSize: '11px', flex: '1 1 0', whiteSpace: 'nowrap', color: isActive ? '#f4f4f5' : '#a1a1aa' }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1.5 left-1/2 w-1 h-1 rounded-full bg-brand-olive transition-all duration-300"
                  style={{ opacity: isActive ? 1 : 0, transform: `translateX(-50%) scale(${isActive ? 1 : 0})` }}
                />
              </a>
            )
          })}

          <span className="w-px h-3.5 bg-zinc-700/60 shrink-0" />

          <motion.a
            href="https://www.instagram.com/aftertaste_byben?igsh=MXhnNTJpaWFxNW93NQ=="
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400"
            aria-label="Instagram"
          >
            <Instagram size={13} />
          </motion.a>

          <motion.a
            href="https://wa.me/972502313602"
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.95 }}
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400"
            aria-label="WhatsApp"
          >
            <MessageCircle size={13} />
          </motion.a>

          <motion.a
            href="tel:+972502313602"
            whileTap={{ scale: 0.95 }}
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded-full border border-zinc-700 text-zinc-400"
            aria-label="שיחה"
          >
            <Phone size={13} />
          </motion.a>

          <motion.button
            onClick={() => scrollTo('#booking')}
            whileTap={{ scale: 0.95 }}
            className="shrink-0 font-semibold rounded-lg
                       bg-gradient-to-r from-brand-olive to-brand-ember text-white
                       shadow-[0_0_10px_rgba(114,130,64,0.45)]"
            style={{ fontSize: '11px', padding: '5px 10px', whiteSpace: 'nowrap' }}
          >
            הזמנת אירוע ✦
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
