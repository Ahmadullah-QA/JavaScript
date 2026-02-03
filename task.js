// Looping through an array
let a = ["India", "Pakistan", "Afganistan", "Bangladesh", "Srilanka"];

for (let country of a) {
    console.log(country);
}

console.log("\n");

// Reverse a string using a for loop
function reverseStr(s) {
    let rev = "";
    for (let i = s.length - 1; i >= 0; i--) {
        rev += s[i];
    }
    return rev;
}
console.log(reverseStr("AHMADULLAH"));

console.log("\n");

// Multiplication table using loop
for (let i = 1; i <= 10; i++) {
    console.log(i + " * 5 = " + (i * 5));
}