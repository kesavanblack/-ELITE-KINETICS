import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Phone, Mail, Clock, MapPin } from 'lucide-react'
import { FaWhatsapp, FaInstagram, FaGoogle } from 'react-icons/fa'

const contactMethods = [
  {
    icon: FaWhatsapp,
    label: 'WhatsApp',
    value: '+91 96886 54717',
    href: 'https://wa.me/919688654717',
    color: '#25D366',
    bg: 'bg-green-50',
    desc: 'Chat instantly',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 96886 54717',
    href: 'tel:+919688654717',
    color: '#00B4FF',
    bg: 'bg-blue-50',
    desc: 'Mon–Sat, 6AM–9PM',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'info@elitekinetics.in',
    href: 'mailto:info@elitekinetics.in',
    color: '#F5C542',
    bg: 'bg-yellow-50',
    desc: 'Reply within 24 hrs',
  },
  {
    icon: FaInstagram,
    label: 'Instagram',
    value: '@elitekinetics',
    href: 'https://www.instagram.com/elite_kinetics?igsh=MnUwejB3YW5lMWxu',
    color: '#E1306C',
    bg: 'bg-pink-50',
    desc: 'Follow for tips',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Coimbatore, Tamil Nadu',
    href: 'https://www.google.com/maps/place/R.S.+Puram,+Coimbatore,+Tamil+Nadu/@11.0168,76.9558,15z',
    color: '#00B4FF',
    bg: 'bg-blue-50',
    desc: 'Home & gym visits',
  },
  {
    icon: Clock,
    label: 'Business Hours',
    value: 'Mon–Sun: 5AM–10PM',
    href: null,
    color: '#F5C542',
    bg: 'bg-yellow-50',
    desc: 'Flexible timings',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="section-padding bg-[#F8F9FA]">
      <div className="container-max mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="font-body text-sm text-[#00B4FF] font-semibold uppercase tracking-widest mb-3 block">
            Get In Touch
          </span>
          <h2 className="section-title mb-4">
            CONTACT <span className="gradient-text-blue">US</span>
          </h2>
          <div className="flex justify-center mb-6">
            <span className="gold-bar" />
          </div>
          <p className="section-subtitle mx-auto text-center">
            Ready to take the first step? Reach out through any channel — we respond fast.
          </p>
        </motion.div>

        {/* Contact grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {contactMethods.map((c, i) => {
            const Wrapper = c.href ? 'a' : 'div'
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.07 }}
              >
                <Wrapper
                  href={c.href || undefined}
                  target={c.href && c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href && c.href.startsWith('http') ? 'noreferrer' : undefined}
                  className={`group flex items-start gap-4 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm card-hover ${c.href ? 'cursor-pointer' : ''}`}
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <c.icon size={22} style={{ color: c.color }} />
                  </div>
                  {/* Text */}
                  <div>
                    <p className="font-body text-xs text-gray-400 mb-0.5">{c.label}</p>
                    <p
                      className="font-heading text-lg tracking-wide group-hover:text-[#00B4FF] transition-colors"
                      style={{ color: '#0F0F0F' }}
                    >
                      {c.value}
                    </p>
                    <p className="font-body text-xs text-gray-400 mt-0.5">{c.desc}</p>
                  </div>
                </Wrapper>
              </motion.div>
            )
          })}
        </div>

        {/* Map placeholder + WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid md:grid-cols-2 gap-6"
        >
          {/* Map */}
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-md h-64 flex items-center justify-center">
            <div className="text-center">
              <MapPin size={40} className="text-[#00B4FF] mx-auto mb-3" />
              <p className="font-heading text-xl text-[#0F0F0F]">Coimbatore, Tamil Nadu</p>
              <p className="font-body text-sm text-gray-400 mb-4">Home visits across Coimbatore</p>
              <a
                href="https://www.google.com/maps/place/R.S.+Puram,+Coimbatore,+Tamil+Nadu/@11.0168,76.9558,15z"
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-sm px-6 py-2.5"
              >
                <FaGoogle size={14} />
                Open in Maps
              </a>
            </div>
          </div>

          {/* Quick WhatsApp CTA */}
          <div
            className="rounded-3xl p-8 flex flex-col items-center justify-center text-center text-white"
            style={{ background: 'linear-gradient(135deg, #25D366, #1da851)' }}
          >
            <FaWhatsapp size={48} className="mb-4 opacity-90" />
            <h3 className="font-heading text-3xl mb-2">Chat on WhatsApp</h3>
            <p className="font-body text-sm text-green-100 mb-6 leading-relaxed">
              Get an instant reply from our coach. Ask any question about training, nutrition, or pricing.
            </p>
            <a
              href="https://wa.me/919688654717"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#25D366] font-body font-bold px-8 py-3 rounded-2xl hover:bg-green-50 transition-colors shadow-lg"
            >
              <FaWhatsapp size={18} />
              Start Chatting
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
