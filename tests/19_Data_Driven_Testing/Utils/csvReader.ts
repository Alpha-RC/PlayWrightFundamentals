import * as fs from "node:fs";
import * as path from "node:path";

export interface testDataRow{
    [keys:string]: string;
}

/*
    INDEX SIGNATURE: [keys: string]: string;

    This allows an object to have dynamic property names.

    - keys: the property/key name must be a string.
    - string after ]: the value of every property must be a string.

    The key names are not fixed. They can be username, password, email, etc.

    Example:
    {
        username: "admin",
        password: "admin123"
    }

    [] here does NOT represent an array.
    It is the syntax used to define the types of dynamic object keys and values.

    Syntax: [keyName: keyType]: valueType;
*/


export function readCSV(filePath: string): testDataRow[]{

    let fullPath:string = path.resolve(filePath);
    // Converts the given relative file path into an absolute path
    // (the complete location of the file from the project/current directory).

    let content:string = fs.readFileSync(fullPath, 'utf-8');
    // Reads the file synchronously and stores its content as a string.
    // "utf-8" makes the file content readable text instead of raw binary data.


    let lines:string[] = content.trim().split("\n"); 
    // trim() removes whitespace from the beginning and end of the entire content.
    // split("\n") separates the content into individual lines and stores them in an array.
    // Each array element represents one line from the CSV file.


    let headers: string[] = lines[0]?.split(",") ?? [];
    // The first line of the CSV contains the column headers.
    // split(",") separates the headers by comma and stores them in an array.
    // Example: headers:string[] = ["username", "password"]
    // ?. prevents accessing split() if lines[0] is undefined.
    // ?? [] provides an empty array if the result is null or undefined.
    

    let data: testDataRow[] = [];
    // Creates an empty array to store the final data.
    // Each element added to this array will be an object representing one CSV row.
    // for example data: testDataRow[] = [ {}, {}, {} ];


    for (let i = 1; i < lines.length; i++) {

        // Starts from index 1 because index 0 contains the headers.
        // This loop processes each data row one by one.


        let values: string[] = lines[i]?.split(",") ?? [];

        // Splits the current CSV row by commas and stores its values in an array.
        // Example: ["admin", "admin123"]
        // ?? [] is a fallback in case the current line is undefined.


        let row: testDataRow = {};

        // Creates an empty object for the current row.
        // The headers will become its keys, and the CSV values will become its values.


        for (let j = 0; j < headers.length; j++) {

            // Iterates through each header/column of the current row.
            // The outer loop handles rows; this inner loop handles columns.


            let header = headers[j];

            // Gets the current column name from the headers array.
            // Example: j = 0 -> "username", j = 1 -> "password"


            if (header !== undefined) {

                row[header.trim()] = values[j]?.trim() || "";

                // Dynamically creates a key-value pair in the row object.
                // header.trim() becomes the object key.
                // values[j]?.trim() becomes the corresponding value.
                // || "" assigns an empty string if the value is missing or empty.
                // Example: row["username"] = "admin"
            }
        }

        data.push(row);

        // Adds the completed row object to the data array.
        // This happens once for every CSV data row.
    }

    return data;

    // Returns the completed array of objects so it can be used in tests.
}