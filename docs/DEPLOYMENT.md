# Production Deployment Guide

**OneRod Creatives - Staging & Production Deployment**

---

## Overview

This guide covers deploying OneRod Creatives website to staging and production environments. The application is a Next.js 16 full-stack web application using Supabase for backend services.

## Deployment Checklist

### Pre-Deployment

- [ ] All tests pass locally: `npm run build`
- [ ] Environment variables configured in target environment
- [ ] Database migrations applied to target database
- [ ] Supabase project created and configured
- [ ] Storage bucket created for portfolio images
- [ ] Team briefed on deployment schedule

### Staging Deployment

1. **Environment Setup**
   ```bash
   # Configure staging environment variables
   NEXT_PUBLIC_BASE_URL=https://staging.onerodcreatives.com
   NEXT_PUBLIC_SUPABASE_URL=<staging-supabase-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<staging-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<staging-service-key>
   ```

2. **Build & Deploy**
   ```bash
   npm run build
   npm start
   # Or deploy to Vercel: vercel deploy --prod
   ```

3. **Post-Deployment Verification**
   - [ ] All pages load without errors
   - [ ] Booking form submits successfully
   - [ ] Images load correctly
   - [ ] Contact form sends emails
   - [ ] Admin panel accessible
   - [ ] No console errors in DevTools

### Production Deployment

1. **Final Pre-Production Checks**
   - [ ] All staging tests passed
   - [ ] Legal pages visible (Privacy & Terms)
   - [ ] Contact information updated
   - [ ] Email notifications working
   - [ ] Analytics configured
   - [ ] Error monitoring enabled (Sentry, etc.)

2. **Production Environment Setup**
   ```bash
   # Configure production environment variables
   NODE_ENV=production
   NEXT_PUBLIC_BASE_URL=https://onerodcreatives.com
   NEXT_PUBLIC_SUPABASE_URL=<production-supabase-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<production-anon-key>
   SUPABASE_SERVICE_ROLE_KEY=<production-service-key>
   ```

3. **Deploy to Production**
   ```bash
   npm run build
   npm start
   # Or: vercel deploy --prod
   ```

4. **Post-Deployment

**Verification**
   - [ ] Homepage loads and displays correctly
   - [ ] Booking page accessible
   - [ ] All images loading
   - [ ] Portfolio gallery functioning
   - [ ] Team page displaying bios
   - [ ] Contact form working
   - [ ] Privacy & Terms pages visible
   - [ ] Admin panel accessible
   - [ ] Email notifications working
   - [ ] No 404 errors in console
   - [ ] Mobile view responsive
   - [ ] SEO metadata present (check page source)

---

## Environment Variables

### Required in Both Environments

```env
# Next.js
NODE_ENV=production

# Supabase (Public)
NEXT_PUBLIC_BASE_URL=https://onerodcreatives.com
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Supabase (Private - Server Only)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### Optional

```env
# Analytics (if using)
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Error Monitoring (if using Sentry)
SENTRY_AUTH_TOKEN=your-sentry-token
```

---

## Database Setup

### Initial Setup

1. Create Supabase project
2. Run migrations from `supabase/migrations/001_initial_schema.sql`
3. Configure Row Level Security (RLS) policies
4. Create storage bucket named `portfolio`
5. Configure storage access policies

### Backup Strategy

- Enable automated daily backups in Supabase
- Export database schema weekly
- Backup critical configuration files

---

## Monitoring Post-Deployment

### Health Checks

- [ ] Monitor error logs for 24 hours
- [ ] Check email delivery success rate
- [ ] Monitor database query performance
- [ ] Check website uptime
- [ ] Review user analytics

### Contact Info for Issues

- **Development Team:** dev@onerodcreatives.com
- **Production Support:** support@onerodcreatives.com
- **Emergency Hotline:** +251-XXXX-XXXX

---

## Rollback Procedure

If critical issues occur in production:

1. **Immediate Rollback**
   ```bash
   git checkout <previous-stable-commit>
   npm run build
   npm start
   ```

2. **Notify Team**
   - Alert support team
   - Update status page
   - Prepare incident report

3. **Investigation**
   - Review logs from failed deployment
   - Identify root cause
   - Fix issue in development
   - Re-test thoroughly
   - Schedule re-deployment

---

## Performance Targets

After deployment, verify these metrics:

- **Page Load Time:** < 3 seconds (desktop)
- **Mobile Load Time:** < 5 seconds
- **Lighthouse Score:** > 75
- **Core Web Vitals:** Good status
- **Uptime:** > 99.5%

Run Lighthouse audit:
```bash
# Using Chrome DevTools or:
lighthouse https://onerodcreatives.com --view
```

---

## Security Checklist

- [ ] HTTPS enabled
- [ ] Security headers configured
- [ ] No exposed API keys in code
- [ ] Environment variables properly set
- [ ] Database RLS policies active
- [ ] Admin routes require authentication
- [ ] Form validation server-side
- [ ] Rate limiting enabled (if available)

---

## DNS & Domain Setup

1. **Point domain to hosting provider**
   - Update domain registrar DNS records
   - Point to Vercel nameservers (if using Vercel)
   - Or CNAME to hosting provider

2. **SSL Certificate**
   - Configure via Let's Encrypt (automatic with most hosts)
   - Verify HTTPS working

3. **Email Configuration**
   - Configure email service for notifications
   - Test email delivery
   - Add SPF/DKIM records if needed

---

## Support & Maintenance

### Regular Tasks

- [ ] Monitor error logs weekly
- [ ] Review analytics monthly
- [ ] Update dependencies quarterly
- [ ] Backup database weekly
- [ ] Test disaster recovery quarterly

### Contact for Support

Email: info@onerodcreatives.com  
Hours: Monday-Friday, 9 AM - 5 PM (East African Time)

---

*Last Updated: November 8, 2026*
