import { defineConfig } from '@playwright/test';

/**
 * Visual regression for the catalog.
 *
 * The same pinned Playwright image renders the baselines and the CI run, so
 * fonts and the browser build are identical on both sides.
 */
export default defineConfig({
  testDir: './test/visual',
  timeout: 60_000,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    viewport: { width: 1280, height: 900 },
    deviceScaleFactor: 1,
    colorScheme: 'light',
    locale: 'en-US',
    timezoneId: 'UTC',
    reducedMotion: 'reduce',
  },
  expect: {
    toHaveScreenshot: {
      // Documented threshold: at most 0.1 % of pixels may differ, and any
      // differing pixel must stay below a 0.15 per-channel color delta.
      maxDiffPixelRatio: 0.001,
      threshold: 0.15,
      animations: 'disabled',
      caret: 'hide',
      scale: 'css',
    },
  },
  webServer: {
    command:
      'pnpm exec vite preview --config catalog/vite.config.ts --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173/',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
