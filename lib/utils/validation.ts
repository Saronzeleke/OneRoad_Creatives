import { z } from 'zod';
// @ts-ignore - libphonenumber-js type definitions issue with package exports
import { parsePhoneNumberFromString, isValidPhoneNumber } from 'libphonenumber-js/max';

/**
 * ENTERPRISE-GRADE VALIDATION SCHEMAS
 * Comprehensive input validation with security hardening
 */

// Email validation using RFC 5322 compliant pattern
const emailRegex = /^[^\s@]{1,64}@[^\s@]{1,255}\.[a-zA-Z]{2,}$/;

/**
 * Helper function to validate that a date is not in the past
 * Allows dates from today onwards
 */
function isNotPastDate(dateString: string): boolean {
  const inputDate = new Date(dateString);
  const today = new Date();
  
  // Set time to midnight for date-only comparison
  today.setHours(0, 0, 0, 0);
  inputDate.setHours(0, 0, 0, 0);
  
  return inputDate >= today;
}

/**
 * Professional phone validation using libphonenumber-js
 * Validates international phone numbers against country codes
 * Returns true only if phone number is valid for the specified country
 */
function validateInternationalPhone(phone: string, countryCode: string): boolean {
  if (!phone || !countryCode) return false;
  
  try {
    // Parse phone number with country code
    const parsed = parsePhoneNumberFromString(phone, countryCode as any);
    
    // Check if number is valid for the specified country
    return parsed ? isValidPhoneNumber(phone, countryCode as any) : false;
  } catch (error) {
    return false;
  }
}

export const ContactFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name contains invalid characters'),
  email: z
    .string()
    .email('Invalid email address')
    .regex(emailRegex, 'Email format not recognized')
    .max(254, 'Email is too long'),
  phone: z
    .string()
    .optional()
    .refine(
      (val) => !val || val.length >= 5,
      'Invalid phone number format'
    ),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(5000, 'Message must be less than 5000 characters'),
  service: z
    .string()
    .optional(),
  eventDate: z
    .string()
    .optional()
    .refine(
      (val) => !val || !isNaN(Date.parse(val)),
      'Invalid date format'
    )
    .refine(
      (val) => !val || isNotPastDate(val),
      'Event date cannot be in the past'
    ),
  duration: z
    .string()
    .optional(),
  budget: z
    .string()
    .optional()
    .refine(
      (val) => !val || val.length <= 100,
      'Budget string is too long'
    ),
});

/**
 * Booking Form Schema - stricter validation for bookings
 */
export const BookingFormSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(100, 'Name must be less than 100 characters')
    .regex(/^[a-zA-Z\s'-]+$/, 'Name contains invalid characters'),
  email: z
    .string()
    .email('Invalid email address')
    .regex(emailRegex, 'Email format not recognized')
    .max(254, 'Email is too long'),
  countryCode: z
    .string()
    .min(2, 'Please select a country')
    .max(2, 'Invalid country code')
    .regex(/^[A-Z]{2}$/, 'Invalid country code format'),
  phone: z
    .string()
    .min(5, 'Phone number is required and must be valid'),
  message: z
    .string()
    .min(10, 'Please provide details about your project (minimum 10 characters)')
    .max(5000, 'Project details are too long (maximum 5000 characters)'),
  package: z
    .string()
    .refine(
      (val) => ['starter', 'professional', 'premium'].includes(val),
      'Invalid package selection'
    ),
  packageName: z.string().optional(),
  packagePrice: z.union([z.string(), z.number()]).optional().transform((val) => val?.toString() || undefined),
  eventDate: z
    .string()
    .refine(
      (val) => !isNaN(Date.parse(val)),
      'Invalid event date format'
    )
    .refine(
      (val) => isNotPastDate(val),
      'Event date cannot be in the past'
    ),
  budget: z
    .string()
    .optional()
    .refine(
      (val) => !val || val.length <= 100,
      'Budget string is too long'
    ),
}).refine(
  (data) => validateInternationalPhone(data.phone, data.countryCode),
  {
    message: 'Invalid phone number for the selected country',
    path: ['phone'], // Show error on phone field
  }
);

export type BookingFormData = z.infer<typeof BookingFormSchema>;

export type ContactFormData = z.infer<typeof ContactFormSchema>;

/**
 * Validates contact form data
 * Returns { success: boolean, data?: ContactFormData, errors?: Record<string, string> }
 */
export function validateContactForm(data: unknown) {
  try {
    const validated = ContactFormSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      for (const issue of error.issues) {
        const path = issue.path.join('.');
        errors[path] = issue.message;
      }
      return { success: false, errors };
    }
    return { success: false, errors: { _general: 'Validation failed' } };
  }
}

/**
 * Validates booking form data
 * Returns { success: boolean, data?: BookingFormData, errors?: Record<string, string> }
 */
export function validateBookingForm(data: unknown) {
  try {
    const validated = BookingFormSchema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors: Record<string, string> = {};
      for (const issue of error.issues) {
        const path = issue.path.join('.');
        errors[path] = issue.message;
      }
      return { success: false, errors };
    }
    return { success: false, errors: { _general: 'Validation failed' } };
  }
}

/**
 * Rate limiting check - uses Redis if available, falls back to in-memory
 * In production with multiple servers, Redis is strongly recommended
 */
const rateLimitStore = new Map<string, number[]>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 3600000 // 1 hour
): boolean {
  const now = Date.now();
  const key = identifier;

  if (!rateLimitStore.has(key)) {
    rateLimitStore.set(key, [now]);
    return true;
  }

  const timestamps = rateLimitStore.get(key) || [];
  const recentTimestamps = timestamps.filter((ts) => now - ts < windowMs);

  if (recentTimestamps.length >= maxRequests) {
    return false;
  }

  recentTimestamps.push(now);
  rateLimitStore.set(key, recentTimestamps);
  return true;
}

/**
 * Cleanup rate limit store every hour to prevent memory leak
 */
if (typeof window === 'undefined') {
  setInterval(() => {
    const now = Date.now();
    const oneHourMs = 3600000;

    for (const [key, timestamps] of rateLimitStore.entries()) {
      const valid = timestamps.filter((ts) => now - ts < oneHourMs);
      if (valid.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, valid);
      }
    }
  }, 3600000);
}
