// String Methods in JavaScript

let str = "Welcome to Chennai";
console.log(str.length); // Length of the string
console.log(str.toUpperCase());
console.log(str.toLowerCase());
console.log(str.includes("Chennai")); // true
console.log(str.startsWith("Welcome")); // true
console.log(str.endsWith("Chennai"));   // true
console.log(str.indexOf("to")); // 8
console.log(str.lastIndexOf("e")); // 13
console.log(str.slice(11, 18)); // "Chennai"
console.log(str.substring(0, 7)); // "Welcome"
console.log(str.replace("Chennai", "Bangalore")); // replaces "Chennai" with "Bangalore"
console.log(str.replaceAll("e", "3")); // replaces all "e" with "3"
console.log(str.charAt(5)); // "m"
console.log(str.charCodeAt(5)); // ASCII value of 'm' which is 109
console.log(str.concat(" - TN")); // concatenates " - TN" to the string
console.log(str.repeat(2)); // repeats the string twice
console.log(str.padStart(20, "*")); // pads the string at the start with "*"
console.log(str.padEnd(20, "-")); // pads the string at the end with "-"
console.log(str.split(" ")); // splits the string into an array of words

let str1 = "   Trim Method   ";
console.log(str1.trimStart()); // removes whitespace from the start
console.log(str1.trimEnd()); // removes whitespace from the end 
console.log(str1.trim()); // removes whitespace from both ends

let str2 = 1234;
console.log(str2.toString()); // converts number to string
let str3 = "1234";
console.log(str3.split("")) ; // splits into array of characters

console.log("Ahmadullah" + " " +"A"); // concatenation using + operator

let word = "banana";
let result = word.replace(/a/g, "@");
console.log(result); // b@n@n@

// Task : Reverse a string in JavaScript
function reverseString(s) {
    return s.split("").reverse().join("");
}
console.log(reverseString("AHMADULLAH"));
console.log(reverseString("Mechanical Engineer"));