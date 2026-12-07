import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  testMatch: '*.e2e.ts',
  use: { baseURL: 'http://127.0.0.1:4330' },
  projects: [{ name: 'iphone-webkit', use: { ...devices['iPhone 13'], browserName: 'webkit' } }],
  webServer: { command: 'python3 -m http.server 4330 --bind 127.0.0.1 --directory public', url: 'http://127.0.0.1:4330', reuseExistingServer: !process.env.CI },
});
