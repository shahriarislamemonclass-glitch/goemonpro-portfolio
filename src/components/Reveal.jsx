import { motion } from 'framer-motion'

/**
 * Wraps children in a cinematic fade/blur/scale reveal that triggers once
 * when scrolled into view. Keeps animation timing consistent site-wide.
 *
 * variant:
 *  - 'up'    fade + rise (default)
 *  - 'blur'  fade + blur-to-focus + slight scale (used for hero-weight moments)
 *  - 'scale' fade + soft scale-in (used for cards/media)
 */
export default function Reveal({ children, delay = 0, y = 26, variant = 'up', className = '' }) {
  const variants = {
    up: {
      initial: { opacity: 0, y },
      whileInView: { opacity: 1, y: 0 },
    },
    blur: {
      initial: { opacity: 0, y: y * 0.6, filter: 'blur(14px)', scale: 0.98 },
      whileInView: { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 },
    },
    scale: {
      initial: { opacity: 0, scale: 0.92 },
      whileInView: { opacity: 1, scale: 1 },
    },
  }
  const v = variants[variant] || variants.up

  return (
    <motion.div
      className={className}
      initial={v.initial}
      whileInView={v.whileInView}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
