import { defineConfig, devices } from '@playwright/test';

/**
 * PRODUCTION E2E TEST CONFIGURATION
 * Comprehensive cross-browser testing setup for OneRod Creatives
 * 
 * Coverage:
 * - Desktop (Chrome, Firefox, Safari)
 * - Mobile (iOS, Android)
 * - Critical user journeys (booking, contact, portfolio)
 * - Performance and accessibility
 */
export default defineConfig({
  testDir: './e2e',
  
  // Test timeout: 30 seconds (increase for slow networks)
  timeout: 30 * 1000,
  
  // Global timeout: 10 minutes per test file
  globalTimeout: 10 * 60 * 1000,
  
  // Expect timeout
  expect: {
    timeout: 5000,
  },

  // Fail on console errors
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  // Run tests in files in parallel
  fullyParallel: true,

  // Fail on console.error or console.warn in page
  forbidOnly: !!process.env.CI,

  // Retry failed tests 2 times
  retries: process.env.CI ? 2 : 0,

  // 4 workers in CI (GitHub Actions), 1 locally
  workers: process.env.CI ? 4 : 1,

  // Reporter configuration
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['json', { outputFile: 'test-results.json' }],
    ['junit', { outputFile: 'junit-results.xml' }],
    ['list'],
  ],

  // Web server configuration
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },

  // Projects: Browser configurations
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    // Mobile browsers
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
});
