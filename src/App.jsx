import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import AmbientBackground from './components/AmbientBackground'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhyChooseMe from './components/WhyChooseMe'
import Services from './components/Services'
import Reviews from './components/Reviews'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import BackToTop from './components/BackToTop'
import emLogo from './assets/logo/em-logo.webp'

// Resolves once the given image has actually decoded (or immediately if it
// already has, e.g. from cache) — never rejects, so a broken image can't
// hang the preloader forever.
function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve()
    img.onerror = () => resolve()
    img.src = src
  })
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    // Wait for the two things that actually matter for a clean first paint —
    // the hero logo image and the web fonts — instead of a blind fixed
    // timer. A 2.2s safety cap guarantees the preloader never gets stuck if
    // a font or asset request is unusually slow or fails outright. This is
    // the fix for the mobile "black flash": previously the overlay hid on a
    // clock that had nothing to do with whether the page was actually ready
    // to be shown, so slower connections would reveal an unstyled/partially
    // painted frame the instant it faded out.
    const ready = Promise.all([
      preloadImage(emLogo),
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve(),
    ])
    const safetyCap = new Promise((resolve) => setTimeout(resolve, 2200))

    Promise.race([ready, safetyCap]).then(() => {
      if (!cancelled) setLoading(false)
    })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <AmbientBackground />
      <CustomCursor />

      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#000000]"
          >
            <motion.img
              src={emLogo}
              alt="GoEmonPro"
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="h-16 w-auto animate-pulse-glow sm:h-20"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fades in exactly when the preloader is confirmed ready to leave —
          no independent fixed-delay timeline running in parallel, so the
          two can never race or momentarily reveal unstyled content. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <WhyChooseMe />
          <Services />
          <Reviews />
          <Pricing />
          <FAQ />
          <Contact />
        </main>

        <Footer />
        <FloatingWhatsApp />
        <BackToTop />
      </motion.div>
    </>
  )
}
