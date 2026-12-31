import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { SOCIAL_ICON_MAP } from '../components/ui/SocialIcons';
import { PageTransition } from '../components/layout/PageTransition';
import { ContactForm } from '../components/features/ContactForm';
import { FaqSection } from '../components/features/FaqSection';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { CLINIC_INFO, FAQS } from '../data/clinicData';
import { EASE_OUT_EXPO, fadeUp, VIEWPORT_CONFIG } from '../lib/motion';

export function ContactPage() {
  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-brand-navy py-16 text-white sm:py-20">
        <div
          className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-30"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-20 left-1/3 h-72 w-72 rounded-full bg-brand-teal/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="container-page relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <Badge tone="light" dot className="mb-4 uppercase">
              Contact &amp; Appointments
            </Badge>
            <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              Let’s Start Your{' '}
              <span className="text-brand-teal-light">Recovery Conversation</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-200 sm:text-lg">
              Request an appointment slot, ask about a specific condition, or
              speak directly with our patient care desk.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-surface-canvas py-16 sm:py-24">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Form */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <ContactForm />
            </motion.div>

            {/* Right: Clinic Details */}
            <motion.aside
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_CONFIG}
              className="space-y-6 lg:col-span-5"
            >
              {/* Contact Cards */}
              <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7">
                <h2 className="text-xl font-bold text-brand-navy">
                  Reach Our Desk Directly
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  We respond promptly during clinic operating hours.
                </p>

                <ul className="mt-6 space-y-5 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-brand-navy">Clinic Address</p>
                      <p className="mt-0.5 leading-relaxed text-slate-600">
                        {CLINIC_INFO.addressLine1}
                        <br />
                        {CLINIC_INFO.addressLine2}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                      <Phone className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-brand-navy">Phone &amp; Desk</p>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="mt-0.5 block font-semibold text-brand-teal-dark hover:underline"
                      >
                        {CLINIC_INFO.phone}
                      </a>
                      <p className="text-xs text-slate-500">
                        Reception: {CLINIC_INFO.emergencyPhone}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-brand-navy">Email</p>
                      <a
                        href={CLINIC_INFO.emailHref}
                        className="mt-0.5 block font-semibold text-brand-teal-dark hover:underline"
                      >
                        {CLINIC_INFO.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal-dark">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-brand-navy">Opening Hours</p>
                      <div className="mt-1 space-y-1 text-slate-600">
                        {CLINIC_INFO.hours.map((entry) => (
                          <p key={entry.day}>
                            <span className="font-semibold text-slate-700">
                              {entry.day}:
                            </span>{' '}
                            {entry.time}
                          </p>
                        ))}
                      </div>
                    </div>
                  </li>
                </ul>

                {/* Social Media Links */}
                <div className="mt-7 border-t border-slate-100 pt-6">
                  <p className="mb-3 text-xs font-bold tracking-wider text-slate-500 uppercase">
                    Follow PhysioCare
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {CLINIC_INFO.socials.map((social) => {
                      const Icon = SOCIAL_ICON_MAP[social.name] || Mail;
                      return (
                        <a
                          key={social.name}
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-surface-canvas px-3.5 py-2.5 text-xs font-semibold text-brand-navy transition-all hover:border-brand-teal hover:bg-brand-mint"
                        >
                          <Icon className="h-4 w-4 text-brand-teal-dark" />
                          <span className="truncate">{social.name}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Location Preview Card (zero broken iframe offline) */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-brand-navy p-6 text-white shadow-[var(--shadow-soft)]">
                <div
                  className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-35"
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal text-white">
                      <Navigation className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="font-bold">Find Us in Andheri West</h3>
                      <p className="text-xs text-slate-300">
                        Wheelchair accessible • Dedicated patient parking
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-slate-200">
                    Located 4 minutes from Lower Oshiwara Metro Station, inside
                    Wellness Plaza (2nd Floor, Lift Available).
                  </p>
                  <Button
                    variant="white"
                    size="sm"
                    href={CLINIC_INFO.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5"
                  >
                    Open Directions
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* Quick FAQs */}
      <FaqSection items={FAQS.slice(0, 3)} className="bg-white" />
    </PageTransition>
  );
}
