import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://todomvc.com/');
  await page.getByRole('img', { name: 'TodoMVC' }).first().click();
  await page.getByRole('link', { name: 'Blog' }).click();
  await expect(page.getByTestId('headerWriteButton')).toContainText('Write');
  await expect(page.getByRole('button', { name: 'Get the Medium app' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible();
});

//Close the browser
test('close the browser', async ({ page }) => {
  await page.close();
});