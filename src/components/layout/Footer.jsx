import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Send,
} from 'lucide-react';
import { SOCIAL_ICON_MAP } from '../ui/SocialIcons';
import { CLINIC_INFO, SERVICES } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const { openBooking } = useAppointment();

  const handleSubscribe = (event) => {
    event.preventDefault();
    const trimmed = newsletterEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast.error('Please enter a valid email address to subscribe.');
      return;
    }
    toast.success('Subscribed to PhysioCare Mobility Notes!', {
      description: 'You will receive monthly recovery & posture guides.',
    });
    setNewsletterEmail('');
  };

  return (
    <footer className="relative overflow-hidden bg-brand-navy-dark text-slate-200">
      {/* Subtle decorative glow */}
      <div
        className="pointer-events-none absolute -top-32 right-0 h-80 w-80 rounded-full bg-brand-teal/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-navy-light/30 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative z-10 pt-16 pb-10 sm:pt-20">
        {/* Top Brand + Newsletter Strip */}
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-1.5 shadow-md">
                <img
                  src="/physiocare-icon.png"
                  alt="PhysioCare emblem"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-extrabold tracking-[0.06em] text-white">
                  PHYSIO<span className="text-brand-teal-light">CARE</span>
                </p>
                <p className="text-[11px] font-medium tracking-[0.2em] text-brand-teal-light/90 uppercase">
                  Physiotherapy &amp; Rehabilitation Centre
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
              Evidence-based manual therapy, sports rehabilitation, orthopedic
              recovery, and neurological care delivered 1-on-1 in a calm, modern
              healing environment.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-6">
              <p className="text-sm font-semibold text-white">
                Monthly Mobility &amp; Posture Tips
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Quick desk resets, injury-prevention cues, and clinic updates.
              </p>
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-4 flex flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-full border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-300/70 focus:border-brand-teal-light focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-teal-light hover:text-brand-navy-dark"
                >
                  Subscribe
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Homepage', to: '/' },
                { label: 'About Our Centre', to: '/about' },
                { label: 'Contact & Directions', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="group inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-brand-teal-light"
                  >
                    <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="group inline-flex items-center gap-1.5 text-brand-teal-light transition-colors hover:text-white"
                >
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  Book an Appointment
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Treatments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => openBooking({ service: service.title })}
                    className="text-left text-slate-300 transition-colors hover:text-brand-teal-light"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Contact Desk
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-light" />
                <span>
                  {CLINIC_INFO.addressLine1}
                  <br />
                  {CLINIC_INFO.addressLine2}
                </span>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-brand-teal-light" />
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-brand-teal-light" />
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Clinic Hours & Socials */}
          <div>
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Clinic Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {CLINIC_INFO.hours.map((entry) => (
                <li key={entry.day} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal-light" />
                  <div>
                    <span className="font-semibold text-white">{entry.day}:</span>{' '}
                    <span>{entry.time}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2.5">
              {CLINIC_INFO.socials.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.name] || Mail;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`PhysioCare on ${social.name}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition-all hover:-translate-y-0.5 hover:border-brand-teal-light hover:bg-brand-teal hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.
          </p>
          <p className="text-slate-400">
            Frontend demonstration build — local appointment &amp; enquiry preview.
          </p>
        </div>
      </div>
    </footer>
  );
}
