// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = defineConfig({
  testDir: './tests', // what test to run under tests folder
  timeout: 60*1000, // timeout for each test case (increased for multi-browser)
  fullyParallel: false, // Run tests sequentially for better stability
  workers: 1, // Use 1 worker for sequential execution
    expect: {
      timeout: 40*1000 // timeout for expect assertion
  },
reporter: 'html', // reporter to generate html report
  use: {
    headless: false, // run the tests in headless mode or not
    screenshot: 'only-on-failure', // take screenshot only on test failure
    video: 'retain-on-failure', // record video only on test failure
    trace: 'retain-on-failure', // collect trace only on test failure

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

     },
  
  // Configure projects for multiple browsers
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    
    // Uncomment below to run tests on multiple browsers
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
module.exports = config

