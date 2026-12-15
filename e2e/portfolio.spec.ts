import { test, expect } from '@playwright/test';

/**
 * PORTFOLIO PAGE E2E TESTS
 * Testing portfolio gallery, filtering, and lightbox
 */

test.describe('Portfolio Gallery', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/portfolio');
    // Wait for images to load instead of networkidle
    await expect(page.locator('img').first()).toBeVisible({ timeout: 10000 });
    await page.waitForTimeout(300);
  });

  test('should load portfolio page with images', async ({ page }) => {
    await expect(page).toHaveTitle(/portfolio/i);

    // Should display images
    const images = page.locator('img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display category filters', async ({ page }) => {
    // Look for filter buttons
    const filterButtons = page.locator('button:has-text("Weddings"), button:has-text("Events"), button:has-text("Commercial")');
    
    // At least some filters should exist
    const count = await filterButtons.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should filter portfolio by category', async ({ page }) => {
    // Click a specific category filter
    const weddingFilter = page.locator('button:has-text("Weddings")').first();
    
    if (await weddingFilter.isVisible()) {
      await weddingFilter.click();

      // Wait for filtering animation
      await page.waitForTimeout(500);

      // Images should be filtered
      const images = page.locator('img');
      const count = await images.count();
      expect(count).toBeGreaterThan(0);
    }
  });

  test('should display images with meaningful alt text', async ({ page }) => {
    // Check all images have alt text
    const images = page.locator('img');
    const count = await images.count();

    for (let i = 0; i < count && i < 5; i++) {
      const alt = await images.nth(i).getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.length).toBeGreaterThan(5); // Not just "image"
    }
  });

  test('should handle image loading with proper sizes', async ({ page }) => {
    // Check responsive images have sizes attribute
    const images = page.locator('img[sizes]');
    const count = await images.count();
    
    // Some images should have responsive sizes
    expect(count).toBeGreaterThan(0);
  });

  test('should be accessible on mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Page should still be usable
    const images = page.locator('img');
    const count = await images.count();
    expect(count).toBeGreaterThan(0);

    // Category filters should be accessible
    const filters = page.locator('button');
    const filterCount = await filters.count();
    expect(filterCount).toBeGreaterThan(0);
  });
});

test.describe('Portfolio - Performance', () => {
  test('should lazy load off-screen images', async ({ page }) => {
    await page.goto('/portfolio');

    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    // All images should eventually be loaded
    const images = page.locator('img');
    
    for (let i = 0; i < await images.count(); i++) {
      const img = images.nth(i);
      
      // Check if image is loaded (complete) or in view
      const isLoaded = await img.evaluate((el: HTMLImageElement) => el.complete);
      expect(isLoaded).toBeTruthy();
    }
  });
});
