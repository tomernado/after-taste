import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { categories, getAllImages, type GalleryImage } from '../data/galleryData'

const ALL_TAB = { id: 'all', label: 'הכל' }
const tabs = [ALL_TAB, ...categories.map(c => ({ id: c.id, label: c.label }))]

function VideoCell({ src, featured }: { src: string; featured?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.muted = true
          v.play().catch(() => {})
        } else {
          v.pause()
        }
      },
      { threshold: 0.3 }
    )
    obs.observe(v)
    return () => obs.disconnect()
  }, [src])

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      className="w-full h-full object-cover"
      style={{ pointerEvents: 'none', display: 'block', ...(featured ? { objectFit: 'cover' } : {}) }}
    />
  )
}

function MediaCell({ item, featured }: { item: GalleryImage; featured?: boolean }) {
  if (item.type === 'video') {
    return <VideoCell src={item.src} featured={featured} />
  }
  return <img src={item.src} alt={item.label} draggable={false} loading="lazy" />
}

function LightboxMedia({ item }: { item: GalleryImage }) {
  if (item.type === 'video') {
    return (
      <video
        src={item.src}
        controls
        autoPlay
        playsInline
        className="w-full object-contain"
        style={{ maxHeight: '75vh' }}
      />
    )
  }
  return (
    <img
      src={item.src}
      alt={item.label}
      className="w-full object-contain"
      style={{ maxHeight: '75vh' }}
    />
  )
}

export default function Gallery() {
  const [activeTab, setActiveTab] = useState('all')
  const [active, setActive] = useState<number | null>(null)

  const images: GalleryImage[] =
    activeTab === 'all'
      ? getAllImages()
      : (categories.find(c => c.id === activeTab)?.images ?? [])

  useEffect(() => { setActive(null) }, [activeTab])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowLeft')  setActive(i => i !== null && i > 0 ? i - 1 : i)
      if (e.key === 'ArrowRight') setActive(i => i !== null && i < images.length - 1 ? i + 1 : i)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, images.length])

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
          className="flex items-end justify-between mb-8"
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
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          className="flex gap-6 mb-10 border-b border-zinc-800"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-sm tracking-[0.15em] transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'text-zinc-100'
                  : 'text-zinc-500 hover:text-zinc-300'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 right-0 h-px bg-brand-orange"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            id="gallery-mosaic"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {images.map((img, i) => (
              <div
                key={`${activeTab}-${i}`}
                className={`gallery-cell ${i === 0 ? 'gallery-cell--featured' : ''}`}
                onClick={() => setActive(i)}
              >
                <MediaCell item={img} featured={i === 0} />
                <div className="overlay" />
                {img.type === 'video' && (
                  <div className="video-play-badge">
                    <Play size={14} fill="currentColor" />
                  </div>
                )}
                <div className="label-wrap">
                  <span className="line" />
                  <span className="label-text">{img.label}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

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
          .gallery-cell img,
          .gallery-cell video {
            width: 100%; height: 100%;
            object-fit: cover; object-position: center;
            display: block;
            transition: transform 0.7s cubic-bezier(0.22,1,0.36,1);
            pointer-events: none;
          }
          .gallery-cell:hover img,
          .gallery-cell:hover video { transform: scale(1.08); }

          /* Featured cell */
          .gallery-cell--featured {
            background: #111;
          }
          .gallery-cell--featured img,
          .gallery-cell--featured video {
            object-fit: cover;
            object-position: center;
          }
          .gallery-cell--featured:hover img,
          .gallery-cell--featured:hover video { transform: scale(1.04); }

          .gallery-cell .overlay {
            position: absolute; inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 50%, transparent 100%);
            transition: opacity 0.4s ease;
          }
          .gallery-cell:hover .overlay { opacity: 0.75; }

          /* Video play badge */
          .video-play-badge {
            position: absolute; top: 10px; left: 10px;
            width: 28px; height: 28px;
            background: rgba(200,75,17,0.85);
            border-radius: 50%;
            display: flex; align-items: center; justify-content: center;
            color: #fff;
            backdrop-filter: blur(4px);
            z-index: 2;
          }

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

          /* ─── MOBILE layout (< 768px) ─── */
          @media (max-width: 767px) {
            #gallery-mosaic {
              grid-template-columns: repeat(2, 1fr);
              grid-auto-rows: 155px;
              gap: 4px;
              grid-auto-flow: dense;
            }
            .gallery-cell--featured {
              grid-column: 1 / 3;
              grid-row: span 2;
            }
            .gallery-cell:nth-child(4n+2) { grid-row: span 2; }
            .gallery-cell:nth-child(4n+4) { grid-column: span 2; }

            .gallery-cell:nth-child(3)  { transform: rotate(1.2deg) translateY(-8px);  z-index: 2; box-shadow: -4px 8px 20px rgba(0,0,0,0.6); }
            .gallery-cell:nth-child(5)  { transform: rotate(-1deg)  translateY(-6px);  z-index: 2; box-shadow:  4px 6px 18px rgba(0,0,0,0.5); }
            .gallery-cell:nth-child(7)  { transform: rotate(0.8deg) translateY(-10px); z-index: 3; box-shadow: -3px 8px 22px rgba(0,0,0,0.65); }
            .gallery-cell:nth-child(9)  { transform: rotate(-1.3deg) translateY(-7px); z-index: 2; box-shadow:  3px 5px 16px rgba(0,0,0,0.4); }
            .gallery-cell:nth-child(11) { transform: rotate(1deg)   translateY(-9px);  z-index: 2; box-shadow: -4px 7px 20px rgba(0,0,0,0.55); }

            .gallery-cell:nth-child(3),
            .gallery-cell:nth-child(7) {
              border: 2px solid rgba(255,255,255,0.06);
            }

            .gallery-cell:active {
              transform: scale(1.03) rotate(0deg) translateY(0) !important;
              z-index: 20 !important;
            }
          }

          /* ─── DESKTOP layout (≥ 768px) ─── */
          @media (min-width: 768px) {
            #gallery-mosaic {
              grid-template-columns: repeat(4, 1fr);
              grid-auto-rows: 220px;
              gap: 6px;
              grid-auto-flow: dense;
            }
            .gallery-cell--featured {
              grid-column: span 2;
              grid-row: span 2;
            }
            .gallery-cell:nth-child(6n+2) { grid-row: span 2; }
            .gallery-cell:nth-child(6n+4) { grid-column: span 2; }
            .gallery-cell:nth-child(6n+6) { grid-row: span 2; }

            .gallery-cell:nth-child(2)  { transform: rotate(1.6deg)  translateY(-18px); z-index: 3; box-shadow: -7px 12px 36px rgba(0,0,0,0.7); }
            .gallery-cell:nth-child(3)  { transform: rotate(-0.9deg) translateY(-12px); z-index: 2; box-shadow:  5px 8px 28px rgba(0,0,0,0.5); }
            .gallery-cell:nth-child(5)  { transform: rotate(2deg)    translateY(-24px); z-index: 4; box-shadow:  8px 10px 32px rgba(0,0,0,0.65); }
            .gallery-cell:nth-child(7)  { transform: rotate(-1.2deg) translateY(-14px); z-index: 2; box-shadow: -5px 7px 26px rgba(0,0,0,0.5); }
            .gallery-cell:nth-child(9)  { transform: rotate(1.4deg)  translateY(-20px); z-index: 3; box-shadow:  6px 9px 30px rgba(0,0,0,0.6); }
            .gallery-cell:nth-child(11) { transform: rotate(-0.7deg) translateY(-10px); z-index: 2; box-shadow: -4px 6px 22px rgba(0,0,0,0.45); }
            .gallery-cell:nth-child(13) { transform: rotate(1.8deg)  translateY(-16px); z-index: 3; box-shadow:  7px 11px 34px rgba(0,0,0,0.65); }

            .gallery-cell:nth-child(2),
            .gallery-cell:nth-child(5),
            .gallery-cell:nth-child(9) {
              border: 2px solid rgba(255,255,255,0.07);
            }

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
              className="fixed inset-0 z-50 bg-black/98 backdrop-blur-sm cursor-pointer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setActive(null)}
              onPointerDown={() => setActive(null)}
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
                {/* Top bar — desktop only */}
                <div className="w-full hidden md:flex items-center justify-between mb-4 px-1">
                  <span className="font-serif text-zinc-600 text-sm tracking-widest">
                    — {String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')} —
                  </span>
                  <span className="text-zinc-500 text-xs tracking-[0.3em] uppercase">{images[active].label}</span>
                  <button
                    onClick={() => setActive(null)}
                    className="w-8 h-8 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-200 hover:border-zinc-600 transition-colors"
                  ><X size={14} /></button>
                </div>

                {/* Media */}
                <div className="w-full relative" style={{ maxHeight: '75vh' }}>
                  <LightboxMedia item={images[active]} />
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

                {/* Mobile nav + close button */}
                <div className="flex gap-4 mt-5 md:hidden items-center">
                  <button disabled={active === 0}
                    onClick={() => setActive(a => a !== null ? a - 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronRight size={18} /></button>
                  <button
                    onClick={() => setActive(null)}
                    className="w-12 h-12 rounded-full border border-zinc-600 bg-zinc-800 flex items-center justify-center text-zinc-200"
                  ><X size={18} /></button>
                  <button disabled={active === images.length - 1}
                    onClick={() => setActive(a => a !== null ? a + 1 : a)}
                    className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 disabled:opacity-30"
                  ><ChevronLeft size={18} /></button>
                </div>

                {/* Dot strip */}
                <div className="flex gap-1.5 mt-5 flex-wrap justify-center">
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
