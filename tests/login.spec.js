import { test, expect } from '@playwright/test';

test.describe('Login Tests', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the application before each test
    await page.goto('https://learn.glitchitsystem.com/monster/#/');
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    // Fill in email field
    await page.fill('#username', 'bob@bob.com');
    
    // Fill in password field
    await page.fill('#password', 'Test123');
    
    // Click login button
    await page.click('button[type="submit"]');
    
    // Wait for navigation and verify successful login
    await page.waitForURL("**/monster/mine", { timeout:5000});
    
    // Verify that we're logged in by checking for a logged-in indicator
    // This could be a user menu, dashboard element, or URL change
    // Adjust the selector based on the actual application
    //const url = page.url();
    expect(page).toHaveURL(/.*\/monster\/mine/);
  });
});
