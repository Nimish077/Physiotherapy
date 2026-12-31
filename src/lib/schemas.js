import { z } from 'zod';

const phoneRegex = /^[+]?[\d\s()-]{8,18}$/;

export const contactFormSchema = z
  .object({
    inquiryType: z.enum(['general', 'appointment']),
    name: z
      .string()
      .trim()
      .min(2, 'Please enter your full name (at least 2 characters).')
      .max(80, 'Name must be under 80 characters.'),
    email: z
      .string()
      .trim()
      .email('Please enter a valid email address.'),
    phone: z
      .string()
      .trim()
      .regex(phoneRegex, 'Please enter a valid phone number (8–15 digits).'),
    service: z.string().optional(),
    preferredDate: z.string().optional(),
    preferredSlot: z.string().optional(),
    message: z
      .string()
      .trim()
      .min(10, 'Please share a brief message (at least 10 characters).')
      .max(800, 'Message cannot exceed 800 characters.'),
  })
  .superRefine((data, ctx) => {
    if (data.inquiryType === 'appointment' && !data.service) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['service'],
        message: 'Please select a treatment or consultation type.',
      });
    }
    if (data.inquiryType === 'appointment' && data.preferredDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const selected = new Date(`${data.preferredDate}T00:00:00`);
      if (selected < today) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['preferredDate'],
          message: 'Preferred date cannot be in the past.',
        });
      }
    }
  });

export const appointmentModalSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Full name is required.')
    .max(80, 'Name must be under 80 characters.'),
  email: z.string().trim().email('Enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, 'Enter a valid phone number.'),
  service: z.string().min(1, 'Please select a service.'),
  therapist: z.string().min(1, 'Please choose a specialist or first available.'),
  preferredDate: z
    .string()
    .min(1, 'Select a preferred date.')
    .refine((value) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(`${value}T00:00:00`) >= today;
    }, 'Please choose today or a future date.'),
  timeSlot: z.string().min(1, 'Select a preferred time slot.'),
  notes: z.string().max(400, 'Notes must be under 400 characters.').optional(),
});
