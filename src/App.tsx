import { useRef, useState } from 'react'
import IconSprite from './components/IconSprite'
import Preloader from './components/Preloader'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Process from './components/Process'
import ValueProps from './components/ValueProps'
import Features from './components/Features'
import Industries from './components/Industries'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useLandingMotion } from './hooks/useLandingMotion'

export default function App() {
  const root = useRef<HTMLDivElement>(null)
  const [loaded, setLoaded] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useLandingMotion(root)

  return (
    <div ref={root}>
      <IconSprite />
      {!loaded && <Preloader onDone={() => setLoaded(true)} />}

      <Header onMenuOpen={() => setMenuOpen(true)} />
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main id="top">
        <Hero />
        <Marquee />
        <Process />
        <ValueProps />
        <Features />
        <Industries />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}
