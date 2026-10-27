# Implementation Plan - OneRod Photography Studio Website

## Project Overview
A professional photography studio website with a functional booking system, portfolio management, and secure admin dashboard.

## Technology Stack
- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: PostgreSQL via Supabase
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Validation**: Zod
- **Email**: Resend (configurable via env)
- **Testing**: Vitest + Playwright
- **Version Control**: Git

## Architecture
**Pattern**: Modular monolith with clear separation of concerns
- `/app` - Next.js App Router pages and layouts
- `/components` - Reusable UI components
- `/lib` - Shared utilities, database clients, helpers
- `/hooks` - Custom React hooks
- `/types` - TypeScript type definitions
- `/tests` - Unit and integration tests
- `/e2e` - Playwright end-to-end tests
- `/docs` - Documentation

## Database Schema

### Tables

#### `profiles`
- `id` (uuid, primary key, references auth.users)
- `role` (enum: 'admin', 'customer')
- `full_name` (text)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

#### `services`
- `id` (uuid, primary key)
- `name` (text, not null)
- `description` (text)
- `price` (numeric, optional)
- `duration_minutes` (integer, optional)
- `is_active` (boolean, default true)
- `sort_order` (integer, default 0)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

#### `portfolio_items`
- `id` (uuid, primary key)
- `title` (text, not null)
- `description` (text)
- `image_path` (text, not null)
- `category` (text)
- `alt_text` (text)
- `is_published` (boolean, default false)
- `sort_order` (integer, default 0)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

#### `bookings`
- `id` (uuid, primary key)
- `customer_name` (text, not null)
- `customer_email` (text, not null)
- `customer_phone` (text)
- `service_id` (uuid, references services)
- `requested_date` (date)
- `requested_time` (time)
- `status` (enum: 'pending', 'confirmed', 'rejected', 'cancelled')
- `customer_message` (text)
- `admin_notes` (text)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

#### `inquiries`
- `id` (uuid, primary key)
- `name` (text, not null)
- `email` (text, not null)
- `phone` (text)
- `message` (text, not null)
- `status` (enum: 'new', 'read', 'responded')
- `created_at` (timestamptz)

#### `notifications`
- `id` (uuid, primary key)
- `booking_id` (uuid, references bookings, nullable)
- `inquiry_id` (uuid, references inquiries, nullable)
- `type` (enum: 'booking_request', 'booking_confirmed', 'booking_rejected', 'booking_cancelled', 'inquiry_received')
- `recipient_email` (text, not null)
- `status` (enum: 'pending', 'sent', 'failed')
- `error_message` (text)
- `created_at` (timestamptz)
- `sent_at` (timestamptz)

### Indexes
- `bookings` on `(requested_date, status)` for availability checks
- `portfolio_items` on `(is_published, sort_order)` for public queries
- `services` on `(is_active, sort_order)` for public queries
- `notifications` on `(status, created_at)` for retry logic

### Row Level Security (RLS)
- **Public**: Read from `services` (is_active=true), `portfolio_items` (is_published=true)
- **Authenticated**: Create bookings, create inquiries
- **Admin**: Full access to all tables except other admin profiles
- **Service Role**: Full access for server-side operations

## Implementation Phases

### Phase 1: Project Initialization ✅
- [x] Inspect repository
- [x] Create implementation plan
- [x] Initialize Next.js project with TypeScript
- [x] Install dependencies (Tailwind, Framer Motion, Zod, Supabase, Vitest, Playwright)
- [x] Configure Tailwind CSS
- [x] Set up project structure
- [x] Configure TypeScript strict mode
- [x] Create .env.example

### Phase 2: Database Setup ✅
- [x] Set up Supabase project configuration
- [x] Create database schema via migrations
- [x] Configure RLS policies
- [x] Document storage bucket setup
- [x] Document storage policies
- [x] Document schema in docs/DATABASE.md

### Phase 3: Authentication Setup ✅
- [x] Configure Supabase Auth
- [x] Create auth context and hooks
- [x] Implement protected route middleware
- [x] Create admin setup process
- [x] Document security in docs/SECURITY.md

### Phase 4: Design System & Components ✅
- [x] Define design tokens (colors, typography, spacing)
- [x] Create base components (Button, Card, Input, etc.)
- [x] Create layout components (Header, Footer, Navigation)
- [x] Implement responsive navigation with mobile menu
- [x] Add Framer Motion animations
- [x] Ensure accessibility (keyboard nav, focus states, reduced motion)

### Phase 5: Public Pages
- [ ] Homepage with hero, featured portfolio, services preview
- [ ] Portfolio gallery with categories and lightbox
- [ ] Services page with pricing and booking CTAs
- [ ] About page
- [ ] Contact page with form
- [ ] Custom 404 page
- [ ] Booking submission page
- [ ] Booking success/pending page

### Phase 6: Booking System
- [ ] Create booking form with validation
- [ ] Implement server actions for booking submission
- [ ] Add availability checking (if scheduling enabled)
- [ ] Generate booking references
- [ ] Implement status management
- [ ] Add duplicate prevention
- [ ] Handle concurrent booking attempts

### Phase 7: Admin Dashboard
- [ ] Create admin layout with sidebar navigation
- [ ] Dashboard summary page
- [ ] Booking management (list, view, confirm, reject, cancel)
- [ ] Portfolio management (upload, edit, publish, reorder, delete)
- [ ] Service management (CRUD, activate/deactivate)
- [ ] Implement authorization checks on all operations
- [ ] Add rate limiting to sensitive endpoints

### Phase 8: Email Notifications
- [ ] Configure email provider (Resend)
- [ ] Implement email templates
- [ ] Create notification service
- [ ] Trigger notifications on booking events
- [ ] Trigger notifications on inquiry submission
- [ ] Implement retry logic for failed emails
- [ ] Log delivery outcomes

### Phase 9: SEO & Performance
- [ ] Add metadata API for dynamic titles/descriptions
- [ ] Implement semantic HTML structure
- [ ] Create XML sitemap
- [ ] Configure robots.txt
- [ ] Add Open Graph metadata
- [ ] Implement structured data (JSON-LD)
- [ ] Optimize images (Next.js Image component)
- [ ] Configure caching and revalidation
- [ ] Add loading and error states

### Phase 10: Security & Accessibility
- [ ] Implement server-side validation
- [ ] Add CSRF protection
- [ ] Secure file uploads (type/size limits)
- [ ] Apply least-privilege database access
- [ ] Test accessibility (contrast, keyboard, screen readers)
- [ ] Add security headers
- [ ] Implement error handling without exposing internals

### Phase 11: Testing
- [ ] Write unit tests for booking validation
- [ ] Write unit tests for status transitions
- [ ] Write unit tests for authorization
- [ ] Write integration tests for service/portfolio operations
- [ ] Write E2E tests for public flows
- [ ] Write E2E tests for admin operations
- [ ] Run TypeScript type checking
- [ ] Run linting
- [ ] Fix all test failures

### Phase 12: Deployment Preparation
- [ ] Create production build configuration
- [ ] Document environment variables
- [ ] Create deployment guide (docs/DEPLOYMENT.md)
- [ ] Document admin setup process
- [ ] Create backup/recovery guide
- [ ] Prepare smoke-test checklist
- [ ] Document Google Search Console setup

### Phase 13: Documentation
- [ ] Update README.md with setup instructions
- [ ] Create docs/ARCHITECTURE.md
- [ ] Document remaining limitations
- [ ] Update IMPLEMENTATION_PLAN.md with progress

## Business Requirements & Assumptions

### Confirmed (from prompt)
- Photography studio website
- Booking system with manual approval workflow
- Portfolio management
- Admin dashboard
- Email notifications
- Responsive design with animations

### Assumptions (subject to client approval)
- **Booking workflow**: Manual approval by default (pending → confirmed/rejected)
- **Pricing**: Services may have optional pricing; if not provided, show "Contact for pricing"
- **Portfolio categories**: Will use flexible categories (e.g., "Portrait", "Wedding", "Commercial")
- **Scheduling**: Date/time requests are preferences, not guaranteed slots (unless fixed scheduling is later implemented)
- **Initial admin**: First admin created through secure server-side setup process
- **Email provider**: Using Resend (can be swapped for SendGrid, Mailgun, etc.)
- **Studio name**: "OneRod Photography" (from repository name)
- **Contact details**: Placeholder values to be replaced with real information

### Requires Client Input
- Actual studio name and branding details
- Real services and pricing
- Real portfolio images and categories
- Contact information (phone, email, address, social links)
- Email provider credentials
- Domain name for deployment
- Whether to implement fixed scheduling/time slots

## Security Considerations
- All admin routes protected by authentication and authorization
- RLS policies on all database tables
- No public registration for admin role
- Service role keys never exposed to client
- File upload validation (type, size)
- Rate limiting on booking/inquiry endpoints
- Secure session management
- Environment variables for all secrets
- No .env files committed to git

## Testing Strategy
- **Unit tests**: Business logic, validation, status transitions
- **Integration tests**: Database operations, authentication flows
- **E2E tests**: Critical user journeys (booking, admin operations)
- **Test data**: Separate test environment or seeded test data
- **Coverage**: Focus on critical paths, not 100% coverage

## Progress Tracking
- Phase 1: ✅ In Progress
- Phase 2: ⏳ Pending
- Phase 3: ⏳ Pending
- Phase 4: ⏳ Pending
- Phase 5: ⏳ Pending
- Phase 6: ⏳ Pending
- Phase 7: ⏳ Pending
- Phase 8: ⏳ Pending
- Phase 9: ⏳ Pending
- Phase 10: ⏳ Pending
- Phase 11: ⏳ Pending
- Phase 12: ⏳ Pending
- Phase 13: ⏳ Pending

## Next Steps
1. Initialize Next.js project with all dependencies
2. Set up Supabase and create database schema
3. Build design system and base components
4. Implement public pages
5. Build booking system
6. Create admin dashboard
7. Add email notifications
8. Implement SEO and performance optimizations
9. Add security measures
10. Write and run tests
11. Prepare for deployment
12. Complete documentation
