import { test, expect } from "@playwright/test";
import { readCSV, testDataRow } from "./Utils/csvReader";
import path from "node:path";

test.describe.serial("DDT testing with CSV file", ()=>{

    test.beforeEach(async ({page}) => {
       await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter"); 
    });


    // calling the readCSV function and sending the file path to it so we can get all the values in object form
    const loginData: testDataRow[] =  readCSV( path.join(__dirname , '/test-data/05_login-data.csv') );

    for (const data of loginData) {
        
        test(`Login with ${data.description}`, async ({page}) => {
            
            let textboxEmailAddress = page.getByRole("textbox", { name: "Email Address" });
            let textboxPassword = page.getByRole("textbox", { name: "Password" }).or(page.locator("#password")).or(page.locator("[name=\"password\"]"));
            let buttonLoginToPracticeAccount = page.getByRole("button", { name: "Login to Practice Account" }).or(page.getByTestId("login-button")).or(page.getByText("Login to Practice Account"));
            
            await textboxEmailAddress.fill(data.username!);
            await textboxPassword.fill(data.password!);
            await buttonLoginToPracticeAccount.click();

        });
    }
    

});