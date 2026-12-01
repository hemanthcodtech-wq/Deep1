import { z } from 'zod';

const indianMobileRegex = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name cannot exceed 100 characters.'),
  phoneNumber: z
    .string()
    .trim()
    .refine((val) => indianMobileRegex.test(val.replace(/[\s()-]/g, '')), {
      message: 'Please enter a valid 10-digit Indian mobile number (e.g. 9876543210 or +91 9876543210).',
    }),
  email: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => !val || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      'Please enter a valid email address.'
    ),
  serviceCategory: z.string().trim().min(1, 'Please select a service category.'),
  specificService: z.string().trim().optional().or(z.literal('')),
  propertyType: z.string().trim().optional().or(z.literal('')),
  location: z
    .string()
    .trim()
    .min(2, 'Please provide your city or locality.')
    .max(150, 'Location cannot exceed 150 characters.'),
  preferredDate: z.string().trim().optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief description of your cleaning requirements (at least 10 characters).')
    .max(2000, 'Message cannot exceed 2000 characters.'),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'Please agree to the Privacy Policy before submitting.' }),
  }),
  // Honeypot anti-spam field (must remain empty)
  website: z.string().max(0).optional().or(z.literal('')),
});

export function sanitizeText(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[<>]/g, '').trim();
}
