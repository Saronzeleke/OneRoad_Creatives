import { NextRequest, NextResponse } from 'next/server';
import { validateContactForm } from '@/lib/utils/validation';
import { checkRateLimitAsync } from '@/lib/rate-limit/redis-limiter';
import { sendEmail, generateInquiryEmailTemplate, generateConfirmationEmailTemplate } from '@/lib/utils/email';
import { validateRequestCsrfToken } from '@/lib/csrf';

/**
 * POST /api/contact
 * Enterprise-grade contact form submission with:
 * - Input validation & sanitization
 * - Rate limiting
 * - Email notifications
 * - CSRF protection via Next.js
 * - Error handling & logging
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
      console.warn(`[CONTACT] CSRF validation failed for IP: ${clientIp}`);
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
      console.warn(`[CONTACT] Rate limit exceeded for IP: ${clientIp}`);
      return NextResponse.json(
        { 
          success: false,
          message: 'Too many requests. Please try again later.' 
        },
        { status: 429, headers: { 'Retry-After': '3600' } }
      );
    }

    // STEP 3: Parse request body (JSON)
    let formData;
    try {
      formData = await request.json();
    } catch {
      return NextResponse.json(
        { 
          success: false,
          message: 'Invalid request format. Expected JSON.' 
        },
        { status: 400 }
      );
    }

    // STEP 4: Validate input using Zod schema
    const validation = validateContactForm(formData);
    if (!validation.success) {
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

    // STEP 5: Send email to studio
    const inquiryEmail = await sendEmail({
      to: process.env.EMAIL_STUDIO_ADDRESS || 'oneroadfilms1@gmail.com',
      subject: `New Inquiry: ${data?.service || 'General'} - ${data?.name}`,
      html: generateInquiryEmailTemplate({
        clientName: data?.name || '',
        clientEmail: data?.email || '',
        clientPhone: data?.phone,
        service: data?.service,
        eventDate: data?.eventDate,
        message: data?.message || '',
        budget: data?.budget,
      }),
      replyTo: data?.email,
    });

    if (!inquiryEmail.success) {
      console.error('Failed to send inquiry email:', inquiryEmail.error);
      // Log but don't fail - client confirmation still sends
    }

    // STEP 6: Send confirmation email to client
    const confirmationEmail = await sendEmail({
      to: data?.email || '',
      subject: 'We Received Your Inquiry - ONEROAD CREATIVES',
      html: generateConfirmationEmailTemplate(data?.name || ''),
    });

    if (!confirmationEmail.success) {
      console.error('Failed to send confirmation email:', confirmationEmail.error);
    }

    // STEP 7: Log successful submission
    console.log('✓ Contact form submitted successfully:', {
      name: data?.name,
      email: data?.email,
      service: data?.service,
      timestamp: new Date().toISOString(),
      inquiryEmailSent: inquiryEmail.success,
      confirmationEmailSent: confirmationEmail.success,
    });

    // STEP 8: Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Thank you for your inquiry! We have sent you a confirmation email and will respond within 24 hours.',
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('✗ Contact form error:', {
      error: error instanceof Error ? error.message : String(error),
      timestamp: new Date().toISOString(),
      clientIp,
    });

    // Generic error message (don't expose internal details)
    return NextResponse.json(
      {
        success: false,
        message: 'An error occurred processing your request. Our team has been notified. Please try again later.',
      },
      { status: 500 }
    );
  }
}
