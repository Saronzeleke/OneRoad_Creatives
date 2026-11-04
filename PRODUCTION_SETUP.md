# 🚀 ONEROAD CREATIVES - PRODUCTION DEPLOYMENT GUIDE

## ⚠️ CRITICAL SECURITY CHECKLIST

Before deploying to production, verify ALL of these:

### 1. Environment Variables
- [ ] `.env` is in `.gitignore` (DO NOT COMMIT SECRETS)
- [ ] All values from `.env.example` are set in production
- [ ] Supabase keys are production keys (not development)
- [ ] Email service API key is valid (Resend or SendGrid)
- [ ] Email addresses are correctly configured

**ACTION:** Never commit `.env` to GitHub. Use your hosting platform's environment variable settings.

### 2. Email Service Setup

#### Option A: Resend (Recommended for Next.js)
```bash
# 1. Sign up at https://resend.com
# 2. Create API key from dashboard
# 3. Add to .env:
RESEND_API_KEY=re_your_key_here
EMAIL_FROM_ADDRESS=noreply@oneroad.creative
EMAIL_STUDIO_ADDRESS=studio@oneroad.creative

# 4. Test email sending (dev):
npm run dev
# Visit http://localhost:3000/contact
# Submit a test contact form
```

#### Option B: SendGrid (Alternative)
```bash
# 1. Sign up at https://sendgrid.com
# 2. Create API key from Settings > API Keys
# 3. Add to .env:
SENDGRID_API_KEY=SG_your_key_here
EMAIL_FROM_ADDRESS=noreply@oneroad.creative
EMAIL_STUDIO_ADDRESS=studio@oneroad.creative
```

### 3. Database & Supabase
- [ ] Supabase project is configured
- [ ] Tables exist: `services`, `portfolio_items`, `users`
- [ ] Row-level security (RLS) policies are set
- [ ] Backups are enabled in Supabase dashboard
- [ ] Service role key is stored in production secrets

**ACTION:** Set up Supabase backups:
1. Go to Supabase dashboard > Settings > Backups
2. Enable daily backups
3. Store recovery codes securely

### 4. Security Headers
- [ ] CSP headers configured (set in `next.config.ts`)
- [ ] HSTS enabled (set in `next.config.ts`)
- [ ] Rate limiting enabled on contact form
- [ ] Input validation active (Zod schemas)
- [ ] HTML escaping on all user input

### 5. Testing Checklist
- [ ] Contact form submits correctly
- [ ] Studio receives inquiry email
- [ ] Client receives confirmation email
- [ ] Book page submits correctly
- [ ] Portfolio loads without errors
- [ ] All forms validate input properly
- [ ] No console errors in production build

```bash
# Run production build locally:
npm run build
npm run start

# Visit http://localhost:3000
# Test all forms and submission flows
```

---

## 📋 DEPLOYMENT TO VERCEL

### Step 1: Connect Repository
```bash
# If not already done:
git remote add origin https://github.com/yourusername/OneRod_Production.git
git push -u origin main
```

### Step 2: Create Vercel Project
1. Go to https://vercel.com/new
2. Select "Next.js" framework
3. Import your GitHub repository
4. Configure project settings

### Step 3: Set Environment Variables
In Vercel dashboard > Settings > Environment Variables, add:

```
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
SUPABASE_SERVICE_ROLE_KEY=your_key
RESEND_API_KEY=re_your_key (or SENDGRID_API_KEY)
EMAIL_FROM_ADDRESS=noreply@oneroad.creative
EMAIL_STUDIO_ADDRESS=studio@oneroad.creative
NEXT_PUBLIC_APP_URL=https://oneroad.creative
```

### Step 4: Deploy
```bash
# Vercel auto-deploys on push to main
git push origin main

# Or manually deploy:
vercel
```

### Step 5: Verify Production
- [ ] Visit https://yourdomain.com
- [ ] All pages load
- [ ] Contact form works
- [ ] Emails are received
- [ ] No errors in Vercel logs

---

## 🔒 SECURITY BEST PRACTICES

### Input Validation
All user inputs are validated using Zod schemas in `/lib/utils/validation.ts`:
- Email validation (RFC 5322 compliant)
- Name validation (no special characters)
- Message length limits (max 5000 chars)
- Phone validation (international formats)

### XSS Protection
- All user input is HTML-escaped before email sending
- Email templates sanitize all content
- CSP headers prevent inline script injection

### Rate Limiting
- Contact form: 5 requests per IP per hour
- Tracked by client IP address
- Returns 429 (Too Many Requests) when exceeded

### Email Security
- Emails only sent via SMTP (Resend/SendGrid)
- No sensitive data in email headers
- Client receives confirmation email
- Studio receives inquiry email with reply-to

### Database Security
- Supabase RLS (Row-Level Security) enabled
- Service role key kept secret (never in frontend)
- Anonymous key has limited permissions
- All queries use parameterized queries (no SQL injection)

---

## 📊 MONITORING & LOGGING

### Production Logs
Check logs in:
- Vercel Dashboard > Deployments > Logs
- Supabase Dashboard > Logs
- Email service dashboards (Resend/SendGrid)

### Common Issues & Solutions

#### Issue: Contact form emails not received
- [ ] Check `EMAIL_STUDIO_ADDRESS` is correct
- [ ] Verify email service API key is valid
- [ ] Check email spam folder
- [ ] Review Resend/SendGrid dashboard for errors

#### Issue: Slow page loads
- [ ] Check image sizes (should be optimized)
- [ ] Verify Supabase query performance
- [ ] Check Vercel analytics

#### Issue: Form validation errors
- [ ] Check console errors in browser
- [ ] Verify input data matches Zod schema
- [ ] Check .env variables are set

---

## 🔄 MAINTENANCE TASKS

### Weekly
- Monitor contact form submissions
- Check Vercel deployment status
- Verify email delivery rates

### Monthly
- Review Supabase backups
- Check security headers
- Analyze website analytics

### Quarterly
- Update dependencies (`npm update`)
- Security audit of code
- Review rate limiting settings

---

## 🆘 EMERGENCY PROCEDURES

### Website Down
1. Check Vercel status page
2. Check Supabase status page
3. View Vercel logs for errors
4. Redeploy: `vercel --prod`

### Email Service Failing
1. Check API key is valid
2. Verify email service status
3. Contact support: Resend/SendGrid
4. Temporarily show manual email contact form

### Data Loss
1. Restore from Supabase backup
2. Contact Supabase support
3. Check backups are configured

---

## 📞 SUPPORT

- **Vercel Support:** https://vercel.com/support
- **Supabase Support:** https://supabase.com/support
- **Resend Support:** https://resend.com/support
- **SendGrid Support:** https://sendgrid.com/contact/

---

**Last Updated:** November 4, 2024
**Version:** 1.0.0 - Production Ready
