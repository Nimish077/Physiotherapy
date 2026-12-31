import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { TREATMENT_APPROACHES, SPECIALIZATIONS } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { cn } from '../../lib/utils';
import { EASE_OUT_EXPO } from '../../lib/motion';

export function ApproachesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TREATMENT_APPROACHES[activeIndex];
  const { openBooking } = useAppointment();

  return (
    <section className="relative overflow-hidden bg-brand-sky/60 py-20 sm:py-28">
      <div
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />

      <div className="container-page relative z-10">
        <SectionHeader
          eyebrow="Treatment Approach"
          title="A Structured 3-Step Path to"
          highlight="Lasting Relief"
          description="We blend diagnostic rigor, hands-on clinical skill, and progressive movement training so recovery feels clear and measurable from day one."
        />

        {/* Step Tabs */}
        <div
          role="tablist"
          aria-label="Recovery pathway steps"
          className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-3"
        >
          {TREATMENT_APPROACHES.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  'relative flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all duration-300',
                  active
                    ? 'border-brand-navy bg-brand-navy text-white shadow-lg'
                    : 'border-white bg-white/85 text-slate-700 hover:border-brand-teal/40 hover:bg-white'
                )}
              >
                <span
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold',
                    active
                      ? 'bg-brand-teal text-white'
                      : 'bg-brand-mint text-brand-navy'
                  )}
                >
                  {item.step}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">{item.title}</p>
                  <p
                    className={cn(
                      'mt-0.5 truncate text-[11px]',
                      active ? 'text-slate-200' : 'text-slate-500'
                    )}
                  >
                    {item.durationLabel}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Content Card */}
        <div className="mx-auto mt-8 max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="grid overflow-hidden rounded-[2rem] border border-white bg-white shadow-[var(--shadow-soft)] lg:grid-cols-12"
            >
              {/* Image Half */}
              <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-auto">
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy-dark/45 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="glass-panel absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-brand-navy shadow-md">
                  Step {current.step} • {current.durationLabel}
                </span>
              </div>

              {/* Copy Half */}
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-6">
                <p className="text-xs font-bold tracking-[0.14em] text-brand-teal uppercase">
                  {current.subtitle}
                </p>
                <h3 className="mt-2 text-2xl font-bold text-brand-navy sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {current.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm font-medium text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    variant="primary"
                    onClick={() => openBooking({ service: current.title })}
                    className="group"
                  >
                    Start With Step {current.step}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                  <Button variant="ghost" to="/about">
                    Read Our Full Methodology
                  </Button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Specializations Strip */}
        <div className="mx-auto mt-14 max-w-5xl text-center">
          <p className="mb-4 inline-flex items-center gap-2 text-xs font-bold tracking-wider text-brand-navy/70 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-brand-teal" />
            Core Clinical Specializations
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {SPECIALIZATIONS.map((spec) => (
              <span
                key={spec}
                className="rounded-full border border-brand-navy/10 bg-white px-4 py-2 text-xs font-semibold text-brand-navy shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-teal hover:bg-brand-mint hover:text-brand-teal-dark sm:text-[13px]"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
