import { describe, it, expect } from 'vitest';
import { validateBookingForm, validateContactForm } from '@/lib/utils/validation';

describe('Validation Functions', () => {
  describe('validateBookingForm', () => {
    it('should accept valid booking with international phone', () => {
      const result = validateBookingForm({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '912345678',
        countryCode: 'ET',
        message: 'Looking forward to our wedding photography',
        package: 'professional',
        packageName: 'Premium',
        eventDate: '2024-12-25',
        budget: '$3000-$5000',
      });

      expect(result.success).toBe(true);
      expect(result.data).toBeDefined();
    });

    it('should reject past event dates', () => {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      const result = validateBookingForm({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '912345678',
        countryCode: 'ET',
        message: 'Looking forward to our event',
        package: 'professional',
        eventDate: yesterdayStr,
      });

      expect(result.success).toBe(false);
      expect(result.errors?.eventDate).toContain('cannot be in the past');
    });

    it('should reject invalid phone for country', () => {
      const result = validateBookingForm({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '123', // Too short for any country
        countryCode: 'ET',
        message: 'Test message here',
        package: 'professional',
        eventDate: new Date().toISOString().split('T')[0],
      });

      expect(result.success).toBe(false);
      expect(result.errors?.phone).toBeDefined();
    });

    it('should reject invalid email', () => {
      const result = validateBookingForm({
        name: 'John Doe',
        email: 'invalid-email',
        phone: '912345678',
        countryCode: 'ET',
        message: 'Test message',
        package: 'professional',
        eventDate: new Date().toISOString().split('T')[0],
      });

      expect(result.success).toBe(false);
      expect(result.errors?.email).toBeDefined();
    });

    it('should reject short names', () => {
      const result = validateBookingForm({
        name: 'J',
        email: 'john@example.com',
        phone: '912345678',
        countryCode: 'ET',
        message: 'Test message',
        package: 'professional',
        eventDate: new Date().toISOString().split('T')[0],
      });

      expect(result.success).toBe(false);
      expect(result.errors?.name).toContain('at least 2 characters');
    });

    it('should reject short messages', () => {
      const result = validateBookingForm({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '912345678',
        countryCode: 'ET',
        message: 'Short',
        package: 'professional',
        eventDate: new Date().toISOString().split('T')[0],
      });

      expect(result.success).toBe(false);
      expect(result.errors?.message).toContain('at least 10 characters');
    });

    it('should validate multiple countries', () => {
      const countries = ['ET', 'US', 'GB', 'AU', 'IN'];
      const phones: Record<string, string> = {
        'ET': '912345678',
        'US': '2025551234',
        'GB': '2071838750',
        'AU': '212345678',
        'IN': '9876543210',
      };

      for (const country of countries) {
        const result = validateBookingForm({
          name: 'John Doe',
          email: 'john@example.com',
          phone: phones[country],
          countryCode: country,
          message: 'Test booking',
          package: 'professional',
          eventDate: new Date().toISOString().split('T')[0],
        });

        expect(result.success).toBe(true);
      }
    });
  });

  describe('validateContactForm', () => {
    it('should accept valid contact form', () => {
      const result = validateContactForm({
        name: 'Jane Smith',
        email: 'jane@example.com',
        message: 'I am interested in your services',
      });

      expect(result.success).toBe(true);
    });

    it('should reject invalid email', () => {
      const result = validateContactForm({
        name: 'Jane Smith',
        email: 'invalid',
        message: 'Test',
      });

      expect(result.success).toBe(false);
      expect(result.errors?.email).toBeDefined();
    });

    it('should reject short message', () => {
      const result = validateContactForm({
        name: 'Jane Smith',
        email: 'jane@example.com',
        message: 'Hi',
      });

      expect(result.success).toBe(false);
      expect(result.errors?.message).toBeDefined();
    });
  });
});
