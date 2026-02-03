// Arrow function handling + or / based on the 'op' parameter
const operate = (num1, num2, op) => {
    return op === "+" ? num1 + num2 : num1 / num2;
};

let sum = operate(10, 20, "+");
let quotient = operate(10, 2, "/");

console.log("Sum:", sum);           // Result: 30
console.log("Quotient:", quotient); // Result: 5
console.log("\n");

// Array and its methods in JavaScript
let fruits = ["Apple", "Banana", "Cherry", "Date"];
console.log("Initial array:", fruits);

console.log("First fruit:", fruits[0]);
console.log("Last fruit:", fruits[fruits.length - 1]);

fruits.push("berry");
console.log("After push:", fruits);

fruits.pop();
console.log("After pop:", fruits);

fruits.shift();
console.log("After shift:", fruits);

fruits.unshift("Mango");
console.log("After unshift:", fruits);

console.log("Slice (2,4):", fruits.slice(2, 4));

fruits.splice(1, 0, "Blueberry");
console.log("After splice:", fruits);

fruits.splice(4, 2);
console.log("After removing elements with splice:", fruits);

fruits.splice(fruits.length - 1, 1, "Apple");
console.log("After replacing element with splice:", fruits);

console.log("Includes 'Grapes'? :", fruits.includes("Grapes"));

console.log("Reversed array:", fruits.reverse());

console.log("Sorted array:", fruits.sort());

let num = [5, 2, 9, 1, 5, 6];
console.log("Index of 9:", num.indexOf(9));
console.log("Last index of 5:", num.lastIndexOf(5));

console.log("Concatenated array:", fruits.concat(num));