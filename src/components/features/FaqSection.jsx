import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { FAQS } from '../../data/clinicData';
import { cn } from '../../lib/utils';
import { EASE_OUT_EXPO } from '../../lib/motion';

export function FaqSection({ items = FAQS, className }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={cn('bg-white py-20 sm:py-24', className)}>
      <div className="container-page max-w-4xl">
        <SectionHeader
          eyebrow="Common Questions"
          title="Everything to Know"
          highlight="Before Your Visit"
          description="Quick answers on referrals, session length, attire, and flexible recovery options."
        />

        <div className="mt-12 space-y-3.5">
          {items.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className={cn(
                  'overflow-hidden rounded-2xl border transition-all duration-250',
                  isOpen
                    ? 'border-brand-teal/40 bg-brand-mint/25 shadow-sm'
                    : 'border-slate-200/80 bg-surface-canvas hover:border-brand-navy/20'
                )}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="text-[15px] font-bold text-brand-navy sm:text-base">
                    {faq.q}
                  </span>
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                      isOpen
                        ? 'bg-brand-teal text-white'
                        : 'bg-white text-brand-navy ring-1 ring-slate-200'
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    >
                      <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-[15px]">
                        {faq.a}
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
