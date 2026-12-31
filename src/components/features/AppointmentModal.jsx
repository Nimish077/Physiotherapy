import { useEffect, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { CalendarCheck2, CheckCircle2, Clock, Loader2 } from 'lucide-react';
import { InteractiveModal } from '../ui/InteractiveModal';
import { Button } from '../ui/Button';
import { useAppointment } from '../../context/AppointmentContext';
import { appointmentModalSchema } from '../../lib/schemas';
import { SERVICES, TEAM_MEMBERS, TIME_SLOTS } from '../../data/clinicData';
import { cn, formatDateLabel } from '../../lib/utils';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function AppointmentModal() {
  const { isOpen, preset, closeBooking } = useAppointment();
  const [confirmation, setConfirmation] = useState(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(appointmentModalSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      service: '',
      therapist: 'First Available Specialist',
      preferredDate: getTodayIso(),
      timeSlot: TIME_SLOTS[1],
      notes: '',
    },
  });

  const selectedSlot = useWatch({ control, name: 'timeSlot' });

  const handleClose = () => {
    setConfirmation(null);
    closeBooking();
  };

  useEffect(() => {
    if (isOpen) {
      reset({
        fullName: '',
        email: '',
        phone: '',
        service: preset.service || '',
        therapist: preset.therapist || 'First Available Specialist',
        preferredDate: getTodayIso(),
        timeSlot: TIME_SLOTS[1],
        notes: '',
      });
    }
  }, [isOpen, preset, reset]);

  const onSubmit = async (values) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    setConfirmation(values);
    toast.success('Appointment request received!', {
      description: `${values.service} on ${formatDateLabel(values.preferredDate)} at ${values.timeSlot}.`,
    });
  };

  return (
    <InteractiveModal
      isOpen={isOpen}
      onClose={handleClose}
      title={confirmation ? 'Request Confirmed' : 'Book Your Assessment'}
      subtitle={
        confirmation
          ? 'This is a local preview — our front desk would call within 2 hours to confirm.'
          : 'Reserve a 1-on-1 session with our physiotherapy specialists.'
      }
      maxWidth="max-w-xl"
    >
      {confirmation ? (
        <div className="py-4 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-mint text-brand-teal-dark">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h4 className="mt-4 text-xl font-bold text-brand-navy">
            Thank you, {confirmation.fullName}!
          </h4>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
            Your appointment enquiry has been logged locally with the details below.
          </p>

          <dl className="mt-6 space-y-2.5 rounded-2xl border border-slate-200/80 bg-surface-canvas p-5 text-left text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Treatment</dt>
              <dd className="font-semibold text-brand-navy">{confirmation.service}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Specialist</dt>
              <dd className="font-semibold text-brand-navy">{confirmation.therapist}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Date &amp; Time</dt>
              <dd className="font-semibold text-brand-teal-dark">
                {formatDateLabel(confirmation.preferredDate)} • {confirmation.timeSlot}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Contact</dt>
              <dd className="font-medium text-slate-700">{confirmation.phone}</dd>
            </div>
          </dl>

          <div className="mt-6 flex justify-center gap-3">
            <Button variant="primary" onClick={handleClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Full Name *
              </label>
              <input
                id="booking-name"
                type="text"
                placeholder="e.g. Aarav Patel"
                {...register('fullName')}
                aria-invalid={Boolean(errors.fullName)}
                className={cn(
                  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none',
                  errors.fullName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                )}
              />
              {errors.fullName && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Phone Number *
              </label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="+91 98XXX XXXXX"
                {...register('phone')}
                aria-invalid={Boolean(errors.phone)}
                className={cn(
                  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none',
                  errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                )}
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.phone.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="booking-email"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Email Address *
            </label>
            <input
              id="booking-email"
              type="email"
              placeholder="you@example.com"
              {...register('email')}
              aria-invalid={Boolean(errors.email)}
              className={cn(
                'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none',
                errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
              )}
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-service"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Treatment / Service *
              </label>
              <select
                id="booking-service"
                {...register('service')}
                aria-invalid={Boolean(errors.service)}
                className={cn(
                  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none',
                  errors.service ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                )}
              >
                <option value="">Select a treatment...</option>
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.title}>
                    {svc.title}
                  </option>
                ))}
                <option value="General Initial Assessment">
                  General Initial Assessment
                </option>
              </select>
              {errors.service && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.service.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-therapist"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Preferred Specialist
              </label>
              <select
                id="booking-therapist"
                {...register('therapist')}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none"
              >
                <option value="First Available Specialist">
                  First Available Specialist
                </option>
                {TEAM_MEMBERS.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-date"
                className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
              >
                Preferred Date *
              </label>
              <input
                id="booking-date"
                type="date"
                min={getTodayIso()}
                {...register('preferredDate')}
                aria-invalid={Boolean(errors.preferredDate)}
                className={cn(
                  'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none',
                  errors.preferredDate ? 'border-rose-400 bg-rose-50/30' : 'border-slate-200'
                )}
              />
              {errors.preferredDate && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.preferredDate.message}
                </p>
              )}
            </div>

            <div className="flex items-end">
              <div className="flex w-full items-center gap-2 rounded-xl border border-brand-teal/20 bg-brand-mint/60 px-3.5 py-2.5 text-xs font-medium text-brand-navy">
                <Clock className="h-4 w-4 shrink-0 text-brand-teal-dark" />
                <span>Initial assessment lasts ~50 mins, 1-on-1.</span>
              </div>
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold tracking-wide text-slate-700 uppercase">
              Preferred Time Slot *
            </span>
            <div className="flex flex-wrap gap-2">
              {TIME_SLOTS.map((slot) => {
                const active = selectedSlot === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setValue('timeSlot', slot, { shouldValidate: true })}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                      active
                        ? 'border-brand-navy bg-brand-navy text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-brand-teal hover:bg-brand-mint/50'
                    )}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {errors.timeSlot && (
              <p className="mt-1 text-xs font-medium text-rose-600">
                {errors.timeSlot.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="booking-notes"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-slate-700 uppercase"
            >
              Brief Notes (Optional)
            </label>
            <textarea
              id="booking-notes"
              rows={2}
              placeholder="Tell us about your pain area, injury history, or recovery goal..."
              {...register('notes')}
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 transition-colors focus:border-brand-teal focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <Button variant="ghost" onClick={handleClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" variant="teal" size="lg" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Confirming...
                </>
              ) : (
                <>
                  <CalendarCheck2 className="h-4 w-4" />
                  Confirm Request
                </>
              )}
            </Button>
          </div>
        </form>
      )}
    </InteractiveModal>
  );
}
