import { test, expect } from '@playwright/test';

test.describe('User Management End-to-End Tests', () => {
  test('should display user dashboard after login', async ({ page }) => {
    await page.goto('/');
    await page.click('text=Login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'SecurePass123');
    await page.click('text=Submit');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('text=Welcome, Test User')).toBeVisible();
  });

  test('should update user profile', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('text=Settings');
    await page.fill('input[name="name"]', 'Updated User');
    await page.click('text=Save Changes');
    await expect(page.locator('text=Profile updated successfully')).toBeVisible();
  });
});
