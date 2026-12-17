import { motion } from 'framer-motion'

const points = [
  'אין לנו תעודת כשרות או השגחה.',
  'בתפריטים הבשריים אין מוצרי חלב.',
  'אפשר להזמין אירוע בסגנון כשר: חומרי גלם כשרים, ראשונות חלביות, עיקריות בשריות וקינוח פרווה.',
  'כשהתפריט משלב חלבי ובשרי, אנחנו מפרידים בין כלי העבודה וההגשה.',
  'כל מנה מסומנת: מכילה מוצרי חלב, בשרית או פרווה.',
]

export default function Kashrut() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      dir="rtl"
      className="max-w-2xl mx-auto mt-10 rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-6 md:p-7"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="w-6 h-px bg-brand-olive" />
        <h3 className="text-zinc-100 text-lg font-bold">כשרות</h3>
      </div>
      <ul className="space-y-2">
        {points.map((p) => (
          <li key={p} className="flex items-start gap-3 text-zinc-400 text-sm md:text-base leading-relaxed">
            <span className="text-brand-olive mt-1 text-xs">✦</span>
            <span>{p}</span>
          </li>
        ))}
      </ul>
      <p className="text-zinc-500 text-sm mt-4">יש לכם דרישה מיוחדת? ספרו לנו ונתאים את האירוע.</p>
    </motion.div>
  )
}
