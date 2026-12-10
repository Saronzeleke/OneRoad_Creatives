# Security Documentation

## Overview
This document outlines the security measures implemented in the OneRod Photography Studio website, including authentication, authorization, data protection, and best practices.

## Authentication

### Supabase Auth
The application uses Supabase Auth for user authentication, which provides:
- Secure session management
- JWT-based authentication
- Email/password authentication
- Automatic token refresh
- Built-in email verification

### Session Management
- Sessions are stored in HTTP-only cookies
- Automatic token refresh via middleware
- Secure cookie settings (SameSite, HttpOnly, Secure in production)
- Session expiration handling

### Password Security
- Passwords are never stored in the application database
- Supabase handles password hashing with bcrypt
- Minimum password requirements enforced by Supabase
- Password reset flow handled by Supabase

## Authorization

### Role-Based Access Control (RBAC)
The application implements two user roles:

#### Customer Role
- Can create bookings
- Can submit contact inquiries
- Can view their own bookings
- Cannot access admin dashboard

#### Admin Role
- Full access to admin dashboard
- Can manage all bookings
- Can manage portfolio items
- Can manage services
- Can view all inquiries
- Can promote/demote other admins

### Row Level Security (RLS)
All database tables have RLS enabled:

#### Public Access
- Read access to active services
- Read access to published portfolio items
- No write access

#### Authenticated Users
- Can create bookings
- Can create inquiries
- Can view their own bookings (matched by email)
- Can update their own profile

#### Admin Users
- Full access to services, portfolio, bookings, inquiries
- Cannot modify other admin profiles (requires service role)

#### Service Role
- Full access to all tables
- Used for server-side operations only
- Never exposed to client-side code

### Route Protection
Server-side route protection implemented in:
- `lib/auth/auth-helpers.ts` - Helper functions for checking auth status
- `requireAuth()` - Redirects to login if not authenticated
- `requireAdmin()` - Redirects to home if not admin
- Middleware - Refreshes sessions on every request

## Data Protection

### Environment Variables
All sensitive configuration is stored in environment variables:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key (safe for public)
- `SUPABASE_SERVICE_ROLE_KEY` - Service role key (server-side only)
- `RESEND_API_KEY` - Email provider API key (server-side only)
- `EMAIL_FROM_ADDRESS` - From email address
- `EMAIL_STUDIO_ADDRESS` - Studio email for notifications

**Important:**
- `.env` files are gitignored
- `.env.example` contains placeholder values only
- Service role key never committed to repository
- Service role key never exposed to client-side code

### Secrets Management
For production deployment:
- Use platform-specific secret management (Vercel, Netlify, etc.)
- Never commit real credentials
- Rotate keys regularly
- Audit access to secrets

### Data Validation
- Server-side validation using Zod schemas
- Database constraints enforce data integrity
- Input sanitization on all forms
- File upload validation (type, size)
- SQL injection prevention via parameterized queries (Supabase client)

### File Upload Security
Portfolio image uploads are secured by:
- File type validation (jpg, jpeg, png, webp only)
- File size limits (5MB max)
- Storage bucket policies
- RLS on storage objects
- Server-side validation before upload

## API Security

### Rate Limiting
Implementation required for:
- Booking submission endpoint
- Inquiry submission endpoint
- Admin operations (stricter limits)

### CSRF Protection
- Next.js handles CSRF protection for server actions
- SameSite cookie policy prevents CSRF
- HTTP-only cookies prevent XSS token theft

### CORS
- Configure CORS settings for production domain
- Restrict API access to authorized origins only

## Storage Security

### Supabase Storage Policies
Portfolio image storage is protected by:
- Public can view published images only
- Admins can upload images
- Admins can delete images
- Service role has full access

### Bucket Configuration
- Separate bucket for portfolio images
- Public access enabled for CDN delivery
- Folder structure organized by date/category

## Error Handling

### Client-Side Errors
- Generic error messages shown to users
- No sensitive information exposed
- Stack traces never displayed in production

### Server-Side Errors
- Logged with appropriate context
- No secrets in logs
- Graceful degradation where possible
- Database errors handled without exposing schema

## Security Headers

### Recommended Headers (to be configured in production)
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
Content-Security-Policy: [appropriate CSP]
```

## Admin Setup Process

### Initial Admin Creation
The first admin user is created through a secure server-side process:

1. Use the `createInitialAdminUser` function in `lib/auth/admin-setup.ts`
2. Run via a protected server action or API route
3. Only executable once (prevents duplicate admins)
4. Requires service role key
5. Email and password never logged

### Admin Promotion
- Existing admins can promote other users
- Requires admin authentication
- Server-side validation
- Audit trail in database

### Admin Demotion
- Existing admins can demote other admins
- Cannot demote the last admin (safety check)
- Requires admin authentication
- Server-side validation

## Logging and Monitoring

### Security Events to Log
- Failed authentication attempts
- Unauthorized access attempts
- Admin role changes
- Bulk data operations
- Failed email notifications

### Logging Best Practices
- Never log passwords or tokens
- Never log sensitive customer data
- Use structured logging
- Retain logs for appropriate period
- Secure log storage

## Regular Security Maintenance

### Recommended Tasks
- Rotate service role keys quarterly
- Review and update dependencies monthly
- Audit RLS policies quarterly
- Review access logs regularly
- Update Supabase to latest version
- Review admin access list monthly

### Dependency Updates
- Use `npm audit` to check for vulnerabilities
- Update dependencies regularly
- Review security advisories
- Test updates in staging first

## Compliance Considerations

### GDPR
- Customer data stored securely
- Data deletion capability
- Data export capability
- Clear privacy policy required
- Cookie consent required

### Data Retention
- Booking records retained per business requirements
- Old data archived or deleted per policy
- Notification logs cleaned periodically

## Testing Security

### Security Testing Checklist
- [ ] Test authentication flows
- [ ] Test authorization on all protected routes
- [ ] Test RLS policies
- [ ] Test file upload restrictions
- [ ] Test rate limiting
- [ ] Test input validation
- [ ] Test SQL injection prevention
- [ ] Test XSS prevention
- [ ] Test CSRF protection
- [ ] Perform security audit before production

## Incident Response

### Security Incident Response Plan
1. Identify the breach
2. Contain the impact
3. Notify affected users
4. Rotate compromised credentials
5. Audit and patch vulnerabilities
6. Document lessons learned
7. Update security measures

## Contact
For security concerns or vulnerabilities, contact:
- Security email: security@yourdomain.com
- Use responsible disclosure
