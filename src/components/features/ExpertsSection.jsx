import { motion } from 'framer-motion';
import { Award, Calendar, Languages, Clock } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { TEAM_MEMBERS } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { fadeUp, staggerContainer, VIEWPORT_CONFIG } from '../../lib/motion';

export function ExpertsSection({ detailed = false }) {
  const { openBooking } = useAppointment();

  return (
    <section
      id="experts"
      className={detailed ? 'bg-surface-canvas py-16 sm:py-24' : 'bg-white py-20 sm:py-28'}
    >
      <div className="container-page">
        <SectionHeader
          eyebrow="Meet Our Experts"
          title="Guided by Licensed"
          highlight="Clinical Specialists"
          description="Your recovery is led exclusively by postgraduate physiotherapists with specialized certifications in orthopedic, sports, and neurological rehabilitation."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {TEAM_MEMBERS.map((member) => (
            <motion.article
              key={member.id}
              variants={fadeUp}
              className="group flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-200/80 bg-surface-canvas transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-teal/40 hover:bg-white hover:shadow-[var(--shadow-card-hover)]"
            >
              {/* Portrait */}
              <div className="relative aspect-[4/4.2] overflow-hidden bg-slate-100">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navy-dark/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2">
                  <Badge tone="light" className="border-white/30 bg-brand-navy-dark/60 text-white">
                    <Award className="h-3.5 w-3.5 text-brand-teal-light" />
                    {member.experience}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold text-brand-navy">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-brand-teal-dark">
                  {member.role}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {member.credentials}
                </p>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                  {member.bio}
                </p>

                {detailed && (
                  <div className="mt-5 space-y-2 rounded-2xl border border-slate-200/70 bg-white p-3.5 text-xs text-slate-600">
                    <p className="flex items-center gap-2">
                      <Languages className="h-3.5 w-3.5 text-brand-teal" />
                      <span>
                        <strong className="text-brand-navy">Languages:</strong>{' '}
                        {member.languages.join(', ')}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-brand-teal" />
                      <span>{member.availability}</span>
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-4">
                  <span className="truncate text-xs font-medium text-slate-500">
                    {member.specialty}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openBooking({ therapist: member.name })}
                    className="shrink-0"
                  >
                    <Calendar className="h-3.5 w-3.5" />
                    Book
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
