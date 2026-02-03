// Array in JavaScript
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

// Task 1.
let numbers = [];
console.log("Initial array:", numbers);

numbers.push(10);
numbers.push(20);
numbers.push(30);
console.log("After push(10, 20, 30):", numbers);

numbers.pop();
console.log("After pop():", numbers);

numbers.unshift(5);
console.log("After unshift(5):", numbers);

numbers.shift();
console.log("After shift():", numbers);


// Task 2.
let number = [];
console.log("Initial array:", number);

number.push(10, 20, 30);
console.log("After push(10, 20, 30):", number);

number.pop();
console.log("After pop():", number);

number.unshift(5,10);
console.log("After unshift(5, 10):", number);

number.shift();
console.log("After shift():", number);