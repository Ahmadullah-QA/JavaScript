// Primitive data types in JavaScript

let name = "Ahmad";                 // String
console.log(name,typeof name);

let age = 30;                       // Number
console.log(age,typeof age);

let height = 163.25;                // Number
console.log(height,typeof height);

let isStudent = false;              // Boolean
console.log(isStudent,typeof isStudent);

let education ;                     // Undefined
console.log(education,typeof education);

let weight = null;                  // Null
console.log(weight, typeof weight);

let bigInt = 9876543210123456n;     // BigInt
console.log(bigInt,typeof bigInt);

//Non-primitive data type in JavaScript

let hobbies = ["Reading", "Traveling", "Gaming"];   // Array
console.log(hobbies, typeof hobbies);
console.log(hobbies[2], typeof hobbies);

let person = {                                    // Object   ----- Json
    firstName: "Ahmad",
    lastName: "A",
    age: 30,
    Location: "Chennai"
};
console.log(person, typeof person);

let message = function() {                        // Function
    console.log("Hello, World!");
}
console.log(message, typeof message);
message();