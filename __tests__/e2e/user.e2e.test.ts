import { test, expect } from '@playwright/test';

test.describe('Family Member Profiles and Shared Calendar', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="username"]', 'existinguser');
    await page.fill('input[name="password"]', 'Password123');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should allow adding a family member', async ({ page }) => {
    await page.goto('/family');
    await page.click('button#add-member');
    await page.fill('input[name="memberName"]', 'John Doe');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=John Doe')).toBeVisible();
  });

  test('should allow creating an event in the calendar', async ({ page }) => {
    await page.goto('/calendar');
    await page.click('button#add-event');
    await page.fill('input[name="title"]', 'Family Dinner');
    await page.fill('input[name="start_time"]', '2023-10-15T18:00');
    await page.fill('input[name="end_time"]', '2023-10-15T20:00');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Family Dinner')).toBeVisible();
  });
});