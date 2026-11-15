import { headers, cookies } from 'next/headers';
import crypto from 'crypto';

/**
 * CSRF Protection Utilities
 * Uses cookie-based double-submit CSRF tokens with secure httpOnly cookies
 */

const CSRF_TOKEN_NAME = 'x-csrf-token';
const CSRF_COOKIE_NAME = '__csrf';

/**
 * Generate a cryptographically secure random token
 */
function generateToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

/**
 * Generate CSRF token and set secure httpOnly cookie
 * Returns token to be included in form data
 */
export async function generateCsrfToken(): Promise<string> {
  const token = generateToken();
  const cookieJar = await cookies();
  
  // Set secure httpOnly cookie (cannot be accessed by JavaScript)
  cookieJar.set(CSRF_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 3600, // 1 hour
    path: '/',
  });

  return token;
}

/**
 * Get CSRF token from cookies (server-side only)
 */
export async function getCsrfToken(): Promise<string | undefined> {
  const cookieJar = await cookies();
  return cookieJar.get(CSRF_COOKIE_NAME)?.value;
}

/**
 * Validate CSRF token from request
 * Compares form token with cookie token
 */
export async function validateCsrfToken(token: string | null): Promise<boolean> {
  if (!token) {
    console.warn('[CSRF] Missing CSRF token in request');
    return false;
  }

  const cookieToken = await getCsrfToken();
  if (!cookieToken) {
    console.warn('[CSRF] Missing CSRF cookie');
    return false;
  }

  // Use constant-time comparison to prevent timing attacks
  const isValid = constantTimeEquals(token, cookieToken);
  
  if (!isValid) {
    console.warn('[CSRF] CSRF token mismatch');
  }

  return isValid;
}

/**
 * Constant-time string comparison to prevent timing attacks
 */
function constantTimeEquals(a: string, b: string): boolean {
  if (a.length !== b.length) {
    return false;
  }

  let result = 0;
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }

  return result === 0;
}

/**
 * Middleware-friendly CSRF validation for API routes
 * Extracts token from JSON body or form data
 */
export async function validateRequestCsrfToken(
  request: Request
): Promise<boolean> {
  try {
    let token: string | null = null;

    // Try to get token from headers first (for APIs)
    const headerToken = request.headers.get(CSRF_TOKEN_NAME);
    if (headerToken) {
      token = headerToken;
    } else {
      // Try to parse from JSON body
      const contentType = request.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        try {
          // Clone the request to read body
          const clonedRequest = request.clone();
          const body = await clonedRequest.json();
          token = body._csrf || body.csrfToken;
        } catch {
          // Failed to parse JSON, continue
        }
      }
    }

    return await validateCsrfToken(token);
  } catch (error) {
    console.error('[CSRF] Validation error:', error);
    return false;
  }
}

/**
 * Clear CSRF cookie (for logout or explicit invalidation)
 */
export async function clearCsrfToken(): Promise<void> {
  const cookieJar = await cookies();
  cookieJar.delete(CSRF_COOKIE_NAME);
}
