import { motion } from 'framer-motion'
import { Check, Sparkles, ArrowUpRight } from 'lucide-react'
import Reveal from './Reveal'
import { LINKS } from '../siteConfig'
import Magnetic from './Magnetic'

const PLANS = [
  {
    name: 'Tester',
    price: '$5',
    desc: 'A small-scale trial to test how targeted promotion works for your channel.',
    features: ['Campaign consultation', 'Basic audience targeting', 'Delivery report'],
    highlight: false,
  },
  {
    name: 'Platinum',
    price: '$20',
    desc: 'The most popular option — balanced reach and audience targeting for steady growth.',
    features: [
      'Full campaign setup',
      'Targeted audience strategy',
      'Watch time focus',
      'Progress updates',
    ],
    highlight: true,
  },
  {
    name: 'Diamond',
    price: '$50',
    desc: 'A larger campaign for creators ready to invest more into sustained channel growth.',
    features: [
      'Extended campaign setup',
      'Advanced audience targeting',
      'Watch time & channel growth focus',
      'Priority communication',
    ],
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section id="pricing" className="relative section-padding">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-20">
          <span className="eyebrow justify-center">Pricing</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            Simple, transparent packages
          </h2>
          <p className="mt-3 text-[0.9rem] leading-[1.65] text-ink-muted sm:mt-5 sm:text-base sm:leading-[1.75]">
            Choose the package that fits your channel's current stage. All orders are placed
            directly through Fiverr.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-5 overflow-visible pt-6 xs:gap-6 sm:gap-7 lg:grid-cols-3 lg:gap-8 lg:pt-3">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1} className={`overflow-visible ${plan.highlight ? 'lg:z-10 lg:-mt-5' : ''}`}>
              {/* Outer wrapper stays overflow-visible so the badge can float
                  outside the card's own bounds without ever being clipped */}
              <motion.div
                whileHover={{ y: plan.highlight ? -10 : -8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`group relative flex h-full flex-col rounded-3xl transition-all duration-500 ${
                  plan.highlight ? 'shadow-glow-xl lg:scale-[1.08]' : ''
                }`}
              >
                {plan.highlight && (
                  <span className="anim-badge-pulse absolute -top-4 left-1/2 z-20 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-ruby to-ruby-deep px-4 py-1.5 text-xs font-display font-semibold tracking-wide text-white shadow-glow-sm">
                    <Sparkles size={13} />
                    Most Popular
                  </span>
                )}

                {/* Inner layer carries the rounded-corner clip + sweep/glow FX,
                    kept separate so it never crops content that sits outside it */}
                <div
                  className={`relative flex h-full flex-col overflow-hidden rounded-3xl p-5 pt-7 xs:p-6 xs:pt-8 sm:p-8 ${
                    plan.highlight
                      ? 'glass border-ruby-glow/50 sm:pt-10 anim-glow-pulse-card'
                      : 'glass-card'
                  }`}
                >
                  <span className="sweep" />
                  {plan.highlight && (
                    <div className="anim-top-glow-pulse pointer-events-none absolute inset-x-0 top-0 h-36 bg-ruby/[0.2] blur-3xl" />
                  )}

                <h3 className="font-display text-lg font-semibold tracking-wide text-white sm:text-xl">{plan.name}</h3>
                <div className="mt-3 flex items-baseline gap-1.5 sm:mt-5">
                  <span
                    className={`font-display text-4xl font-bold tracking-tight sm:text-5xl ${
                      plan.highlight ? 'text-ruby-glow' : 'text-chrome-gradient'
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm text-ink-faint">starting</span>
                </div>
                <p className="mt-3 text-[0.85rem] leading-[1.65] text-ink-muted sm:mt-5 sm:text-sm sm:leading-[1.75]">{plan.desc}</p>

                <ul className="mt-5 flex flex-1 flex-col gap-2.5 sm:mt-8 sm:gap-3.5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-ink-muted sm:gap-2.5 sm:text-sm">
                      <Check size={15} className="mt-0.5 shrink-0 text-ruby-glow sm:h-4 sm:w-4" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Magnetic strength={0.2} className="mt-6 w-full sm:mt-9">
                  <a
                    href={LINKS.fiverr}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative flex w-full items-center justify-center gap-1.5 rounded-full px-5 py-3 text-[13px] font-display font-semibold tracking-wide transition-all duration-300 sm:px-6 sm:py-3.5 sm:text-sm ${
                      plan.highlight
                        ? 'bg-gradient-to-r from-ruby to-ruby-deep text-white shadow-glow-md hover:shadow-glow-xl hover:-translate-y-0.5'
                        : 'border border-white/15 bg-white/[0.03] text-white hover:border-chrome/40 hover:bg-white/[0.06]'
                    }`}
                  >
                    Order on Fiverr
                    <ArrowUpRight size={16} />
                  </a>
                </Magnetic>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
