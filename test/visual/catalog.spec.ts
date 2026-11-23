import { expect, test } from '@playwright/test';

const states = [
  { name: 'light', theme: 'light', density: 'comfortable' },
  { name: 'dark', theme: 'dark', density: 'comfortable' },
  { name: 'compact', theme: 'light', density: 'compact' },
] as const;

for (const state of states) {
  test(`catalog ${state.name}`, async ({ page }) => {
    await page.goto(`/?theme=${state.theme}&density=${state.density}`);
    await page.waitForLoadState('networkidle');

    await expect(page).toHaveScreenshot(`catalog-${state.name}.png`, {
      fullPage: true,
    });
  });
}
