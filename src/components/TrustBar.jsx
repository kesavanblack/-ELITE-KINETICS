import { motion } from 'framer-motion'
import { CheckCircle, Clock, Home, Globe, Award, Users } from 'lucide-react'

const stats = [
  { icon: Award, value: '500+', label: 'Training Sessions', color: '#00B4FF' },
  { icon: CheckCircle, value: 'Certified', label: 'Fitness Coach', color: '#F5C542' },
  { icon: Home, value: 'Home &', label: 'Online Coaching', color: '#00B4FF' },
  { icon: Clock, value: 'Flexible', label: 'Timings', color: '#F5C542' },
  { icon: Users, value: '100%', label: 'Personalized Plans', color: '#00B4FF' },
  { icon: Globe, value: 'Pan India', label: 'Online Reach', color: '#F5C542' },
]

export default function TrustBar() {
  // Duplicate for seamless loop
  const allStats = [...stats, ...stats]

  return (
    <section id="trust-bar" className="bg-[#0F0F0F] py-5 overflow-hidden border-y border-white/5">
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {allStats.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-10 shrink-0"
            >
              <s.icon size={20} style={{ color: s.color }} />
              <span className="font-heading text-xl tracking-wide" style={{ color: s.color }}>
                {s.value}
              </span>
              <span className="font-body text-sm text-gray-400">{s.label}</span>
              <span className="w-px h-6 bg-white/10 ml-6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
