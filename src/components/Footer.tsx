import { motion } from 'framer-motion'
import { Phone, Instagram } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/60 pt-12 pb-24 px-4">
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
            <img src="./images/logo-wordmark.webp" alt="After Taste" className="h-14 w-auto" />
            <p className="text-zinc-500 text-sm mt-1 tracking-wide">חוויית שף פרטי</p>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

          {/* Contact Links */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://wa.me/972502313602"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              whileHover={{ scale: 1.05 }}
              className="text-zinc-400 hover:text-green-400 transition-colors duration-200 group"
            >
              <span className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-green-800 transition-colors">
                <Phone size={16} />
              </span>
            </motion.a>

            <motion.a
              href="https://www.instagram.com/aftertaste_byben?igsh=MXhnNTJpaWFxNW93NQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              whileHover={{ scale: 1.05 }}
              className="text-zinc-400 hover:text-pink-400 transition-colors duration-200 group"
            >
              <span className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-pink-900 transition-colors">
                <Instagram size={16} />
              </span>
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
