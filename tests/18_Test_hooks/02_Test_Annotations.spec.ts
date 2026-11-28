import { test, expect} from "@playwright/test";

const URL = "https://app.thetestingacademy.com/playwright/multiple_element_filter";

test.describe("Test Hooks", ()=>{

    test("test.skip()", async ({page, browserName}) => {

        test.skip(browserName=== 'firefox', 'Feature is not supported in firefox'); //--> this will skip this test if browser name is firefox
        await page.goto(URL);
        await expect(page).toHaveTitle(/Multiple Element Filter/, {timeout: 10000});

    });

    test("test.slow()", async ({page , browserName}) => {
        
        test.slow(browserName === 'firefox' , 'firefx works slow for this features/tes');   //--> this will triple the existing timeout if test is running on firefix
        await page.goto(URL);
        await expect(page.getByRole('textbox' , {name: 'Email address'})).toBeVisible();
        
    });

    test.fixme("password is visible - broken in safari - fix me", async ({page}) => {
        
        // this test will not run along with other tests cause this test is marked as test.fixme which means this test needs some fix and connot be run right now
        await page.goto(URL);
        await expect(page.getByRole('textbox', {name: 'Password'})).toBeVisible();

    });

}); 