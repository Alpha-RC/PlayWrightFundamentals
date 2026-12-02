import { test, expect } from "@playwright/test";

import loginData from "./test-data/02_logindetails.json";

console.log(loginData); //--> Output:  {
                        //                  validUser: { email: 'admin@example.com', password: 'Password123' },
                        //                  invalidUser: { email: 'wrong@example.com', password: 'wrongpassword' }
                        //             }
    

const URL = "https://app.thetestingacademy.com/playwright/multiple_element_filter";

test.describe("Login with valid and in-valid credentials", ()=>{

    test.beforeEach("Launch page", async ({page}) => {
       await page.goto(URL); 
    });


    test("login with valid user" , async ({page})=>{

        await page.locator("#email").fill(loginData.validUser.email);
        await page.locator("#password").fill(loginData.validUser.password);

        await page.getByRole('button', {name: "Login to Practice Account"}).click();
    });


    test("login with in-valid user" , async ({page})=>{
        
        await page.locator("#email").fill(loginData.invalidUser.email);
        await page.locator("#password").fill(loginData.invalidUser.password);

        await page.getByRole('button', {name: "Login to Practice Account"}).click();

    });

});