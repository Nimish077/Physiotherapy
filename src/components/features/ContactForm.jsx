import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Calendar,
  MessageSquare,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { contactFormSchema } from '../../lib/schemas';
import { SERVICES, TIME_SLOTS } from '../../data/clinicData';
import { cn, formatDateLabel } from '../../lib/utils';
import { EASE_OUT_EXPO } from '../../lib/motion';

function getTodayIso() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`;
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    mode: 'onTouched',
    defaultValues: {
      inquiryType: 'appointment',
      name: '',
      email: '',
      phone: '',
      service: '',
      preferredDate: getTodayIso(),
      preferredSlot: TIME_SLOTS[1],
      message: '',
    },
  });

  const inquiryType = useWatch({ control, name: 'inquiryType' });
  const messageValue = useWatch({ control, name: 'message' }) || '';
  const messageLength = messageValue.length;

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 750));
    setSubmitted(values);
    toast.success(
      values.inquiryType === 'appointment'
        ? 'Appointment enquiry sent!'
        : 'Message sent successfully!',
      {
        description:
          'Local preview only — no external form or backend was called.',
      }
    );
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: EASE_OUT_EXPO }}
        className="rounded-3xl border border-brand-teal/25 bg-white p-8 text-center shadow-[var(--shadow-soft)] sm:p-10"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-mint text-brand-teal-dark">
          <CheckCircle2 className="h-9 w-9" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-brand-navy">
          We’ve received your{' '}
          {submitted.inquiryType === 'appointment' ? 'appointment enquiry' : 'message'}!
        </h3>
        <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600">
          Thank you, <span className="font-semibold text-brand-navy">{submitted.name}</span>.
          Our team reviews all enquiries promptly. (Note: this is a local frontend
          demo, so no data left your browser.)
        </p>

        <dl className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-slate-200/80 bg-surface-canvas p-5 text-left text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Email</dt>
            <dd className="font-medium text-brand-navy">{submitted.email}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Phone</dt>
            <dd className="font-medium text-brand-navy">{submitted.phone}</dd>
          </div>
          {submitted.inquiryType === 'appointment' && submitted.service && (
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Service</dt>
              <dd className="font-semibold text-brand-teal-dark">{submitted.service}</dd>
            </div>
          )}
          {submitted.inquiryType === 'appointment' && submitted.preferredDate && (
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Preferred Slot</dt>
              <dd className="font-medium text-brand-navy">
                {formatDateLabel(submitted.preferredDate)} • {submitted.preferredSlot}
              </dd>
            </div>
          )}
        </dl>

        <Button
          variant="outline"
          className="mt-7"
          onClick={() => {
            setSubmitted(null);
            reset({
              inquiryType: 'appointment',
              name: '',
              email: '',
              phone: '',
              service: '',
              preferredDate: getTodayIso(),
              preferredSlot: TIME_SLOTS[1],
              message: '',
            });
          }}
        >
          Send Another Enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-9"
    >
      {/* Mode Toggle */}
      <div className="mb-7">
        <span className="mb-2.5 block text-xs font-semibold tracking-wider text-slate-500 uppercase">
          How can we help you?
        </span>
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200/80 bg-surface-canvas p-1.5">
          {[
            { id: 'appointment', label: 'Appointment Enquiry', icon: Calendar },
            { id: 'general', label: 'General Question', icon: MessageSquare },
          ].map(({ id, label, icon: Icon }) => {
            const active = inquiryType === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() =>
                  setValue('inquiryType', id, { shouldValidate: true })
                }
                className={cn(
                  'relative flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors sm:text-sm',
                  active ? 'text-white' : 'text-slate-600 hover:text-brand-navy'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="contactModePill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-brand-navy shadow-sm"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
          >
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Enter your full name"
            {...register('name')}
            aria-invalid={Boolean(errors.name)}
            className={cn(
              'w-full rounded-xl border bg-surface-canvas/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none',
              errors.name ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
            )}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email & Phone */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="name@example.com"
              {...register('email')}
              aria-invalid={Boolean(errors.email)}
              className={cn(
                'w-full rounded-xl border bg-surface-canvas/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none',
                errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
              )}
            />
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Phone Number *
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="+91 98XXX XXXXX"
              {...register('phone')}
              aria-invalid={Boolean(errors.phone)}
              className={cn(
                'w-full rounded-xl border bg-surface-canvas/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none',
                errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
              )}
            />
            {errors.phone && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Appointment-specific fields */}
        <AnimatePresence initial={false}>
          {inquiryType === 'appointment' && (
            <motion.div
              key="appointment-fields"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="overflow-hidden"
            >
              <div className="space-y-5 rounded-2xl border border-brand-teal/15 bg-brand-mint/35 p-4 sm:p-5">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-brand-navy uppercase"
                  >
                    Treatment / Consultation Type *
                  </label>
                  <select
                    id="contact-service"
                    {...register('service')}
                    aria-invalid={Boolean(errors.service)}
                    className={cn(
                      'w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:outline-none',
                      errors.service ? 'border-rose-400' : 'border-slate-200'
                    )}
                  >
                    <option value="">Choose a treatment...</option>
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.title}>
                        {svc.title}
                      </option>
                    ))}
                    <option value="First-Time Full Assessment">
                      First-Time Full Assessment
                    </option>
                  </select>
                  {errors.service && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-brand-navy uppercase"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      min={getTodayIso()}
                      {...register('preferredDate')}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-brand-teal focus:outline-none"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.preferredDate.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-slot"
                      className="mb-1.5 block text-xs font-semibold tracking-wide text-brand-navy uppercase"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="contact-slot"
                      {...register('preferredSlot')}
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 focus:border-brand-teal focus:outline-none"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Message */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Message *
            </label>
            <span className="text-[11px] font-medium text-slate-400 tabular-nums">
              {messageLength}/800
            </span>
          </div>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="Describe your symptoms, questions, or ideal appointment time..."
            {...register('message')}
            aria-invalid={Boolean(errors.message)}
            className={cn(
              'w-full resize-none rounded-xl border bg-surface-canvas/50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none',
              errors.message ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
            )}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          variant="teal"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending Enquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              {inquiryType === 'appointment'
                ? 'Request Appointment'
                : 'Send Message'}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
