import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './Reveal'

const FAQS = [
  {
    category: 'Fiverr',
    question: 'How do I place an order?',
    answer:
      'Simply select the package that fits your needs on my Fiverr profile and place your order. I\'ll reach out through Fiverr messages to gather the details I need to get started.',
  },
  {
    category: 'Fiverr',
    question: 'Can I message you before ordering?',
    answer:
      'Yes — feel free to send a message on Fiverr first if you have questions about which package suits your channel best.',
  },
  {
    category: 'Google Ads',
    question: 'How does the audience targeting work?',
    answer:
      'I set up your campaign around specific interests, demographics, and viewer behaviors relevant to your content, so your ad budget reaches people likely to actually engage.',
  },
  {
    category: 'Google Ads',
    question: 'Will this guarantee viral growth?',
    answer:
      'No service can honestly guarantee virality. What I focus on is honest, targeted promotion that puts your content in front of the right audience consistently.',
  },
  {
    category: 'Delivery',
    question: 'How long does delivery take?',
    answer:
      'Delivery timelines depend on the package selected — exact timeframes are listed on each Fiverr gig and confirmed with you before the order begins.',
  },
  {
    category: 'Delivery',
    question: 'Do you provide reports after the campaign?',
    answer:
      'Yes, you\'ll receive an update on how your campaign performed once it has run its course.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="relative section-padding">
      <div className="mx-auto max-w-4xl">
        <Reveal className="mb-12 text-center sm:mb-20">
          <span className="eyebrow justify-center">FAQ</span>
          <h2 className="mt-4 font-display text-2xl font-bold leading-[1.22] tracking-tight xs:text-[1.75rem] sm:mt-5 sm:text-4xl">
            Common questions, answered
          </h2>
        </Reveal>

        <div className="flex flex-col gap-3 sm:gap-4">
          {FAQS.map((item, i) => {
            const isOpen = openIndex === i
            return (
              <Reveal key={item.question} delay={i * 0.05}>
                <div className={`glass-card overflow-hidden ${isOpen ? 'border-ruby/40' : ''}`}>
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-2.5 px-4 py-3 text-left sm:gap-4 sm:px-7 sm:py-5"
                    aria-expanded={isOpen}
                  >
                    <span>
                      <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.2em] text-ruby-glow">
                        {item.category}
                      </span>
                      <span className="font-display text-sm sm:text-lg font-medium text-white">
                        {item.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ruby-glow transition-all duration-300 sm:h-9 sm:w-9 ${
                        isOpen ? 'bg-ruby/10 shadow-glow-sm' : 'bg-white/[0.04]'
                      }`}
                    >
                      <Plus size={16} className="sm:hidden" />
                      <Plus size={17} className="hidden sm:block" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="px-4 pb-4 text-sm leading-relaxed text-ink-muted sm:px-7 sm:pb-6">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
