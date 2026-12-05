import { type Locator, type Page } from '@playwright/test';

export class Inventorypage {

    readonly page: Page;
    readonly ttacart: Locator;
    readonly title: Locator;
    readonly itemTestAllthethingsTshirtRed: Locator;
    readonly addToCartTestAllthethings: Locator;

    constructor(page: Page) {

        this.page = page;
        this.ttacart = page.getByText("TTACart");
        this.title = page.getByTestId("title").or(page.locator("//*[normalize-space(.)=\"Products\"]/parent::*")).or(page.locator("//*[normalize-space(.)=\"Products\"]/following::span[1]"));
        this.itemTestAllthethingsTshirtRed = page.getByTestId("item-test-allthethings-tshirt-red-title-link").or(page.getByRole("link", { name: "Test.allTheThings() T-Shirt (Red)" })).or(page.getByText("Test.allTheThings() T-Shirt (Red)"));
        this.addToCartTestAllthethings = page.getByTestId("add-to-cart-test-allthethings-tshirt-red").or(page.getByRole("button", { name: "Add to cart" })).or(page.getByText("Add to cart"));
    }

    async goto() {
        await this.page.goto("https://app.thetestingacademy.com/playwright/ttacart/inventory");
    }
}