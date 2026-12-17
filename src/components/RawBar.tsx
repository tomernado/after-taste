import { motion } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const examples = [
  { title: 'דגים', text: 'כל האפשרויות פתוחות. הדגים יבחרו לפי העדפת הלקוח, בהתאם לטריות והדגה הנוכחית.' },
  { title: 'הגשות', text: 'סשימי על ההידרות, הנד רולים, מנות אישיות שמצולחתות במקום באמבטיות קרח' },
  { title: 'רטבים', text: "לצ'ה דה טיגרה, פונזו הדרים, ויניגרט יוזו, שמן צ'ילי ועוד מבחר רחב" },
  { title: 'תוספות', text: 'פינגר ליים, טוביקו, טרטר תפוח ירוק ועוד מבחר רחב' },
]

export default function RawBar() {
  return (
    <section id="rawbar" className="py-16 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="grid md:grid-cols-2 gap-8 md:gap-12 items-center rounded-2xl border border-zinc-800/60 bg-[#080a0c] overflow-hidden"
        >
          <div className="h-72 md:h-full min-h-[320px] relative">
            <img
              src={`${BASE}images/fish/IMG_4773.PNG`}
              alt="Raw Bar"
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-6 md:p-10">
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-px bg-brand-olive" />
              <span className="text-brand-olive text-sm tracking-[0.2em] uppercase font-medium">אירוע בפני עצמו</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 mb-4">Raw Bar</h2>
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              עמדת דגים נאים שמוכנה מראש. אנחנו מגיעים איתה ועושים לכם הכל, איפה שתרצו.
              אפשר להזמין אותה כאירוע שלם, או כתוספת לאחד התפריטים.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {examples.map((e) => (
                <div key={e.title} className="border-r-2 border-brand-olive/50 pr-3">
                  <p className="text-zinc-100 font-semibold mb-1">{e.title}</p>
                  <p className="text-zinc-400 text-sm leading-relaxed">{e.text}</p>
                </div>
              ))}
            </div>
            <p className="text-zinc-400 text-sm mb-6">
              אלה רק דוגמאות. הדגים, הרטבים והתוספות נבחרים יחד איתכם.
            </p>
            <a
              href="#booking"
              className="inline-block bg-brand-olive text-zinc-950 font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition"
            >
              לתיאום Raw Bar
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
