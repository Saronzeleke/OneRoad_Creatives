# Database Schema Documentation

## Overview
This document describes the database schema for the OneRod Photography Studio website, including tables, relationships, indexes, and Row Level Security (RLS) policies.

## Tables

### profiles
Stores user profile information linked to Supabase Auth.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, FK → auth.users | User ID from Supabase Auth |
| role | TEXT | NOT NULL, CHECK IN ('admin', 'customer') | User role |
| full_name | TEXT | NULLABLE | User's full name |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Triggers:**
- `profiles_updated_at`: Automatically updates `updated_at` on row update
- `on_auth_user_created`: Creates profile when new user registers via Supabase Auth

**RLS Policies:**
- Public can view all profiles
- Users can update their own profile
- Service role has full access

### services
Stores photography service offerings.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Service ID |
| name | TEXT | NOT NULL | Service name |
| description | TEXT | NULLABLE | Service description |
| price | NUMERIC | NULLABLE | Service price |
| duration_minutes | INTEGER | NULLABLE | Session duration in minutes |
| is_active | BOOLEAN | DEFAULT true | Whether service is active |
| sort_order | INTEGER | DEFAULT 0 | Display order |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Triggers:**
- `services_updated_at`: Automatically updates `updated_at` on row update

**Indexes:**
- `idx_services_active_order` on `(is_active, sort_order)` for efficient public queries

**RLS Policies:**
- Public can view active services
- Admins can manage all services
- Service role has full access

### portfolio_items
Stores portfolio photographs.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Portfolio item ID |
| title | TEXT | NOT NULL | Image title |
| description | TEXT | NULLABLE | Image description |
| image_path | TEXT | NOT NULL | Storage path to image |
| category | TEXT | NULLABLE | Portfolio category |
| alt_text | TEXT | NULLABLE | Alt text for accessibility |
| is_published | BOOLEAN | DEFAULT false | Whether item is published |
| sort_order | INTEGER | DEFAULT 0 | Display order |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Triggers:**
- `portfolio_items_updated_at`: Automatically updates `updated_at` on row update

**Indexes:**
- `idx_portfolio_items_published_order` on `(is_published, sort_order)` for efficient public queries

**RLS Policies:**
- Public can view published items
- Admins can manage all items
- Service role has full access

### bookings
Stores booking requests from customers.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Booking ID |
| customer_name | TEXT | NOT NULL | Customer's name |
| customer_email | TEXT | NOT NULL | Customer's email |
| customer_phone | TEXT | NULLABLE | Customer's phone |
| service_id | UUID | FK → services.id ON DELETE SET NULL | Requested service |
| requested_date | DATE | NULLABLE | Preferred date |
| requested_time | TIME | NULLABLE | Preferred time |
| status | TEXT | NOT NULL, CHECK IN ('pending', 'confirmed', 'rejected', 'cancelled') | Booking status |
| customer_message | TEXT | NULLABLE | Customer's message |
| admin_notes | TEXT | NULLABLE | Internal admin notes |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update timestamp |

**Triggers:**
- `bookings_updated_at`: Automatically updates `updated_at` on row update

**Indexes:**
- `idx_bookings_date_status` on `(requested_date, status)` for availability checks

**RLS Policies:**
- Public can create bookings
- Users can view their own bookings (matched by email)
- Admins can manage all bookings
- Service role has full access

### inquiries
Stores contact form submissions.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Inquiry ID |
| name | TEXT | NOT NULL | Contact name |
| email | TEXT | NOT NULL | Contact email |
| phone | TEXT | NULLABLE | Contact phone |
| message | TEXT | NOT NULL | Message content |
| status | TEXT | NOT NULL, CHECK IN ('new', 'read', 'responded') | Inquiry status |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |

**RLS Policies:**
- Public can create inquiries
- Admins can manage all inquiries
- Service role has full access

### notifications
Stores email notification records for tracking delivery.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT uuid_generate_v4() | Notification ID |
| booking_id | UUID | FK → bookings.id ON DELETE CASCADE | Related booking (nullable) |
| inquiry_id | UUID | FK → inquiries.id ON DELETE CASCADE | Related inquiry (nullable) |
| type | TEXT | NOT NULL, CHECK IN ('booking_request', 'booking_confirmed', 'booking_rejected', 'booking_cancelled', 'inquiry_received') | Notification type |
| recipient_email | TEXT | NOT NULL | Recipient email address |
| status | TEXT | NOT NULL, CHECK IN ('pending', 'sent', 'failed') | Delivery status |
| error_message | TEXT | NULLABLE | Error details if failed |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Creation timestamp |
| sent_at | TIMESTAMPTZ | NULLABLE | Timestamp when sent |

**Constraints:**
- `notification_target`: Ensures exactly one of `booking_id` or `inquiry_id` is set

**Indexes:**
- `idx_notifications_status_created` on `(status, created_at)` for retry logic

**RLS Policies:**
- Service role has full access (no public access)

## Relationships

```
auth.users (Supabase Auth)
    ↓ (1:1)
profiles
    ↓ (1:many via auth.uid())
bookings (by customer)
portfolio_items (managed by admin)
services (managed by admin)
inquiries (viewable by admin)

services
    ↓ (1:many)
bookings

bookings
    ↓ (1:many)
notifications

inquiries
    ↓ (1:many)
notifications
```

## Migration Instructions

1. Create a new Supabase project at https://supabase.com
2. Copy the migration file from `supabase/migrations/001_initial_schema.sql`
3. Run the migration in the Supabase SQL editor
4. Set up storage bucket for portfolio images:
   - Create bucket named `portfolio`
   - Make bucket public (or configure appropriate policies)
   - Set up storage policies similar to RLS for `portfolio_items` table

## Storage Configuration

### Portfolio Images Bucket
- **Bucket name**: `portfolio`
- **Public access**: Recommended for displaying images
- **Allowed file types**: jpg, jpeg, png, webp
- **Max file size**: 5MB

### Storage Policies
Create the following policies in Supabase Storage:

```sql
-- Public can view published portfolio images
CREATE POLICY "Public can view portfolio images"
ON storage.objects FOR SELECT
TO public
USING (
  bucket_id = 'portfolio' AND
  EXISTS (
    SELECT 1 FROM public.portfolio_items
    WHERE portfolio_items.image_path = storage.foldername(name) || '/' || storage.filename(name)
    AND portfolio_items.is_published = true
  )
);

-- Admins can upload portfolio images
CREATE POLICY "Admins can upload portfolio images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'portfolio' AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);

-- Admins can delete portfolio images
CREATE POLICY "Admins can delete portfolio images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'portfolio' AND
  EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.id = auth.uid() AND profiles.role = 'admin'
  )
);
```

## Security Considerations

- **Row Level Security**: Enabled on all tables
- **Service Role Key**: Never exposed to client-side code
- **Admin Role**: Can only be assigned through server-side operations
- **Public Registration**: Allowed for customers only; admin role requires manual assignment
- **Data Validation**: Database constraints enforce data integrity
- **Foreign Keys**: Ensure referential integrity
- **Cascade Deletes**: Notifications cascade when bookings/inquiries are deleted

## Backup and Recovery

Supabase automatically handles:
- Daily backups (retained for 7 days on free tier)
- Point-in-time recovery (on paid plans)
- Replica reads (on paid plans)

For critical production deployments:
- Enable daily backups in Supabase dashboard
- Consider additional backup strategies if needed
- Document recovery procedures
