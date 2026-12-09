import { defineConfig, devices } from '@playwright/test';

/**
 * End-to-end tests run against the real production builds:
 *   npm run build && npm run build:demo && npm run e2e
 * - "prod" projects: dist/dr-meriam-website (the clinic site, port 4300)
 * - "demo" project:  dist/demo (portfolio demo with simulated contact actions, port 4301)
 */
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  retries: process.env['CI'] ? 1 : 0,
  reporter: [['list'], ['html', { outputFolder: 'test-results/e2e-report', open: 'never' }], ['json', { outputFile: 'test-results/e2e-results.json' }]],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'desktop',
      testIgnore: /demo\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, baseURL: 'http://localhost:4300' },
    },
    {
      name: 'mobile',
      testIgnore: /demo\.spec\.ts/,
      use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 }, baseURL: 'http://localhost:4300' },
    },
    {
      name: 'demo',
      testMatch: /demo\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, baseURL: 'http://localhost:4301' },
    },
  ],
  webServer: [
    { command: 'node scripts/serve-dist.mjs dist/dr-meriam-website/browser 4300', url: 'http://localhost:4300', reuseExistingServer: !process.env['CI'] },
    { command: 'node scripts/serve-dist.mjs dist/demo/browser 4301', url: 'http://localhost:4301', reuseExistingServer: !process.env['CI'] },
  ],
});
