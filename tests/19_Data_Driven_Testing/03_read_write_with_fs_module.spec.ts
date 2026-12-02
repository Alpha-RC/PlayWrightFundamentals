import * as fs from "node:fs";  //--> modern syntax of import
import path from "path";

// getting path of the file using path module:
const filepath = path.join(__dirname, "test-data/03_TestData.json");
console.log(filepath);

// readFileSync() method --> used to read the content of file and return it as a string
const fileContent: string = fs.readFileSync(filepath , 'utf-8');
// now fileContent variable will store the content of file 03_TestData.json in a string format

// printing the fileContent to console:
console.log(fileContent);

/*
    output:

    [
        {
            "name": "Rohit",
            "experience": 4,
            "isTrainer": false,
            "middleName": "",
            "skills": [
              "JavaScript",
              "Playwright",
              "Selenium"
            ],
            "address": {
              "city": "Pune",
              "country": "India"
            }
        }
    ]

*/

// now above data is just a string containing the data of json file so with help of JSON.parse we can convert this string into a
// javascript array 
// now it totally depend on json file how it is storing the data 
// in above case json file is stroing the data in an array where there is a single object in an array
// so when we parse it into a javascript variable it will store an array which will contain a object with key value pair data
// JSON parse will also parse the json object which is inside the array so array will be storing the single object with multiple keys

const fileData = JSON.parse(fileContent);
console.log(fileData);

/* 
    output:
    [
        {
            name: 'Rohit',
            experience: 4,
            isTrainer: false,
            middleName: '',
            skills: [ 'JavaScript', 'Playwright', 'Selenium' ],
            address: { city: 'Pune', country: 'India' }
        }
    ]
*/

// we can access the keys inside object like below
console.log(fileData[0].name);              //--> Output: Rohit
console.log(fileData[0].experience);        //--> Output: 4
console.log(fileData[0].isTrainer);         //--> Output: false
console.log(fileData[0].skills[0]);         //--> Output: JavaScript
console.log(fileData[0].skills[1]);         //--> Output: Playwright
console.log(fileData[0].skills[2]);         //--> Output: Selenium
console.log(fileData[0].address.city);      //--> Output: Pune
console.log(fileData[0].address.country);   //--> Output: India



// writing data to a JSON file;

const user = {
    username: "Rohit",
    password: "Password123"
};

const jsonData = JSON.stringify(user, null , 2);

// What does JSON.stringify(user, null, 4) do?
// It converts your JavaScript object into JSON text and formats it with 4 spaces of indentation, making the file readable.
// the second parameter (null) is the replacer parameter.
// Passing null means we don't want to use any special replacer logic. We want to stringify the entire object normally, 
// without filtering or modifying its properties.
// Instead of null, we can pass an array of property names like JSON.stringify(user, [username]] , 4) to specify which properties we want 
// in the output. Here, the replacer array tells JSON.stringify() to include only username property, excluding the other properties.

fs.writeFileSync("tests/19_Data_Driven_Testing/test-data/03_writefile_output.json", jsonData);