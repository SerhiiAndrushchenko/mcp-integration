import { test, expect } from '@playwright/test';

test('EPAM client work link is visible and navigates to Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  const servicesMenu = page.getByRole('button', { name: 'Services' }).first();
  await servicesMenu.scrollIntoViewIfNeeded();
  await servicesMenu.click();

  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
  await expect(page).toHaveURL(/\/services\/client-work/);
});
