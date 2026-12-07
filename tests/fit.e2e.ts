import { test } from '@playwright/test';
import { viewports, expectFits } from './fit';

// The home page may scroll vertically but never sideways.
for (const vp of viewports) {
  test(`home never scrolls sideways: ${vp.name} ${vp.width}×${vp.height}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/');
    await expectFits(page, 'home', { scroll: true });
  });
}
