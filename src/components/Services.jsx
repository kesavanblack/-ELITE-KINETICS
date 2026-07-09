import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import TiltCard from './TiltCard'

const services = [
  { emoji: '🏠', title: 'Home Personal Training', desc: 'Expert coaching in the comfort of your home — no gym needed.' },
  { emoji: '🏢', title: 'Apartment Gym Training', desc: 'Make the most of your residential gym with professional guidance.' },
  { emoji: '💪', title: 'Commercial Gym Training', desc: 'Structured programs at any commercial gym in Coimbatore.' },
  { emoji: '🌐', title: 'Online Coaching', desc: 'Full coaching support from anywhere in India via app & video.' },
  { emoji: '🔥', title: 'Fat Loss Programs', desc: 'Science-backed fat loss protocols with nutrition & cardio plans.' },
  { emoji: '💥', title: 'Muscle Building', desc: 'Progressive overload hypertrophy programs for maximum gains.' },
  { emoji: '🏋', title: 'Strength & Conditioning', desc: 'Build raw strength and athletic power with expert programming.' },
  { emoji: '🏃', title: 'Sports Performance', desc: 'Sport-specific conditioning for athletes of all levels.' },
  { emoji: '👩', title: "Women's Fitness", desc: 'Tailored programs that respect female physiology and goals.' },
  { emoji: '👴', title: 'Senior Fitness', desc: 'Safe, effective programs for active aging and mobility.' },
  { emoji: '🏢', title: 'Corporate Wellness', desc: 'Group wellness programs and workshops for your team.' },
]

// 3D reveal variants for each card
const cardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: 25, scale: 0.92 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      delay: i * 0.06,
      ease: [0.23, 1, 0.32, 1],
    },
  }),
}

export default function Services() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="section-padding bg-[#F8F9FA]" style={{ perspective: '1200px' }}>
      <div className="container-max mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            What We Offer
          </span>
          <h2 className="section-title mb-4">
            OUR <span className="gradient-text-blue">SERVICES</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            Comprehensive fitness solutions tailored to your lifestyle, goals, and location.
          </p>
        </motion.div>

        {/* 3D Cards grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          style={{ perspective: '1000px' }}
        >
          {services.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <TiltCard intensity={8} scale={1.05} className="h-full">
                <div className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-full cursor-pointer">
                  {/* Emoji icon */}
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00B4FF]/10 to-[#00B4FF]/5 flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {s.emoji}
                  </div>
                  {/* Blue accent bar */}
                  <div className="w-8 h-0.5 bg-[#00B4FF] rounded-full mb-3 group-hover:w-12 transition-all duration-300" />
                  <h3 className="font-heading text-xl text-[#0F0F0F] mb-2 tracking-wide group-hover:text-[#00B4FF] transition-colors">
                    {s.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center mt-12"
        >
          <a href="#free-trial" className="btn-primary text-base px-10 py-4">
            Get Started Today
          </a>
        </motion.div>
      </div>
    </section>
  )
}
