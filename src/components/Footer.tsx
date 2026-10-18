import { motion } from 'framer-motion'
import { Phone, ExternalLink, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center gap-8"
        >
          {/* Logo */}
          <div className="text-center flex flex-col items-center">
            <img src="/images/logo-wordmark.webp" alt="After Taste" className="h-14 w-auto" />
            <p className="text-zinc-500 text-sm mt-1 tracking-wide">חוויית שף פרטי</p>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

          {/* Contact Links */}
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <motion.a
              href="https://wa.me/972502313602"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2.5 text-zinc-400 hover:text-green-400 transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-green-800 transition-colors">
                <Phone size={14} />
              </span>
              <span className="text-sm font-medium" dir="ltr">050-231-3602</span>
            </motion.a>

            <span className="hidden sm:block w-px h-6 bg-zinc-800" />

            <motion.a
              href="https://www.instagram.com/aftertaste_byben?igsh=MXhnNTJpaWFxNW93NQ=="
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2.5 text-zinc-400 hover:text-pink-400 transition-colors duration-200 group"
            >
              <span className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-pink-900 transition-colors">
                <Instagram size={14} />
              </span>
              <span className="text-sm font-medium">@benlib_99</span>
              <ExternalLink size={11} className="text-zinc-600 group-hover:text-pink-400 transition-colors" />
            </motion.a>
          </div>

          {/* Disclaimer */}
          <p className="text-zinc-600 text-xs text-center max-w-lg leading-relaxed">
            התפריט מהווה דוגמה בלבד ונבנה מחדש לכל אירוע לפי עונה והעדפות הלקוח.
          </p>

          {/* Copyright */}
          <p className="text-zinc-700 text-xs">
            © {new Date().getFullYear()} After Taste · כל הזכויות שמורות
          </p>

          {/* Credit */}
          <p className="text-zinc-800 text-xs">
            האתר נבנה על ידי{' '}
            <a
              href="https://www.linkedin.com/in/tomer-cohen-486457346/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-zinc-500 transition-colors duration-200 underline underline-offset-2"
            >
              תומר כהן
            </a>
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
