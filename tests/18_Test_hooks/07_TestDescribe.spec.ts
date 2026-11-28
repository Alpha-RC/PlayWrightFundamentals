import { test, expect } from "@playwright/test";

test.describe.serial("checkout suite - must run in order", ()=>{    //--> test.describe.serial will run all test sequentially

    test("open landing"   , async ( {page} )=> console.log("1") );
    test("Search product" , async ( {page} )=> console.log("2") );
    test("add to cart"    , async ( {page} )=> console.log("3") );
    test("go to checkout" , async ( {page} )=> console.log("4") );

    // above tests will run in a serial mode - one by one as they are declared/called.

});

// below tests run in parallel if fullyParallel: true in playwright.config.ts and below tests are independent of serial suite above
test("standalone A" , async ({page}) => { console.log("A");  });
test("standalone B" , async ({page}) => { console.log("B");  });