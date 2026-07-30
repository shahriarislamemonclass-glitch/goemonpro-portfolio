import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-4 left-3 z-50 flex h-9 w-9 items-center justify-center rounded-full glass border-[rgba(255,0,51,0.45)] text-ruby-glow shadow-glow-md hover:shadow-glow-lg hover:border-[rgba(255,0,51,0.7)] transition-shadow xs:bottom-6 xs:left-6 xs:h-10 xs:w-10 sm:h-12 sm:w-12"
        >
          <ArrowUp size={16} strokeWidth={2.4} className="sm:hidden" />
          <ArrowUp size={20} strokeWidth={2.4} className="hidden sm:block" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
