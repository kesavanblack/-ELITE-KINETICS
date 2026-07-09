import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Target, CheckCircle, Dumbbell } from 'lucide-react'

const features = [
  { icon: Target, text: 'Goal-oriented training programs' },
  { icon: CheckCircle, text: 'Science-backed fitness methodology' },
  { icon: Dumbbell, text: 'Flexible training at any location' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container-max mx-auto" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image block */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main image card */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <div
                className="w-full h-[500px] relative flex items-end justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, #0F0F0F 0%, #1a1a2e 40%, #00B4FF20 100%)',
                }}
              >
                {/* Accent glow behind trainer */}
                <div className="absolute w-64 h-64 bg-[#00B4FF]/20 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                
                {/* Trainer Image */}
                <img
                  src={`${import.meta.env.BASE_URL}trainer.png`}
                  alt="Elite Kinetics Trainer"
                  className="relative z-10 w-auto h-full max-h-[500px] object-contain object-bottom transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-2xl p-5 border border-gray-100"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-[#F5C542] flex items-center justify-center">
                  <span className="font-heading text-2xl text-[#0F0F0F]">5⭐</span>
                </div>
                <div>
                  <p className="font-heading text-2xl text-[#0F0F0F]">500+</p>
                  <p className="font-body text-xs text-gray-500">Happy Clients</p>
                </div>
              </div>
            </motion.div>

            {/* Floating experience card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -top-6 -left-6 bg-[#0F0F0F] rounded-2xl shadow-2xl p-4"
            >
              <div className="text-center">
                <p className="font-heading text-3xl text-[#00B4FF]">5+</p>
                <p className="font-body text-xs text-gray-400">Years Experience</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <span className="gold-bar block mb-4" />
              <p className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3">
                About Elite Kinetics
              </p>
              <h2 className="section-title mb-6">
                PREMIUM FITNESS
                <br />
                <span className="gradient-text-blue">COACHING</span>
                <br />
                DESIGNED FOR YOU
              </h2>
            </div>

            <p className="font-body text-gray-600 leading-relaxed text-base">
              Elite Kinetics delivers personalized fitness coaching designed around your
              lifestyle. Whether you prefer training at <strong>home</strong>, in your{' '}
              <strong>apartment gym</strong>, a <strong>commercial gym</strong>,{' '}
              <strong>outdoors</strong>, or <strong>online</strong> — our programs help you
              achieve sustainable results through expert guidance, accountability, and
              continuous progress tracking.
            </p>

            <p className="font-body text-gray-600 leading-relaxed text-base">
              We believe fitness is not a one-size-fits-all journey. Every program is
              built specifically for your body type, fitness level, schedule, and
              long-term goals — ensuring you see real, lasting results.
            </p>

            {/* Feature list */}
            <div className="space-y-3 pt-2">
              {features.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#00B4FF]/10 flex items-center justify-center flex-shrink-0">
                    <f.icon size={18} className="text-[#00B4FF]" />
                  </div>
                  <span className="font-body text-gray-700 font-medium">{f.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#free-trial" className="btn-primary">
                Start Your Journey
              </a>
              <a href="#services" className="btn-outline">
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
