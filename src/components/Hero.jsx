import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { ChevronDown } from 'lucide-react'

const WHATSAPP = 'https://wa.me/919688654717'

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ── VIDEO BACKGROUND ── */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={`${import.meta.env.BASE_URL}video/video.mp4`}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(15,15,15,0.82) 0%, rgba(15,15,15,0.65) 55%, rgba(0,180,255,0.18) 100%)',
        }}
      />

      {/* Animated glow orbs (on top of video) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00B4FF]/15 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#00B4FF]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-[#F5C542]/8 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: '2s' }}
        />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,180,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,180,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 container-max mx-auto px-4 md:px-8 lg:px-16 pt-24 pb-16 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#00B4FF]/10 border border-[#00B4FF]/30 text-[#00B4FF] font-body text-xs font-semibold px-5 py-2 rounded-full mb-8 tracking-widest uppercase"
        >
          <span className="w-2 h-2 bg-[#00B4FF] rounded-full animate-pulse" />
          Coimbatore &amp; Online Across India
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide mb-6"
        >
          YOUR GOAL.
          <br />
          <span className="text-[#00B4FF]">YOUR LOCATION.</span>
          <br />
          <span className="text-[#F5C542]">OUR COACHING.</span>
        </motion.h1>

        {/* Sub headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Professional Personal Training in Coimbatore &amp; Online Fitness Coaching
          Across India. Transform your body with customized training, nutrition
          guidance, and expert support.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="#free-trial"
            className="btn-primary text-base px-10 py-4 text-lg shadow-2xl shadow-blue-500/30"
          >
            Book Free Consultation
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="btn-whatsapp text-base px-10 py-4 text-lg"
          >
            <FaWhatsapp size={20} />
            WhatsApp Now
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { num: '500+', label: 'Training Sessions' },
            { num: '100%', label: 'Certified Coach' },
            { num: 'Home &', label: 'Online Coaching' },
            { num: '24/7', label: 'Support Available' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-3xl md:text-4xl text-[#00B4FF]">{s.num}</div>
              <div className="font-body text-xs text-gray-400 mt-1">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#trust-bar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-[#00B4FF] transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={32} />
      </motion.a>
    </section>
  )
}
