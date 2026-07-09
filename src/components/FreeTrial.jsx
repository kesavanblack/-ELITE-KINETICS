import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, CheckCircle } from 'lucide-react'

const included = [
  'Free Fitness Consultation',
  'Goal Assessment',
  'Personalized Training Recommendation',
  'Flexible Training Options (Home, Gym, or Online)',
]

export default function FreeTrial() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="free-trial" className="section-padding bg-white">
      <div className="container-max mx-auto" ref={ref}>
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, #0F0F0F 0%, #1a1a2e 50%, #00B4FF15 100%)',
            }}
          />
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
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00B4FF]/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F5C542]/10 rounded-full blur-3xl" />

          {/* Content */}
          <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center p-10 md:p-16">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block font-body text-xs text-[#00B4FF] font-semibold uppercase tracking-widest bg-[#00B4FF]/10 border border-[#00B4FF]/30 px-4 py-2 rounded-full mb-6">
                Limited Free Spots Available
              </span>
              <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none tracking-wide mb-6">
                BOOK YOUR
                <br />
                <span className="text-[#00B4FF]">FREE TRIAL</span>
                <br />
                <span className="text-[#F5C542]">TODAY</span>
              </h2>
              <p className="font-body text-gray-300 text-base leading-relaxed mb-8">
                Ready to start your fitness journey? Fill out our quick registration
                form, and we'll get in touch to schedule your free consultation.
              </p>

              {/* What's included */}
              <div className="space-y-3">
                <p className="font-body text-sm text-gray-400 font-semibold uppercase tracking-widest mb-4">
                  What's Included:
                </p>
                {included.map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle size={18} className="text-[#00B4FF] flex-shrink-0" />
                    <span className="font-body text-sm text-gray-300">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right — Google Form CTA */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col items-center justify-center"
            >
              <div className="bg-[#1a1f2e] border-2 border-[#00B4FF]/40 rounded-3xl p-8 md:p-10 w-full text-center shadow-2xl">
                {/* Icon */}
                <div className="w-20 h-20 rounded-full bg-[#00B4FF]/25 border-2 border-[#00B4FF]/60 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20">
                  <span className="text-4xl">🎯</span>
                </div>

                <h3 className="font-heading text-3xl text-white mb-3">Register Now</h3>
                <p className="font-body text-sm text-gray-200 mb-8 leading-relaxed">
                  Click the button below to register through our Google Form. We'll contact
                  you within 24 hours to schedule your free consultation.
                </p>

                {/* Steps preview */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {[
                    { step: '1', label: 'Fill Form' },
                    { step: '2', label: 'We Call You' },
                    { step: '3', label: 'Start Training' },
                  ].map((s, i) => (
                    <div key={i} className="bg-white/10 rounded-xl py-4 px-2 border border-white/20">
                      <div className="w-8 h-8 rounded-full bg-[#00B4FF] text-white font-heading text-sm flex items-center justify-center mx-auto mb-2 shadow-md">
                        {s.step}
                      </div>
                      <p className="font-body text-xs text-white font-semibold leading-tight">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Main CTA button */}
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdz6o7sheDvQE2JYFLK7tpCkUi7VKN-_o6HJtZTSi8rjwsueQ/viewform?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-3 w-full bg-[#00B4FF] hover:bg-[#0090CC] text-white font-body font-bold text-lg py-5 rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/40 group"
                >
                  Book My Free Trial
                  <ExternalLink size={20} className="group-hover:rotate-12 transition-transform" />
                </a>

                <p className="font-body text-xs text-gray-300 mt-4">
                  🔒 Your information is 100% safe and never shared.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
