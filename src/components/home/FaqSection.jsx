import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { HOME_FAQS } from '../../data/faqs';
import Reveal from '../animations/Reveal';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function FaqSection({
  items = HOME_FAQS,
  title = 'Frequently Asked Questions',
  subtitle = 'Clear answers to common questions about our deep cleaning services, scheduling, and equipment.',
  bgClass = 'bg-[#F7FAFC]',
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const prefersReduced = useReducedMotionPref();

  return (
    <section className={`${bgClass} py-16 sm:py-20 lg:py-24`} id="faq">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2A6F11]">
            Common Questions
          </span>
          <h2 className="section-heading mt-3 text-[#073B78]">{title}</h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">{subtitle}</p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-3.5">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-[#005DB5]/40 shadow-sm' : 'border-[#E2E8F0]'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-bold text-[#142438] transition-colors hover:text-[#073B78] sm:px-6"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                        isOpen
                          ? 'bg-[#073B78] text-white'
                          : 'bg-[#EDF6FF] text-[#073B78]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E2E8F0]/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#64748B] sm:px-6 sm:text-base">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
