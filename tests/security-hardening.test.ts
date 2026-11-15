import { describe, it, expect, beforeEach } from 'vitest';
import { validateContactForm, validateBookingForm, checkRateLimit } from '../lib/utils/validation';

describe('Security Hardening - Phase 2', () => {
  describe('1. Rate Limiting', () => {
    beforeEach(() => {
      // Reset rate limit store between tests
      // Note: In real tests, you'd need to mock the internal store
    });

    it('should allow first 5 requests from same IP', () => {
      const ip = '192.168.1.1';
      
      for (let i = 0; i < 5; i++) {
        const allowed = checkRateLimit(ip);
        expect(allowed).toBe(true);
      }
    });

    it('should reject 6th request from same IP', () => {
      const ip = '192.168.1.2';
      
      // First 5 requests
      for (let i = 0; i < 5; i++) {
        checkRateLimit(ip);
      }
      
      // 6th request should be rejected
      const allowed = checkRateLimit(ip);
      expect(allowed).toBe(false);
    });

    it('should allow requests from different IPs', () => {
      const ip1 = '192.168.1.3';
      const ip2 = '192.168.1.4';
      
      // Max requests from ip1
      for (let i = 0; i < 5; i++) {
        checkRateLimit(ip1);
      }
      
      // Should still allow from ip2
      const allowed = checkRateLimit(ip2);
      expect(allowed).toBe(true);
    });

    it('should accept custom rate limit parameters', () => {
      const ip = '192.168.1.5';
      
      // Allow only 2 requests
      for (let i = 0; i < 2; i++) {
        const allowed = checkRateLimit(ip, 2); // max 2 requests
        expect(allowed).toBe(true);
      }
      
      // 3rd request should fail
      const allowed = checkRateLimit(ip, 2);
      expect(allowed).toBe(false);
    });
  });

  describe('2. Input Validation - Email Format (RFC 5322)', () => {
    it('should accept valid emails', () => {
      const validEmails = [
        { name: 'John Doe', email: 'john@example.com', message: 'Valid message here' },
        { name: 'Jane Smith', email: 'jane.smith@example.co.uk', message: 'Another valid message' },
        { name: 'Bob', email: 'bob+tag@subdomain.example.org', message: 'Test message' },
      ];
      
      validEmails.forEach(data => {
        const result = validateContactForm(data);
        expect(result.success).toBe(true);
      });
    });

    it('should reject invalid email formats', () => {
      const invalidEmails = [
        { name: 'John', email: 'not-an-email', message: 'Test message' },
        { name: 'John', email: '@example.com', message: 'Test message' },
        { name: 'John', email: 'john@', message: 'Test message' },
        { name: 'John', email: 'john @example.com', message: 'Test message' }, // space before @
        { name: 'John', email: 'john@example', message: 'Test message' }, // no TLD
      ];
      
      invalidEmails.forEach(data => {
        const result = validateContactForm(data);
        expect(result.success).toBe(false);
        expect(result.errors?.email).toBeDefined();
      });
    });

    it('should reject emails longer than 254 characters', () => {
      const longEmail = 'a'.repeat(250) + '@example.com'; // Total: 261 chars
      const result = validateContactForm({
        name: 'John',
        email: longEmail,
        message: 'Test message'
      });
      
      expect(result.success).toBe(false);
    });
  });

  describe('3. Input Validation - Phone Format (International)', () => {
    it('should accept valid international phone numbers', () => {
      const validPhones = [
        { name: 'John', email: 'john@example.com', phone: '1234567890', message: 'This is a valid message' },
        { name: 'John', email: 'john@example.com', phone: '+1234567890', message: 'This is a valid message' },
      ];
      
      validPhones.forEach(data => {
        const result = validateContactForm(data);
        if (!result.success) {
          console.error('Phone validation failed:', data.phone, result.errors);
        }
        expect(result.success).toBe(true);
      });
    });

    it('should reject invalid phone formats in contact form (optional)', () => {
      const result = validateContactForm({
        name: 'John',
        email: 'john@example.com',
        phone: 'abc123xyz', // Invalid format
        message: 'Test message with enough characters'
      });
      
      expect(result.success).toBe(false);
      expect(result.errors?.phone).toBeDefined();
    });

    it('should reject missing phone in booking form (required)', () => {
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '', // Missing
        message: 'Test message with enough characters',
        package: 'professional',
        eventDate: '2026-12-31'
      });
      
      expect(result.success).toBe(false);
      expect(result.errors?.phone).toBeDefined();
    });
  });

  describe('4. Input Validation - Date Format (No Past Dates)', () => {
    it('should accept future dates', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 7);
      const dateString = futureDate.toISOString().split('T')[0];
      
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '+1234567890',
        message: 'Test message',
        package: 'professional',
        eventDate: dateString
      });
      
      expect(result.success).toBe(true);
    });

    it('should accept today\'s date', () => {
      const today = new Date().toISOString().split('T')[0];
      
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '+1234567890',
        message: 'Test message',
        package: 'professional',
        eventDate: today
      });
      
      expect(result.success).toBe(true);
    });

    it('should reject past dates', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);
      const dateString = pastDate.toISOString().split('T')[0];
      
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '+1234567890',
        message: 'Test message',
        package: 'professional',
        eventDate: dateString
      });
      
      expect(result.success).toBe(false);
      expect(result.errors?.eventDate).toContain('past');
    });

    it('should reject invalid date format', () => {
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '+1234567890',
        message: 'Test message',
        package: 'professional',
        eventDate: 'not-a-date'
      });
      
      expect(result.success).toBe(false);
    });
  });

  describe('5. Input Validation - Name Format', () => {
    it('should accept valid names', () => {
      const validNames = [
        { name: 'John Doe', email: 'john@example.com', message: 'This is a valid message with characters' },
        { name: 'John-Smith', email: 'john@example.com', message: 'This is a valid message with characters' },
        { name: 'Mary Jane', email: 'mj@example.com', message: 'This is a valid message with characters' },
      ];
      
      validNames.forEach(data => {
        const result = validateContactForm(data);
        if (!result.success) {
          console.error('Name validation failed:', data.name, result.errors);
        }
        expect(result.success).toBe(true);
      });
    });

    it('should reject names with invalid characters', () => {
      const invalidNames = [
        { name: 'John123', email: 'john@example.com', message: 'This is a valid message with characters' }, // Numbers
        { name: 'John@Doe', email: 'john@example.com', message: 'This is a valid message with characters' }, // @
        { name: 'A', email: 'a@example.com', message: 'This is a valid message with characters' }, // Too short
      ];
      
      invalidNames.forEach(data => {
        const result = validateContactForm(data);
        expect(result.success).toBe(false);
      });
    });
  });

  describe('6. Input Validation - Message Length', () => {
    it('should accept messages between 10-5000 characters', () => {
      const result = validateContactForm({
        name: 'John',
        email: 'john@example.com',
        message: 'This is a valid message with enough characters'
      });
      
      expect(result.success).toBe(true);
    });

    it('should reject messages shorter than 10 characters', () => {
      const result = validateContactForm({
        name: 'John',
        email: 'john@example.com',
        message: 'Short msg'
      });
      
      expect(result.success).toBe(false);
      expect(result.errors?.message).toBeDefined();
    });

    it('should reject messages longer than 5000 characters', () => {
      const longMessage = 'a'.repeat(5001);
      const result = validateContactForm({
        name: 'John',
        email: 'john@example.com',
        message: longMessage
      });
      
      expect(result.success).toBe(false);
    });
  });

  describe('7. Booking Form - Package Validation', () => {
    it('should accept valid package selections', () => {
      const packages = ['starter', 'professional', 'premium'];
      
      packages.forEach(pkg => {
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + 1);
        
        const result = validateBookingForm({
          name: 'John',
          email: 'john@example.com',
          phone: '+1234567890',
          message: 'Booking request',
          package: pkg,
          eventDate: futureDate.toISOString().split('T')[0]
        });
        
        expect(result.success).toBe(true);
      });
    });

    it('should reject invalid package selection', () => {
      const futureDate = new Date();
      futureDate.setDate(futureDate.getDate() + 1);
      
      const result = validateBookingForm({
        name: 'John',
        email: 'john@example.com',
        phone: '+1234567890',
        message: 'Booking request',
        package: 'invalid-package',
        eventDate: futureDate.toISOString().split('T')[0]
      });
      
      expect(result.success).toBe(false);
      expect(result.errors?.package).toBeDefined();
    });
  });

  describe('8. Booking Form - Required Fields', () => {
    it('should reject missing required fields', () => {
      const testCases = [
        { name: '', email: 'test@example.com', phone: '+1234567890', message: 'Test', package: 'professional', eventDate: '2026-12-31' },
        { name: 'John', email: '', phone: '+1234567890', message: 'Test', package: 'professional', eventDate: '2026-12-31' },
        { name: 'John', email: 'test@example.com', phone: '', message: 'Test', package: 'professional', eventDate: '2026-12-31' },
        { name: 'John', email: 'test@example.com', phone: '+1234567890', message: '', package: 'professional', eventDate: '2026-12-31' },
        { name: 'John', email: 'test@example.com', phone: '+1234567890', message: 'Test', package: '', eventDate: '2026-12-31' },
        { name: 'John', email: 'test@example.com', phone: '+1234567890', message: 'Test', package: 'professional', eventDate: '' },
      ];
      
      testCases.forEach(data => {
        const result = validateBookingForm(data as any);
        expect(result.success).toBe(false);
      });
    });
  });
});
