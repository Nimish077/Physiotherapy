import { motion } from 'framer-motion';
import {
  Target,
  Eye,
  UserCheck,
  Microscope,
  Sparkles,
  ClipboardCheck,
  CalendarClock,
  HeartPulse,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { AnimatedCounter } from '../components/ui/AnimatedCounter';
import { ServicesShowcase } from '../components/features/ServicesShowcase';
import { ApproachesSection } from '../components/features/ApproachesSection';
import { ExpertsSection } from '../components/features/ExpertsSection';
import { FacilitiesSection } from '../components/features/FacilitiesSection';
import { CtaBanner } from '../components/features/CtaBanner';
import {
  CLINIC_MILESTONES,
  HERO_METRICS,
  WHY_CHOOSE_US,
} from '../data/clinicData';
import { useAppointment } from '../context/AppointmentContext';
import { EASE_OUT_EXPO, fadeUp, staggerContainer, VIEWPORT_CONFIG } from '../lib/motion';

const WHY_ICONS = {
  UserCheck,
  Microscope,
  Sparkles,
  ClipboardCheck,
  CalendarClock,
  HeartPulse,
};

export function AboutPage() {
  const { openBooking } = useAppointment();

  return (
    <PageTransition>
      {/* Page Hero */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-24">
        <div
          className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-brand-teal/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <Badge tone="light" dot className="mb-4 uppercase">
                About PhysioCare
              </Badge>
              <h1 className="text-4xl leading-[1.1] font-extrabold tracking-tight sm:text-5xl">
                Dedicated to Restoring{' '}
                <span className="text-brand-teal-light">Confident Movement</span>{' '}
                Since 2012
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                We created PhysioCare around a simple promise: every patient
                deserves an accurate diagnosis, attentive one-on-one therapy,
                and an empowering roadmap back to the activities they love.
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button variant="white" size="lg" onClick={() => openBooking()}>
                  <Calendar className="h-4 w-4 text-brand-teal-dark" />
                  Book an Assessment
                </Button>
                <Button variant="outlineLight" size="lg" to="/contact">
                  Contact Our Team
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-2 backdrop-blur-sm">
                <img
                  src="/images/about-clinic.jpg"
                  alt="PhysioCare clinic reception and sunlit therapy studio"
                  className="aspect-[16/11] w-full rounded-[1.5rem] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-surface-canvas py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-[var(--shadow-soft)] sm:p-10"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-brand-navy">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                To deliver accessible, science-led physiotherapy that resolves
                the root cause of pain—combining compassionate hands-on care,
                personalized exercise science, and clear patient education so
                every individual builds lasting physical resilience.
              </p>
            </motion.article>

            <motion.article
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="rounded-[2rem] border border-brand-navy/10 bg-gradient-to-br from-brand-navy to-brand-navy-light p-8 text-white shadow-[var(--shadow-soft)] sm:p-10"
            >
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white/15 text-brand-teal-light backdrop-blur-sm">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">Our Vision</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                To set the regional benchmark for multidisciplinary
                rehabilitation—where athletes, professionals, surgical patients,
                and seniors feel genuinely heard inside an uplifting clinic
                built for whole-person recovery.
              </p>
            </motion.article>
          </div>

          {/* Stats Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8 lg:grid-cols-4">
            {HERO_METRICS.map((m) => (
              <div key={m.label} className="text-center">
                <p className="font-display text-3xl font-extrabold text-brand-teal-dark sm:text-4xl">
                  <AnimatedCounter value={m.value} suffix={m.suffix} />
                </p>
                <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Journey Timeline */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-page">
          <SectionHeader
            eyebrow="Our Journey"
            title="14+ Years of Growing"
            highlight="Clinical Expertise"
            description="What began as a two-room orthopedic practice has grown into a full-service rehabilitation centre trusted by surgeons, athletes, and families."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {CLINIC_MILESTONES.map((step) => (
              <motion.div
                key={step.year}
                variants={fadeUp}
                className="relative rounded-3xl border border-slate-200/80 bg-surface-canvas p-6 transition-all hover:-translate-y-1 hover:border-brand-teal/40 hover:bg-white hover:shadow-[var(--shadow-soft)]"
              >
                <span className="inline-block rounded-full bg-brand-navy px-3.5 py-1 font-display text-xs font-extrabold tracking-wider text-white">
                  {step.year}
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Detailed Physiotherapist Profiles */}
      <ExpertsSection detailed />

      {/* Why Patients Choose Us */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeader
            eyebrow="Why Choose PhysioCare"
            title="Care Standards That"
            highlight="Set Us Apart"
            description="We replace rushed multi-patient clinics with attentive, measurable, transparent physiotherapy."
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_CHOOSE_US.map((item) => {
              const Icon = WHY_ICONS[item.icon] || CheckCircle2;
              return (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="rounded-3xl border border-slate-200/80 bg-surface-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-teal/35 hover:bg-white hover:shadow-[var(--shadow-soft)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-brand-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Detailed Services & Specializations */}
      <ServicesShowcase compact />

      {/* Treatment Methods & Rehabilitation Approaches */}
      <ApproachesSection />

      {/* Facilities & Patient Care Approach */}
      <FacilitiesSection />

      {/* Appointment CTA */}
      <CtaBanner
        eyebrow="Visit Our Centre"
        title="Experience attentive, science-backed physiotherapy firsthand."
        description="Schedule your initial assessment today or reach out to our care desk with any questions about post-surgery or sports recovery."
      />
    </PageTransition>
  );
}
