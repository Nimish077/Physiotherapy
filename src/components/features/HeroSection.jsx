import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Star,
  ShieldCheck,
  Clock,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { AnimatedCounter } from '../ui/AnimatedCounter';
import { HERO_METRICS } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { scrollToSection } from '../../lib/utils';
import { EASE_OUT_EXPO, fadeUp } from '../../lib/motion';

export function HeroSection() {
  const { openBooking } = useAppointment();

  return (
    <section className="relative overflow-hidden bg-surface-canvas pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      {/* Ambient architectural background shapes */}
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[540px] w-[540px] rounded-full bg-brand-teal/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-40 -left-24 h-[420px] w-[420px] rounded-full bg-brand-navy/6 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[560px] opacity-60 [mask-image:linear-gradient(to_bottom,white,transparent)]"
        aria-hidden="true"
      />

      <div className="container-page relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            >
              <Badge tone="teal" dot className="mb-5">
                Evidence-Based Physiotherapy &amp; Rehabilitation
              </Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="text-[2.35rem] leading-[1.09] font-extrabold tracking-[-0.03em] text-brand-navy sm:text-5xl lg:text-[3.5rem]"
            >
              Move Without Pain.{' '}
              <span className="text-gradient-brand">Recover Stronger</span>{' '}
              Than Before.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              One-on-one orthopedic manual therapy, sports injury rehab, and
              neurological care inside a serene, modern centre—built around your
              body, schedule, and long-term mobility goals.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <Button
                variant="teal"
                size="lg"
                onClick={() => openBooking()}
                className="group"
              >
                <Calendar className="h-4 w-4" />
                Book an Assessment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection('services')}
              >
                Explore Treatments
              </Button>
            </motion.div>

            {/* Trust Micro-List */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-600"
            >
              {[
                'No referral needed',
                '1-on-1 50-min sessions',
                'Same-week appointments',
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-teal" />
                  {item}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Visual Showcase */}
          <div className="relative lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12, ease: EASE_OUT_EXPO }}
              className="relative"
            >
              {/* Soft decorative offset frame */}
              <div
                className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-brand-navy/10 via-brand-teal/15 to-transparent blur-md sm:-inset-4"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-2 shadow-[var(--shadow-glass)]">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[1.5rem] sm:aspect-[16/10.5]">
                  <img
                    src="/images/hero-physio.jpg"
                    alt="PhysioCare physiotherapist guiding a smiling patient through shoulder mobility rehabilitation in a sunlit modern studio"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy-dark/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />

                  {/* Bottom-left subtle overlay tag */}
                  <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3">
                    <div className="glass-panel inline-flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 shadow-lg">
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-brand-teal text-white">
                        <ShieldCheck className="h-4 w-4" />
                      </span>
                      <div className="text-left leading-tight">
                        <p className="text-xs font-bold text-brand-navy">
                          Certified Specialists
                        </p>
                        <p className="text-[11px] text-slate-600">
                          MPT, DPT &amp; COMT Team
                        </p>
                      </div>
                    </div>

                    <div className="glass-panel hidden items-center gap-2 rounded-2xl px-3.5 py-2.5 shadow-lg sm:inline-flex">
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                      </span>
                      <span className="text-xs font-semibold text-brand-navy">
                        Accepting New Patients
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Google Rating Badge (Top Right) */}
              <motion.div
                initial={{ opacity: 0, x: 18, y: -10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.7, delay: 0.42, ease: EASE_OUT_EXPO }}
                className="glass-panel absolute -top-4 right-3 hidden rounded-2xl px-4 py-3 shadow-[var(--shadow-glass)] sm:flex sm:items-center sm:gap-3 lg:-right-5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                  <Star className="h-5 w-5 fill-amber-400" />
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-extrabold text-brand-navy">
                    4.9 / 5.0
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    640+ Verified Reviews
                  </p>
                </div>
              </motion.div>

              {/* Floating Hours Card (Bottom Left on Desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.52, ease: EASE_OUT_EXPO }}
                className="glass-panel absolute -bottom-5 left-6 hidden items-center gap-2.5 rounded-2xl px-4 py-2.5 shadow-[var(--shadow-glass)] lg:flex"
              >
                <Clock className="h-4 w-4 text-brand-teal" />
                <span className="text-xs font-semibold text-brand-navy">
                  Extended hours till 8:30 PM
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="mt-14 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:mt-20 sm:gap-6 sm:p-8 lg:grid-cols-4"
        >
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col items-center text-center sm:items-start sm:text-left ${
                idx < HERO_METRICS.length - 1
                  ? 'lg:border-r lg:border-slate-100 lg:pr-6'
                  : ''
              }`}
            >
              <p className="font-display text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-1 text-xs font-medium text-slate-600 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
