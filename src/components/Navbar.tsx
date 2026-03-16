import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'אודות', href: '#hero' },
  { label: 'חוויית האירוח', href: '#experience' },
  { label: 'תפריטים', href: '#menus' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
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
            className="font-serif text-2xl text-zinc-100 tracking-wide hover:text-amber-200 transition-colors duration-300 select-none"
            whileHover={{ scale: 1.02 }}
          >
            After Taste
          </motion.a>

          <nav className="flex items-center gap-8">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); scrollTo(link.href) }}
                className="text-zinc-400 hover:text-zinc-100 text-sm font-medium tracking-wide transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 right-0 w-0 h-px bg-brand-orange transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={() => scrollTo('#menus')} className="btn-ghost text-sm">
              צפייה בתפריט
            </button>
            <motion.button
              onClick={() => scrollTo('#booking')}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary text-sm shadow-glow-orange"
            >
              הזמנת אירוע ✦
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── Mobile: שורה עליונה — לוגו + כפתור הזמנה ── */}
      <div className="md:hidden px-4 border-b border-zinc-800/50">
        <div className="flex items-center justify-between h-14">
          <motion.button
            onClick={() => scrollTo('#booking')}
            whileTap={{ scale: 0.96 }}
            className="btn-primary text-xs px-4 py-2 shadow-glow-orange"
          >
            הזמנת אירוע ✦
          </motion.button>

          <a
            href="#hero"
            onClick={e => { e.preventDefault(); scrollTo('#hero') }}
            className="font-serif text-lg text-zinc-100 tracking-wide select-none"
          >
            After Taste
          </a>
        </div>
      </div>

      {/* ── Mobile: שורה תחתונה — ניווט גלילה אופקית ── */}
      <div className="md:hidden overflow-x-auto scrollbar-none">
        <div
          className="flex items-center gap-1 px-3 py-2"
          style={{ direction: 'rtl', whiteSpace: 'nowrap' }}
        >
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={e => { e.preventDefault(); scrollTo(link.href) }}
              className="text-zinc-400 hover:text-zinc-100 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-zinc-800/60 transition-all duration-200 shrink-0"
            >
              {link.label}
            </a>
          ))}
          <span className="w-px h-4 bg-zinc-800 mx-1 shrink-0" />
          <a
            href="#menus"
            onClick={e => { e.preventDefault(); scrollTo('#menus') }}
            className="text-zinc-500 hover:text-zinc-300 text-sm font-medium px-3 py-1.5 rounded-lg hover:bg-zinc-800/60 transition-all duration-200 shrink-0"
          >
            צפייה בתפריט
          </a>
        </div>
      </div>
    </motion.header>
  )
}
