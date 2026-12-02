// Faker: Generate massive amounts of fake (but realistic) data for testing and development.

import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

test.describe("Faker-JS Data Driven template" , ()=>{

   test("Should display the expected generated user details" , async ({page})=>{
       await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

        // Dynamic data:

        const expected_firstname = faker.person.firstName();
        console.log(expected_firstname);

        const expected_email = faker.internet.email();
        const expected_password = faker.internet.password();
        const telephone = faker.phone.number({ style: 'national' });
        const password = faker.internet.password({ length: 20, memorable: true, pattern: /[A-Z]/, prefix: 'Auto ' });

        const testUser = {
            name: faker.person.fullName(),         
            username: faker.internet.username(),    
            password: faker.internet.password()    
            
            // all above methods of faker are external libraries which will generate random datas.
        };

        await page.getByRole("textbox", { name: "Username" }).fill(testUser.name);
        await page.getByRole("textbox", { name: "Password" }).fill(testUser.name);
        await page.getByRole("button", { name: "Login" }).click();
        await expect(page.getByRole("alert")).toContainText('Username and password do not match any user in this service');
        
   }); 

});