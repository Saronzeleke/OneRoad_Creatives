'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar, Clock, Users, Video } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BookPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const serviceOptions = [
    { id: 'wedding', label: 'Wedding Photography & Videography', description: 'Full day coverage of your special day' },
    { id: 'portrait', label: 'Portrait & Headshots', description: 'Professional portraits for personal or professional use' },
    { id: 'event', label: 'Event Photography', description: 'Corporate events, conferences, and celebrations' },
    { id: 'commercial', label: 'Commercial & Brand', description: 'Product photography and brand campaigns' },
    { id: 'video', label: 'Video Production', description: 'Documentary, commercial, or cinematic films' },
    { id: 'other', label: 'Other', description: 'Custom projects and inquiries' },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to submit booking inquiry');
      }

      setSubmitStatus('success');
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus === 'success') {
    return (
      <PageLayout>
        <div className="container mx-auto px-6 py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mb-6 flex justify-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">Booking Request Received!</h1>
            <p className="mb-8 text-lg text-muted-foreground">
              Thank you for your inquiry. We've received your booking request and will review it shortly. 
              We'll be in touch within 24 hours to confirm availability and discuss your project details.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90">
              <a href="/">Return Home</a>
            </Button>
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16 text-center"
        >
          <h1 className="mb-4 text-4xl font-bold text-foreground md:text-5xl">Book a Session</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Tell us about your project and let's create something unforgettable together.
          </p>
        </motion.div>

        <div className="mx-auto max-w-3xl">
          <Card className="border-border bg-card">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Your Information</h3>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="font-semibold">
                        Full Name <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        required
                        aria-required="true"
                        placeholder="Your full name"
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="font-semibold">
                        Email <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        placeholder="your@email.com"
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-semibold">Phone</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 123-4567"
                      disabled={isSubmitting}
                      className="border-border bg-input text-foreground"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Service Type</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="service" className="font-semibold">
                      What service are you interested in? <span className="text-primary">*</span>
                    </Label>
                    <select
                      id="service"
                      name="service"
                      required
                      aria-required="true"
                      disabled={isSubmitting}
                      className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">Select a service...</option>
                      {serviceOptions.map((service) => (
                        <option key={service.id} value={service.label}>
                          {service.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Project Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Project Details</h3>
                  
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="eventDate" className="font-semibold">
                        Preferred Date <span className="text-primary">*</span>
                      </Label>
                      <Input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        required
                        aria-required="true"
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="duration" className="font-semibold">Session Duration</Label>
                      <select
                        id="duration"
                        name="duration"
                        disabled={isSubmitting}
                        className="w-full rounded-md border border-border bg-input px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select duration...</option>
                        <option value="2-hours">2 Hours</option>
                        <option value="4-hours">4 Hours</option>
                        <option value="8-hours">8 Hours (Full Day)</option>
                        <option value="custom">Custom Duration</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="font-semibold">
                    Tell us about your project <span className="text-primary">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    aria-required="true"
                    placeholder="Describe your vision, style preferences, location, and any other details we should know..."
                    rows={6}
                    disabled={isSubmitting}
                    className="border-border bg-input text-foreground"
                  />
                </div>

                {/* Budget (optional) */}
                <div className="space-y-2">
                  <Label htmlFor="budget" className="font-semibold">Budget (Optional)</Label>
                  <Input
                    id="budget"
                    name="budget"
                    placeholder="e.g., $2,000 - $5,000"
                    disabled={isSubmitting}
                    className="border-border bg-input text-foreground"
                  />
                </div>

                {/* Error Message */}
                {submitStatus === 'error' && (
                  <div
                    className="rounded-md bg-destructive/10 p-4 text-sm text-destructive"
                    role="alert"
                    aria-live="polite"
                    aria-atomic="true"
                  >
                    {errorMessage}
                  </div>
                )}

                {/* Submit Button */}
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Booking Request'}
                </Button>

                <p className="text-center text-sm text-muted-foreground">
                  We'll review your request and get back to you within 24 hours.
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Info Cards */}
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Video className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Professional Quality</h3>
              <p className="text-muted-foreground">
                High-end photography and videography with professional editing and delivery.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">Tailored Approach</h3>
              <p className="text-muted-foreground">
                We work with you to understand your vision and deliver exactly what you need.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
