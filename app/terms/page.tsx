'use client';

import type { Metadata } from 'next';
import { PageLayout } from '@/components/layout/page-layout';
import { motion } from 'framer-motion';

// Metadata cannot be exported from client component
// This is handled in the root layout with proper titles
export default function TermsPage() {
  return (
    <PageLayout>
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-background to-background pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="mb-4 text-5xl font-bold tracking-tight text-foreground md:text-6xl text-balance leading-[1.2]">
              Terms of Service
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
              <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                By accessing and using the onerodcreatives.com website ("Site") and booking our services, you agree to
                these Terms of Service. If you do not agree with any part of these terms, you may not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Service Description</h2>
              <p className="text-muted-foreground leading-relaxed">
                OneRod Creatives provides professional photography and videography services for weddings, events,
                portraits, corporate functions, and commercial projects. All service descriptions, pricing, and
                deliverables are detailed on our website and confirmed in booking agreements.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Booking & Deposits</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">3.1 Booking Process</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A booking is confirmed only when both parties have signed a booking agreement and the required
                    deposit has been received. Booking inquiries submitted through our website do not constitute a
                    confirmed booking.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">3.2 Deposit Requirements</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A non-refundable deposit (50% of total service cost) is required to confirm your booking. The
                    remaining balance is due 7 days before the event date. Payment plans may be available upon request.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Cancellation & Rescheduling Policy</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">4.1 Cancellation by Client</h3>
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>
                      <strong>60+ days before event:</strong> Deposit is refunded minus 10% administrative fee
                    </li>
                    <li>
                      <strong>30-59 days before event:</strong> 50% of deposit is refunded
                    </li>
                    <li>
                      <strong>Less than 30 days:</strong> Deposit is non-refundable
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">4.2 Rescheduling</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Event dates may be rescheduled subject to photographer availability. Rescheduling must be requested
                    in writing at least 30 days in advance. If the new date is unavailable, you may cancel according to
                    the cancellation policy above.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">4.3 Cancellation by OneRod Creatives</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    In the unlikely event we must cancel due to circumstances beyond our control (illness, emergency,
                    natural disaster), we will provide full refund or reschedule your event at no additional cost.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Deliverables & Timeline</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  All deliverables (digital photos, videos, albums, etc.) are detailed in your booking package. Photo
                  editing and delivery typically occurs within 4-6 weeks of your event. Video content may take 8-12
                  weeks. We will communicate any delays promptly.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Intellectual Property Rights</h2>
              <div className="space-y-4">
                <p className="text-muted-foreground leading-relaxed mb-3">
                  All photographs and video content created by OneRod Creatives remain our intellectual property unless
                  otherwise stated in your booking agreement. You receive a license to use the images for personal,
                  non-commercial purposes.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Commercial usage rights, resale rights, or unlimited licenses are available as add-on services. OneRod
                  Creatives retains the right to use images for portfolio, marketing, and promotional purposes.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Client Responsibilities</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Provide accurate event details, timing, and location information</li>
                <li>Ensure access to venue and any necessary equipment</li>
                <li>Communicate special requests or requirements in advance</li>
                <li>Pay invoices according to agreed payment terms</li>
                <li>Respect photographer safety and creative decisions on-site</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">8. Limitation of Liability</h2>
              <p className="text-muted-foreground leading-relaxed">
                OneRod Creatives is not liable for loss or damage to personal property, failure to attend the event due
                to circumstances beyond our control, or dissatisfaction with creative choices made during the session.
                Our liability is limited to the total amount paid for services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">9. Payment Terms</h2>
              <p className="text-muted-foreground leading-relaxed mb-3">
                We accept payment via bank transfer, mobile money, and credit card. Payment must be received by the due
                date specified in your invoice. Late payment may result in:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>Delayed delivery of final images/videos</li>
                <li>Additional fees at 1.5% per month on outstanding balance</li>
                <li>Potential termination of services</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">10. Dispute Resolution</h2>
              <p className="text-muted-foreground leading-relaxed">
                Any disputes arising from these terms or your booking will be resolved through good faith negotiation.
                If unresolved within 30 days, disputes may be escalated to mediation or arbitration under Ethiopian law.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">11. Changes to Terms</h2>
              <p className="text-muted-foreground leading-relaxed">
                We may update these Terms of Service at any time. Changes become effective immediately upon posting. Your
                continued use of the Site constitutes acceptance of the updated terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground mb-4">12. Contact Information</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                For questions about these Terms of Service or our booking policies:
              </p>
              <div className="p-4 bg-muted rounded-lg border border-border/30">
                <p className="font-semibold text-foreground">OneRod Creatives</p>
                <p className="text-muted-foreground">Email: info@onerodcreatives.com</p>
                <p className="text-muted-foreground">Location: Addis Ababa, Ethiopia</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border/30">
              <p className="text-xs text-muted-foreground">
                These Terms of Service are effective as of November 2026 and govern all bookings and service
                engagements with OneRod Creatives.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
