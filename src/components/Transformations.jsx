import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, MessageSquare, Star, ZoomIn } from 'lucide-react'

// ── Your 3 WhatsApp review images ──
const reviewImages = [
  { src: `${import.meta.env.BASE_URL}review/img1.jpeg`, alt: 'Client Feedback 1' },
  { src: `${import.meta.env.BASE_URL}review/img2.jpeg`, alt: 'Client Feedback 2' },
  { src: `${import.meta.env.BASE_URL}review/img3.jpeg`, alt: 'Client Feedback 3' },
]

const stats = [
  { value: '500+', label: 'Training Sessions', color: '#00B4FF' },
  { value: '5.0 ⭐', label: 'Average Rating', color: '#F5C542' },
  { value: '100+', label: 'Happy Clients', color: '#00B4FF' },
]

export default function Transformations() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Lightbox state
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (index = 0) => {
    setCurrentIndex(index)
    setLightboxOpen(true)
  }

  const closeLightbox = () => setLightboxOpen(false)

  const goPrev = () =>
    setCurrentIndex((i) => (i - 1 + reviewImages.length) % reviewImages.length)

  const goNext = () =>
    setCurrentIndex((i) => (i + 1) % reviewImages.length)

  // Keyboard navigation
  const handleKey = (e) => {
    if (e.key === 'ArrowLeft') goPrev()
    if (e.key === 'ArrowRight') goNext()
    if (e.key === 'Escape') closeLightbox()
  }

  return (
    <section id="transformations" className="section-padding bg-white" ref={ref}>
      <div className="container-max mx-auto">

        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            Real Results
          </span>
          <h2 className="section-title mb-4">
            CLIENT <span className="gradient-text-gold">FEEDBACKS</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            Real people. Real commitment. Real results — shared directly from our clients.
          </p>
        </motion.div>

        {/* ── Stats row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-14"
        >
          {stats.map((s, i) => (
            <div
              key={i}
              className="text-center bg-[#F8F9FA] rounded-2xl py-6 px-4 border border-gray-100"
            >
              <p
                className="font-heading text-3xl md:text-4xl mb-1"
                style={{ color: s.color }}
              >
                {s.value}
              </p>
              <p className="font-body text-sm text-gray-500">{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* ── Main CTA card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background:
              'linear-gradient(135deg, #0F0F0F 0%, #1a1a2e 55%, #00B4FF18 100%)',
          }}
        >
          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,180,255,0.5) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,180,255,0.5) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
          {/* Glow */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#00B4FF]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#F5C542]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 p-10 md:p-14">
            {/* Left text */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-4">
                <MessageSquare className="text-[#00B4FF]" size={28} />
                <span className="font-body text-[#00B4FF] text-sm font-semibold uppercase tracking-widest">
                  WhatsApp Reviews
                </span>
              </div>
              <h3 className="font-heading text-4xl md:text-5xl text-white leading-none mb-4">
                SEE WHAT OUR
                <br />
                <span className="text-[#F5C542]">CLIENTS SAY</span>
              </h3>
              <p className="font-body text-gray-400 text-sm leading-relaxed max-w-xs">
                Click the button to browse through genuine feedback shared by our
                clients directly on WhatsApp.
              </p>
              <div className="flex items-center gap-1 mt-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-[#F5C542] fill-[#F5C542]" />
                ))}
                <span className="font-body text-xs text-gray-400 ml-2">
                  5.0 from 100+ clients
                </span>
              </div>
            </div>

            {/* Right — button + image preview thumbnails */}
            <div className="flex flex-col items-center gap-6">
              {/* Stacked thumbnail preview */}
              <div className="relative w-48 h-40 flex items-center justify-center">
                {reviewImages.map((img, i) => (
                  <div
                    key={i}
                    className="absolute w-32 h-40 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl cursor-pointer hover:z-10 transition-all duration-300 hover:scale-105"
                    style={{
                      left: `${i * 18}px`,
                      zIndex: i,
                      transform: `rotate(${(i - 1) * 4}deg)`,
                    }}
                    onClick={() => openLightbox(i)}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <ZoomIn size={24} className="text-white" />
                    </div>
                  </div>
                ))}
              </div>

              {/* Main button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => openLightbox(0)}
                className="flex items-center gap-3 bg-[#F5C542] hover:bg-[#D4A820] text-[#0F0F0F] font-body font-bold text-base px-10 py-4 rounded-2xl shadow-xl shadow-yellow-400/30 transition-colors"
              >
                <MessageSquare size={20} />
                Client Feedbacks
              </motion.button>

              <p className="font-body text-xs text-gray-500">
                {reviewImages.length} verified reviews
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── LIGHTBOX ── */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            key="lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
            onClick={closeLightbox}
            onKeyDown={handleKey}
            tabIndex={-1}
          >
            <motion.div
              key="lightbox-box"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-sm w-full"
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-4 -right-4 z-10 w-10 h-10 rounded-full bg-white text-[#0F0F0F] flex items-center justify-center shadow-xl hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              {/* Image */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  src={reviewImages[currentIndex].src}
                  alt={reviewImages[currentIndex].alt}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.25 }}
                  className="w-full rounded-3xl shadow-2xl object-contain max-h-[75vh]"
                />
              </AnimatePresence>

              {/* Counter */}
              <div className="absolute top-4 left-4 bg-black/60 text-white font-body text-xs px-3 py-1.5 rounded-full backdrop-blur-sm">
                {currentIndex + 1} / {reviewImages.length}
              </div>

              {/* Prev / Next arrows */}
              {reviewImages.length > 1 && (
                <>
                  <button
                    onClick={goPrev}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={goNext}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 w-11 h-11 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                    aria-label="Next"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}

              {/* Dot indicators */}
              <div className="flex justify-center gap-2 mt-5">
                {reviewImages.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`rounded-full transition-all duration-300 ${
                      i === currentIndex
                        ? 'bg-[#F5C542] w-6 h-2'
                        : 'bg-white/30 w-2 h-2 hover:bg-white/60'
                    }`}
                    aria-label={`Go to review ${i + 1}`}
                  />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
