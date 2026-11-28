import {test, expect} from "@playwright/test"

test.describe("Expect Assertions", ()=>{

    test("Expeect Assertions", async ({page}) => {
        
        // 1. toBe() assertion: 
        expect(1+2).toBe(3);    //--> here expect(actual value).tobe(expected)

        // 2. toBeFalsy() assertion: 
        let f = false;
        expect(f).toBeFalsy();  //--> here expect will check the value of f in terms of boolean context 
                                //    and toBeFalsy will check that value if false or not, it expects the value to be false.

        // 3. toBeTruthy() assertion
        let t = true;
        expect(t).toBeTruthy(); //--> this expect will check the value of t in terms of boolena context
                                //    and toBeTruthy will check that value if true of not, it expects the value to be true.
        
        // 4. toBeNull() assertion:
        let n = null;
        expect(n).toBeNull();   //--> this expect will check if n is null or not

        // 5. toBeGreaterThan() and toBeLessThan() assertions:
        expect(30).toBeGreaterThan(10);
        expect(40).toBeLessThan(50);

        // 6. toEqual() assertion:
        expect([1,2,3]).toEqual([1,2,3]);
        expect({role: 'Admin'}).toEqual({equal: 'Admin'});


    })
});