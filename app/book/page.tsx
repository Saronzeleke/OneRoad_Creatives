'use client';

import { PageLayout } from '@/components/layout/page-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function BookPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const serviceOptions = [
    { id: 'wedding', label: 'Wedding Photography & Videography', price: '$2,500+' },
    { id: 'portraiture', label: 'Portrait & Headshots', price: '$250+' },
    { id: 'event', label: 'Event Photography', price: '$800+' },
    { id: 'corporate', label: 'Corporate Events', price: '$1,000+' },
    { id: 'graduation', label: 'Graduation & Milestone Events', price: '$600+' },
    { id: 'commercial', label: 'Commercial & Brand Photography', price: '$500+' },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Collect form data
    const formElement = e.currentTarget;
    const formDataObj = new FormData(formElement);

    const submitData = {
      name: formDataObj.get('name'),
      email: formDataObj.get('email'),
      phone: formDataObj.get('phone'),
      message: formDataObj.get('message'),
      service: formDataObj.get('service'),
      eventDate: formDataObj.get('eventDate'),
      duration: formDataObj.get('duration'),
      budget: formDataObj.get('budget'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(submitData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to submit booking inquiry');
      }

      setSubmitStatus('success');
      formElement.reset();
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mb-6 flex justify-center">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="mb-4 text-4xl font-bold text-foreground">Booking Request Received!</h1>
            <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
              Thank you for your booking inquiry. We've received your request and will review your project details. Our team will be in touch within 24 hours to confirm availability, discuss your vision, and answer any questions.
            </p>
            <Button asChild className="bg-primary hover:bg-primary/90 h-12 px-8">
              <a href="/">Return Home</a>
            </Button>
          </motion.div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="label-pill mb-6 inline-flex">Book Your Session</span>
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground md:text-7xl text-balance leading-[1.1]">
              Let's Create <span className="text-gradient">Your Story</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Share your vision and we'll work together to plan your perfect shoot.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-32 bg-muted">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="border-border bg-card">
              <CardContent className="p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Your Information */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">1</span>
                        Your Information
                      </h3>
                    </div>
                    
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="font-semibold text-foreground">
                          Full Name <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          required
                          aria-required="true"
                          placeholder="Your full name"
                          disabled={isSubmitting}
                          className="border-border bg-input text-foreground placeholder:text-muted-foreground/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email" className="font-semibold text-foreground">
                          Email Address <span className="text-primary">*</span>
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          aria-required="true"
                          placeholder="your@email.com"
                          disabled={isSubmitting}
                          className="border-border bg-input text-foreground placeholder:text-muted-foreground/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="font-semibold text-foreground">Phone</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+251 93 115 3813"
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground placeholder:text-muted-foreground/50"
                      />
                    </div>
                  </div>

                  {/* Service & Details */}
                  <div className="space-y-6 pt-6 border-t border-border/50">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">2</span>
                        Your Project
                      </h3>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="service" className="font-semibold text-foreground">
                        Service Type <span className="text-primary">*</span>
                      </Label>
                      <select
                        id="service"
                        name="service"
                        required
                        aria-required="true"
                        disabled={isSubmitting}
                        className="w-full rounded-md border border-border bg-input px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select a service...</option>
                        {serviceOptions.map((service) => (
                          <option key={service.id} value={service.label}>
                            {service.label} — {service.price}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="eventDate" className="font-semibold text-foreground">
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
                        <Label htmlFor="duration" className="font-semibold text-foreground">Session Duration</Label>
                        <select
                          id="duration"
                          name="duration"
                          disabled={isSubmitting}
                          className="w-full rounded-md border border-border bg-input px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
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

                  {/* Project Details */}
                  <div className="space-y-6 pt-6 border-t border-border/50">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-5 flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">3</span>
                        Project Details
                      </h3>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="font-semibold text-foreground">
                        Tell us about your project <span className="text-primary">*</span>
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        aria-required="true"
                        placeholder="Share your vision, style preferences, location, theme, and any special requests or details we should know..."
                        rows={6}
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground placeholder:text-muted-foreground/50 resize-none"
                      />
                      <p className="text-xs text-muted-foreground">
                        The more details you provide, the better we can understand your vision and plan accordingly.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget" className="font-semibold text-foreground">Budget Range (Optional)</Label>
                      <Input
                        id="budget"
                        name="budget"
                        placeholder="e.g., $2,500 - $5,000"
                        disabled={isSubmitting}
                        className="border-border bg-input text-foreground placeholder:text-muted-foreground/50"
                      />
                      <p className="text-xs text-muted-foreground">
                        This helps us tailor our recommendations and packages to your needs.
                      </p>
                    </div>
                  </div>

                  {/* Error Message */}
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-md bg-destructive/10 border border-destructive/30 p-4 text-sm text-destructive"
                      role="alert"
                      aria-live="polite"
                    >
                      {errorMessage}
                    </motion.div>
                  )}

                  {/* Submit Button */}
                  <motion.div className="pt-6 border-t border-border/50">
                    <Button
                      type="submit"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold h-14 text-base uppercase tracking-wide"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <div className="h-4 w-4 rounded-full border-2 border-transparent border-t-current animate-spin" />
                          Submitting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Submit Booking Request
                          <ArrowRight className="h-5 w-5" />
                        </span>
                      )}
                    </Button>
                  </motion.div>

                  <p className="text-xs text-center text-muted-foreground">
                    We respect your privacy. Your information will only be used to process your booking request.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
