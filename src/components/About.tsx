import { useMemo } from 'react'
import { motion, type Variants } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.12, duration: 0.65, ease: 'easeOut' },
  }),
}

const stats = [
  { value: '7+', label: 'שנות ניסיון' },
  { value: '3', label: 'סוגי תפריטים' },
]

const paragraphs = [
  'בן ליברמן, בן 26, בעל ניסיון במטבחים מקצועיים בארץ ובעולם - מסעדות שף, ביסטרואים, ברים וברי יין. האהבה שלי לאוכל הגיעה בגיל צעיר, מהבית, מקום שבו תמיד היה סירים על הגז וריח של בישולים במסדרון לפני שנכנסים הביתה. תמיד בישלו בתשוקה ולא השאירו הרבה שאריות.',
  'הדרך שלי התחילה בגיל 14, עבדתי בדוכני אוכל בהופעות ואירועים ומהר מאוד נשאבתי מהקופות למטבח. כנער בוגר בתנועת נוער הובלתי תמיד את תחום המזון, עד שבגיל 16 ניהלתי במחנה הקיץ מטבח רחב שהאכיל 500 ילדים בשלוש ארוחות ביום. בגיל 17 נכנסתי לראשונה לעבוד במסעדה, ישר התמכרתי, והמשכתי לעבוד עד הצבא וכמובן שאחרי השחרור חזרתי ישר למטבח. בגיל 23 טסתי לאוסטרליה תחת ויזת עבודה כדי לעבוד וללמוד. עבדתי שם חצי שנה במסעדת שף, למדתי מלא והתפתחתי בתור טבח. חזרתי לארץ והמשכתי לתל אביב ומסעדות שף באיזור ובסוף ניהלתי מטבח.',
  'הגישה שלי משלבת מקצועיות, רוגע ודיוק. אני מאמין שאם היד מנוסה וחומרי הגלם טובים, התוצאה מדברת בעד עצמה ומאוד קשה לטעות. לכן אצלי כל לקוח מקבל תפריט מותאם, חומרי גלם עונתיים ורלוונטיים לכל אירוע בסוגו, ועבודה מקצועית שמכבדת את חומרי הגלם ואת כל מי שיושב בשולחן.',
]

export default function About() {
  const embers = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => {
      const base = 1.5 + Math.random() * 1.5
      return {
        id: i,
        left: `${Math.random() * 100}%`,
        bottom: `${Math.random() * 90}%`,
        w: base, h: base * 2.4,
        delay: Math.random() * 12,
        duration: 12 + Math.random() * 10,
        opacity: 0.12 + Math.random() * 0.18,
        travelY: 40 + Math.random() * 60,
        driftX: (Math.random() - 0.5) * 12,
        flickerDur: 1.2 + Math.random() * 1.4,
        rotateDeg: (Math.random() - 0.5) * 8,
      }
    })
  , [])

  return (
    <section id="about" className="py-16 md:py-24 bg-zinc-950 relative overflow-hidden">

      {/* Subtle ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse 70% 60% at 12% 50%, rgba(200,75,17,0.05), transparent)',
        }} />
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
              y:       { repeat: Infinity, duration: ember.duration, delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              opacity: { repeat: Infinity, duration: ember.duration, delay: ember.delay, ease: 'easeInOut', times: [0, 0.2, 0.75, 1] },
              x:       { repeat: Infinity, duration: ember.duration, delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              scaleX:  { repeat: Infinity, duration: ember.flickerDur, delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
              rotate:  { repeat: Infinity, duration: ember.flickerDur * 1.3, delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        {/* Section label */}
        <motion.div
          dir="rtl"
          className="flex items-center gap-3 mb-10 md:mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="w-8 h-px bg-brand-orange" />
          <span className="text-brand-orange text-xs tracking-[0.3em] uppercase font-medium">אודות</span>
          <span className="w-8 h-px bg-gradient-to-r from-brand-orange to-transparent" />
        </motion.div>

        {/*
          Grid: LTR so column order is predictable regardless of document dir.
          Image → LEFT on desktop, TOP on mobile.
          Text  → RIGHT on desktop, BELOW on mobile.
        */}
        <div dir="ltr" className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-8 lg:gap-14 items-start">

          {/* ── Image column ── */}
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Main portrait */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: '4/5' }}
            >
              <img
                src={`${BASE}images/hero.jpeg`}
                alt="בן ליברמן"
                className="w-full h-full object-cover object-top"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              {/* Name badge */}
              <div dir="rtl" className="absolute bottom-5 right-5 left-5">
                <h2 className="text-zinc-100 text-2xl md:text-3xl font-bold leading-tight">
                  בן ליברמן
                </h2>
                <p className="text-zinc-400 text-sm tracking-widest mt-1">
                  שף פרטי · אירוחי בוטיק
                </p>
              </div>
              {/* Brand accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-brand-orange via-brand-ember to-transparent" />
            </div>

          </motion.div>

          {/* ── Text column ── */}
          <div dir="rtl" className="lg:pt-2">

            {/* Name heading — mobile only (desktop has it on the image) */}
            <motion.div
              className="mb-8 lg:hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-zinc-100">בן ליברמן</h2>
              <p className="text-zinc-500 text-sm tracking-widest mt-1">שף פרטי · אירוחי בוטיק</p>
            </motion.div>

            {/* Paragraphs */}
            <div>
              {paragraphs.map((text, i) => (
                <motion.div
                  key={i}
                  className={i > 0 ? 'mt-8 pt-8 border-t border-zinc-800/50' : ''}
                  variants={fadeUp}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="flex items-start gap-4">
                    <span className="text-brand-orange/40 font-mono text-[11px] mt-1.5 shrink-0 tracking-widest select-none">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {i < 2 ? (
                      <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                        {text}
                      </p>
                    ) : (
                      /* Last paragraph — philosophy, slightly elevated treatment */
                      <div className="flex-1">
                        <div className="border-r-2 border-brand-orange/30 pr-4">
                          <p className="text-zinc-300 text-base md:text-lg leading-relaxed italic">
                            {text}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}
