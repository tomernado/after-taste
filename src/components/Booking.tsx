import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Send, Calendar, Phone, User, MessageSquare, AlertCircle, UserCheck } from 'lucide-react'
import type { BookingPreset } from '../App'

interface FormState {
  name: string
  phone: string
  date: string
  eventType: string
  guestRange: string
  menuType: string
  level: string
  waiter: boolean
  allergies: string
  notes: string
}

const eventTypes = ['ארוחה פרטית', 'ערב בבית', 'אירוע משפחתי', 'אירוע עסקי', 'יום הולדת / חגיגה', 'אחר']

const guestRanges = ['2–6', '6–12', '12–25', '25–50', '50+']

const menuTypes: { key: string; label: string; icon: string }[] = [
  { key: 'בשרי', label: 'בשרי', icon: '🥩' },
  { key: 'דגים', label: 'דגים', icon: '🐟' },
  { key: 'חלבי', label: 'חלבי', icon: '🧀' },
]

const levels: { key: string; label: string; desc: string }[] = [
  { key: 'קלאסי', label: 'קלאסי', desc: '5–6 מנות' },
  { key: 'פרימיום', label: 'פרימיום', desc: '7–8 מנות' },
]

interface Props {
  preset: BookingPreset | null
}

export default function Booking({ preset }: Props) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    date: '',
    eventType: '',
    guestRange: '',
    menuType: '',
    level: '',
    waiter: false,
    allergies: '',
    notes: '',
  })

  useEffect(() => {
    if (preset) setForm(p => ({ ...p, menuType: preset.menuType, level: preset.level }))
  }, [preset])

  const set = (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm(prev => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const msg =
      `שלום בן! 🍽️\n` +
      `הזמנה חדשה דרך האתר:\n` +
      `━━━━━━━━━━━━━\n` +
      `שם: ${form.name}\n` +
      `טלפון: ${form.phone}\n` +
      `תאריך: ${form.date}\n` +
      `סוג אירוע: ${form.eventType}\n` +
      `מספר אורחים: ${form.guestRange}\n` +
      `סוג תפריט: ${form.menuType}\n` +
      `רמת האירוח: ${form.level}\n` +
      `מלצר: ${form.waiter ? 'כן ✓' : 'לא'}\n` +
      (form.allergies ? `אלרגיות: ${form.allergies}\n` : '') +
      (form.notes ? `הערות: ${form.notes}\n` : '') +
      `━━━━━━━━━━━━━`
    window.open(`https://wa.me/972502313602?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const labelClass = 'flex items-center gap-2 text-zinc-400 text-xs font-medium mb-2.5 tracking-wide uppercase'
  const sectionClass = 'space-y-5'

  return (
    <section id="booking" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-orange/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-2xl mx-auto px-4 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-brand-orange" />
            <span className="text-brand-orange text-sm tracking-[0.2em] uppercase font-medium">יצירת קשר</span>
            <span className="w-8 h-px bg-brand-orange" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">הזמנת אירוע</h2>
          <p className="text-zinc-400 text-lg leading-relaxed">
            מלא את הפרטים ואחזור אליך תוך 24 שעות לתיאום האירוע המושלם
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-10 backdrop-blur-sm"
        >
          <form onSubmit={handleSubmit} className={sectionClass}>

            {/* ── שם + טלפון ── */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}><User size={12} />שם מלא</label>
                <input type="text" value={form.name} onChange={set('name')}
                  placeholder="ישראל ישראלי" required className="input-field" />
              </div>
              <div>
                <label className={labelClass}><Phone size={12} />טלפון</label>
                <input type="tel" value={form.phone} onChange={set('phone')}
                  placeholder="050-0000000" required className="input-field" dir="ltr" />
              </div>
            </div>

            {/* ── תאריך + סוג אירוע ── */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}><Calendar size={12} />תאריך האירוע</label>
                <input type="date" value={form.date} onChange={set('date')}
                  required className="input-field" style={{ colorScheme: 'dark' }} />
              </div>
              <div>
                <label className={labelClass}>סוג האירוע</label>
                <select value={form.eventType} onChange={set('eventType')}
                  required className="input-field appearance-none">
                  <option value="" disabled>בחר סוג אירוע...</option>
                  {eventTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            {/* ── מספר אורחים ── */}
            <div>
              <label className={labelClass}>מספר אורחים</label>
              <div className="grid grid-cols-5 gap-2">
                {guestRanges.map(r => (
                  <button
                    key={r} type="button"
                    onClick={() => setForm(p => ({ ...p, guestRange: r }))}
                    className={`py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
                      form.guestRange === r
                        ? 'bg-brand-orange/20 border-brand-orange text-brand-ember'
                        : 'bg-zinc-950 border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* ── סוג תפריט ── */}
            <div>
              <label className={labelClass}>סוג מסלול</label>
              <div className="grid grid-cols-3 gap-3">
                {menuTypes.map(m => (
                  <button
                    key={m.key} type="button"
                    onClick={() => setForm(p => ({ ...p, menuType: m.key }))}
                    className={`flex flex-col items-center gap-1.5 py-4 rounded-xl border transition-all duration-200 ${
                      form.menuType === m.key
                        ? 'bg-brand-orange/15 border-brand-orange text-zinc-100'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                    }`}
                  >
                    <span className="text-2xl">{m.icon}</span>
                    <span className="text-sm font-medium">{m.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── רמת האירוח ── */}
            <div>
              <label className={labelClass}>רמת האירוח</label>
              <div className="grid grid-cols-2 gap-3">
                {levels.map(l => (
                  <button
                    key={l.key} type="button"
                    onClick={() => setForm(p => ({ ...p, level: l.key }))}
                    className={`flex flex-col items-center gap-1 py-4 rounded-xl border transition-all duration-200 ${
                      form.level === l.key
                        ? 'bg-brand-orange/15 border-brand-orange text-zinc-100'
                        : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                    }`}
                  >
                    <span className="text-sm font-semibold">{l.label}</span>
                    <span className="text-xs text-zinc-500">{l.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* ── מלצר ── */}
            <div>
              <label className={labelClass}><UserCheck size={12} />תוספות שירות</label>
              <button
                type="button"
                onClick={() => setForm(p => ({ ...p, waiter: !p.waiter }))}
                className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl border transition-all duration-200 ${
                  form.waiter
                    ? 'bg-brand-orange/15 border-brand-orange'
                    : 'bg-zinc-950 border-zinc-800 hover:border-zinc-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🍷</span>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${form.waiter ? 'text-zinc-100' : 'text-zinc-300'}`}>
                      הוספת מלצר לאירוע
                    </p>
                    <p className="text-xs text-zinc-500">שירות שולחן מקצועי לאורך הערב</p>
                  </div>
                </div>
                <div className={`w-10 h-6 rounded-full transition-all duration-300 relative ${
                  form.waiter ? 'bg-brand-orange' : 'bg-zinc-700'
                }`}>
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all duration-300 ${
                    form.waiter ? 'right-1' : 'left-1'
                  }`} />
                </div>
              </button>
            </div>

            {/* ── אלרגיות ── */}
            <div>
              <label className={labelClass}><AlertCircle size={12} />אלרגיות / רגישויות</label>
              <textarea value={form.allergies} onChange={set('allergies')}
                placeholder="גלוטן, בוטנים, סויה, חלב... (השאר ריק אם אין)"
                rows={2} className="input-field resize-none" />
            </div>

            {/* ── הערות ── */}
            <div>
              <label className={labelClass}><MessageSquare size={12} />הערות נוספות</label>
              <textarea value={form.notes} onChange={set('notes')}
                placeholder="בקשות מיוחדות, ציוד, סגנון האירוע..."
                rows={3} className="input-field resize-none" />
            </div>

            {/* ── Submit ── */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              className="w-full btn-primary py-4 text-base flex items-center justify-center gap-3 shadow-glow-orange mt-2"
            >
              <Send size={16} />
              שלח הזמנה בווצאפ
            </motion.button>

            <p className="text-zinc-600 text-xs text-center leading-relaxed">
              לחיצה תפתח שיחת ווצאפ עם כל הפרטים מולאו מראש ←{' '}
              <span className="text-zinc-500 font-medium" dir="ltr">+972 50-231-3602</span>
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
