import { test, expect } from '@playwright/test';

test.describe('User Authentication and Authorization', () => {
  test('should allow user to sign up', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('input[name="username"]', 'newuser');
    await page.fill('input[name="email"]', 'newuser@example.com');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should allow user to log in', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'existinguser');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should prevent access to protected routes without authentication', async ({ page }) => {
    await page.goto('/dashboard');
    await expect(page).toHaveURL('/login');
  });
});