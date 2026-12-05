import { test, expect,Locator } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { faker } from "@faker-js/faker";

test.describe("POM with login page", () => {
    
    test("Login with valid credentilas" , async ({page})=>{
        
        const loginPage = new LoginPage(page);  //--> Creating the object of class LoginPage
        await loginPage.goto();
        await loginPage.login(faker.internet.username(), faker.internet.password());

    });

})
