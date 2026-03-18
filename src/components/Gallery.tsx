import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// ADD MORE IMAGES HERE — just extend this array
const BASE = import.meta.env.BASE_URL
const images = [
  { src: `${BASE}images/hero.jpeg`,      label: 'פתיחת ערב' },
  { src: `${BASE}images/step-1.jpeg`,    label: 'קבלת אורחים' },
  { src: `${BASE}images/step-2.jpeg`,    label: 'כוסית פתיחה' },
  { src: `${BASE}images/step-3.jpeg`,    label: 'מנות פתיחה' },
  { src: `${BASE}images/step-4.jpeg`,    label: 'המטבח הפתוח' },
  { src: `${BASE}images/step-5.jpeg`,    label: 'עיקריות' },
  { src: `${BASE}images/step-6.jpeg`,    label: 'קינוח' },
  { src: `${BASE}images/MEET-MENU.jpeg`, label: 'תפריט בשרי' },
  { src: `${BASE}images/FISH-MENU.jpeg`, label: 'תפריט דגים' },
  { src: `${BASE}images/MILK-MENU.jpeg`, label: 'תפריט חלבי' },
]

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowLeft')  setActive(i => i !== null && i > 0 ? i - 1 : i)
      if (e.key === 'ArrowRight') setActive(i => i !== null && i < images.length - 1 ? i + 1 : i)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  useEffect(() => {
    document.body.style.overflow = active !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [active])

  return (
    <section id="gallery" className="py-14 bg-zinc-950 relative" dir="rtl">

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" style={{ overflow: 'hidden' }}>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-brand-orange/3 blur-[130px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6">

        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-px bg-brand-orange" />
              <span className="text-brand-orange text-xs tracking-[0.3em] uppercase font-medium">גלריה</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-zinc-100">רגעים מהמטבח</h2>
          </div>
          <span className="font-serif text-7xl md:text-8xl text-zinc-800/35 leading-none select-none hidden md:block">
            {String(images.length).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Creative Mosaic */}
        <motion.div
          id="gallery-mosaic"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {images.map((img, i) => (
            <div
              key={i}
              className="gallery-cell"
              data-idx={String(i)}
              onClick={() => setActive(i)}
            >
              <img src={img.src} alt={img.label} draggable={false} />
              <div className="overlay" />
              <div className="label-wrap">
                <span className="line" />
                <span className="label-text">{img.label}</span>
              </div>
              <div className="cell-num">{String(i + 1).padStart(2, '0')}</div>
            </div>
          ))}
        </motion.div>

        <style>{`
          /* ─── Shared base ─── */
          #gallery-mosaic {
            display: grid;
            overflow: visible;
          }

          .gallery-cell {
            position: relative;
            overflow: hidden;
            cursor: pointer;
            border-radius: 4px;
            transition: transform 0.45s cubic-bezier(0.22,1,0.36,1),
                        box-shadow 0.45s ease;
          }
          .gallery-cell img {
            width: 100%; height: 100%;
            object-fit: cover; object-position: center;
            display: block;
            transition: transform 0.7s cubic-bezier(0.22,1,0.36,1);
            pointer-events: none;
          }
          .gallery-cell:hover img { transform: scale(1.08); }

          .gallery-cell .overlay {
            position: absolute; inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
            transition: opacity 0.4s ease;
          }
          .gallery-cell:hover .overlay { opacity: 0.75; }

          .gallery-cell .label-wrap {
            position: absolute; bottom: 0; left: 0; right: 0;
            padding: 12px 14px;
            display: flex; align-items: center; gap: 8px;
            transform: translateY(8px); opacity: 0;
            transition: transform 0.4s cubic-bezier(0.22,1,0.36,1), opacity 0.4s ease;
          }
          .gallery-cell:hover .label-wrap { transform: translateY(0); opacity: 1; }
          .gallery-cell .line { width: 16px; height: 1px; background: #c84b11; flex-shrink: 0; }
          .gallery-cell .label-text {
            color: rgba(255,255,255,0.85);
            font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase;
          }

          .gallery-cell .cell-num {
            position: absolute; top: 10px; right: 12px;
            font-family: 'Playfair Display', serif;
            font-size: 38px; line-height: 1;
            color: rgba(255,255,255,0.05);
            pointer-events: none; user-select: none;
            transition: color 0.4s ease;
          }
          .gallery-cell:hover .cell-num { color: rgba(255,255,255,0.1); }

          /* ─── MOBILE layout (< 768px) — creative 2-col with overlaps ─── */
          @media (max-width: 767px) {
            #gallery-mosaic {
              grid-template-columns: repeat(2, 1fr);
              grid-auto-rows: 160px;
              gap: 6px;
            }

            /* Grid positions */
            .gallery-cell[data-idx="0"] { grid-column: 1 / 3; grid-row: 1 / 3; }
            .gallery-cell[data-idx="1"] { grid-column: 1 / 2; grid-row: 3 / 4; }
            .gallery-cell[data-idx="2"] { grid-column: 2 / 3; grid-row: 3 / 4; }
            .gallery-cell[data-idx="3"] { grid-column: 1 / 3; grid-row: 4 / 5; }
            .gallery-cell[data-idx="4"] { grid-column: 1 / 2; grid-row: 5 / 6; }
            .gallery-cell[data-idx="5"] { grid-column: 2 / 3; grid-row: 5 / 7; }
            .gallery-cell[data-idx="6"] { grid-column: 1 / 2; grid-row: 6 / 7; }
            .gallery-cell[data-idx="7"] { grid-column: 1 / 3; grid-row: 7 / 8; }
            .gallery-cell[data-idx="8"] { grid-column: 1 / 2; grid-row: 8 / 9; }
            .gallery-cell[data-idx="9"] { grid-column: 2 / 3; grid-row: 8 / 9; }

            /* Overlaps + rotations */
            .gallery-cell[data-idx="1"] {
              transform: rotate(1.5deg) translateY(-14px);
              z-index: 3;
              box-shadow: -4px 8px 22px rgba(0,0,0,0.7);
            }
            .gallery-cell[data-idx="3"] {
              transform: rotate(-0.7deg) translateY(-12px);
              z-index: 2;
              box-shadow: 0 -3px 18px rgba(0,0,0,0.5);
            }
            .gallery-cell[data-idx="4"] {
              transform: rotate(1.8deg) translateY(-16px);
              z-index: 3;
              box-shadow: 5px 8px 24px rgba(0,0,0,0.65);
            }
            .gallery-cell[data-idx="6"] {
              transform: rotate(-1.1deg) translateY(-10px);
              z-index: 2;
              box-shadow: -3px 6px 18px rgba(0,0,0,0.5);
            }
            .gallery-cell[data-idx="7"] {
              transform: rotate(-0.6deg) translateY(-18px);
              z-index: 3;
              box-shadow: 0 -3px 22px rgba(0,0,0,0.55);
            }
            .gallery-cell[data-idx="9"] {
              transform: rotate(1.3deg);
              z-index: 1;
              box-shadow: -3px 5px 16px rgba(0,0,0,0.4);
            }

            /* Photo-frame border on a few */
            .gallery-cell[data-idx="1"],
            .gallery-cell[data-idx="4"],
            .gallery-cell[data-idx="7"] {
              border: 2px solid rgba(255,255,255,0.07);
            }

            /* Tap: pop forward, unrotate */
            .gallery-cell:active {
              transform: scale(1.03) rotate(0deg) translateY(0) !important;
              z-index: 20 !important;
            }
          }

          /* ─── DESKTOP layout (≥ 768px) — 4-col creative mosaic ─── */
          @media (min-width: 768px) {
            #gallery-mosaic {
              grid-template-columns: repeat(4, 1fr);
              grid-auto-rows: 230px;
              gap: 8px;
            }

            /* Grid positions */
            .gallery-cell[data-idx="0"] { grid-column: 1 / 3; grid-row: 1 / 3; }
            .gallery-cell[data-idx="1"] { grid-column: 3 / 4; grid-row: 1 / 2; }
            .gallery-cell[data-idx="2"] { grid-column: 4 / 5; grid-row: 1 / 2; }
            .gallery-cell[data-idx="3"] { grid-column: 3 / 5; grid-row: 2 / 3; }
            .gallery-cell[data-idx="4"] { grid-column: 1 / 2; grid-row: 3 / 4; }
            .gallery-cell[data-idx="5"] { grid-column: 2 / 4; grid-row: 3 / 4; }
            .gallery-cell[data-idx="6"] { grid-column: 4 / 5; grid-row: 3 / 4; }
            .gallery-cell[data-idx="7"] { grid-column: 1 / 3; grid-row: 4 / 5; }
            .gallery-cell[data-idx="8"] { grid-column: 3 / 4; grid-row: 4 / 5; }
            .gallery-cell[data-idx="9"] { grid-column: 4 / 5; grid-row: 4 / 5; }

            /* Overlaps + rotations */
            .gallery-cell[data-idx="1"] {
              transform: rotate(1.8deg) translateY(-22px);
              z-index: 3;
              box-shadow: -8px 12px 40px rgba(0,0,0,0.7);
            }
            .gallery-cell[data-idx="3"] {
              transform: rotate(-0.8deg) translateY(-18px);
              z-index: 2;
              box-shadow: 0 -6px 30px rgba(0,0,0,0.5);
            }
            .gallery-cell[data-idx="4"] {
              transform: rotate(2.2deg) translateY(-30px);
              z-index: 4;
              box-shadow: 8px 10px 36px rgba(0,0,0,0.65);
            }
            .gallery-cell[data-idx="6"] {
              transform: rotate(-1.5deg) translateY(-14px);
              z-index: 2;
              box-shadow: -6px 8px 28px rgba(0,0,0,0.5);
            }
            .gallery-cell[data-idx="7"] {
              transform: rotate(-0.6deg) translateY(-24px);
              z-index: 3;
              box-shadow: 0 -4px 32px rgba(0,0,0,0.55);
            }
            .gallery-cell[data-idx="9"] {
              transform: rotate(1.4deg);
              z-index: 1;
              box-shadow: -5px 6px 24px rgba(0,0,0,0.4);
            }

            /* Photo-frame border on a few */
            .gallery-cell[data-idx="1"],
            .gallery-cell[data-idx="4"],
            .gallery-cell[data-idx="7"] {
              border: 2px solid rgba(255,255,255,0.07);
            }

            /* Hover: pop forward, unrotate */
            .gallery-cell:hover {
              transform: scale(1.04) rotate(0deg) translateY(0) !important;
              z-index: 20 !important;
              box-shadow: 0 24px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(200,75,17,0.2) !important;
            }
          }
        `}</style>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {active !== null && (
          <>
            <motion.div
              key="lb-bg"
              className="fixed inset-0 z-50 bg-black/98 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActive(null)}
            />
            <motion.div
              key="lb-panel"
              className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 pointer-events-none"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35 }}
            >
              <div className="pointer-events-auto w-full max-w-4xl flex flex-col items-center">
                {/* Top bar */}
                <div className="w-full flex items-center justify-between mb-4 px-1">
                  <span className="font-serif text-zinc-600 text-sm tracking-widest">
                    — {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')} —
                  </span>
                  <span className="text-zinc-500 text-xs tracking-[0.3em] uppercase">{images[active].label}</span>
                  <button
                    onClick={() => setActive(null)}
                    className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
                  ><X size={14} /></button>
                </div>

                {/* Image */}
                <div className="w-full relative" style={{ maxHeight: '75vh' }}>
                  <img
                    src={images[active].src}
                    alt={images[active].label}
                    className="w-full object-contain"
                    style={{ maxHeight: '75vh' }}
                  />
                  {active > 0 && (
                    <button
                      onClick={() => setActive(a => a !== null ? a - 1 : a)}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all duration-200 hidden md:flex"
                    ><ChevronRight size={18} /></button>
                  )}
                  {active < images.length - 1 && (
                    <button
                      onClick={() => setActive(a => a !== null ? a + 1 : a)}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-10 h-10 rounded-full border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm flex items-center justify-center text-zinc-400 hover:text-zinc-100 hover:border-zinc-500 transition-all duration-200 hidden md:flex"
                    ><ChevronLeft size={18} /></button>
                  )}
                </div>

                {/* Mobile nav */}
                <div className="flex gap-4 mt-5 md:hidden">
                  <button disabled={active === 0}
                    onClick={() => setActive(a => a !== null ? a - 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronRight size={18} /></button>
                  <button disabled={active === images.length - 1}
                    onClick={() => setActive(a => a !== null ? a + 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronLeft size={18} /></button>
                </div>

                {/* Dot strip */}
                <div className="flex gap-1.5 mt-5">
                  {images.map((_, i) => (
                    <button key={i} onClick={() => setActive(i)}
                      className={`rounded-full transition-all duration-300 ${i === active ? 'w-6 h-1.5 bg-brand-orange' : 'w-1.5 h-1.5 bg-zinc-700 hover:bg-zinc-500'}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  )
}
