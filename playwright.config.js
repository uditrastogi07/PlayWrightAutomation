// @ts-check
import { defineConfig, devices } from '@playwright/test'; // ES module system


/**
 * @see https://playwright.dev/docs/test-configuration // Reference for Playwright Test configuration
 */
export default defineConfig({ // Configuration object
  testDir: './tests', // Directory containing the test files
  timeout: 40 * 1000, // Maximum time one test can run for
  expect: {
    timeout: 5000 // Maximum time expect() should wait for the condition to be met
  },
  
  reporter: 'html', // Test reporter to use

  use: {

    browserName: 'webkit', // Browser to use for tests
    headless : false, // Run tests in headless mode or not

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },
});
module.exports = {defineConfig}