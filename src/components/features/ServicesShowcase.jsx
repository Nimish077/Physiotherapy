import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Hand,
  Activity,
  ShieldCheck,
  Brain,
  Crosshair,
  HeartHandshake,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { InteractiveModal } from '../ui/InteractiveModal';
import { SERVICES, SERVICE_CATEGORIES } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { cn } from '../../lib/utils';
import { EASE_OUT_EXPO, VIEWPORT_CONFIG } from '../../lib/motion';

const ICONS = {
  Hand,
  Activity,
  ShieldCheck,
  Brain,
  Crosshair,
  HeartHandshake,
};

export function ServicesShowcase({ compact = false }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedService, setSelectedService] = useState(null);
  const { openBooking } = useAppointment();

  const filtered =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className={cn(
        'relative bg-white',
        compact ? 'py-16 sm:py-20' : 'py-20 sm:py-28'
      )}
    >
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Our Treatments"
            title="Specialized Care for Every"
            highlight="Stage of Recovery"
            description="From acute sports injuries to long-standing spine discomfort, every plan pairs hands-on therapy with active strength conditioning."
            align="left"
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter physiotherapy services"
            className="flex flex-wrap gap-1.5 rounded-full border border-slate-200/80 bg-surface-canvas p-1.5"
          >
            {SERVICE_CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                    active
                      ? 'text-white'
                      : 'text-slate-600 hover:text-brand-navy'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-navy shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => {
              const Icon = ICONS[service.icon] || Activity;
              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_CONFIG}
                  transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                  className="group flex h-full flex-col rounded-3xl border border-slate-200/80 bg-surface-canvas p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-teal/40 hover:bg-white hover:shadow-[var(--shadow-card-hover)] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark transition-all duration-300 group-hover:bg-brand-navy group-hover:text-white group-hover:shadow-md">
                      <Icon className="h-6 w-6" />
                    </div>
                    {service.highlight && (
                      <Badge tone="navy" className="text-[11px]">
                        {service.highlight}
                      </Badge>
                    )}
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-brand-navy transition-colors group-hover:text-brand-teal-dark">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.shortDesc}
                  </p>

                  {/* Condition tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.conditions.slice(0, 2).map((cond) => (
                      <span
                        key={cond}
                        className="rounded-full border border-slate-200/80 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600"
                      >
                        {cond}
                      </span>
                    ))}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-brand-teal" />
                      {service.duration}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-brand-navy transition-colors hover:text-brand-teal"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                      <span className="text-slate-300" aria-hidden="true">
                        |
                      </span>
                      <button
                        type="button"
                        onClick={() => openBooking({ service: service.title })}
                        className="text-xs font-semibold text-brand-teal-dark transition-colors hover:text-brand-navy"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Service Detail Modal */}
      <InteractiveModal
        isOpen={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title || ''}
        subtitle={
          selectedService
            ? `Typical session length: ${selectedService.duration}`
            : ''
        }
      >
        {selectedService && (
          <div className="space-y-5">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {selectedService.fullDesc}
            </p>

            <div>
              <h4 className="mb-3 text-xs font-bold tracking-wider text-brand-navy uppercase">
                Common Conditions Treated
              </h4>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {selectedService.conditions.map((cond) => (
                  <li
                    key={cond}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-surface-canvas px-3.5 py-2.5 text-sm font-medium text-slate-700"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-teal" />
                    {cond}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={() => setSelectedService(null)}>
                Close
              </Button>
              <Button
                variant="teal"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  openBooking({ service: title });
                }}
              >
                <Calendar className="h-4 w-4" />
                Book This Treatment
              </Button>
            </div>
          </div>
        )}
      </InteractiveModal>
    </section>
  );
}
