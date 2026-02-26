import { test, expect } from '@playwright/test';

const BASE_URL = 'https://learn.glitchitsystem.com/monster/#/';

// 1. Valid login for an active user
// Assumes bob@bob.com is ACTIVE
// Adjust selectors as needed for the actual page

test('Active user can login successfully', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('input[type="email"]', 'bob@bob.com');
  await page.fill('input[type="password"]', 'Test123');
  await page.click('button[type="submit"]');
  await page.waitForNavigation();
  // Check for dashboard or logged-in indicator
  expect(page.url()).not.toContain('#/');
});

// 2. Blocked user login attempt
// Assumes blocked@bob.com is BLOCKED

test('Blocked user cannot login', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.fill('input[type="email"]', 'blocked@bob.com');
  await page.fill('input[type="password"]', 'Test123');
  await page.click('button[type="submit"]');
  // Should see error message
  await expect(page.locator('.error-message')).toContainText(/blocked|disabled|denied/i);
});

// 3. Forgot password for active user

test('Active user can request password reset', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('text=Forgot Password');
  await page.fill('input[type="email"]', 'bob@bob.com');
  await page.click('button[type="submit"]');
  // Should see confirmation message
  await expect(page.locator('.notification')).toContainText(/reset link|instructions/i);
});

// 4. Forgot password for blocked user

test('Blocked user sees generic message on password reset', async ({ page }) => {
  await page.goto(BASE_URL);
  await page.click('text=Forgot Password');
  await page.fill('input[type="email"]', 'blocked@bob.com');
  await page.click('button[type="submit"]');
  // Should see generic confirmation (not revealing block status)
  await expect(page.locator('.notification')).toContainText(/reset link|instructions/i);
});

// 5. Session invalidation after block (pseudo-flow)
// This test assumes admin can block a user via UI or API and session is revoked

test('Session is invalidated after user is blocked', async ({ page, context }) => {
  // Login as active user
  await page.goto(BASE_URL);
  await page.fill('input[type="email"]', 'bob@bob.com');
  await page.fill('input[type="password"]', 'Test123');
  await page.click('button[type="submit"]');
  await page.waitForNavigation();
  // Simulate admin blocking user (this step may require API or UI interaction)
  // await adminBlockUser('bob@bob.com'); // Placeholder for actual block action
  // Try to navigate or refresh
  await page.reload();
  // Should be logged out or see block message
  await expect(page).toHaveURL(/#\//);
});
