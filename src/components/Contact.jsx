import { motion } from 'framer-motion'
import { Mail, MessageCircle, ArrowUpRight, Facebook, Linkedin, Briefcase } from 'lucide-react'
import Reveal from './Reveal'
import { LINKS } from '../siteConfig'
import Magnetic from './Magnetic'

const CHANNELS = [
  {
    icon: Mail,
    label: 'Email',
    value: LINKS.email,
    href: `mailto:${LINKS.email}`,
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: LINKS.whatsapp,
    href: LINKS.whatsappHref,
  },
  {
    icon: Briefcase,
    label: 'Fiverr',
    value: 'View Fiverr Profile',
    href: LINKS.fiverr,
  },
  {
    icon: Facebook,
    label: 'Facebook',
    value: 'EmEmon6',
    href: LINKS.facebook,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'goemonpro',
    href: LINKS.linkedin,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative section-padding">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-20">
          <span className="eyebrow justify-center">Contact</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            Let's talk about your channel
          </h2>
          <p className="mt-3 text-[0.9rem] leading-[1.65] text-ink-muted sm:mt-5 sm:text-base sm:leading-[1.75]">
            Reach out directly, or place your order on Fiverr to get started right away.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CHANNELS.map((c, i) => (
            <Reveal key={c.label} delay={i * 0.06} className={i === 3 ? 'sm:col-span-2 lg:col-span-1' : ''}>
              <motion.a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="glass-card group flex items-center gap-3 p-4 h-full sm:gap-4 sm:p-6"
              >
                <span className="sweep" />
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-ruby/10 text-ruby-glow transition-colors duration-300 group-hover:bg-gradient-to-br group-hover:from-ruby group-hover:to-ruby-deep group-hover:text-white sm:h-12 sm:w-12">
                  <c.icon size={20} strokeWidth={2} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs uppercase tracking-[0.15em] text-ink-faint">
                    {c.label}
                  </span>
                  <span className="block truncate text-sm font-medium text-white">
                    {c.value}
                  </span>
                </span>
                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-ink-faint transition-all duration-300 group-hover:text-ruby-glow group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </motion.a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-8 text-center sm:mt-12">
          <Magnetic>
            <a href={LINKS.fiverr} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Order on Fiverr
              <ArrowUpRight size={18} />
            </a>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  )
}
