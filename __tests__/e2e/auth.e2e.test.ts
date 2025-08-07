import { test, expect } from '@playwright/test';

test.describe('Authentication End-to-End Tests', () => {
  test('should register a new user', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Register');
    await page.fill('input[name="name"]', 'Test User');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePass123');
    await page.click('text=Submit');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should login an existing user', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePass123');
    await page.click('text=Submit');
    await expect(page).toHaveURL('/dashboard');
  });
});
