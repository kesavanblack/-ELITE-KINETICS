import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import WhyChoose from './components/WhyChoose'
import VideoShowcase from './components/VideoShowcase'
import Transformations from './components/Transformations'
import TrainingProcess from './components/TrainingProcess'
import Pricing from './components/Pricing'
import FreeTrial from './components/FreeTrial'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'

// Floating WhatsApp button
import { FaWhatsapp } from 'react-icons/fa'

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <WhyChoose />
        <VideoShowcase />
        <Transformations />
        <TrainingProcess />
        <Pricing />
        <FreeTrial />
        <Contact />
      </main>
      <Footer />

      {/* Floating WhatsApp button */}
      <a
        href="https://wa.me/919688654717"
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform duration-300 pulse-ring"
      >
        <FaWhatsapp size={28} className="text-white" />
      </a>
    </div>
  )
}
