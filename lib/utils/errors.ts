/**
 * ENTERPRISE ERROR HANDLING & LOGGING
 */

export interface ErrorLog {
  timestamp: string;
  level: 'error' | 'warn' | 'info';
  message: string;
  context?: Record<string, any>;
  stack?: string;
}

/**
 * Log errors with structured format
 */
export function logError(
  message: string,
  context?: Record<string, any>,
  error?: Error
) {
  const log: ErrorLog = {
    timestamp: new Date().toISOString(),
    level: 'error',
    message,
    context,
    stack: error?.stack,
  };

  // In production, send to error tracking service (Sentry, DataDog, etc.)
  if (process.env.NODE_ENV === 'production' && typeof window === 'undefined') {
    // Server-side: Log to service
    console.error('[ERROR LOG]', JSON.stringify(log, null, 2));
  } else {
    // Development: Log normally
    console.error(message, context, error);
  }
}

/**
 * Log warnings
 */
export function logWarn(message: string, context?: Record<string, any>) {
  console.warn(message, context);
}

/**
 * Log info
 */
export function logInfo(message: string, context?: Record<string, any>) {
  console.info(message, context);
}

/**
 * Safe error message for users (don't expose internals)
 */
export function getSafeErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    // Generic message for security
    return 'An error occurred. Our team has been notified.';
  }
  return 'An unexpected error occurred. Please try again.';
}
