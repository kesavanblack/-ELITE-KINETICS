import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Play, X } from 'lucide-react'

const videos = [
  {
    title: 'Importance of Fitness',
    desc: 'Why daily movement is the foundation of a healthy life.',
    thumbnail: 'bg-gradient-to-br from-[#00B4FF] to-[#0090CC]',
    emoji: '💪',
    tag: 'Awareness',
  },
  {
    title: 'Fat Loss Journey',
    desc: 'Real techniques for sustainable fat loss that actually work.',
    thumbnail: 'bg-gradient-to-br from-[#FF6B6B] to-[#EE5A24]',
    emoji: '🔥',
    tag: 'Fat Loss',
  },
  {
    title: 'Muscle Building Transformation',
    desc: 'Step-by-step muscle-building for beginners and intermediates.',
    thumbnail: 'bg-gradient-to-br from-[#6C5CE7] to-[#a29bfe]',
    emoji: '💥',
    tag: 'Muscle',
  },
  {
    title: 'Home Workout',
    desc: 'Effective full-body workouts with zero equipment needed.',
    thumbnail: 'bg-gradient-to-br from-[#00b09b] to-[#96c93d]',
    emoji: '🏠',
    tag: 'Home',
  },
  {
    title: 'Apartment Gym Training',
    desc: 'Maximize minimal equipment for maximum results.',
    thumbnail: 'bg-gradient-to-br from-[#F5C542] to-[#D4A820]',
    emoji: '🏢',
    tag: 'Gym',
  },
  {
    title: 'Online Coaching',
    desc: 'How Elite Kinetics delivers world-class coaching remotely.',
    thumbnail: 'bg-gradient-to-br from-[#0F0F0F] to-[#2d3436]',
    emoji: '🌐',
    tag: 'Online',
  },
  {
    title: 'Client Success Stories',
    desc: 'Real transformations from real clients across India.',
    thumbnail: 'bg-gradient-to-br from-[#fd79a8] to-[#e84393]',
    emoji: '⭐',
    tag: 'Results',
  },
]

export default function VideoShowcase() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(null)

  return (
    <section id="videos" className="section-padding bg-[#F8F9FA]">
      <div className="container-max mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            Video Showcase
          </span>
          <h2 className="section-title mb-4">
            WATCH &amp; <span className="gradient-text-blue">LEARN</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            Premium fitness content showcasing real coaching, real methods, and real results.
          </p>
        </motion.div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {videos.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              onClick={() => setActive(v)}
              className="group cursor-pointer rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className={`relative ${v.thumbnail} h-44 flex items-center justify-center`}>
                {/* Emoji */}
                <span className="text-6xl group-hover:scale-125 transition-transform duration-300">
                  {v.emoji}
                </span>

                {/* Play button overlay */}
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                    <Play size={24} className="text-[#0F0F0F] ml-1" fill="#0F0F0F" />
                  </div>
                </div>

                {/* Tag */}
                <span className="absolute top-3 left-3 font-body text-xs font-semibold bg-black/50 text-white px-3 py-1 rounded-full backdrop-blur-sm">
                  {v.tag}
                </span>
              </div>

              {/* Card content */}
              <div className="bg-white p-4">
                <h3 className="font-heading text-lg text-[#0F0F0F] mb-1 group-hover:text-[#00B4FF] transition-colors">
                  {v.title}
                </h3>
                <p className="font-body text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl"
            >
              <div className={`${active.thumbnail} h-72 flex items-center justify-center relative`}>
                <span className="text-9xl">{active.emoji}</span>
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-xl">
                    <Play size={32} className="text-[#0F0F0F] ml-1" fill="#0F0F0F" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-heading text-2xl text-[#0F0F0F]">{active.title}</h3>
                  <button
                    onClick={() => setActive(null)}
                    className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors ml-4 flex-shrink-0"
                  >
                    <X size={16} />
                  </button>
                </div>
                <p className="font-body text-sm text-gray-600 mb-4">{active.desc}</p>
                <p className="font-body text-xs text-[#00B4FF] font-semibold">
                  📽️ Video content will be available soon — follow us on Instagram for previews!
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
