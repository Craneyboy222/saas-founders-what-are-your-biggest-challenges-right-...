import { test, expect } from '@playwright/test';

test.describe('Database End-to-End Tests', () => {
  test('User registration and login flow', async ({ page }) => {
    await page.goto('http://localhost:3000');
    await page.fill('input[name="name"]', 'Eve');
    await page.fill('input[name="email"]', 'eve@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    await page.waitForSelector('text=Welcome, Eve');
    expect(await page.innerText('h1')).toBe('Welcome, Eve');
  });

  // Additional end-to-end scenarios for campaigns, analytics, etc.
});