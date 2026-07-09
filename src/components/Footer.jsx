import { FaWhatsapp, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa'
import { Dumbbell } from 'lucide-react'

const footerLinks = {
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Results', href: '#transformations' },
    { label: 'Contact', href: '#contact' },
  ],
  Services: [
    { label: 'Home Training', href: '#services' },
    { label: 'Gym Training', href: '#services' },
    { label: 'Online Coaching', href: '#services' },
    { label: 'Fat Loss Programs', href: '#services' },
    { label: 'Corporate Wellness', href: '#services' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms & Conditions', href: '#' },
    { label: 'Refund Policy', href: '#' },
  ],
}

const socials = [
  { icon: FaWhatsapp, href: 'https://wa.me/919688654717', label: 'WhatsApp', color: '#25D366' },
  { icon: FaInstagram, href: 'https://www.instagram.com/elite_kinetics?igsh=MnUwejB3YW5lMWxu', label: 'Instagram', color: '#E1306C' },
  { icon: FaFacebookF, href: 'https://facebook.com/elitekinetics', label: 'Facebook', color: '#1877F2' },
  { icon: FaYoutube, href: 'https://youtube.com/@elitekinetics', label: 'YouTube', color: '#FF0000' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F0F0F] text-white">
      {/* Top CTA strip */}
      <div className="border-b border-white/10 py-8 px-4">
        <div className="container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-heading text-2xl tracking-widest text-white">
              READY TO TRANSFORM?
            </p>
            <p className="font-body text-sm text-gray-400">
              Start with a free consultation — no commitment required.
            </p>
          </div>
          <div className="flex gap-3">
            <a href="#free-trial" className="btn-primary">Book Free Trial</a>
            <a
              href="https://wa.me/919688654717"
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
            >
              <FaWhatsapp size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="section-padding py-14 px-4">
        <div className="container-max mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <a href="#hero" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg bg-[#00B4FF] flex items-center justify-center">
                <span className="font-heading text-white text-lg">EK</span>
              </div>
              <span className="font-heading text-2xl tracking-widest">
                ELITE<span className="text-[#00B4FF]"> KINETICS</span>
              </span>
            </a>
            <p className="font-body text-sm text-gray-400 leading-relaxed mb-6 max-w-xs">
              Premium personal fitness coaching in Coimbatore and online across India. Your goal.
              Your location. Our coaching.
            </p>

            {/* Social icons */}
            <div className="flex gap-3">
              {socials.map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:border-white/30 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <s.icon size={16} style={{ color: s.color }} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <p className="font-heading text-sm tracking-widest text-[#00B4FF] mb-4 uppercase">
                {section}
              </p>
              <ul className="space-y-3">
                {links.map((l, i) => (
                  <li key={i}>
                    <a
                      href={l.href}
                      className="font-body text-sm text-gray-400 hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-5 px-4">
        <div className="container-max mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-gray-500">
            © {new Date().getFullYear()} Elite Kinetics. All rights reserved.
          </p>
          <p className="font-body text-xs text-gray-600">
            Coimbatore, Tamil Nadu · Pan India Online Coaching
          </p>
        </div>
      </div>
    </footer>
  )
}
