import { motion } from 'framer-motion'
import { Youtube, Megaphone, Users2, Clock3, LineChart, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { LINKS } from '../siteConfig'

const SERVICES = [
  {
    icon: Youtube,
    title: 'YouTube Video Promotion',
    desc: 'Get your videos in front of viewers who are genuinely interested in your content and niche.',
  },
  {
    icon: Megaphone,
    title: 'Google Ads Campaign',
    desc: 'Full campaign setup and management, built around clear goals and honest performance tracking.',
  },
  {
    icon: Users2,
    title: 'Targeted Audience',
    desc: 'Reach the right demographics, interests, and viewer behaviors for your specific channel.',
  },
  {
    icon: Clock3,
    title: 'Watch Time Growth',
    desc: 'Campaigns designed to support meaningful watch time, not just short, low-value views.',
  },
  {
    icon: LineChart,
    title: 'Channel Growth',
    desc: 'A steady, sustainable approach to growing your channel through consistent ad strategy.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative section-padding">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-20">
          <span className="eyebrow justify-center">Services</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            What I can do for your channel
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 xs:gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} variant="scale" delay={i * 0.07}>
              <motion.div
                whileHover={{ y: -9, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="glass-card group relative flex h-full flex-col overflow-hidden p-5 xs:p-6 sm:p-8"
              >
                <span className="sweep" />
                <div className="pointer-events-none absolute inset-x-0 -top-28 h-44 bg-ruby/[0.18] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <motion.span
                  whileHover={{ rotate: -8, scale: 1.08 }}
                  className="relative mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-ruby/10 text-ruby-glow shadow-glow-sm transition-colors duration-500 group-hover:bg-gradient-to-br group-hover:from-ruby group-hover:to-ruby-deep group-hover:text-white sm:mb-6 sm:h-12 sm:w-12"
                >
                  <s.icon size={22} strokeWidth={2} />
                </motion.span>

                <h3 className="relative mb-2 font-display text-base font-semibold tracking-wide text-white sm:mb-3 sm:text-lg">
                  {s.title}
                </h3>
                <p className="relative flex-1 text-[0.85rem] leading-[1.7] text-ink-muted sm:text-sm sm:leading-[1.75]">{s.desc}</p>

                <a
                  href={LINKS.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-ruby-glow opacity-80 transition-all duration-300 group-hover:gap-2.5 group-hover:opacity-100 sm:mt-7"
                >
                  Order this service
                  <ArrowUpRight size={15} />
                </a>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-ruby via-ruby-glow to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
