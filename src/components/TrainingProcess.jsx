import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageSquare, ClipboardList, FileText, TrendingUp } from 'lucide-react'

const steps = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Free Consultation',
    desc: 'We start with a free 1-on-1 consultation to understand your goals, lifestyle, schedule, and fitness history. No commitment required.',
    color: '#00B4FF',
    bg: 'bg-[#00B4FF]/10',
  },
  {
    step: '02',
    icon: ClipboardList,
    title: 'Fitness Assessment',
    desc: 'A comprehensive assessment of your current fitness level, body composition, movement patterns, and health status to build a baseline.',
    color: '#F5C542',
    bg: 'bg-[#F5C542]/10',
  },
  {
    step: '03',
    icon: FileText,
    title: 'Personalized Plan',
    desc: 'Receive a fully customized workout program and nutrition guide built specifically for your goals, fitness level, and available equipment.',
    color: '#00B4FF',
    bg: 'bg-[#00B4FF]/10',
  },
  {
    step: '04',
    icon: TrendingUp,
    title: 'Ongoing Coaching',
    desc: 'Weekly check-ins, progress tracking, program adjustments, and continuous support via WhatsApp to keep you accountable and progressing.',
    color: '#F5C542',
    bg: 'bg-[#F5C542]/10',
  },
]

export default function TrainingProcess() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="process" className="section-padding bg-[#0F0F0F]">
      <div className="container-max mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            How It Works
          </span>
          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl text-white leading-none tracking-wide mb-4">
            YOUR <span className="text-[#00B4FF]">TRAINING</span>{' '}
            <span className="text-[#F5C542]">JOURNEY</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="font-body text-gray-400 text-base leading-relaxed max-w-xl mx-auto text-center">
            A simple, proven 4-step process to get you from where you are to where you want to be.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-[#00B4FF] via-[#F5C542] to-[#00B4FF] opacity-30" />

          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="relative group"
            >
              {/* Step number */}
              <div className="flex justify-center mb-6">
                <div
                  className="relative w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                  style={{ background: `${s.color}20`, border: `2px solid ${s.color}40` }}
                >
                  <s.icon size={26} style={{ color: s.color }} />
                  <div
                    className="absolute -top-3 -right-3 w-7 h-7 rounded-full text-xs font-heading flex items-center justify-center text-white"
                    style={{ background: s.color }}
                  >
                    {s.step}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="text-center px-2">
                <h3
                  className="font-heading text-2xl mb-3 tracking-wide group-hover:text-[#00B4FF] transition-colors"
                  style={{ color: '#FFFFFF' }}
                >
                  {s.title}
                </h3>
                <p className="font-body text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-center mt-14"
        >
          <a href="#free-trial" className="btn-primary text-base px-12 py-4">
            Start Step 1 — Book Free Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
