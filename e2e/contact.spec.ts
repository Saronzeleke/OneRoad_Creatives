import { test, expect } from '@playwright/test';

/**
 * CONTACT PAGE E2E TESTS
 * Testing contact form submission and validation
 */

test.describe('Contact Form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
    // Wait for form to render instead of networkidle
    await expect(page.locator('input[type="email"]')).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(300);
  });

  test('should load contact page', async ({ page }) => {
    await expect(page).toHaveTitle(/contact/i);
    await expect(page.locator('h1, h2').first()).toBeVisible();
  });

  test('should display contact form fields', async ({ page }) => {
    // Check all form fields exist
    await expect(page.locator('input[placeholder*="name"]')).toBeVisible();
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('textarea')).toBeVisible();
  });

  test('should validate required fields', async ({ page }) => {
    // Try to submit empty form
    const submitButton = page.locator('button:has-text("Send Message")');
    await submitButton.click();

    // Should show error
    await expect(page.locator('text=required')).toBeVisible();
  });

  test('should accept valid contact form submission', async ({ page }) => {
    // Fill form
    await page.fill('input[placeholder*="name"]', 'Jane Doe');
    await page.fill('input[type="email"]', 'jane@example.com');
    await page.fill('textarea', 'I am interested in learning more about your photography services for our upcoming event');

    // Submit
    await page.click('button:has-text("Send Message")');

    // Should show success message
    await expect(page.locator('text=Message Sent Successfully')).toBeVisible();
  });

  test('should allow optional phone field', async ({ page }) => {
    // Fill without phone
    await page.fill('input[placeholder*="name"]', 'John Doe');
    await page.fill('input[type="email"]', 'john@example.com');
    await page.fill('textarea', 'Interested in wedding photography');

    // Should submit successfully
    await page.click('button:has-text("Send Message")');

    await expect(page.locator('text=Message Sent Successfully')).toBeVisible();
  });

  test('should validate email format', async ({ page }) => {
    await page.fill('input[placeholder*="name"]', 'Jane Doe');
    await page.fill('input[type="email"]', 'invalid-email');
    await page.fill('textarea', 'Test message here');

    await page.click('button:has-text("Send Message")');

    await expect(page.locator('text=valid email')).toBeVisible();
  });
});
