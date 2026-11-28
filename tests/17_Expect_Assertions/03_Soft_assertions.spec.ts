import { test,expect } from "@playwright/test";

test("Soft Assertions" , async ({page})=>{
    
    await page.goto("https://app.thetestingacademy.com/playwright/tables/practice");

    const firstName = page.getByTestId("first-name");

//===============================================================================================================================
    
    // soft assertion:
    await expect.soft(firstName).toHaveAttribute('id', 'first-name');   //--> this will check locator i.e. firstname have
                                                                        //    attribute name id with value as first-name

    await expect.soft(firstName).toBeVisible();
    await expect.soft(firstName).toHaveValue('');

    // Soft Assertion is an assertion which is used as the `expect.soft`, which means that even if they fail, 
    // still all the other lines will be executed 


//===============================================================================================================================
    
    // hard assertion:
    await expect(firstName).toBeVisible();  //--> this is hard assertions if the locator is not in enabled state then 
                                            //    this will fail the test and will not execute the next code/lines
                                            //--> this assertion still runs after soft lock
    
    
    // below are examples of hard assertion:

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    await expect(page.locator("#error")).not.toBeVisible(); 
    const title = await page.title();
    expect(title).not.toContain("Error");

    // Hard assertion is something where, if it fails, then the next line will not be executed, and the program will be halted 
    
//===============================================================================================================================


});