'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, ChevronDown } from 'lucide-react';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [csrfToken, setCsrfToken] = useState('');
  const [showPhoneField, setShowPhoneField] = useState(false);
  const [interestedInBooking, setInterestedInBooking] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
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

  const handleBookingCheckChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInterestedInBooking(e.target.checked);
    setShowPhoneField(e.target.checked);
    if (!e.target.checked) {
      setFormData((prev) => ({ ...prev, phone: '' }));
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Basic validation - only 3 essential fields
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

    // Phone validation if shown and checked
    if (showPhoneField && interestedInBooking && formData.phone.trim()) {
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!phoneRegex.test(formData.phone)) {
        setSubmitStatus('error');
        setErrorMessage('Please enter a valid phone number.');
        setIsSubmitting(false);
        return;
      }
    }

    try {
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
      setFormData({ name: '', email: '', phone: '', message: '' });
      setInterestedInBooking(false);
      setShowPhoneField(false);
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
              Thank you for reaching out. We've received your message and will respond within 24 hours.
            </p>
            <Button
              onClick={() => {
                setSubmitStatus('idle');
                setFormData({ name: '', email: '', phone: '', message: '' });
                setInterestedInBooking(false);
                setShowPhoneField(false);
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
          {/* Name Field */}
          <motion.div 
            className="space-y-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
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
          </motion.div>

          {/* Email Field */}
          <motion.div 
            className="space-y-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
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
          </motion.div>

          {/* Message Field */}
          <motion.div 
            className="space-y-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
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
              placeholder="Tell us about your project, vision, and what you'd like to create together..."
              rows={5}
              disabled={isSubmitting}
              className="bg-input border-border text-foreground placeholder:text-muted-foreground/50 resize-none"
            />
          </motion.div>

          {/* Progressive Disclosure: Booking Checkbox */}
          <motion.div 
            className="space-y-3 py-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <div className="flex items-center gap-3">
              <input
                id="interested-booking"
                type="checkbox"
                checked={interestedInBooking}
                onChange={handleBookingCheckChange}
                disabled={isSubmitting}
                className="h-4 w-4 rounded border-border bg-input text-primary cursor-pointer"
              />
              <Label htmlFor="interested-booking" className="text-foreground font-medium cursor-pointer flex-1">
                Interested in booking a shoot?
              </Label>
            </div>
          </motion.div>

          {/* Progressive Disclosure: Phone Field (Conditional) */}
          {showPhoneField && (
            <motion.div 
              className="space-y-2"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Label htmlFor="phone" className="text-foreground font-semibold flex items-center gap-2">
                Phone Number 
                <span className="text-xs text-muted-foreground font-normal">(Optional)</span>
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
              <p className="text-xs text-muted-foreground">
                We'll use this for quick consultations about your project.
              </p>
            </motion.div>
          )}

          {/* Error Message */}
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

          {/* Submit Button */}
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
