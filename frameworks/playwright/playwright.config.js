//Don't change anything in this file, it is used to configure the playwright-bdd framework.
const path = require("path");
const { defineConfig, devices } = require("@playwright/test");
const { defineBddConfig } = require("playwright-bdd");

const testDir = defineBddConfig({
  paths: ["tests/**/*.feature"],
  require: ["tests/**/*.js"],
  outputDir: ".features-gen",
});

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 * */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir,
  timeout: 1000 * 1000, //Force a single worker to avoid parallel browser runs during smoke tests.
  workers: 1, //Run tests in sequentially within the single worker to reduce flakiness.
  fullyParallel: false,
  retries: process.env.CI ? 3 : 0,
  navigationTimeout: 45000,
  expect: {
    timeout: 30000,
  },
  reporter: [
    ["line"], //Minimal console output - only test names and status (no duplicate error details)
    ["html", { outputFolder: "playwright-report", open: "always" }],
    ["junit", { outputFile: "test-results/junit.xml" }],
    ["allure-playwright"],
    [path.join(__dirname, "tests/scripts/videoRenameReporter.js")],
  ],
  use: {
    headless: false,
    browserName: "chromium",
    channel: "chrome",
    viewport: { width: 1920, height: 1080 },
    actionTimeout: 30000,
    // navigationTimeout/actionTimeout must live under 'use' to take effect; bumped for slower CI pipellines.
    screenshot: "on", //only-on-failure, on, off
    video: "on", //retain-on-failure, on, off
    trace: "on", //on-first-retry
    ignoreHTTPSErrors: true,
    // launchOptions: {
    // slowMo: 1000, //Slow down the test execution by 1 second to reduce flakiness.
    // },
  },

  /* Configure projects for major browsers */
  // Only run the Chromium project for smoke runs.
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          args: [
            "--user-agent=selenium",
            "--disable-blink-features=AutomationControlled",
            "--disable-gpu",
            //'--start-maximized',
            //'--disable-web-security',
            "--disable-features=VizDisplayCompositor",
            "--force-gpu-rasterization",
            "--enable-hardware-overlays=single-fullscreen,single-on-top,underlay",
            "--no-sandbox",
            "--disable-dev-shm-usage",
            "--disable-background-timer-throttling",
            "--disable-backgrounding-occluded-windows",
            "--disable-renderer-backgrounding",
            "--isolate-origins=*",
            "--disable-site-isolation-trials",
          ],
        },
      },
    },

    /* Test against mobile viewports. */
    // {
    //     name: 'Mobile Chrome',
    //     use: {...devices['Pixel 5'],
    //     },
    // {
    //     name : "Mobile Safari",
    //     use: { ...devices["iPhone 12"] },
    // },

    /* Test against branded browsers. */
    // {
    //     name: 'Microsoft Edge',
    //     use: {...devices['Desktop Edge'], channel: 'msedge'},
    // },
    // {
    //     name: 'Google Chrome',
    //     use: {...devices['Desktop Chrome'], channel: 'chrome'},
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
