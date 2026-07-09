import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import TiltCard from './TiltCard'
import {
  ShieldCheck, Sliders, Salad, BarChart3, Clock,
  MapPin, Zap, Heart
} from 'lucide-react'

const reasons = [
  { icon: ShieldCheck, title: 'Certified Professional Trainer', desc: 'Nationally certified with proven expertise in fitness coaching and nutrition.', color: '#00B4FF' },
  { icon: Sliders, title: 'Customized Workout Programs', desc: 'Every plan is built specifically for your body, goals, and fitness level.', color: '#F5C542' },
  { icon: Salad, title: 'Personalized Nutrition Guidance', desc: 'Practical, sustainable nutrition advice that complements your training.', color: '#00B4FF' },
  { icon: BarChart3, title: 'Regular Progress Tracking', desc: 'Weekly check-ins and measurable milestones to keep you on track.', color: '#F5C542' },
  { icon: Clock, title: 'Flexible Scheduling', desc: 'Morning, evening, or weekend slots — we work around your lifestyle.', color: '#00B4FF' },
  { icon: MapPin, title: 'Home, Gym & Online Coaching', desc: 'Train wherever is most convenient — we come to you or coach you remotely.', color: '#F5C542' },
  { icon: Zap, title: 'Performance-Based Training', desc: 'Data-driven programming focused on real, measurable performance gains.', color: '#00B4FF' },
  { icon: Heart, title: 'Continuous Motivation & Support', desc: 'WhatsApp support, check-ins, and daily accountability from your coach.', color: '#F5C542' },
]

const cardVariants = {
  hidden: { opacity: 0, rotateY: -30, x: -40, scale: 0.88 },
  visible: (i) => ({
    opacity: 1,
    rotateY: 0,
    x: 0,
    scale: 1,
    transition: { duration: 0.7, delay: i * 0.07, ease: [0.23, 1, 0.32, 1] },
  }),
}

export default function WhyChoose() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why-us" className="section-padding bg-white" style={{ perspective: '1200px' }}>
      <div className="container-max mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            Our Advantage
          </span>
          <h2 className="section-title mb-4">
            WHY CHOOSE{' '}
            <span className="gradient-text-blue">ELITE KINETICS</span>?
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            We don't just train bodies — we transform lives with a system built for lasting results.
          </p>
        </motion.div>

        {/* 3D Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" style={{ perspective: '1000px' }}>
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <TiltCard intensity={10} scale={1.05} className="h-full">
                <div className="group relative bg-white border border-gray-100 rounded-2xl p-6 shadow-sm overflow-hidden h-full cursor-pointer">
                  {/* Background accent */}
                  <div
                    className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-5 -translate-y-8 translate-x-8 group-hover:opacity-15 transition-opacity duration-500"
                    style={{ background: r.color }}
                  />
                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${r.color}15` }}
                  >
                    <r.icon size={22} style={{ color: r.color }} />
                  </div>
                  <h3 className="font-heading text-lg tracking-wide mb-2 group-hover:text-[#00B4FF] transition-colors text-[#0F0F0F]">
                    {r.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed">{r.desc}</p>
                  {/* Bottom accent */}
                  <div
                    className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ background: r.color }}
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
