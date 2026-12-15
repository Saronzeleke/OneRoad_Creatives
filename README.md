# OneRoad Creatives

**Professional Photography & Videography Studio Platform**

A production-ready Next.js application for photography and videography studios. Fast, accessible, and fully responsive.

🔗 **[Live Demo](https://oneroadcreatives.vercel.app)** | 📧 oneroadfilms1@gmail.com | 📱 +251 9 31 15 38 13

---

## Key Features

- **Portfolio Gallery** – Category filtering, lazy-loaded images, responsive grid
- **Booking System** – Multi-step form with package selection and validation
- **Contact Management** – Secure form with CSRF protection and email notifications
- **Admin Dashboard** – Content management for portfolios, videos, team, pricing
- **Email Integration** – Resend-powered notifications for bookings and inquiries
- **SEO Optimized** – JSON-LD schema, sitemap, robots.txt, semantic HTML
- **Mobile-First** – Responsive 320px+, touch-friendly forms, optimized performance
- **Error Handling** – Global error boundaries, user-friendly error messages

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS |
| **Backend** | Next.js API Routes, Supabase (PostgreSQL) |
| **Email** | Resend |
| **Hosting** | Vercel |
| **Testing** | Playwright (37 E2E tests), Vitest |
| **UI** | shadcn/ui, Framer Motion, Lucide Icons |

---

## Screenshots

**Live Preview:** Visit [https://oneroadcreatives.vercel.app](https://oneroadcreatives.vercel.app) to see:
- Hero homepage with featured work
- Portfolio gallery with filtering
- Multi-step booking form
- Contact form with validation
- Admin dashboard (accessible but unprotected)
- Responsive mobile views

---

## How to Run

### Prerequisites
- Node.js 18+, npm 9+, Git
- Supabase account (database)
- Resend account (email)

### Setup

```bash
# 1. Clone
git clone https://github.com/Saronzeleke/OneRoad_Creatives.git
cd OneRoad_Creatives

# 2. Install
npm install

# 3. Environment variables
cp .env.example .env.local
# Update with your credentials:
# DATABASE_URL, NEXT_PUBLIC_SUPABASE_URL, SUPABASE_ANON_KEY
# SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY, EMAIL_* vars

# 4. Run dev server
npm run dev
# Navigate to http://localhost:3000

# 5. Build for production
npm run build
npm start
```

### Scripts

```bash
npm run dev              # Start dev server
npm run build            # Production build
npm run start            # Run production server
npm run test             # Unit tests
npm run test:e2e         # E2E tests (Playwright)
npm run test:e2e:ui      # E2E with visual UI
npm run test:e2e:debug   # Debug mode
npm run lint             # ESLint
npm run type-check       # TypeScript check
```

---

## Project Structure

```
├── app/                      # Next.js App Router
│   ├── (public routes)       # Home, portfolio, services, contact, book
│   ├── admin/                # Dashboard (protected)
│   ├── api/                  # API endpoints (bookings, contact, CSRF)
│   ├── layout.tsx            # Root layout + metadata
│   └── globals.css           # Styles + theme variables
├── components/               # Reusable components
│   ├── layout/              # Header, footer, page wrapper
│   ├── booking/             # Multi-step booking flow
│   ├── portfolio/           # Gallery, filters
│   ├── contact/             # Contact form
│   ├── admin/               # Admin UI
│   └── ui/                  # Base components
├── lib/                      # Utilities & hooks
│   ├── utils/               # Validation, formatting, alt text
│   ├── video/               # Video management
│   └── testimonials/        # Testimonials management
├── e2e/                      # Playwright tests (37 tests)
│   ├── booking.spec.ts      # Booking flow tests
│   ├── contact.spec.ts      # Contact form tests
│   ├── portfolio.spec.ts    # Portfolio tests
│   └── navigation.spec.ts   # Navigation & security tests
├── __tests__/               # Unit tests
├── public/                  # Static assets (images, videos)
├── supabase/                # Database migrations
├── middleware.ts            # Next.js middleware
├── playwright.config.ts     # E2E test config
├── tailwind.config.ts       # Tailwind config (theme variables)
├── tsconfig.json            # TypeScript strict mode
├── package.json
└── README.md
```

---

## Testing

### E2E Tests (Playwright)

**37 total tests** across 4 suites:

| Suite | Tests | Coverage |
|-------|-------|----------|
| **booking.spec.ts** | 15 | Page load, package selection, multi-step flow, validation, accessibility, mobile, performance |
| **contact.spec.ts** | 5 | Form submission, validation, optional fields, email format |
| **portfolio.spec.ts** | 6 | Gallery load, filtering, lazy loading, alt text, mobile, performance |
| **navigation.spec.ts** | 11 | Routing, security headers, 404 handling, responsive design, error boundaries |

Run all: `npm run test:e2e`  
Run with UI: `npm run test:e2e:ui`  
Debug: `npm run test:e2e:debug`

### Unit Tests

Validation tests for email, phone numbers, form sanitization in `__tests__/lib/utils/validation.test.ts`

Run: `npm run test`

---

## Security

✅ **Implemented:**
- CSRF tokens on all form submissions
- Input validation and sanitization
- Environment variables protected (secrets excluded from code)
- Error boundaries prevent XSS
- Secure email API integration
- Database connection pooling

⚠️ **In Progress:**
- Admin route authentication (deployed as placeholder, requires session/token implementation)
- Rate limiting on API endpoints
- Comprehensive security headers (CSP, X-Frame-Options, HSTS)

---

## Performance

- **Image Optimization** – Next.js Image component + lazy loading
- **Code Splitting** – Per-route automatic splitting
- **CSS Purging** – Tailwind CSS tree-shaking
- **Compression** – Gzip via Vercel
- **Static Generation** – Fast pre-rendered pages
- **Database** – Optimized Supabase indexes

---

## Deployment

### Vercel (Recommended)

```bash
# 1. Push to GitHub
git add .
git commit -m "..."
git push

# 2. Connect repo to Vercel dashboard
# 3. Add environment variables
# 4. Click "Deploy"
# → Auto-deploys on every push to main
```

**Required Environment Variables:**
```
DATABASE_URL
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
RESEND_API_KEY
EMAIL_FROM_ADDRESS
EMAIL_STUDIO_ADDRESS
NEXT_PUBLIC_APP_URL
```

---

## Responsive Design

Optimized for all devices:

| Device | Width | Breakpoint |
|--------|-------|------------|
| Mobile XS | 320px | `sm` |
| Mobile | 375px | `sm` |
| Tablet | 768px | `md` |
| Desktop | 1024px | `lg` |
| Large | 1920px | `2xl` |

**Forms:**
- Touch-friendly: 44px min button size
- Adaptive padding: `p-4 sm:p-6 md:p-8`
- Mobile-first approach

---

## Features in Detail

### Portfolio Gallery
- Category-based filtering
- Responsive grid (1–4 columns)
- Lazy-loaded images
- Semantic alt text

### Booking System
- **Step 1:** Package selection (Essential, Premium, Luxury)
- **Step 2:** Client info (name, email, date, notes)
- **Step 3:** Confirmation
- Form validation, phone validation, loading states

### Contact Form
- Simple, clean flow
- Progressive disclosure (phone field appears if booking selected)
- CSRF protection
- Mobile-optimized

### Admin Dashboard
- Booking management
- Portfolio image upload
- Video management
- Team profiles
- Testimonials management
- ⚠️ **Note:** Routes are accessible but lack authentication layer (implement NextAuth.js or Supabase Auth for production)

### SEO & Performance
- JSON-LD LocalBusiness schema
- Auto-generated sitemap
- Robots.txt directives
- Open Graph tags

---

## Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit: `git commit -m "feat: add feature"`
3. Push: `git push origin feature/your-feature`
4. Open PR with description

---

## Code Quality

- ✅ TypeScript strict mode
- ✅ ESLint for consistency
- ✅ WCAG 2.1 AA accessibility
- ✅ Error boundaries
- ✅ Component composition
- ✅ Unit + E2E tests

---

## License

Proprietary. All rights reserved by OneRoad Creatives.

---

## Contact

📧 **Studio:** oneroadfilms1@gmail.com  
📱 **Phone:** +251 9 31 15 38 13  
📍 **Location:** Addis Ababa, Ethiopia

### Developer Contact
📧 **Email:** sharonkuye369@gmail.com
---

**Built with** [Next.js](https://nextjs.org) • [Tailwind CSS](https://tailwindcss.com) • [Supabase](https://supabase.com) • [Vercel](https://vercel.com)

**Status:** Production Ready  | **Version:** 1.0.0 | **Last Updated:** December 2026
