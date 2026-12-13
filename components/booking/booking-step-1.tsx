'use client';

import { motion } from 'framer-motion';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ChevronRight, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { validateBookingForm } from '@/lib/utils/validation';

interface Step1Props {
  name: string;
  email: string;
  phone: string;
  countryCode: string;
  errors: Record<string, string>;
  onFieldChange: (field: string, value: string) => void;
  onNext: () => void;
}

/**
 * Step 1: Contact Information (Name, Email, Phone)
 */
export function BookingStep1({
  name,
  email,
  phone,
  countryCode,
  errors,
  onFieldChange,
  onNext,
}: Step1Props) {
  const validate = () => {
    const validation = validateBookingForm({
      name,
      email,
      phone,
      countryCode,
      message: 'placeholder',
      package: 'starter',
      eventDate: new Date().toISOString().split('T')[0],
    });

    if (!validation.success) {
      const newErrors: Record<string, string> = {};
      if (validation.errors?.name) newErrors.name = validation.errors.name;
      if (validation.errors?.email) newErrors.email = validation.errors.email;
      if (validation.errors?.phone) newErrors.phone = validation.errors.phone;
      
      return newErrors;
    }

    return {};
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h3 className="text-xl font-bold text-foreground mb-2">Your Information</h3>
        <p className="text-sm text-muted-foreground">
          Help us know you better so we can create the perfect experience.
        </p>
      </div>

      {/* Name */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <Label htmlFor="step1-name" className="text-foreground font-semibold">
          Full Name <span className="text-primary">*</span>
        </Label>
        <Input
          id="step1-name"
          type="text"
          value={name}
          onChange={(e) => onFieldChange('name', e.target.value)}
          placeholder="Your full name"
          className={`bg-input border-border ${
            errors.name ? 'border-destructive focus:ring-destructive' : ''
          }`}
          aria-invalid={!!errors.name}
        />
        {errors.name && (
          <p className="text-xs text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.name}
          </p>
        )}
      </motion.div>

      {/* Email */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-2"
      >
        <Label htmlFor="step1-email" className="text-foreground font-semibold">
          Email Address <span className="text-primary">*</span>
        </Label>
        <Input
          id="step1-email"
          type="email"
          value={email}
          onChange={(e) => onFieldChange('email', e.target.value)}
          placeholder="your@email.com"
          className={`bg-input border-border ${
            errors.email ? 'border-destructive focus:ring-destructive' : ''
          }`}
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="text-xs text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.email}
          </p>
        )}
      </motion.div>

      {/* Phone */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-2"
      >
        <Label htmlFor="step1-phone" className="text-foreground font-semibold">
          Phone Number <span className="text-primary">*</span>
        </Label>
        <Input
          id="step1-phone"
          type="tel"
          value={phone}
          onChange={(e) => onFieldChange('phone', e.target.value)}
          placeholder="Enter phone number"
          className={`bg-input border-border ${
            errors.phone ? 'border-destructive focus:ring-destructive' : ''
          }`}
          aria-invalid={!!errors.phone}
        />
        {errors.phone && (
          <p className="text-xs text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.phone}
          </p>
        )}
      </motion.div>

      {/* CTA */}
      <Button
        onClick={() => {
          const validationErrors = validate();
          if (Object.keys(validationErrors).length === 0) {
            onNext();
          }
        }}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-11 font-semibold"
      >
        Continue <ChevronRight className="h-4 w-4 ml-2" />
      </Button>
    </motion.div>
  );
}
