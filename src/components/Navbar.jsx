import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { LINKS, NAV_ITEMS } from '../siteConfig'
import emLogo from '../assets/logo/em-logo.webp'
import Magnetic from './Magnetic'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        const y = window.scrollY
        // Hysteresis gap (24px to engage, 12px to release) instead of a
        // single threshold — prevents the bar from rapidly toggling its
        // background/shadow (a visible "blink") when scrollY hovers right
        // at the edge, which happens often on mobile rubber-band scroll.
        if (y > 24) return true
        if (y < 12) return false
        return prev
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((i) => document.querySelector(i.href)).filter(Boolean)
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-5'}`}>
      <div className="mx-auto max-w-7xl px-3 xs:px-4 sm:px-10 lg:px-20">
        <div
          className={`relative flex items-center justify-between overflow-hidden rounded-2xl px-3 transition-all duration-500 xs:px-4 sm:px-6 ${
            scrolled
              ? 'border border-[rgba(255,0,51,0.35)] bg-black/75 py-2.5 shadow-[0_0_40px_rgba(255,0,51,0.15),0_20px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl backdrop-saturate-150 sm:py-3'
              : 'border border-transparent bg-transparent py-2.5 sm:py-3'
          }`}
        >
          {scrolled && (
            <>
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-chrome/50 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-px w-1/4 bg-gradient-to-r from-transparent via-ruby-glow/60 to-transparent blur-[1px]" />
            </>
          )}

          {/* Logo — perfectly straight, subtle glow + shine on hover, never spins */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2 font-display text-base font-bold tracking-tight text-white sm:text-xl"
          >
            <span className="relative inline-block h-6 w-6 shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.1] sm:h-8 sm:w-8">
              <img
                src={emLogo}
                alt="GoEmonPro logo"
                className="h-full w-auto drop-shadow-[0_0_16px_rgba(255,0,51,0.65)] transition-[filter] duration-500 group-hover:drop-shadow-[0_0_28px_rgba(255,0,51,0.9)]"
              />
              <span
                className="pointer-events-none absolute inset-0 bg-chrome-sweep bg-[length:250%_100%] bg-[position:150%_0] opacity-0 mix-blend-overlay transition-[background-position,opacity] duration-700 ease-out group-hover:bg-[position:-50%_0] group-hover:opacity-100"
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
            </span>
            <span className="whitespace-nowrap">
              <span className="text-chrome-gradient">Go</span>
              <span className="text-ruby-glow">Emon</span>
              <span className="text-chrome-gradient">Pro</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <Magnetic key={item.href} strength={0.15}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="group relative block rounded-full px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-white"
                >
                  <span className="relative z-10">{item.label}</span>
                  {active === item.href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-ruby/[0.14] to-ruby/[0.04] border border-ruby/40"
                      style={{ boxShadow: '0 0 30px rgba(255,0,51,0.4), inset 0 1px 0 rgba(255,255,255,0.1)' }}
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {active === item.href && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ruby-glow shadow-glow-sm"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </span>
                </a>
              </Magnetic>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Magnetic strength={0.25}>
              <a
                href={LINKS.fiverr}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-5 !py-2.5 !text-sm"
              >
                Order on Fiverr
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-9 w-9 items-center justify-center rounded-full glass text-white transition-all duration-300 hover:border-ruby/40 hover:shadow-glow-sm lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2 overflow-hidden rounded-2xl border border-[rgba(255,0,51,0.3)] bg-black/90 shadow-[0_0_50px_rgba(255,0,51,0.15)] backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1 p-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      active === item.href ? 'bg-white/[0.06] text-white' : 'text-ink-muted hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={LINKS.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-2 !text-sm"
                >
                  Order on Fiverr
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
