import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { HeroSection } from '../components/features/HeroSection';
import { ServicesShowcase } from '../components/features/ServicesShowcase';
import { ApproachesSection } from '../components/features/ApproachesSection';
import { ExpertsSection } from '../components/features/ExpertsSection';
import { TestimonialsSection } from '../components/features/TestimonialsSection';
import { FacilitiesSection } from '../components/features/FacilitiesSection';
import { FaqSection } from '../components/features/FaqSection';
import { CtaBanner } from '../components/features/CtaBanner';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { fadeUp, VIEWPORT_CONFIG } from '../lib/motion';

export function HomePage() {
  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Brief Introduction to PhysioCare */}
      <section className="relative bg-white py-16 sm:py-24">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="relative lg:col-span-6"
            >
              <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-surface-canvas p-2 shadow-[var(--shadow-soft)]">
                <img
                  src="/images/about-clinic.jpg"
                  alt="Warm sunlit reception lounge and rehabilitation floor at PhysioCare"
                  className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
                />
              </div>
              <div className="glass-panel mt-4 flex items-center gap-3 rounded-2xl p-4 shadow-lg sm:absolute sm:right-6 sm:-bottom-6 sm:mt-0 sm:max-w-xs">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-navy text-white">
                  <HeartHandshake className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-navy">
                    Patient-First Philosophy
                  </p>
                  <p className="text-xs text-slate-600">
                    Unrushed 1-on-1 visits designed around comfort &amp; dignity.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="lg:col-span-6"
            >
              <Badge tone="teal" dot className="mb-4 uppercase">
                Welcome to PhysioCare
              </Badge>
              <h2 className="text-3xl leading-[1.15] font-bold tracking-[-0.025em] text-brand-navy sm:text-4xl">
                Where Clinical Precision Meets{' '}
                <span className="text-brand-teal">Warm Human Care</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Founded in 2012, PhysioCare Physiotherapy &amp; Rehabilitation
                Centre combines specialist orthopedic knowledge, modern sports
                medicine technology, and deeply personal attention—helping you
                understand your injury, heal steadily, and stay pain-free long
                after discharge.
              </p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  'Postgraduate MPT & DPT team',
                  'Private sound-insulated suites',
                  'Direct surgeon coordination',
                  'Measurable weekly progress tracking',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-semibold text-brand-navy"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-teal" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button variant="primary" size="lg" to="/about" className="group">
                  Learn More About Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button variant="ghost" size="lg" to="/contact">
                  <Sparkles className="h-4 w-4 text-brand-teal" />
                  Plan Your Visit
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Services & Treatments Overview */}
      <ServicesShowcase />

      {/* 4. Treatment Approaches & Specializations */}
      <ApproachesSection />

      {/* 5. Meet Our Experts */}
      <ExpertsSection />

      {/* 6. Patient Testimonials */}
      <TestimonialsSection />

      {/* 7. Facilities & Infrastructure Highlights */}
      <FacilitiesSection />

      {/* 8. FAQs */}
      <FaqSection />

      {/* 9. Appointment Booking CTA */}
      <CtaBanner />
    </PageTransition>
  );
}
