import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env['PORTFOLIO_PREVIEW_PORT'] || 4178);
export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `http://127.0.0.1:${port}/portfolio/`,
    launchOptions: process.env['PORTFOLIO_CHROMIUM'] ? { executablePath: process.env['PORTFOLIO_CHROMIUM'] } : {},
    trace: 'retain-on-failure'
  },
  webServer: {
    command: 'node scripts/serve-preview.mjs',
    url: `http://127.0.0.1:${port}/portfolio/`,
    reuseExistingServer: !process.env['CI']
  }
});
