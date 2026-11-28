import { test, expect } from '@playwright/test';

test('Login test @p1 @smoke', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

test('Profile test @p2', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

test('Settings test @p3', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

// in above 3 tests @p1 @p2 @p3 and @smoke are called as test and we can run them like npx playwright test --grep @p1 
// so only test with @p1 tag will run