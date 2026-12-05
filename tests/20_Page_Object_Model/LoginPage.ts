import { Page, expect, Locator } from "@playwright/test";

export class LoginPage {

    // Page Locator:
    readonly page: Page;
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loinButton: Locator;

    // assign values to above variables using constuctor:
    constructor(page: Page) {

        this.page = page;
        this.emailInput = page.getByRole("textbox", { name: "Username" }).or(page.getByTestId("username")).or(page.locator("#user-name"));
        this.passwordInput = page.getByTestId("password").or(page.getByRole("textbox", { name: "Password" })).or(page.locator("#password"));
        this.loinButton = page.getByTestId("login-button").or(page.getByRole("button", { name: "Login" })).or(page.locator("#login-button"));
    }

    // Page Actions:

    // navigate to url:
    async goto() {
        await this.page.goto("https://app.thetestingacademy.com/playwright/ttacart/");
    }

    // perform login:
    async login(username: string, password: string) {

        await this.emailInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loinButton.click();

        await expect(this.page).toHaveTitle("TTACart - Login");
    }



}