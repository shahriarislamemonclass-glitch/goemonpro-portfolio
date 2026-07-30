import { motion } from 'framer-motion'
import { Facebook, Linkedin, Briefcase, Mail, ArrowUpRight } from 'lucide-react'
import { BRAND, LINKS, NAV_ITEMS } from '../siteConfig'
import emLogo from '../assets/logo/em-logo.webp'
import Magnetic from './Magnetic'

const SOCIALS = [
  { icon: Briefcase, href: LINKS.fiverr, label: 'Fiverr' },
  { icon: Facebook, href: LINKS.facebook, label: 'Facebook' },
  { icon: Linkedin, href: LINKS.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: `mailto:${LINKS.email}`, label: 'Email' },
]

export default function Footer() {
  const handleNavClick = (e, href) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative px-4 pb-6 pt-6 xs:px-5 sm:px-10 sm:pb-8 sm:pt-8 lg:px-20">
      {/* Soft two-tone chrome + crimson top border */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-chrome/40 to-transparent" />
      <div className="absolute inset-x-0 top-0 mx-auto h-px w-1/3 bg-gradient-to-r from-transparent via-ruby-glow/70 to-transparent blur-[1px]" />

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] border border-[rgba(255,0,51,0.3)] bg-gradient-to-b from-[rgba(255,0,51,0.04)] to-[rgba(0,0,0,0.4)] shadow-[0_0_60px_rgba(255,0,51,0.12),0_40px_100px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
        {/* Animated ambient glow washing the entire footer panel */}
        <div className="anim-footer-glow gpu-anim pointer-events-none absolute -top-32 left-1/2 h-72 w-[70%] -translate-x-1/2 rounded-full bg-ruby/[0.16] amb-blur-110 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-ruby-neon/[0.14] blur-[110px]" />
        <div className="noise-overlay pointer-events-none absolute inset-0 mix-blend-overlay opacity-[0.25]" />

        {/* Memorable closing CTA band */}
        <div className="relative flex flex-col items-center gap-5 border-b border-white/[0.07] px-5 py-10 text-center xs:gap-6 xs:py-12 sm:px-10 sm:py-20">
          <img
            src={emLogo}
            alt="GoEmonPro"
            className="anim-footer-logo-float h-10 w-auto drop-shadow-[0_0_30px_rgba(255,0,51,0.7)] sm:h-14"
          />
          <h2 className="max-w-xl font-display text-xl font-bold leading-[1.25] tracking-tight xs:text-2xl sm:text-3xl lg:text-[2.2rem]">
            Ready to grow your channel with campaigns that actually reach the right people?
          </h2>
          <Magnetic>
            <a href={LINKS.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Order on Fiverr
              <ArrowUpRight size={18} />
            </a>
          </Magnetic>
        </div>

        <div className="relative grid grid-cols-1 gap-8 px-5 pb-8 pt-9 xs:gap-9 sm:grid-cols-3 sm:gap-12 sm:px-10 sm:pb-14 sm:pt-14">
          <div>
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-2.5 font-display text-lg font-bold text-white sm:text-xl"
            >
              <img src={emLogo} alt="GoEmonPro logo" className="h-7 w-auto drop-shadow-[0_0_16px_rgba(255,0,51,0.65)] sm:h-8" />
              <span>
                <span className="text-chrome-gradient">Go</span>
                <span className="text-ruby-glow">Emon</span>
                <span className="text-chrome-gradient">Pro</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-[1.75] text-ink-muted sm:mt-5">
              Helping creators grow with professional Google Ads campaigns.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint sm:mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="group inline-flex items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-ruby-glow"
                  >
                    <span className="h-px w-0 bg-ruby-glow transition-all duration-300 group-hover:w-3" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-ink-faint sm:mb-6">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  whileHover={{ y: -3, scale: 1.08 }}
                  className="flex h-10 w-10 items-center justify-center rounded-full glass text-ink-muted transition-all duration-300 hover:border-ruby/50 hover:text-ruby-glow hover:shadow-glow-sm sm:h-11 sm:w-11"
                  style={{ boxShadow: 'inset 0 0 0 1px rgba(255, 0, 43,0.06)' }}
                >
                  <s.icon size={17} strokeWidth={2} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-5 sm:flex-row sm:px-10 sm:py-7">
          <p className="text-xs tracking-wide text-ink-faint">
            Designed with Passion <span className="mx-1.5 text-ruby-glow">•</span> Powered by{' '}
            {BRAND.name}
          </p>
          <p className="text-xs tracking-wide text-ink-faint">
            &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
