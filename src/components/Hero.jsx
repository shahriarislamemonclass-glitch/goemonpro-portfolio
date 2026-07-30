import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, MessageSquare, CircleDot } from 'lucide-react'
import { LINKS } from '../siteConfig'
import emLogo from '../assets/logo/em-logo.webp'
import Magnetic from './Magnetic'

export default function Hero() {
  const sectionRef = useRef(null)
  const mvX = useMotionValue(0)
  const mvY = useMotionValue(0)

  const springX = useSpring(mvX, { stiffness: 90, damping: 20, mass: 0.5 })
  const springY = useSpring(mvY, { stiffness: 90, damping: 20, mass: 0.5 })

  const rotateX = useTransform(springY, [-1, 1], [6, -6])
  const rotateY = useTransform(springX, [-1, 1], [-6, 6])
  const particleX = useTransform(springX, [-1, 1], [-20, 20])
  const particleY = useTransform(springY, [-1, 1], [-20, 20])

  const handleMouseMove = (e) => {
    if (window.matchMedia('(hover: none)').matches) return
    const rect = sectionRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    mvX.set(px * 2)
    mvY.set(py * 2)
  }

  const handleMouseLeave = () => {
    mvX.set(0)
    mvY.set(0)
  }

  const scrollToContact = (e) => {
    e.preventDefault()
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[90svh] items-center overflow-hidden px-4 pb-9 pt-[4.75rem] xs:min-h-[92svh] xs:px-5 xs:pb-11 xs:pt-20 sm:min-h-[100svh] sm:px-10 sm:pb-20 sm:pt-32 lg:px-20"
    >
      {/* Hero depth lighting — intense crimson studio wash */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,0,51,0.32)_0%,transparent_65%)] amb-blur-140 blur-[140px]" />
        <div className="absolute right-[4%] top-[10%] h-[380px] w-[380px] rounded-full bg-[rgba(255,0,51,0.35)] amb-blur-120 blur-[120px]" />
        <div className="absolute left-[2%] bottom-[8%] h-[320px] w-[320px] rounded-full bg-[rgba(196,0,43,0.2)] amb-blur-100 blur-[100px]" />
        {/* Anamorphic flare behind logo area */}
        <div className="anim-hero-flare gpu-anim absolute left-1/2 top-[42%] h-[2px] w-[80%] bg-flare-streak blur-[1px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-9 xs:gap-11 sm:gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-[11px] text-ink-muted shadow-soft xs:mb-5 xs:gap-2 xs:px-3.5 xs:py-2 xs:text-xs sm:mb-8 sm:text-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="whitespace-nowrap">Available for New Projects</span>
          </motion.div>

          <h1 className="font-display text-[1.75rem] font-bold leading-[1.16] tracking-tight xs:text-[2.15rem] sm:text-5xl sm:leading-[1.1] md:text-6xl lg:text-[3.5rem] lg:leading-[1.06] xl:text-[3.75rem]">
            <span className="text-white">Grow Faster.</span>
            <br />
            <span className="text-white">Reach Smarter.</span>
            <br />
            <span className="text-chrome-gradient">Stand Out on </span>
            <span className="text-ruby-glow text-glow-ruby">YouTube.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-[0.85rem] leading-[1.65] tracking-[0.005em] text-ink-muted xs:mt-5 xs:text-[0.9rem] sm:mt-7 sm:text-lg lg:mx-0">
            Professional Google Ads campaigns designed to help creators reach the right
            audience and grow with confidence.
          </p>

          <div className="mt-6 flex flex-col items-center gap-3 xs:mt-7 xs:gap-3.5 sm:mt-10 sm:flex-row sm:justify-center sm:gap-5 lg:justify-start">
            <Magnetic className="w-full sm:w-auto">
              <a href={LINKS.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary w-full sm:w-auto">
                Order on Fiverr
                <ArrowUpRight size={18} />
              </a>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <a href="#contact" onClick={scrollToContact} className="btn-secondary w-full sm:w-auto">
                Contact Me
                <MessageSquare size={16} />
              </a>
            </Magnetic>
          </div>

          <p className="mx-auto mt-6 max-w-md text-[11px] leading-relaxed text-ink-faint xs:mt-7 xs:text-xs sm:mt-9 sm:max-w-none sm:text-sm lg:mx-0">
            Trusted by creators worldwide <span className="mx-1 text-ruby-glow sm:mx-1.5">•</span> Google
            Ads Specialist <span className="mx-1 text-ruby-glow sm:mx-1.5">•</span> Fiverr Seller
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-[11px] text-ink-faint xs:mt-7 xs:text-xs sm:mt-11 lg:justify-start">
            <span className="uppercase tracking-[0.2em]">Powered by</span>
            <span className="hidden h-px w-8 bg-white/15 sm:inline-block" />
            <span className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-medium text-ink-muted">
              Google Ads <CircleDot size={4} className="text-ruby-glow" /> YouTube{' '}
              <CircleDot size={4} className="text-ruby-glow" /> Fiverr
            </span>
          </div>
        </motion.div>

        {/* Right column — EM logo as the dominant visual focal point */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ perspective: 1000 }}
          className="relative mx-auto flex h-[205px] w-[235px] items-center justify-center xs:h-[260px] xs:w-[295px] sm:h-[360px] sm:w-[440px] lg:h-[430px] lg:w-[520px] xl:h-[470px] xl:w-[560px]"
        >
          {/* Blazing inner core */}
          <div className="anim-hero-core gpu-anim absolute inset-[15%] rounded-full bg-[rgba(255,0,51,0.55)] blur-[70px]" />

          {/* Wide ambient aura */}
          <div className="anim-hero-aura gpu-anim absolute inset-[-5%] rounded-full bg-[radial-gradient(circle,rgba(255,0,51,0.4)_0%,rgba(196,0,43,0.15)_40%,transparent_70%)] amb-blur-130 blur-[100px] sm:blur-[130px]" />

          {/* Rotating conic energy field — ring spins, logo stays straight */}
          <div
            className="anim-hero-spin absolute inset-[2%] rounded-full opacity-90"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(255,0,51,0.5) 12%, transparent 28%, transparent 50%, rgba(255,51,85,0.45) 65%, transparent 80%, transparent 100%)',
              filter: 'blur(1px)',
            }}
          />

          {/* Outermost luxury halo */}
          <div
            className="anim-hero-halo absolute -inset-[4%] rounded-full border border-[rgba(255,0,51,0.45)]"
            style={{
              boxShadow:
                '0 0 120px 15px rgba(255,0,51,0.3), 0 0 220px 30px rgba(255,0,51,0.12)',
            }}
          />

          {/* Energy ring stack — bright, dynamic, never rotating */}
          <div
            className="anim-hero-ring1 absolute inset-[1%] rounded-full border-2 border-[rgba(255,0,51,0.55)]"
            style={{
              boxShadow:
                '0 0 90px 10px rgba(255,0,51,0.4), inset 0 0 50px rgba(255,0,51,0.15)',
            }}
          />
          <div
            className="anim-hero-ring2 absolute inset-[7%] rounded-full border border-[rgba(255,0,51,0.75)]"
            style={{
              boxShadow:
                '0 0 80px 8px rgba(255,0,51,0.55), inset 0 0 55px rgba(255,0,51,0.28)',
            }}
          />
          <div
            className="anim-hero-ring3 absolute inset-[13%] rounded-full border border-[rgba(255,51,85,0.9)]"
            style={{
              boxShadow:
                '0 0 60px rgba(255,0,51,0.7), inset 0 0 35px rgba(255,0,51,0.35)',
            }}
          />
          <div
            className="anim-hero-ring4 absolute inset-[19%] rounded-full border border-[rgba(255,80,100,0.8)]"
            style={{ boxShadow: '0 0 45px rgba(255,51,85,0.75)' }}
          />

          {/* Expanding energy-wave pulses */}
          <div className="anim-hero-wave1 absolute inset-[6%] rounded-full border-2 border-[rgba(255,0,51,0.8)]" />
          <div className="anim-hero-wave2 absolute inset-[6%] rounded-full border-2 border-[rgba(255,0,51,0.8)]" />
          <div className="anim-hero-wave3 absolute inset-[12%] rounded-full border border-[rgba(255,51,85,0.6)]" />

          {/* Floating crimson particles */}
          <motion.span
            style={{ x: particleX, y: particleY }}
            className="absolute left-[6%] top-[10%] h-2 w-2 rounded-full bg-ruby-bright shadow-glow-sm animate-float"
          />
          <motion.span
            style={{ x: particleX, y: particleY }}
            className="absolute right-[8%] top-[18%] h-1.5 w-1.5 rounded-full bg-ruby-glow shadow-glow-sm animate-float-delay"
          />
          <motion.span
            style={{ x: particleX, y: particleY }}
            className="absolute bottom-[14%] left-[12%] h-1.5 w-1.5 rounded-full bg-ruby-bright shadow-glow-sm animate-float-delay-2"
          />
          <motion.span
            style={{ x: particleX, y: particleY }}
            className="absolute bottom-[8%] right-[10%] h-2 w-2 rounded-full bg-ruby-glow shadow-glow-sm animate-float-delay"
          />
          <motion.span
            style={{ x: particleX, y: particleY }}
            className="absolute left-[45%] top-[4%] h-1 w-1 rounded-full bg-white/60 shadow-glow-sm animate-float-delay-2"
          />

          {/* Cinematic contact shadow */}
          <div className="absolute bottom-[3%] left-1/2 h-8 w-[60%] -translate-x-1/2 rounded-full bg-black/80 blur-2xl" />

          {/* Reflective floor glow beneath logo */}
          <div className="anim-hero-floor-glow gpu-anim absolute bottom-[-8%] left-1/2 h-12 w-[75%] rounded-[100%] bg-[rgba(255,0,51,0.45)] amb-blur-100 blur-[50px]" />

          {/* Logo — perfectly straight, float + breathe + metallic sweep */}
          <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative z-10 h-full w-full"
          >
            <div className="anim-hero-logo-float flex h-full w-full flex-col items-center justify-center">
              <div className="relative w-[88%] max-w-[470px]">
                <img
                  src={emLogo}
                  alt="GoEmonPro — EM Logo"
                  className="anim-hero-logo-breathe h-auto w-full"
                  style={{
                    filter:
                      'drop-shadow(0 0 40px rgba(255,0,51,0.65)) drop-shadow(0 0 80px rgba(255,0,51,0.35)) drop-shadow(0 30px 60px rgba(0,0,0,0.7))',
                  }}
                  loading="eager"
                  fetchpriority="high"
                />

                {/* Metallic light sweep across logo silhouette */}
                <div
                  className="pointer-events-none absolute inset-0 animate-shimmer bg-chrome-sweep bg-[length:250%_100%] mix-blend-overlay"
                  style={{
                    WebkitMaskImage: `url(${emLogo})`,
                    maskImage: `url(${emLogo})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                />

                {/* Secondary crimson energy pulse overlay */}
                <div
                  className="anim-hero-energy-overlay pointer-events-none absolute inset-0 mix-blend-screen"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(255,0,51,0.4) 0%, transparent 70%)',
                    WebkitMaskImage: `url(${emLogo})`,
                    maskImage: `url(${emLogo})`,
                    WebkitMaskSize: 'contain',
                    maskSize: 'contain',
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskPosition: 'center',
                    maskPosition: 'center',
                  }}
                />

                {/* Mirror reflection beneath logo */}
                <div
                  className="pointer-events-none absolute left-0 top-full h-[50%] w-full opacity-[0.22]"
                  style={{
                    transform: 'scaleY(-1)',
                    maskImage: 'linear-gradient(to bottom, rgba(255,0,51,0.5), transparent 70%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(255,0,51,0.5), transparent 70%)',
                  }}
                >
                  <img
                    src={emLogo}
                    alt=""
                    aria-hidden="true"
                    className="h-auto w-full"
                    style={{ filter: 'blur(1px)' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
