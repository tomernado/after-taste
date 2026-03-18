import { useMemo } from 'react'
import { motion, type Variants } from 'framer-motion'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7 },
  }),
}

const stats = [
  { value: '7+', label: 'שנות ניסיון' },
  { value: '200+', label: 'אירועים' },
  { value: '3', label: 'תפריטים' },
]

export default function About() {
  const embers = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => {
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
  , [])

  return (
    <section
      id="about"
      className="py-14 bg-zinc-950 relative overflow-hidden"
      dir="rtl"
    >
      {/* Background — all gallery images as mosaic, heavily darkened */}
      <div className="absolute inset-0" style={{ opacity: 0.28 }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(3, 1fr)',
          width: '100%',
          height: '100%',
          gap: '3px',
        }}>
          {/* col 1-2, row 1-2 — big feature (no hero.jpeg — that's the first section) */}
          <div style={{ gridColumn: '1 / 3', gridRow: '1 / 3', overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/MEET-MENU.jpeg`} className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 3, row 1 */}
          <div style={{ overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-1.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 4, row 1 */}
          <div style={{ overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-2.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 3-4, row 2 — wide */}
          <div style={{ gridColumn: '3 / 5', overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-3.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 1, row 3 */}
          <div style={{ overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-4.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 2-3, row 3 — wide */}
          <div style={{ gridColumn: '2 / 4', overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-5.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
          {/* col 4, row 3 */}
          <div style={{ overflow: 'hidden' }}>
            <img src={`${import.meta.env.BASE_URL}images/step-6.jpeg`}    className="w-full h-full object-cover" alt="" />
          </div>
        </div>
      </div>
      {/* Dark overlay — slightly lighter so images peek through */}
      <div className="absolute inset-0" style={{ background: 'rgba(9,9,11,0.82)' }} />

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
              y:       { repeat: Infinity, duration: ember.duration,         delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              opacity: { repeat: Infinity, duration: ember.duration,         delay: ember.delay, ease: 'easeInOut', times: [0, 0.2,  0.75, 1] },
              x:       { repeat: Infinity, duration: ember.duration,         delay: ember.delay, ease: 'easeInOut', times: [0, 0.25, 0.7, 1] },
              scaleX:  { repeat: Infinity, duration: ember.flickerDur,       delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
              rotate:  { repeat: Infinity, duration: ember.flickerDur * 1.3, delay: ember.delay, ease: 'easeInOut', repeatType: 'mirror' },
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">

        {/* Section label */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-6"
          variants={fadeUp}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="w-12 h-px bg-gradient-to-l from-brand-orange to-transparent" />
          <span className="text-brand-orange text-sm tracking-[0.3em] uppercase font-medium">
            אודות
          </span>
          <span className="w-12 h-px bg-gradient-to-r from-brand-orange to-transparent" />
        </motion.div>

        {/* Chef name */}
        <motion.h2
          className="font-serif text-5xl md:text-7xl text-zinc-100 mb-3 leading-tight"
          style={{
            textShadow: '0 0 40px rgba(251,146,60,0.15), 0 2px 8px rgba(0,0,0,0.8)',
          }}
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          בן ליברמן
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          className="text-zinc-400 tracking-widest text-sm mb-8"
          variants={fadeUp}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          שף פרטי · אירוחי בוטיק
        </motion.p>

        {/* Decorative divider */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-10"
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="w-16 h-px bg-gradient-to-l from-zinc-700 to-transparent" />
          <span className="text-brand-orange text-base leading-none">✦</span>
          <span className="w-16 h-px bg-gradient-to-r from-zinc-700 to-transparent" />
        </motion.div>

        {/* Bio */}
        <motion.div
          className="text-zinc-400 text-base md:text-lg leading-relaxed mb-14 max-w-2xl mx-auto space-y-6 text-center"
          variants={fadeUp}
          custom={4}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p>
            בן 25, עם למעלה מ־7 שנות ניסיון במטבחים מקצועיים – מסעדות שף, ביסטרואים, ברים וברי יין.
            את הדרך שלי התחלתי בגיל צעיר מאוד, מתוך אהבה לאוכל שהגיעה מהבית – מקום שבו, למרות שגרה עמוסה, תמיד בישלו בתשוקה ותמיד היה ריח של אוכל כשנכנסים בדלת.
          </p>
          <p>
            כבר מגיל 14 עבדתי בדוכנים, אירועים והופעות חיות, ותמיד מצאתי את עצמי נשאב למטבח.
            בגיל 16 ניהלתי מטבח במחנה קיץ של הצופים – הקמתי מטבח חוץ מאפס והובלתי צוות שהוציא 3 ארוחות ביום לכ־450 אנשים.
            בגיל 17 נכנסתי למסעדה הראשונה, ומשם המשכתי להתפתח – עד לתפקידי מפתח בסרוויסים, ניהול עמדות ולבסוף גם ניהול מטבח.
          </p>
          <p className="text-zinc-500 italic">
            הגישה שלי משלבת מקצועיות, רוגע ודיוק. אני מאמין שכאשר עובדים עם חומרי גלם טריים ויד מנוסה – התוצאה מדברת בעד עצמה.
            לכן אני שם דגש על תפריטים עונתיים, התאמה אישית לכל אירוע, ועבודה שמכבדת גם את חומר הגלם וגם את מי שיושב לשולחן.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="flex items-start justify-center gap-10 md:gap-20"
          variants={fadeUp}
          custom={5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span
                className="font-serif font-bold text-4xl md:text-5xl text-zinc-100"
                style={{
                  textShadow: '0 0 30px rgba(251,146,60,0.2)',
                }}
              >
                {stat.value}
              </span>
              <span className="text-zinc-500 text-xs tracking-widest uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
