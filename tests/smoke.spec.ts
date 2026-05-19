import { test, expect } from '@playwright/test';

test.describe('Smoke suite', () => {
  test('login page loads', async ({ page }) => {
    await page.goto('/login');
    await expect(page.locator('[name=email]')).toBeVisible();
  });

  test('login succeeds', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('dashboard renders patient list', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name=email]', process.env.TEST_EMAIL!);
    await page.fill('[name=password]', process.env.TEST_PASSWORD!);
    await page.click('[type=submit]');
    await expect(page.locator('[data-testid=patient-list]')).toBeVisible();
  });
});
