import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Calendar, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { CLINIC_INFO } from '../../data/clinicData';
import { useAppointment } from '../../context/AppointmentContext';
import { cn } from '../../lib/utils';
import { EASE_OUT_EXPO } from '../../lib/motion';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBooking } = useAppointment();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle utility topbar (desktop) */}
      <div
        className={cn(
          'hidden overflow-hidden border-b border-brand-navy/8 bg-brand-navy text-xs text-slate-200 transition-all duration-300 lg:block',
          scrolled ? 'max-h-0 border-b-0 opacity-0' : 'max-h-10 opacity-100'
        )}
      >
        <div className="container-page flex h-9 items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 text-slate-100/90">
              <Clock className="h-3.5 w-3.5 text-brand-teal-light" />
              Mon – Fri: 7:30 AM – 8:30 PM &nbsp;|&nbsp; Sat: 8:00 AM – 6:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-slate-300">Direct Desk:</span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-brand-teal-light"
            >
              <Phone className="h-3.5 w-3.5" />
              {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={cn(
          'w-full border-b transition-all duration-300',
          scrolled
            ? 'border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-14px_rgba(1,58,99,0.14)] backdrop-blur-xl'
            : 'border-slate-200/50 bg-white/80 backdrop-blur-md'
        )}
      >
        <div className="container-page flex h-[72px] items-center justify-between gap-4 sm:h-[78px]">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-teal"
            aria-label="PhysioCare Home"
          >
            <img
              src="/physiocare-logo-with-name-and-tagline.png"
              alt="PhysioCare — Physiotherapy & Rehabilitation Centre"
              className="h-11 w-auto object-contain sm:h-12"
            />
          </Link>

          {/* Desktop Navigation Pills */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 rounded-full border border-slate-200/80 bg-surface-canvas p-1.5 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200',
                    isActive
                      ? 'text-brand-navy'
                      : 'text-slate-600 hover:text-brand-navy'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white shadow-sm ring-1 ring-slate-200/80"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <a
              href={CLINIC_INFO.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-brand-sky xl:inline-flex"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-mint text-brand-teal-dark">
                <Phone className="h-3.5 w-3.5" />
              </span>
              {CLINIC_INFO.phone}
            </a>
            <Button
              variant="teal"
              size="md"
              onClick={() => openBooking()}
              className="shrink-0"
            >
              <Calendar className="h-4 w-4" />
              Book Appointment
            </Button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-brand-navy transition-colors hover:border-brand-teal hover:bg-brand-mint md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[72px] z-30 bg-brand-navy-dark/45 backdrop-blur-xs md:hidden"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="absolute right-0 left-0 z-40 border-b border-slate-200 bg-white px-5 pt-4 pb-6 shadow-2xl md:hidden"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors',
                        isActive
                          ? 'bg-brand-mint text-brand-navy ring-1 ring-brand-teal/20'
                          : 'text-slate-700 hover:bg-surface-muted'
                      )
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
              </nav>

              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-5">
                <Button
                  variant="teal"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setMobileOpen(false);
                    openBooking();
                  }}
                >
                  <Calendar className="h-4 w-4" />
                  Book Appointment
                </Button>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-surface-canvas px-5 py-3 text-sm font-semibold text-brand-navy"
                >
                  <Phone className="h-4 w-4 text-brand-teal" />
                  Call {CLINIC_INFO.phone}
                </a>
                <p className="pt-1 text-center text-xs text-slate-500">
                  Mon – Fri: 7:30 AM – 8:30 PM • Sat: 8:00 AM – 6:00 PM
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
