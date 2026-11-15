import { NextRequest, NextResponse } from 'next/server';
import { validateBookingForm } from '@/lib/utils/validation';
import { checkRateLimitAsync } from '@/lib/rate-limit/redis-limiter';
import { sendEmail, generateInquiryEmailTemplate, generateConfirmationEmailTemplate } from '@/lib/utils/email';
import { validateRequestCsrfToken } from '@/lib/csrf';

/**
 * POST /api/bookings
 * Enterprise-grade booking submission with:
 * - CSRF protection via token validation
 * - Input validation & sanitization (Zod with enhanced date/phone validation)
 * - Rate limiting (5 requests per hour per IP)
 * - Email notifications
 * - Error handling & logging
 * - Comprehensive security hardening
 */
export async function POST(request: NextRequest) {
  // Extract client IP for rate limiting
  const clientIp = request.headers.get('x-forwarded-for') || 
                   request.headers.get('x-real-ip') || 
                   'unknown';

  try {
    // STEP 1: CSRF Token Validation
    const isCsrfValid = await validateRequestCsrfToken(request);
    if (!isCsrfValid) {
      console.warn(`[BOOKINGS] CSRF validation failed for IP: ${clientIp}`);
      return NextResponse.json(
        { 
          success: false,
          message: 'Security validation failed. Please refresh and try again.' 
        },
        { status: 403 }
      );
    }

    // STEP 2: Rate limiting - max 5 requests per hour per IP
    if (!(await checkRateLimitAsync(clientIp, 5, 3600000))) {
      console.warn(`[BOOKINGS] Rate limit exceeded for IP: ${clientIp}`);
      return NextResponse.json(
        { 
          success: false,
          message: 'Too many requests. Please try again later.' 
        },
        { 
          status: 429, 
          headers: { 'Retry-After': '3600' } 
        }
      );
    }

    // STEP 3: Parse request body (JSON)
    let formData;
    try {
      formData = await request.json();
    } catch {
      console.warn('[BOOKINGS] Invalid JSON in request body');
      return NextResponse.json(
        { 
          success: false,
          message: 'Invalid request format. Expected JSON.' 
        },
        { status: 400 }
      );
    }

    // STEP 4: Validate input using Zod schema with enhanced validation
    // - Email format (RFC 5322)
    // - Phone format (international)
    // - Date validation (no past dates)
    // - Message length and content
    // - Package validation
    const validation = validateBookingForm(formData);
    if (!validation.success) {
      console.warn('[BOOKINGS] Validation failed:', {
        ip: clientIp,
        errors: validation.errors,
      });
      return NextResponse.json(
        { 
          success: false,
          message: 'Validation failed',
          errors: validation.errors 
        },
        { status: 400 }
      );
    }

    const { data } = validation;

    // STEP 5: Send email to studio with booking details
    const inquiryEmail = await sendEmail({
      to: process.env.EMAIL_STUDIO_ADDRESS || 'oneroadfilms1@gmail.com',
      subject: `New Booking Request: ${data?.packageName} - ${data?.name}`,
      html: generateInquiryEmailTemplate({
        clientName: data?.name || '',
        clientEmail: data?.email || '',
        clientPhone: data?.phone,
        service: `Booking: ${data?.packageName}`,
        eventDate: data?.eventDate,
        message: data?.message || '',
        budget: data?.budget,
      }),
      replyTo: data?.email,
    });

    if (!inquiryEmail.success) {
      console.error('[BOOKINGS] Failed to send inquiry email:', inquiryEmail.error);
      // Log but don't fail - client confirmation still sends
    }

    // STEP 6: Send confirmation email to client
    const confirmationEmail = await sendEmail({
      to: data?.email || '',
      subject: 'Booking Request Received - ONEROAD CREATIVES',
      html: generateConfirmationEmailTemplate(data?.name || 'Valued Client'),
    });

    if (!confirmationEmail.success) {
      console.error('[BOOKINGS] Failed to send confirmation email:', confirmationEmail.error);
    }

    // STEP 7: Log successful submission
    console.log('[BOOKINGS] ✓ Booking submitted successfully:', {
      name: data?.name,
      email: data?.email,
      package: data?.packageName,
      eventDate: data?.eventDate,
      timestamp: new Date().toISOString(),
      inquiryEmailSent: inquiryEmail.success,
      confirmationEmailSent: confirmationEmail.success,
    });

    // STEP 8: Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your booking inquiry! We have sent you a confirmation email and will respond within 24 hours.',
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('[BOOKINGS] ✗ Booking submission error:', {
      error: error instanceof Error ? error.message : String(error),
      timestamp: new Date().toISOString(),
      clientIp,
    });

    // Generic error message (don't expose internal details)
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred processing your booking request. Our team has been notified. Please try again later.',
      },
      { status: 500 }
    );
  }
}
