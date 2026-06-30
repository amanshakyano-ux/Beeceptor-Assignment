const { test, expect } = require('@playwright/test');

test('verify Beeceptor HTTP Callout works', async ({ page, request }) => {
  await page.goto('https://app.beeceptor.com/console/aman-main');

  await expect(page).not.toHaveURL(/login/);
  await expect(page).toHaveURL(/console\/aman-main/);

  const response = await request.post('https://aman-main.free.beeceptor.com/post', {
    data: {
      name: 'Aman',
      amount: 500,
      source: 'playwright'
    }
  });

  expect(response.status()).toBe(200);

  const body = await response.json();

  expect(body.json.name).toBe('Aman');
  expect(body.json.amount).toBe(500);
  expect(body.json.source).toBe('playwright');
});