import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, CheckCircle2 } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { InteractiveModal } from '../ui/InteractiveModal';
import { FACILITIES } from '../../data/clinicData';
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from '../../lib/motion';

export function FacilitiesSection() {
  const [lightboxItem, setLightboxItem] = useState(null);
  const [featured, ...others] = FACILITIES;

  return (
    <section id="facilities" className="bg-surface-canvas py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          eyebrow="Facilities & Infrastructure"
          title="Designed to Feel"
          highlight="Restorative, Not Clinical"
          description="Step inside sunlit treatment suites, hospital-grade recovery modalities, and an open rehabilitation gym crafted for safe, focused healing."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid gap-6 lg:grid-cols-12"
        >
          {/* Featured Large Facility Card */}
          <motion.article
            variants={fadeUp}
            className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[var(--shadow-soft)] lg:col-span-7"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(featured)}
              className="relative aspect-[16/10] w-full overflow-hidden text-left lg:flex-1"
              aria-label={`Inspect ${featured.title}`}
            >
              <img
                src={featured.image}
                alt={featured.title}
                className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy-dark/75 via-brand-navy-dark/20 to-transparent"
                aria-hidden="true"
              />
              <span className="glass-panel absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-brand-navy shadow-md transition-transform group-hover:scale-110">
                <Expand className="h-4 w-4" />
              </span>
              <div className="absolute right-6 bottom-6 left-6 text-white">
                <span className="inline-block rounded-full bg-brand-teal px-3 py-1 text-[11px] font-bold tracking-wider uppercase">
                  Flagship Floor
                </span>
                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-200">
                  {featured.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {featured.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          </motion.article>

          {/* Right Stacked Cards */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {others.map((facility) => (
              <motion.article
                key={facility.id}
                variants={fadeUp}
                className="group overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(facility)}
                  className="flex h-full w-full flex-col text-left"
                  aria-label={`Inspect ${facility.title}`}
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <img
                      src={facility.image}
                      alt={facility.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.05]"
                    />
                    <span className="glass-panel absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full text-brand-navy shadow-sm opacity-90 transition-transform group-hover:scale-110">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-brand-navy">
                      {facility.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {facility.desc}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {facility.specs.map((spec) => (
                        <span
                          key={spec}
                          className="rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-teal-dark"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <InteractiveModal
        isOpen={Boolean(lightboxItem)}
        onClose={() => setLightboxItem(null)}
        title={lightboxItem?.title || ''}
        subtitle="PhysioCare Clinic Infrastructure"
        maxWidth="max-w-3xl"
      >
        {lightboxItem && (
          <div className="space-y-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              {lightboxItem.desc}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {lightboxItem.specs.map((spec) => (
                <span
                  key={spec}
                  className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/20 bg-brand-mint px-3.5 py-1.5 text-xs font-semibold text-brand-navy"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-teal" />
                  {spec}
                </span>
              ))}
            </div>
          </div>
        )}
      </InteractiveModal>
    </section>
  );
}
