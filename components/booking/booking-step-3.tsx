'use client';

import { motion } from 'framer-motion';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ChevronLeft, AlertCircle, Send } from 'lucide-react';
import { validateBookingForm } from '@/lib/utils/validation';

interface Step3Props {
  message: string;
  budget: string;
  errors: Record<string, string>;
  isSubmitting: boolean;
  onFieldChange: (field: string, value: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

/**
 * Step 3: Project Description
 */
export function BookingStep3({
  message,
  budget,
  errors,
  isSubmitting,
  onFieldChange,
  onSubmit,
  onBack,
}: Step3Props) {
  const validate = () => {
    const validation = validateBookingForm({
      name: 'test',
      email: 'test@test.com',
      phone: '+1234567890',
      countryCode: 'US',
      message,
      package: 'starter',
      eventDate: new Date().toISOString().split('T')[0],
      budget,
    });

    if (!validation.success) {
      return validation.errors?.message ? { message: validation.errors.message } : {};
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
        <h3 className="text-xl font-bold text-foreground mb-2">Tell Us About Your Project</h3>
        <p className="text-sm text-muted-foreground">
          The more details you share, the better we can understand your vision.
        </p>
      </div>

      {/* Project Description */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-2"
      >
        <Label htmlFor="step3-message" className="text-foreground font-semibold">
          Project Description <span className="text-primary">*</span>
        </Label>
        <Textarea
          id="step3-message"
          value={message}
          onChange={(e) => onFieldChange('message', e.target.value)}
          placeholder="Tell us about your vision, style, and any special requirements..."
          rows={5}
          className={`bg-input border-border resize-none ${
            errors.message ? 'border-destructive focus:ring-destructive' : ''
          }`}
          aria-invalid={!!errors.message}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          {errors.message && (
            <p className="text-destructive flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> {errors.message}
            </p>
          )}
          <span>{message.length}/1000</span>
        </div>
      </motion.div>

      {/* Budget */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-2"
      >
        <Label htmlFor="step3-budget" className="text-foreground font-semibold">
          Budget Range <span className="text-muted-foreground text-xs font-normal">(Optional)</span>
        </Label>
        <input
          id="step3-budget"
          type="text"
          value={budget}
          onChange={(e) => onFieldChange('budget', e.target.value)}
          placeholder="e.g., $2,000 - $5,000"
          className="w-full px-3 py-2 bg-input border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <p className="text-xs text-muted-foreground">
          Helps us understand your project scope
        </p>
      </motion.div>

      {/* CTA */}
      <div className="flex gap-3 pt-4">
        <Button
          onClick={onBack}
          disabled={isSubmitting}
          variant="outline"
          className="flex-1 border-border hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4 mr-2" /> Back
        </Button>
        <Button
          onClick={() => {
            const validationErrors = validate();
            if (Object.keys(validationErrors).length === 0) {
              onSubmit();
            }
          }}
          disabled={isSubmitting}
          className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <div className="h-4 w-4 rounded-full border-2 border-transparent border-t-current animate-spin mr-2" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4 mr-2" /> Submit Booking
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
