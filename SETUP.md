# Setup Instructions

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

# Email Configuration (Resend)
RESEND_API_KEY=your-resend-api-key
EMAIL_FROM_ADDRESS=noreply@yourdomain.com
EMAIL_STUDIO_ADDRESS=studio@yourdomain.com

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=OneRod Photography Studio

# Optional: WhatsApp Contact
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

## Getting Supabase Credentials

1. Go to [Supabase](https://supabase.com) and create a new project
2. Navigate to Project Settings > API
3. Copy the Project URL and anon/public key
4. For the service role key, you'll need to generate it in the dashboard

## Database Setup

1. Run the SQL migration in `supabase/migrations/001_initial_schema.sql` in your Supabase SQL editor
2. Create a storage bucket named `portfolio` for images
3. Configure storage policies as documented in `docs/DATABASE.md`

## Development

```bash
npm run dev
```

The application will start at http://localhost:3000

## Note

The application includes placeholder data that will display even without Supabase configured. However, to use the full booking system and admin dashboard, you must configure Supabase.
