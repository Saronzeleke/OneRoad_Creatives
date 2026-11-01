'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(formData: FormData) {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to submit inquiry');
      }

      setSubmitStatus('success');
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus === 'success') {
    return (
      <Card className="border-border bg-card">
        <CardContent className="p-6 text-center">
          <h3 className="mb-2 text-xl font-semibold text-white">Message Sent!</h3>
          <p className="text-muted-foreground">
            Thank you for contacting us. We'll get back to you soon.
          </p>
          <Button
            onClick={() => setSubmitStatus('idle')}
            className="mt-4"
            variant="outline"
          >
            Send Another Message
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white font-semibold">
              Name <span className="text-primary">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              required
              aria-required="true"
              placeholder="Your name"
              disabled={isSubmitting}
              className="bg-[#1C1C22] border-border text-white placeholder:text-gray-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-white font-semibold">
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
              className="bg-[#1C1C22] border-border text-white placeholder:text-gray-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-white font-semibold">Phone</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              disabled={isSubmitting}
              className="bg-[#1C1C22] border-border text-white placeholder:text-gray-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-white font-semibold">
              Message <span className="text-primary">*</span>
            </Label>
            <Textarea
              id="message"
              name="message"
              required
              aria-required="true"
              placeholder="Tell us about your project or inquiry..."
              rows={6}
              disabled={isSubmitting}
              className="bg-[#1C1C22] border-border text-white placeholder:text-gray-500"
            />
          </div>

          {submitStatus === 'error' && (
            <div 
              className="rounded-md bg-destructive/10 p-3 text-sm text-destructive"
              role="alert"
              aria-live="polite"
              aria-atomic="true"
            >
              {errorMessage}
            </div>
          )}

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90 text-white font-semibold" 
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
