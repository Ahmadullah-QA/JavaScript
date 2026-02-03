// Array methods
const arr = [12, 22, 13, 34, 5];
console.log("Original Array:", arr);
console.log("\n");

// Filter --- fetch the exact value based on condition
const filteredArr = arr.filter(num => num > 15);
console.log("Filtered Array (num > 15):", filteredArr);
const filteredArr1 = arr.filter(num => num < 15);
console.log("Filtered Array (num < 15):", filteredArr1);
const filteredArr2 = arr.filter(num => num === 5);
console.log("Filtered Array (num === 5):", filteredArr2);
console.log("\n");

// Map --- perform operation on each element
const mappedArr = arr.map(num => num + 2);
console.log("Mapped Array (num + 2):", mappedArr);
const mappedArr1 = arr.map(num => num - 2);
console.log("Mapped Array (num - 2):", mappedArr1);
const mappedArr2 = arr.map(num => num * 2);
console.log("Mapped Array (num * 2):", mappedArr2);
const mappedArr3 = arr.map(num => num / 2);
console.log("Mapped Array (num / 2):", mappedArr3);
console.log("\n");

// Reduce --- accumulate values to a single output
const reducedValue = arr.reduce((a, b) => a + b);
console.log("Reduced Value (sum):", reducedValue);
const reducedValue1 = arr.reduce((a, b) => a * b);
console.log("Reduced Value (product):", reducedValue1);
const reducedValue2 = arr.reduce((a, b) => a - b);
console.log("Reduced Value (difference):", reducedValue2);
console.log("\n");

// Sort --- sort the array
const sortedArr = arr.sort((a, b) => a - b);
console.log("Sorted Array (ascending):", sortedArr);
const sortedArr1 = arr.sort((a, b) => b - a);
console.log("Sorted Array (descending):", sortedArr1);
console.log("\n");

// Looping through an array
let a = ["India", "Pakistan", "Afganistan", "Bangladesh", "Srilanka"];

for (let country of a) {
    console.log(country);
}