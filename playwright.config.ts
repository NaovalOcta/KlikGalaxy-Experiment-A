import { defineConfig } from '@playwright/test'

const port = Number(process.env.KLIKGALAXY_TEST_PORT ?? 4173)
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './e2e',
  outputDir: './.playwright-results',
  testMatch: '**/*.e2e.ts',
  use: { baseURL, browserName: 'chromium', channel: process.env.KLIKGALAXY_BROWSER || undefined },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'smartphone', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: {
    command: `npm run dev -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
