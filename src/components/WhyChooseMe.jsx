import { motion } from 'framer-motion'
import { Crosshair, Zap, ShieldCheck, Globe2 } from 'lucide-react'
import Reveal from './Reveal'

const REASONS = [
  {
    icon: Crosshair,
    title: 'Targeted Campaigns',
    desc: 'Ads structured around the audience most likely to actually watch and engage with your content.',
  },
  {
    icon: Zap,
    title: 'Fast Communication',
    desc: 'Clear, responsive updates throughout your order — no waiting around for answers.',
  },
  {
    icon: ShieldCheck,
    title: 'Professional Service',
    desc: 'Every campaign is set up, monitored, and managed with care and full transparency.',
  },
  {
    icon: Globe2,
    title: 'Worldwide Clients',
    desc: 'Working with creators and brands across different regions and content niches.',
  },
]

export default function WhyChooseMe() {
  return (
    <section className="relative section-padding pt-0">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-20">
          <span className="eyebrow justify-center">Why Choose Me</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            Built on precision and reliability
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 xs:gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} variant="scale" delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="glass-card group relative h-full overflow-hidden p-5 sm:p-7"
              >
                <span className="sweep" />
                <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-ruby/[0.18] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                <motion.span
                  whileHover={{ rotate: 8, scale: 1.08 }}
                  className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-ruby/10 text-ruby-glow shadow-glow-sm transition-colors duration-500 group-hover:bg-ruby group-hover:text-white sm:mb-6 sm:h-12 sm:w-12"
                >
                  <r.icon size={20} strokeWidth={2} className="sm:hidden" />
                  <r.icon size={22} strokeWidth={2} className="hidden sm:block" />
                </motion.span>

                <h3 className="mb-2 font-display text-base font-semibold tracking-wide text-white sm:mb-3 sm:text-lg">{r.title}</h3>
                <p className="text-[0.85rem] leading-[1.7] text-ink-muted sm:text-sm sm:leading-[1.75]">{r.desc}</p>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-ruby via-ruby-glow to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
