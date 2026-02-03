// for loop in javaScript

let a = ["India", "Pakistan", "Afganistan", "Bangladesh", "Srilanka"];

// for (let i = 0; i < a.length; i++) {
//     console.log(a[i]);
// }

for (let country of a) {
    console.log(country);
}

// reverse a array using for loop
let b = [];
for (let i = a.length - 1; i >= 0; i--) {
    b.push(a[i]);
}
console.log(b);

//revese a string using for loop
function reverseStr(s) {
    let rev = "";
    for (let i = s.length - 1; i >= 0; i--) {
        rev += s[i];
    }
    return rev;
}
console.log(reverseStr("AHMADULLAH"));

//reverse a array without using reverse method
let c = [];
for (let i = 0; i < a.length; i++) {
    c.unshift(a[i]);
}
console.log(c);

// using loop multiply each element of array by 5
let numbers = [1, 2, 3, 4, 5,6,7,8,9,10];
let multiplied = [];
for (let num of numbers) {
    multiplied.push(num * 5);
}
console.log(multiplied);

// using loop find sum of all elements in an array
let sum = 0;
for (let num of numbers) {
    sum += num;
}
console.log("Sum:", sum);
