import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check, Star, Zap } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const cardVariants = {
  hidden: { opacity: 0, y: 70, rotateX: 20, scale: 0.9 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] },
  }),
}

const plans = [
  {
    name: 'Starter',
    sessions: '8 Sessions',
    badge: null,
    highlights: [
      '8 Personal Training Sessions',
      'Customized Workout Plan',
      'Basic Nutrition Guidance',
      'WhatsApp Support',
      'Progress Check-in',
    ],
    cta: 'Get Started',
    color: '#00B4FF',
    bg: 'bg-white',
    textColor: 'text-[#0F0F0F]',
    featured: false,
  },
  {
    name: 'Standard',
    sessions: '12 Sessions',
    badge: 'Popular',
    highlights: [
      '12 Personal Training Sessions',
      'Advanced Workout Program',
      'Full Nutrition Plan',
      'Daily WhatsApp Support',
      'Weekly Progress Tracking',
      'Diet Modification Support',
    ],
    cta: 'Choose Standard',
    color: '#F5C542',
    bg: 'bg-[#0F0F0F]',
    textColor: 'text-white',
    featured: true,
  },
  {
    name: 'Premium',
    sessions: '20 Sessions',
    badge: 'Best Value',
    highlights: [
      '20 Personal Training Sessions',
      'Elite Periodized Program',
      'Comprehensive Nutrition Plan',
      'Priority WhatsApp Support',
      'Bi-weekly Assessment',
      'Body Composition Analysis',
      'Supplement Guidance',
    ],
    cta: 'Go Premium',
    color: '#00B4FF',
    bg: 'bg-white',
    textColor: 'text-[#0F0F0F]',
    featured: false,
  },
  {
    name: 'Online Coaching',
    sessions: 'Monthly Plan',
    badge: '🌐 India-wide',
    highlights: [
      'Unlimited Online Coaching',
      'Customized Training Program',
      'Full Nutrition Planning',
      'Video Form Corrections',
      'Weekly Check-ins',
      'Progress Tracking App',
      'Available Pan India',
    ],
    cta: 'Join Online',
    color: '#F5C542',
    bg: 'bg-white',
    textColor: 'text-[#0F0F0F]',
    featured: false,
  },
]

export default function Pricing() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="pricing" className="section-padding bg-[#F8F9FA]">
      <div className="container-max mx-auto" ref={ref}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            Transparent Pricing
          </span>
          <h2 className="section-title mb-4">
            CHOOSE YOUR <span className="gradient-text-blue">PLAN</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            Flexible packages designed for every budget and goal. Contact us for exact pricing.
          </p>
        </motion.div>

        {/* Plans grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
          style={{ perspective: '1200px' }}
        >
          {plans.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              style={{ transformStyle: 'preserve-3d', height: '100%' }}
            >
              <motion.div
                whileHover={{
                  y: -10,
                  boxShadow: p.featured
                    ? `0 32px 64px ${p.color}55, 0 8px 24px ${p.color}30`
                    : `0 28px 56px ${p.color}40, 0 6px 18px ${p.color}22`,
                  transition: { duration: 0.25, ease: 'easeOut' },
                }}
                className={`relative rounded-3xl border flex flex-col h-full overflow-hidden cursor-pointer ${
                  p.featured
                    ? 'border-[#F5C542] shadow-xl shadow-yellow-400/20'
                    : 'border-gray-200 shadow-md'
                } ${p.bg}`}
                style={{ transition: 'box-shadow 0.25s ease, transform 0.25s ease' }}
              >
                  {/* Badge */}
                  {p.badge && (
                    <div
                      className="absolute top-0 right-0 font-body text-xs font-bold px-4 py-1.5 rounded-bl-2xl rounded-tr-3xl z-10"
                      style={{ background: p.color, color: p.featured ? '#0F0F0F' : '#fff' }}
                    >
                      {p.badge === 'Popular' && (
                        <><Star size={11} className="inline mr-1 mb-0.5" fill="currentColor" />{p.badge}</>
                      )}
                      {p.badge === 'Best Value' && (
                        <><Zap size={11} className="inline mr-1 mb-0.5" />{p.badge}</>
                      )}
                      {p.badge === '🌐 India-wide' && p.badge}
                    </div>
                  )}

                  {/* Content */}
                  <div className="p-7 flex flex-col flex-1">
                    {/* Plan icon + name */}
                    <div className="mb-6">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                        style={{ background: `${p.color}20` }}
                      >
                        <div className="w-4 h-4 rounded-full" style={{ background: p.color }} />
                      </div>
                      <h3 className={`font-heading text-3xl tracking-wide ${p.textColor} mb-1`}>
                        {p.name}
                      </h3>
                      <p className="font-body text-sm font-semibold" style={{ color: p.color }}>
                        {p.sessions}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px mb-6" style={{ background: `${p.color}30` }} />

                    {/* Features */}
                    <ul className="space-y-3 flex-1 mb-6">
                      {p.highlights.map((h, j) => (
                        <li key={j} className="flex items-start gap-2.5">
                          <Check
                            size={15}
                            className="mt-0.5 flex-shrink-0"
                            style={{ color: p.color }}
                          />
                          <span
                            className={`font-body text-sm leading-snug ${
                              p.featured ? 'text-gray-300' : 'text-gray-600'
                            }`}
                          >
                            {h}
                          </span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <a
                      href="https://wa.me/919688654717"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-auto flex items-center justify-center gap-2 w-full py-3 rounded-2xl font-body font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                      style={{
                        background: p.color,
                        color: p.featured ? '#0F0F0F' : '#fff',
                      }}
                    >
                      <FaWhatsapp size={16} />
                      {p.cta}
                    </a>
                  </div>
                </motion.div>
              </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-center font-body text-sm text-gray-500 mt-8"
        >
          💬 All prices are shared privately. Contact us on WhatsApp for a personalized quote.
        </motion.p>
      </div>
    </section>
  )
}
