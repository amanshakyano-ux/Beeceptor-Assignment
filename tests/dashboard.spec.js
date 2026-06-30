const { test, expect } = require('@playwright/test');

test('open aman-main dashboard with saved login', async ({ page }) => {
  await page.goto('https://app.beeceptor.com/console/aman-main');

  await expect(page).not.toHaveURL(/login/);
  await expect(page).toHaveURL(/console\/aman-main/);
});