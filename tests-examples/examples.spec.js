/**
 * Example tests for common Playwright patterns.
 * These are templates you can use as reference for writing your own tests.
 */

import { test, expect } from '@playwright/test';

// Example: Basic navigation and assertion
test.describe('Navigation Tests', () => {
  test.beforeEach(async ({ page }) => {
    // This runs before each test
    await page.goto('https://example.com');
  });

  test('should have correct title', async ({ page }) => {
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should contain heading', async ({ page }) => {
    await expect(page.locator('h1')).toBeVisible();
  });
});

// Example: Interactions
test.describe('User Interactions', () => {
  test('should fill form and submit', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Fill input
    await page.fill('input[name="search"]', 'test');
    
    // Click button
    await page.click('button[type="submit"]');
    
    // Wait for response
    await page.waitForNavigation();
  });

  test('should handle dropdowns', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Select option
    await page.selectOption('select', 'option-value');
  });

  test('should handle checkboxes', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Check checkbox
    await page.check('input[type="checkbox"]');
    
    // Uncheck checkbox
    await page.uncheck('input[type="checkbox"]');
  });
});

// Example: Waits and synchronization
test.describe('Waits and Sync', () => {
  test('should wait for element', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Wait for element to be visible
    await page.waitForSelector('.dynamic-element', { state: 'visible' });
    
    // Wait for element to be hidden
    await page.waitForSelector('.temporary-element', { state: 'hidden' });
  });

  test('should wait for network', async ({ page }) => {
    await page.goto('https://example.com');
    
    // Wait for all network requests to complete
    await page.waitForLoadState('networkidle');
  });

  test('should wait for specific response', async ({ page }) => {
    const responsePromise = page.waitForResponse(response => 
      response.url().includes('api/data') && response.status() === 200
    );
    
    await page.click('button.load-data');
    const response = await responsePromise;
    
    const data = await response.json();
    expect(data).toBeTruthy();
  });
});

// Example: Screenshots and videos
test('should take screenshot', async ({ page }) => {
  await page.goto('https://example.com');
  await page.screenshot({ path: 'example.png' });
});

// Example: Mobile testing
test('should work on mobile', async ({ page }) => {
  test.skip(page.context().device?.type !== 'phone', 'Mobile test');
  
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
