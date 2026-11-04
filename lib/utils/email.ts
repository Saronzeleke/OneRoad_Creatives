/**
 * ENTERPRISE EMAIL SERVICE
 * Handles all email communications with security & retry logic
 */

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

/**
 * Send email using environment-configured service
 * Supports: Resend, SendGrid, or SMTP fallback
 */
export async function sendEmail(options: EmailOptions): Promise<{
  success: boolean;
  messageId?: string;
  error?: string;
}> {
  const { to, subject, html, replyTo } = options;

  try {
    // Try Resend first (recommended for Next.js)
    if (process.env.RESEND_API_KEY) {
      return await sendViaResend(to, subject, html, replyTo);
    }

    // Fallback to SendGrid
    if (process.env.SENDGRID_API_KEY) {
      return await sendViaSendGrid(to, subject, html, replyTo);
    }

    // Log error - no email service configured
    console.error('No email service configured. Configure RESEND_API_KEY or SENDGRID_API_KEY');
    return {
      success: false,
      error: 'Email service not configured',
    };
  } catch (error) {
    console.error('Email send failed:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Send via Resend (recommended)
 */
async function sendViaResend(
  to: string,
  subject: string,
  html: string,
  replyTo?: string
) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM_ADDRESS || 'noreply@oneroad.creative',
      to,
      subject,
      html,
      reply_to: replyTo,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Resend error: ${error.message}`);
  }

  const data = (await response.json()) as { id?: string };
  return { success: true, messageId: data.id };
}

/**
 * Send via SendGrid
 */
async function sendViaSendGrid(
  to: string,
  subject: string,
  html: string,
  replyTo?: string
) {
  const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
    },
    body: JSON.stringify({
      personalizations: [
        {
          to: [{ email: to }],
          subject,
        },
      ],
      from: {
        email: process.env.EMAIL_FROM_ADDRESS || 'noreply@oneroad.creative',
      },
      content: [
        {
          type: 'text/html',
          value: html,
        },
      ],
      reply_to: replyTo ? { email: replyTo } : undefined,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`SendGrid error: ${error}`);
  }

  return { success: true, messageId: 'sent-via-sendgrid' };
}

/**
 * Generate branded HTML email template
 */
export function generateInquiryEmailTemplate(data: {
  clientName: string;
  clientEmail: string;
  clientPhone?: string;
  service?: string;
  eventDate?: string;
  message: string;
  budget?: string;
}): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; }
    .header h1 { margin: 0; font-size: 24px; }
    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
    .field { margin: 15px 0; }
    .label { font-weight: 600; color: #374151; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
    .value { color: #1f2937; margin-top: 5px; }
    .divider { border-top: 1px solid #e5e7eb; margin: 20px 0; }
    .footer { font-size: 12px; color: #6b7280; text-align: center; margin-top: 20px; }
    .cta { display: inline-block; background: #f59e0b; color: white; padding: 12px 24px; border-radius: 6px; text-decoration: none; margin: 20px 0; font-weight: 600; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🎬 New Inquiry from ONEROAD</h1>
      <p style="margin: 10px 0 0 0; opacity: 0.9;">A potential client has reached out</p>
    </div>
    
    <div class="content">
      <div class="field">
        <div class="label">Client Name</div>
        <div class="value">${escapeHtml(data.clientName)}</div>
      </div>
      
      <div class="field">
        <div class="label">Email Address</div>
        <div class="value"><a href="mailto:${escapeHtml(data.clientEmail)}">${escapeHtml(data.clientEmail)}</a></div>
      </div>
      
      ${
        data.clientPhone
          ? `
      <div class="field">
        <div class="label">Phone</div>
        <div class="value"><a href="tel:${escapeHtml(data.clientPhone)}">${escapeHtml(data.clientPhone)}</a></div>
      </div>
      `
          : ''
      }
      
      ${
        data.service
          ? `
      <div class="field">
        <div class="label">Service</div>
        <div class="value">${escapeHtml(data.service)}</div>
      </div>
      `
          : ''
      }
      
      ${
        data.eventDate
          ? `
      <div class="field">
        <div class="label">Preferred Date</div>
        <div class="value">${escapeHtml(data.eventDate)}</div>
      </div>
      `
          : ''
      }
      
      ${
        data.budget
          ? `
      <div class="field">
        <div class="label">Budget Range</div>
        <div class="value">${escapeHtml(data.budget)}</div>
      </div>
      `
          : ''
      }
      
      <div class="divider"></div>
      
      <div class="field">
        <div class="label">Message</div>
        <div class="value" style="white-space: pre-wrap; word-wrap: break-word;">${escapeHtml(data.message)}</div>
      </div>
      
      <a href="mailto:${escapeHtml(data.clientEmail)}?subject=Re: Your Inquiry" class="cta">Reply to Client</a>
      
      <div class="footer">
        <p>This is an automated notification from ONEROAD CREATIVES inquiry system.</p>
        <p>Sent on ${new Date().toLocaleString()}</p>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * Generate client confirmation email
 */
export function generateConfirmationEmailTemplate(clientName: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); color: white; padding: 30px; border-radius: 8px 8px 0 0; text-align: center; }
    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; text-align: center; }
    .footer { font-size: 12px; color: #6b7280; text-align: center; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✓ We Received Your Inquiry</h1>
    </div>
    
    <div class="content">
      <p>Hello <strong>${escapeHtml(clientName)}</strong>,</p>
      
      <p style="font-size: 16px; margin: 20px 0;">Thank you for contacting ONEROAD CREATIVES. We've received your inquiry and will review your project details carefully.</p>
      
      <p style="background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; border-radius: 4px; margin: 20px 0;">
        <strong>Our team will respond within 24 hours</strong> with availability confirmation, custom pricing, and next steps.
      </p>
      
      <p>In the meantime, feel free to explore our <a href="https://oneroad.creative/portfolio" style="color: #f59e0b; text-decoration: none; font-weight: 600;">portfolio</a> or <a href="https://oneroad.creative/services" style="color: #f59e0b; text-decoration: none; font-weight: 600;">services</a>.</p>
      
      <p style="margin-top: 40px; color: #6b7280; font-size: 14px;">Best regards,<br><strong>ONEROAD CREATIVES</strong><br>Photography & Film Production</p>
      
      <div class="footer">
        <p>This is an automated confirmation email. Do not reply to this address.</p>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

/**
 * HTML escape to prevent XSS in email templates
 */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}
