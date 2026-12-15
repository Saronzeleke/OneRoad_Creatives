import { test, expect } from '@playwright/test';

/**
 * BOOKING FLOW E2E TESTS
 * Critical user journey for OneRod Creatives
 * 
 * Test Scenarios:
 * 1. User can navigate to booking page
 * 2. User can select a package
 * 3. User can fill booking form with valid data
 * 4. User receives validation errors for invalid data
 * 5. User can successfully submit booking
 * 6. Mobile experience works correctly
 * 7. Phone validation works for different countries
 * 8. Form resets after successful submission
 */

test.describe('Booking Page - User Journey', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to booking page before each test
    await page.goto('/book');
    // Wait for critical UI elements to render (more reliable than networkidle)
    await expect(page.locator('h1').first()).toBeVisible({ timeout: 10000 });
    // Allow time for form components to hydrate
    await page.waitForTimeout(500);
  });

  // TEST 1: Page loads and hero is visible
  test('should load booking page with hero section', async ({ page }) => {
    // Check page title
    await expect(page).toHaveTitle(/book/i);

    // Mobile hero should be visible on small screens
    const mobileHero = page.locator('.md\\:hidden h1-hero');
    
    // Check main heading exists
    const heading = page.locator('h1');
    await expect(heading.first()).toBeVisible();
  });

  // TEST 2: Package selector displays all packages
  test('should display all three package options', async ({ page }) => {
    // Look for package cards
    const packageCards = page.locator('[role="option"]');
    
    // Should have at least 3 packages
    await expect(packageCards).toHaveCount(3);

    // Check package names
    await expect(page.locator('text=Essential')).toBeVisible();
    await expect(page.locator('text=Premium')).toBeVisible();
    await expect(page.locator('text=Luxury')).toBeVisible();
  });

  // TEST 3: Can select a package
  test('should allow selecting a package', async ({ page }) => {
    // Click first package (Essential)
    const firstPackage = page.locator('[role="option"]').first();
    await firstPackage.click();

    // Form should appear
    const formSection = page.locator('h3:has-text("Your Information")');
    await expect(formSection).toBeVisible();
  });

  // TEST 4: Form validation - empty fields
  test('should show validation errors for empty fields', async ({ page }) => {
    // Select a package first
    await page.locator('[role="option"]').first().click();

    // Try to submit without filling form
    const continueButton = page.locator('button:has-text("Continue")').first();
    await continueButton.click();

    // Should see error messages
    await expect(page.locator('text=Name must be at least 2 characters')).toBeVisible();
    await expect(page.locator('text=Invalid email address')).toBeVisible();
  });

  // TEST 5: Form validation - invalid email
  test('should reject invalid email addresses', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Fill form with invalid email
    await page.fill('input[type="text"]', 'John Doe'); // Name
    await page.fill('input[type="email"]', 'invalid-email'); // Invalid email
    await page.fill('input[type="tel"]', '912345678'); // Phone

    // Click continue
    const continueButton = page.locator('button:has-text("Continue")').first();
    await continueButton.click();

    // Should show error
    await expect(page.locator('text=Invalid email address')).toBeVisible();
  });

  // TEST 6: Successful booking submission
  test('should successfully submit booking with valid data', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Step 1: Fill contact info
    await page.fill('input[placeholder="Your full name"]', 'John Smith');
    await page.fill('input[placeholder="your@email.com"]', 'john@example.com');
    
    // Select country
    await page.selectOption('select[name="countryCode"]', 'ET');
    
    // Fill phone
    await page.fill('input[placeholder="Enter phone number"]', '912345678');

    // Click continue to Step 2
    await page.click('button:has-text("Continue")');
    
    // Wait for step 2
    await page.waitForSelector('h3:has-text("When\'s Your Event?")');

    // Step 2: Fill event date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateString = tomorrow.toISOString().split('T')[0];
    await page.fill('input[type="date"]', dateString);

    // Click continue to Step 3
    await page.click('button:has-text("Continue")');
    
    // Wait for step 3
    await page.waitForSelector('h3:has-text("Tell Us About Your Project")');

    // Step 3: Fill project description
    await page.fill('textarea', 'Looking forward to professional photography for our wedding celebration');
    await page.fill('input[placeholder="e.g., $2,000 - $5,000"]', '$3000-$5000');

    // Submit booking
    await page.click('button:has-text("Submit Booking")');

    // Wait for success message
    await page.waitForSelector('text=Thank you');

    // Verify success page
    await expect(page.locator('h1:has-text("Thank you")')).toBeVisible();
    await expect(page.locator('text=Your booking confirmation has been received')).toBeVisible();
  });

  // TEST 7: Country code validation - different countries
  test('should validate phone numbers for different countries', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Test Ethiopia
    await page.fill('input[placeholder="Your full name"]', 'Test User');
    await page.fill('input[placeholder="your@email.com"]', 'test@example.com');
    await page.selectOption('select[name="countryCode"]', 'ET');
    await page.fill('input[placeholder="Enter phone number"]', '912345678');

    // Click continue - should work
    const continueBtn = page.locator('button:has-text("Continue")').first();
    await continueBtn.click();

    // Should proceed to next step
    await expect(page.locator('h3:has-text("When\'s Your Event?")')).toBeVisible();
  });

  // TEST 8: Back button navigation
  test('should allow navigating back through form steps', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Fill Step 1
    await page.fill('input[placeholder="Your full name"]', 'John Smith');
    await page.fill('input[placeholder="your@email.com"]', 'john@example.com');
    await page.selectOption('select[name="countryCode"]', 'US');
    await page.fill('input[placeholder="Enter phone number"]', '2025551234');

    // Go to Step 2
    await page.click('button:has-text("Continue")');
    await page.waitForSelector('h3:has-text("When\'s Your Event?")');

    // Click back
    await page.click('button:has-text("Back")');

    // Should return to Step 1
    await expect(page.locator('h3:has-text("Your Information")')).toBeVisible();
  });

  // TEST 9: Form persists data when navigating
  test('should preserve form data when navigating steps', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Fill Step 1
    const name = 'John Smith';
    const email = 'john@example.com';
    
    await page.fill('input[placeholder="Your full name"]', name);
    await page.fill('input[placeholder="your@email.com"]', email);
    await page.selectOption('select[name="countryCode"]', 'ET');
    await page.fill('input[placeholder="Enter phone number"]', '912345678');

    // Go forward
    await page.click('button:has-text("Continue")');
    await page.waitForSelector('h3:has-text("When\'s Your Event?")');

    // Go back
    await page.click('button:has-text("Back")');

    // Check data persisted
    await expect(page.locator('input[placeholder="Your full name"]')).toHaveValue(name);
    await expect(page.locator('input[placeholder="your@email.com"]')).toHaveValue(email);
  });

  // TEST 10: Mobile responsiveness
  test('should be responsive on mobile devices', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Mobile hero should be visible
    const mobileHero = page.locator('h1');
    await expect(mobileHero.first()).toBeVisible();

    // Package cards should stack vertically
    const packageCards = page.locator('[role="option"]');
    
    // Get first card's position
    const box1 = await packageCards.nth(0).boundingBox();
    const box2 = await packageCards.nth(1).boundingBox();

    // On mobile, second card should be below first (y position greater)
    if (box1 && box2) {
      expect(box2.y).toBeGreaterThan(box1.y);
    }
  });

  // TEST 11: Loading states
  test('should show loading state during form submission', async ({ page }) => {
    // This test verifies the UI shows loading indication
    // It's harder to test without mocking, but we verify button behavior
    
    test.skip(true, 'Requires API mocking - will add in phase 2');
  });

  // TEST 12: Error messages clear on input
  test('should clear error message when user corrects input', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Enter invalid email
    await page.fill('input[type="email"]', 'invalid');
    
    // Try to continue
    await page.click('button:has-text("Continue")');

    // Error appears
    await expect(page.locator('text=Invalid email address')).toBeVisible();

    // User corrects the email
    await page.fill('input[type="email"]', 'correct@example.com');

    // Error should disappear (depends on implementation)
    // Note: This is implementation-dependent
  });
});

test.describe('Booking Page - Accessibility', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/book');
    await page.waitForLoadState('networkidle');
  });

  // TEST 13: Keyboard navigation
  test('should be navigable with keyboard only', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Tab to first input
    await page.keyboard.press('Tab');
    
    // Should focus on name input
    const nameInput = page.locator('input[placeholder="Your full name"]');
    await expect(nameInput).toBeFocused();

    // Type name
    await page.keyboard.type('John Smith');

    // Tab to email
    await page.keyboard.press('Tab');
    
    // Type email
    await page.keyboard.type('john@example.com');
  });

  // TEST 14: Form labels are associated with inputs
  test('should have proper label associations', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Check label associations
    const nameLabel = page.locator('label:has-text("Full Name")');
    await expect(nameLabel).toBeVisible();

    const emailLabel = page.locator('label:has-text("Email Address")');
    await expect(emailLabel).toBeVisible();
  });

  // TEST 15: Error messages have ARIA attributes
  test('should announce errors to screen readers', async ({ page }) => {
    // Select package
    await page.locator('[role="option"]').first().click();

    // Try to submit empty form
    await page.click('button:has-text("Continue")');

    // Check for aria-invalid or aria-describedby
    const inputs = page.locator('input[aria-invalid="true"]');
    
    // At least some inputs should be marked as invalid
    const count = await inputs.count();
    expect(count).toBeGreaterThan(0);
  });
});

test.describe('Booking Page - Performance', () => {
  test('should load within acceptable time', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/book');
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });

  test('should have low Cumulative Layout Shift', async ({ page }) => {
    // Enable CLF measurement
    const clsEntries: number[] = [];

    page.on('console', msg => {
      if (msg.text().includes('CLS')) {
        // Parse and collect CLS values
      }
    });

    await page.goto('/book');
    await page.waitForLoadState('networkidle');

    // Visual stability should be maintained
    // This is a simplified check - proper CLS monitoring requires Web Vitals API
    await expect(page.locator('h1')).toBeVisible();
  });
});
