import { motion } from 'framer-motion';
import { Calendar, Phone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { CLINIC_INFO } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { fadeUp, VIEWPORT_CONFIG } from '../../lib/motion';

export function CtaBanner({
  eyebrow = 'Start Your Recovery Today',
  title = 'Ready to get back to moving comfortably and confidently?',
  description = 'Book a comprehensive 50-minute 1-on-1 assessment with our physiotherapy specialists. Same-week morning, evening, and Saturday slots available.',
}) {
  const { openBooking } = useAppointment();

  return (
    <section className="bg-surface-canvas px-0 py-14 sm:py-20">
      <div className="container-page">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="relative overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-brand-navy-dark via-brand-navy to-brand-teal-dark px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16 lg:text-left"
        >
          {/* Decorative glow & grid */}
          <div
            className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-teal-light/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.2em] text-brand-teal-light uppercase">
                {eyebrow}
              </p>
              <h2 className="mt-3 text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <Button
                variant="white"
                size="lg"
                onClick={() => openBooking()}
                className="group whitespace-nowrap"
              >
                <Calendar className="h-4 w-4 text-brand-teal-dark" />
                Book Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                href={CLINIC_INFO.phoneHref}
                className="whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                {CLINIC_INFO.phone}
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
