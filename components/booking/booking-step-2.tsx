'use client';

import { motion } from 'framer-motion';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ChevronRight, AlertCircle, ChevronLeft } from 'lucide-react';
import { validateBookingForm } from '@/lib/utils/validation';

interface Step2Props {
  eventDate: string;
  errors: Record<string, string>;
  onFieldChange: (field: string, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

/**
 * Step 2: Event Date
 */
export function BookingStep2({
  eventDate,
  errors,
  onFieldChange,
  onNext,
  onBack,
}: Step2Props) {
  const validate = () => {
    const validation = validateBookingForm({
      name: 'test',
      email: 'test@test.com',
      phone: '+1234567890',
      countryCode: 'US',
      message: 'test',
      package: 'starter',
      eventDate,
    });

    if (!validation.success) {
      return validation.errors?.eventDate ? { eventDate: validation.errors.eventDate } : {};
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
        <h3 className="text-xl font-bold text-foreground mb-2">When's Your Event?</h3>
        <p className="text-sm text-muted-foreground">
          Let us know when you need our services.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <Label htmlFor="step2-date" className="text-foreground font-semibold">
          Event Date <span className="text-primary">*</span>
        </Label>
        <Input
          id="step2-date"
          type="date"
          value={eventDate}
          onChange={(e) => onFieldChange('eventDate', e.target.value)}
          className={`bg-input border-border ${
            errors.eventDate ? 'border-destructive focus:ring-destructive' : ''
          }`}
          aria-invalid={!!errors.eventDate}
          min={new Date().toISOString().split('T')[0]}
        />
        {errors.eventDate && (
          <p className="text-xs text-destructive flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> {errors.eventDate}
          </p>
        )}
        <p className="text-xs text-muted-foreground">
          Please select today or a future date
        </p>
      </motion.div>

      {/* CTA */}
      <div className="flex gap-3 pt-4">
        <Button
          onClick={onBack}
          variant="outline"
          className="flex-1 border-border hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <Button
          onClick={() => {
            const validationErrors = validate();
            if (Object.keys(validationErrors).length === 0) {
              onNext();
            }
          }}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Continue <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}
