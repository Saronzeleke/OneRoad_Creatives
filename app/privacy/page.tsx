'use client';

import type { Metadata } from 'next';
import { PageLayout } from '@/components/layout/page-layout';
import { motion } from 'framer-motion';

// Metadata cannot be exported from client component
// This is handled in the root layout with proper titles
export default function PrivacyPage() {
  return (
    <PageLayout>
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl text-balance leading-[1.2]">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground text-lg">Last updated: November 2026</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 relative">
        <div className="container mx-auto px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="prose prose-invert max-w-none space-y-8"
          >
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Introduction</h2>
              <p className="text-muted-foreground leading-relaxed">
                OneRod Creatives ("we," "us," "our," or "Company") is committed to protecting your privacy. This Privacy
                Policy explains how we collect, use, disclose, and safeguard your information when you visit our website
                onerodcreatives.com (the "Site") and use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Information We Collect</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">2.1 Information You Provide Directly</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Name, email address, and phone number (via booking forms)</li>
                    <li>Project details and event information (via inquiry forms)</li>
                    <li>Budget and service preferences (via booking forms)</li>
                    <li>Any other information you choose to provide</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">2.2 Automatically Collected Information</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Browser type and version</li>
                    <li>IP address and geolocation data</li>
                    <li>Pages visited and time spent on each page</li>
                    <li>Referral source and navigation patterns</li>
                    <li>Device information (type, OS, screen size)</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. How We Use Your Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">We use the information we collect for:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Processing booking inquiries and service requests</li>
                <li>Sending confirmation emails and project updates</li>
                <li>Improving our website functionality and user experience</li>
                <li>Analyzing website traffic and user behavior</li>
                <li>Responding to customer inquiries and support requests</li>
                <li>Compliance with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Data Storage & Security</h2>
              <p className="text-muted-foreground leading-relaxed">
                We store your information securely using industry-standard encryption and security protocols. Your booking
                inquiries are stored in our secure database (Supabase) with row-level security policies. We do not share
                your personal information with third parties except as required by law or with your explicit consent.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Cookies & Tracking Technologies</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may use cookies and similar tracking technologies to enhance user experience and analyze site
                usage. You can disable cookies in your browser settings, though this may affect website functionality.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Your Rights</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your information (where applicable)</li>
                <li>Opt out of marketing communications</li>
                <li>Request a data portability report</li>
              </ul>
              <p className="text-muted-foreground leading-relaxed mt-3">
                To exercise these rights, contact us at the email address provided below.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Third-Party Services</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our website may contain links to third-party services. We are not responsible for their privacy practices.
                We encourage you to review their privacy policies before providing your information.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Policy Updates</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated
                "Last updated" date. Your continued use of the Site constitutes acceptance of the updated policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Contact Us</h2>
              <p className="text-muted-foreground leading-relaxed">
                For questions about this Privacy Policy or to exercise your privacy rights, please contact us at:
              </p>
              <div className="mt-4 p-4 bg-muted rounded-lg border border-border/30">
                <p className="font-semibold text-foreground">OneRod Creatives</p>
                <p className="text-muted-foreground">Email: info@onerodcreatives.com</p>
                <p className="text-muted-foreground">Location: Addis Ababa, Ethiopia</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground">
                This Privacy Policy is effective as of November 2026 and applies to all users and visitors of the
                onerodcreatives.com website.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
