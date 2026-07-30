import { motion } from 'framer-motion'
import { Target, Youtube, Users, Clock3, TrendingUp } from 'lucide-react'
import Reveal from './Reveal'
import portrait from '../assets/profile/portrait.webp'

const SPECIALTIES = [
  { icon: Target, label: 'Google Ads' },
  { icon: Youtube, label: 'YouTube Promotion' },
  { icon: Users, label: 'Target Audience' },
  { icon: Clock3, label: 'Watch Time Growth' },
  { icon: TrendingUp, label: 'Channel Growth' },
]

export default function About() {
  return (
    <section id="about" className="relative section-padding">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-9 xs:gap-11 sm:gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left: premium portrait card — soft glow, glass frame, gentle idle float */}
          <Reveal variant="blur" className="lg:col-span-5">
            <div className="anim-about-portrait-float relative mx-auto max-w-sm lg:mx-0">
              {/* Ambient glow behind the card */}
              <div className="absolute -inset-8 -z-10 rounded-[2.5rem] bg-ruby/[0.16] blur-[70px]" />

              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="glass-card group relative overflow-hidden p-2.5"
                style={{ boxShadow: 'inset 0 0 0 1px rgba(255,0,51,0.2), inset 0 1px 0 0 rgba(255,255,255,0.1), 0 0 50px rgba(255,0,51,0.12), 0 28px 70px rgba(0,0,0,0.75)' }}
              >
                {/* Chrome corner accents */}
                <span className="absolute left-4 top-4 z-20 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-chrome/50" />
                <span className="absolute bottom-4 right-4 z-20 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-chrome/50" />

                <div className="relative overflow-hidden rounded-[1.1rem]">
                  <img
                    src={portrait}
                    alt="GoEmonPro — Google Ads Specialist"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  {/* Bottom fade into card */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
                  {/* Reflection sweep on hover */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
                </div>

                <div className="flex items-center justify-between px-3 py-4">
                  <div>
                    <p className="font-display text-sm font-semibold tracking-wide text-white">GoEmonPro</p>
                    <p className="text-xs tracking-wide text-ink-faint">Google Ads Specialist</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ruby/40 bg-black/60 text-ruby-glow shadow-glow-sm transition-transform duration-300 group-hover:scale-110">
                    <Youtube size={16} strokeWidth={2} />
                  </span>
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Right: heading + description + specialties */}
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">About Me</span>
              <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl lg:text-[2.7rem]">
                A focused specialist,
                <br />
                not a one-size-fits-all agency.
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-4 text-[0.9rem] leading-[1.7] tracking-[0.005em] text-ink-muted xs:mt-5 xs:text-base sm:mt-7 sm:text-lg">
                I'm a Fiverr freelancer helping creators and brands grow through carefully
                structured Google Ads campaigns. My work is centered on getting content in
                front of the right viewers — not just more viewers. Every campaign is built
                around your channel's real goals: reaching viewers who are genuinely
                interested in your content, improving watch time, and supporting long-term
                channel growth. No shortcuts, no bought engagement — just targeted,
                well-managed advertising.
              </p>
            </Reveal>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-5">
              {SPECIALTIES.map((item, i) => (
                <Reveal key={item.label} variant="scale" delay={0.15 + i * 0.06}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass-card group flex h-full flex-col items-start gap-2 p-3 sm:gap-3 sm:p-5"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ruby/10 text-ruby-glow transition-all duration-300 group-hover:bg-ruby group-hover:text-white group-hover:shadow-glow-sm sm:h-10 sm:w-10">
                      <item.icon size={19} strokeWidth={2} />
                    </span>
                    <span className="text-sm font-medium leading-snug tracking-wide text-white">{item.label}</span>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
