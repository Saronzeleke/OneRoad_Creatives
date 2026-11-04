import { z } from 'zod';

/**
 * ENTERPRISE-GRADE VALIDATION SCHEMAS
 * Comprehensive input validation with security hardening
 */

// Email validation using RFC 5322 compliant pattern
const emailRegex = /^[^\s@]{1,64}@[^\s@]{1,255}\.[a-zA-Z]{2,}$/;

// Phone validation - supports international formats
const phoneRegex = /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/;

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
      (val) => !val || phoneRegex.test(val),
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
 * Rate limiting check - simple in-memory store
 * In production, use Redis or database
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
