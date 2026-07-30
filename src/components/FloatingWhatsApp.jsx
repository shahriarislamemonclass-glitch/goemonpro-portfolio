import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { LINKS } from '../siteConfig'

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={LINKS.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1.2 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-4 right-3 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-ruby-glow to-ruby-deep text-white shadow-glow-lg animate-pulse-glow xs:bottom-6 xs:right-6 xs:h-12 xs:w-12 sm:h-14 sm:w-14"
    >
      <MessageCircle size={18} strokeWidth={2.2} fill="currentColor" className="drop-shadow sm:hidden" />
      <MessageCircle size={24} strokeWidth={2.2} fill="currentColor" className="hidden drop-shadow sm:block" />
    </motion.a>
  )
}
