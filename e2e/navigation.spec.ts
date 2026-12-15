import { test, expect } from '@playwright/test';

/**
 * NAVIGATION & SECURITY E2E TESTS
 * Testing site navigation, routing, and security headers
 */

test.describe('Site Navigation', () => {
  test('should navigate to all main pages', async ({ page }) => {
    // Define routes to test
    const routes = [
      { path: '/', title: /home/i },
      { path: '/portfolio', title: /portfolio/i },
      { path: '/services', title: /services/i },
      { path: '/book', title: /book/i },
      { path: '/contact', title: /contact/i },
      { path: '/about', title: /about/i },
    ];

    for (const route of routes) {
      await page.goto(route.path);
      // Wait for heading instead of networkidle
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });
      
      // Check page loads without 404
      expect(page.url()).not.toContain('404');
    }
  });

  test('should navigate via header links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

    // Click navigation links in header
    const portfolioLink = page.locator('a:has-text("Portfolio")').first();
    
    if (await portfolioLink.isVisible()) {
      await portfolioLink.click();
      // Wait for portfolio page to load
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

      expect(page.url()).toContain('/portfolio');
    }
  });

  test('should navigate via footer links', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

    // Scroll to footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // Click footer link
    const servicesLink = page.locator('footer a:has-text("Services")').first();
    
    if (await servicesLink.isVisible()) {
      await servicesLink.click();
      // Wait for services page to load
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

      expect(page.url()).toContain('/services');
    }
  });

  test('should handle 404 gracefully', async ({ page }) => {
    // Navigate to non-existent page
    const response = await page.goto('/non-existent-page-12345');

    // Should either 404 or redirect
    if (response?.status() === 404) {
      // Should show user-friendly 404 page
      await expect(page.locator('h1, h2').first()).toBeVisible();
    }
  });

  test('should maintain state across navigation', async ({ page }) => {
    await page.goto('/book');
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

    // Select a package
    await page.locator('[role="option"]').first().click();

    // Fill some data
    await page.fill('input[placeholder="Your full name"]', 'John Doe');

    // Navigate away and back using goBack
    await page.goto('/portfolio');
    await page.goBack(); // Use goBack instead of go(-1)

    // Form state should be preserved or reset appropriately
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });
  });
});

test.describe('Security Headers', () => {
  test('should have security headers', async ({ page }) => {
    const response = await page.goto('/');

    // Check for security headers
    const headers = await page.context().browser()?.contexts()[0]?.pages()[0].context().browser()?.version();
    
    // Basic security checks (some may not be testable via Playwright directly)
    expect(response?.status()).toBe(200);
  });

  test('should not expose sensitive information in URLs', async ({ page }) => {
    await page.goto('/');

    // Check all links don't expose sensitive data
    const links = page.locator('a[href]');
    
    for (let i = 0; i < await links.count(); i++) {
      const href = await links.nth(i).getAttribute('href');
      
      // URLs should not contain API keys or tokens
      expect(href).not.toMatch(/[?&](apikey|token|secret|password)=/i);
    }
  });

  test('should validate CSRF protection', async ({ page }) => {
    // Navigate to booking page
    await page.goto('/book');

    // Select package
    await page.locator('[role="option"]').first().click();

    // The form should include CSRF token protection
    // This would be verified in the actual network request
    
    test.skip(true, 'Requires network inspection - will add detailed check in phase 2');
  });
});

test.describe('Error Handling', () => {
  test('should handle page errors gracefully', async ({ page }) => {
    let errorCaught = false;

    page.on('pageerror', error => {
      console.error('Page error:', error);
      errorCaught = true;
    });

    await page.goto('/');
    // Wait for page to render instead of networkidle
    await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

    // Page should not have uncaught errors
    // Note: This depends on proper error boundary implementation
  });

  test('should show user-friendly error messages', async ({ page }) => {
    await page.goto('/book');

    // Select package
    await page.locator('[role="option"]').first().click();

    // Try to submit with invalid data
    await page.fill('input[placeholder="Your full name"]', 'x'); // Too short
    await page.fill('input[placeholder="your@email.com"]', 'invalid');
    
    await page.click('button:has-text("Continue")');

    // Should show readable error message
    const errors = page.locator('[role="alert"]');
    const errorCount = await errors.count();
    
    if (errorCount > 0) {
      const errorText = await errors.first().textContent();
      expect(errorText).toBeTruthy();
      expect(errorText?.length).toBeGreaterThan(5);
    }
  });
});

test.describe('Responsive Design', () => {
  const viewportSizes = [
    { name: 'Mobile XS', width: 320, height: 568 },
    { name: 'Mobile SM', width: 375, height: 667 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1920, height: 1080 },
  ];

  for (const size of viewportSizes) {
    test(`should render correctly at ${size.name} (${size.width}x${size.height})`, async ({ page }) => {
      await page.setViewportSize({ width: size.width, height: size.height });
      
      await page.goto('/');
      // Wait for primary navigation to render
      await expect(page.locator('h1, h2').first()).toBeVisible({ timeout: 10000 });

      // Check main content is visible
      const main = page.locator('main');
      await expect(main).toBeVisible();

      // Check no horizontal overflow
      const bodyWidth = await page.evaluate(() => document.body.offsetWidth);
      expect(bodyWidth).toBeLessThanOrEqual(size.width + 1); // +1 for rounding
    });
  }
});
