import { test, expect } from '@playwright/test';


test('TC01 - Login should work', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

test('TC02 - Dashboard should open', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});


// above 2 tests will run like TC01 and then TC02 it fullyParallel: true then they will run parallely 



// to run serially using test.describe.configure():
test.describe.configure({mode: 'serial'});  //--> after declaring this mode in test.describe.configure all the test which are 
                                            //    written after this will run in sequential manner.

test('Priority 1 - Login test', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

test('Priority 2 - Dashboard test', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});

test('Priority 3 - Logout test', async ({ page }) => {
  await page.goto('https://app.vwo.com');
});