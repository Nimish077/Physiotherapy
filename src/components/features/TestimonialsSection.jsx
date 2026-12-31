import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { TESTIMONIALS } from '../../data/clinicData';
import { cn } from '../../lib/utils';
import { EASE_OUT_EXPO } from '../../lib/motion';

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const nextSlide = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const variants = {
    enter: (dir) => ({ opacity: 0, x: dir > 0 ? 36 : -36 }),
    center: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.42, ease: EASE_OUT_EXPO },
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -36 : 36,
      transition: { duration: 0.28, ease: EASE_OUT_EXPO },
    }),
  };

  return (
    <section
      className="relative overflow-hidden bg-brand-navy py-20 text-white sm:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Decorative subtle pattern and glow */}
      <div
        className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-teal/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-brand-navy-light/50 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Header + Rating Card */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Patient Stories"
              title="Real Recoveries,"
              highlight="Honest Voices"
              description="Hear from athletes, desk professionals, seniors, and new mothers who trusted PhysioCare to get back to moving comfortably."
              align="left"
              tone="light"
            />

            <div className="mt-8 inline-flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
              <div>
                <p className="font-display text-3xl font-extrabold text-white">
                  4.9
                  <span className="text-base font-medium text-slate-300">
                    /5
                  </span>
                </p>
                <div className="mt-1 flex items-center gap-0.5 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-400" />
                  ))}
                </div>
              </div>
              <div className="h-10 w-px bg-white/15" aria-hidden="true" />
              <div className="text-xs leading-relaxed text-slate-200">
                <p className="font-bold text-white">640+ Verified Reviews</p>
                <p>Across Google &amp; clinic surveys</p>
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:border-brand-teal-light hover:bg-brand-teal"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:border-brand-teal-light hover:bg-brand-teal"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="ml-2 flex items-center gap-2">
                {TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx > index ? 1 : -1);
                      setIndex(idx);
                    }}
                    aria-label={`View review from ${item.name}`}
                    className={cn(
                      'h-2 rounded-full transition-all duration-300',
                      idx === index
                        ? 'w-7 bg-brand-teal-light'
                        : 'w-2 bg-white/30 hover:bg-white/55'
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Animated Review Card */}
          <div className="lg:col-span-7">
            <div className="relative min-h-[290px] sm:min-h-[270px]">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.figure
                  key={active.id}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white p-7 text-slate-800 shadow-2xl sm:p-10"
                >
                  <Quote
                    className="pointer-events-none absolute top-6 right-7 h-16 w-16 text-brand-mint"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[...Array(active.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-mint px-3 py-1 text-[11px] font-bold text-brand-teal-dark">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {active.outcome}
                    </span>
                  </div>

                  <blockquote className="relative z-10 mt-6 text-base leading-relaxed font-medium text-brand-navy sm:text-lg lg:text-[19px]">
                    “{active.quote}”
                  </blockquote>

                  <figcaption className="relative z-10 mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                    <div>
                      <p className="font-display text-base font-bold text-brand-navy">
                        {active.name}
                      </p>
                      <p className="text-xs font-medium text-slate-500">
                        {active.role}
                      </p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-surface-canvas px-3 py-1 text-[11px] font-semibold text-slate-600">
                      {active.treatment}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
