import { test, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";


function generateUser(){
    return {
        firstName: faker.person.firstName(),
        lastname: faker.person.lastName(),
        email: faker.internet.email(),
        password: faker.internet.password(),
        telephone: faker.phone.number({style: 'international'})
    };
}


test("Register single user via generateUser()" , async ({page})=>{
    
    await page.goto("https://app.thetestingacademy.com/playwright/tables/practice");

    const user: ReturnType<typeof generateUser> = generateUser();   //--> here ReturnType<typeof generateUser> is simply mentioning the type 
                                                                    //    to user variable which will be retunr type of function generateUser
                                                                    //    like typeof generateUser is a function and 
                                                                    //    ReturnType<function> this will specify that return type of 
                                                                    //    generateUser is a JS object so type of user will be that type of object
    
    await page.getByRole('textbox', {name: 'First name'}).fill(user.firstName);
    await page.getByRole('textbox', {name: 'Last name'}).fill(user.lastname);
    await page.getByRole('textbox', { name: 'Email' }).fill(user.email);                //--> only for demo, no element is preset for this locator
    await page.getByRole('textbox', { name: 'Password' }).first().fill(user.password);  //--> only for demo, no element is preset for this locator
    await page.getByRole('button', { name: 'Save profile' }).click();                   //--> only for demo, no element is preset for this locator
    await expect(page.locator('#submission-output')).toContainText(user.firstName);
});