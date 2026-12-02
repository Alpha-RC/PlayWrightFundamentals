import { test, expect } from "@playwright/test";

// we can access our 02_user.json like below:
const userdata = require("./test-data/01_user.json"); //--> here userData will store the json present in 02_user.json file

// we can import our json file as well with below syntax
import  loginCredentilas  from "./test-data/01_user.json";    //--> modern javascript syntax to import the files or modules

// imported fs module from node modules to read file
import * as fs from "node:fs";


test("DDT test" , async ({page})=>{

//=====================================================================================================================================
    
    // using userData variable:
    console.log(userdata.username);     //--> output: admin
    console.log(userdata.password);     //--> output: admin123

//=====================================================================================================================================

    // using loginCredentilas:
    console.log(loginCredentilas.username);     //--> output: admin
    console.log(loginCredentilas.password);     //--> output: admin123

//=====================================================================================================================================

    // we can access/read the file using fs module of nodejs as well
    const fileContent: string = fs.readFileSync("tests/19_Data_Driven_Testing/02_user.json", "utf-8");
    // fs.readFileSync will read all the data from the given file which is a frist argument and utf-8 will basically convert th json
    // into a string and it will return it as a string which we are storing in file variable:
    const convertedfileData = JSON.parse(fileContent);  //--> JSON.parse will convert the json into a javascript object

    // here fileData value will be { username: "admin" , password: "admin123" };

    console.log(convertedfileData.username);     //--> output: admin
    console.log(convertedfileData.password);     //--> output: admin123

    /*

    with the help of readFileSync method of fs module we are only reading the file content and 
    storing it into a variable as it is, like above fileContent variable and this will be stored in a string format
    
    but if we use javascript modern ways of importing the file like:
        1. import loginCredentilas  from "./02_user.json"; 
        or 
        2. const userdata = require("./02_user.json");
    then this will automatically parse the content of these file and will store the data into the variables like 
    loginCredentilas & userdata as a javascript object which we can easily access

    */
   
//=====================================================================================================================================
    
});