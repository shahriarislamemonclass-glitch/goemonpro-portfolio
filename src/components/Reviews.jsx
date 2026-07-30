import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, ShieldCheck, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { LINKS } from '../siteConfig'
import Magnetic from './Magnetic'

import review1 from '../assets/reviews/review-1.webp'
import review2 from '../assets/reviews/review-2.webp'
import review3 from '../assets/reviews/review-3.webp'

// Real Fiverr review screenshots — nothing fabricated. Add more images to
// src/assets/reviews/ and list them here to extend the carousel.
const REVIEWS = [review1, review2, review3]

export default function Reviews() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback((i, dir) => {
    setDirection(dir)
    setIndex((i + REVIEWS.length) % REVIEWS.length)
  }, [])

  const next = useCallback(() => goTo(index + 1, 1), [index, goTo])
  const prev = useCallback(() => goTo(index - 1, -1), [index, goTo])

  useEffect(() => {
    const t = setInterval(() => goTo(index + 1, 1), 6500)
    return () => clearInterval(t)
  }, [index, goTo])

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 60 : -60, rotateY: dir > 0 ? 10 : -10 }),
    center: { opacity: 1, x: 0, rotateY: 0 },
    exit: (dir) => ({ opacity: 0, x: dir > 0 ? -60 : 60, rotateY: dir > 0 ? -10 : 10 }),
  }

  return (
    <section id="reviews" className="relative section-padding">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mb-10 text-center sm:mb-20">
          <span className="eyebrow justify-center">Fiverr Reviews</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            Real feedback from satisfied Fiverr clients
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[0.85rem] leading-[1.65] text-ink-muted sm:mt-4 sm:text-base sm:leading-[1.75]">
            Screenshots pulled directly from my Fiverr order history — nothing written for
            this page.
          </p>
        </Reveal>

        <Reveal variant="scale" delay={0.1}>
          <div className="relative mx-auto flex max-w-sm flex-col items-center sm:max-w-md" style={{ perspective: 1400 }}>
            {/* Ghost stacked cards for elegant depth */}
            <div className="pointer-events-none absolute inset-0 z-0 hidden sm:block">
              <div className="absolute left-1/2 top-4 h-full w-[90%] -translate-x-1/2 rotate-[-3deg] rounded-[2rem] border border-white/[0.05] bg-white/[0.015] opacity-50 shadow-soft" />
              <div className="absolute left-1/2 top-6 h-full w-[94%] -translate-x-1/2 rotate-[3deg] rounded-[2rem] border border-white/[0.05] bg-white/[0.02] opacity-65 shadow-soft" />
            </div>

            {/* Main glass review frame — presented like a premium app showcase,
                with a genuine glowing crimson outline (the reference's
                signature "neon-framed rectangle" look) rather than a
                neutral border */}
            <div className="relative z-10 w-full">
              <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-ruby/[0.22] blur-[80px]" />

              <div className="anim-glow-pulse-strong glass relative w-full overflow-hidden rounded-[2rem] border-ruby-glow/40 sm:rounded-[2.5rem]">
                {/* Soft top-down lighting across the glass, like a reflective surface */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.08] to-transparent" />
                {/* chrome edge sweep */}
                <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-chrome-sweep opacity-[0.05] sm:rounded-[2.5rem]" />

                {/* Window chrome top bar — frames the screenshot like a premium app preview */}
                <div className="relative flex items-center gap-2 border-b border-white/[0.07] px-3 py-3 sm:px-4">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-ruby/50" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-chrome/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-white/20" />

                  <span className="mx-auto flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-ink-faint sm:px-3">
                    <ShieldCheck size={12} className="shrink-0 text-ruby-glow" />
                    <span className="hidden xs:inline whitespace-nowrap">Verified Fiverr Review</span>
                  </span>
                </div>

                {/* corner accents */}
                <span className="absolute left-4 top-14 z-20 h-5 w-5 rounded-tl-lg border-l-2 border-t-2 border-chrome/40" />
                <span className="absolute bottom-4 right-4 z-20 h-5 w-5 rounded-br-lg border-b-2 border-r-2 border-chrome/40" />

                <div className="relative h-[46vh] max-h-[440px] min-h-[280px] w-full overflow-hidden bg-black p-2 sm:h-[58vh] sm:max-h-[540px] sm:min-h-[360px] sm:p-3">
                  <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] sm:rounded-[1.75rem]">
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                      <motion.div
                        key={index}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="absolute inset-0 overflow-y-auto"
                      >
                        <img
                          src={REVIEWS[index]}
                          alt={`Fiverr client review screenshot ${index + 1}`}
                          className="w-full object-cover object-top"
                          loading="lazy"
                        />
                      </motion.div>
                    </AnimatePresence>

                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black to-transparent" />
                  </div>
                </div>
              </div>

              {/* Reflective floor beneath the frame — a faded, blurred mirror
                  echo of the panel itself, like a glossy studio floor
                  catching the crimson light */}
              <div
                className="pointer-events-none absolute left-0 right-0 top-full h-24 overflow-hidden opacity-[0.22] sm:h-32"
                style={{
                  transform: 'scaleY(-1)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent 80%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent 80%)',
                  filter: 'blur(2px)',
                }}
              >
                <div className="h-24 w-full rounded-[2rem] bg-gradient-to-b from-ruby/40 via-ruby-neon/10 to-transparent sm:h-32 sm:rounded-[2.5rem]" />
              </div>

              {/* Grounding shadow beneath the whole frame — floating-on-stage feel */}
              <div className="mx-auto -mt-2 h-6 w-[70%] rounded-full bg-black/60 blur-2xl" />
            </div>

            {/* Controls */}
            <div className="relative z-10 mt-4 flex items-center gap-4 sm:mt-5 sm:gap-5">
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={prev}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-white shadow-soft transition-colors hover:border-ruby/50 hover:text-ruby-glow sm:h-11 sm:w-11"
              >
                <ChevronLeft size={18} className="sm:hidden" />
                <ChevronLeft size={20} className="hidden sm:block" />
              </motion.button>

              <div className="flex items-center gap-2">
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > index ? 1 : -1)}
                    aria-label={`Go to review ${i + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? 'w-6 bg-ruby-glow shadow-glow-sm' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={next}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-full glass text-white shadow-soft transition-colors hover:border-ruby/50 hover:text-ruby-glow sm:h-11 sm:w-11"
              >
                <ChevronRight size={18} className="sm:hidden" />
                <ChevronRight size={20} className="hidden sm:block" />
              </motion.button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2} className="mt-9 flex flex-col items-center gap-4 text-center sm:mt-16 sm:gap-5">
          <div className="flex items-center gap-1.5 text-ruby-glow">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <Magnetic>
            <a href={LINKS.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary">
              View Fiverr Profile
              <ArrowUpRight size={18} />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
