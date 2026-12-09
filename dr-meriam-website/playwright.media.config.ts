import { defineConfig } from '@playwright/test';

/**
 * Portfolio media capture (not part of the test suite):
 *   npm run build && npm run screenshots   -> ../docs/media/screenshots
 *   npm run build:demo && npm run video    -> ../docs/media/video
 */
export default defineConfig({
  testDir: './media',
  workers: 1,
  timeout: 180_000,
  reporter: 'list',
  outputDir: 'test-results/media',
  webServer: [
    { command: 'node scripts/serve-dist.mjs dist/dr-meriam-website/browser 4300', url: 'http://localhost:4300', reuseExistingServer: true },
    { command: 'node scripts/serve-dist.mjs dist/demo/browser 4301', url: 'http://localhost:4301', reuseExistingServer: true },
  ],
});
