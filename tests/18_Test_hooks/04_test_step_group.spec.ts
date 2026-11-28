import { test,expect } from "@playwright/test";

test("Validate elements are visible on Login page" , async ({page})=>{
    
    // we can declare a test for each step like below using test.step:  
    await test.step('Launch portal - login page',async () => {
        await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    });

    await test.step('Credentilas fields should be visible', async ()=> {
        await expect(page.getByRole('textbox', {name: 'Email Address'})).toBeVisible();
        await expect(page.getByRole('textbox', {name: 'Password'})).toBeVisible();
    });

    await test.step("submit + assert validation" , async () => {
       await page.getByRole('button', {name: /login/}).click();
       await expect(page.getByText(/required|invalid/)).toBeVisible(); 
    });

});