'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle } from 'lucide-react';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [csrfToken, setCsrfToken] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: '',
    eventDate: '',
    duration: '',
    budget: '',
  });

  // Fetch CSRF token on component mount
  useEffect(() => {
    const fetchCsrfToken = async () => {
      try {
        const response = await fetch('/api/csrf-token');
        if (response.ok) {
          const data = await response.json();
          setCsrfToken(data.token);
        }
      } catch (error) {
        console.warn('Failed to fetch CSRF token:', error);
        // Continue without CSRF token if fetch fails (form will still work)
      }
    };

    fetchCsrfToken();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Basic validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]{1,64}@[^\s@]{1,255}\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus('error');
      setErrorMessage('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    try {
      // Include CSRF token in request headers if available
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (csrfToken) {
        headers['x-csrf-token'] = csrfToken;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers,
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send message. Please try again.');
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', message: '', service: '', eventDate: '', duration: '', budget: '' });
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage(error instanceof Error ? error.message : 'An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitStatus === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="border-primary/50 bg-card border-2">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-12 w-12 text-primary" strokeWidth={1.5} />
            </div>
            <h3 className="mb-2 text-2xl font-bold text-foreground">Message Sent Successfully!</h3>
            <p className="text-muted-foreground mb-6">
              Thank you for contacting us. We've received your inquiry and will respond within 24 hours. We look forward to working with you.
            </p>
            <Button
              onClick={() => {
                setSubmitStatus('idle');
                setFormData({ name: '', email: '', phone: '', message: '', service: '', eventDate: '', duration: '', budget: '' });
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Send Another Message
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <Card className="border-border bg-card">
      <CardContent className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-foreground font-semibold">
              Full Name <span className="text-primary">*</span>
            </Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              aria-required="true"
              placeholder="Your full name"
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground font-semibold">
              Email Address <span className="text-primary">*</span>
            </Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-required="true"
              placeholder="your@email.com"
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone" className="text-foreground font-semibold">
              Phone Number <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
            </Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+251 93 115 3813"
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="service" className="text-foreground font-semibold">
              Service <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
            </Label>
            <Input
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              placeholder="e.g., Wedding Photography, Corporate Event"
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="eventDate" className="text-foreground font-semibold">
                Event Date <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
              </Label>
              <Input
                id="eventDate"
                name="eventDate"
                type="date"
                value={formData.eventDate}
                onChange={handleChange}
                disabled={isSubmitting}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration" className="text-foreground font-semibold">
                Duration <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
              </Label>
              <Input
                id="duration"
                name="duration"
                placeholder="e.g., 4 hours, 8 hours"
                value={formData.duration}
                onChange={handleChange}
                disabled={isSubmitting}
                className="bg-input border-border text-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget" className="text-foreground font-semibold">
              Budget <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
            </Label>
            <Input
              id="budget"
              name="budget"
              placeholder="e.g., $1,000 - $5,000"
              value={formData.budget}
              onChange={handleChange}
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-foreground font-semibold">
              Message <span className="text-primary">*</span>
            </Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              aria-required="true"
              placeholder="Tell us about your project, budget, timeline, and what you're looking to accomplish..."
              rows={6}
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Provide as much detail as possible so we can better understand your needs.
            </p>
          </div>

          {submitStatus === 'error' && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-3 rounded-md bg-destructive/10 p-4 border border-destructive/30"
              role="alert"
              aria-live="polite"
              aria-atomic="true"
            >
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{errorMessage}</p>
            </motion.div>
          )}

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-transparent border-t-current animate-spin" />
                Sending...
              </span>
            ) : (
              'Send Message'
            )}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            We respect your privacy. Your information will only be used to respond to your inquiry.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
