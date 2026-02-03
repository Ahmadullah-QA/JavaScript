//Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Ahmad"));

//Function expression
const farewell = function(name) {
    return "Goodbye, " + name + "!";
};
console.log(farewell("Ahmad"));

//Arrow function
const thankYou = (name) => {
    return "Thank you, " + name + "!";
};
console.log(thankYou("Ahmad"));

//Concise arrow function
const welcome = name => "Welcome, " + name + "!";
console.log(welcome("Ahmad"));

//Immediately Invoked Function Expression (IIFE)
(function(name) {
    console.log("Hi, " + name + "!");
})("Ahmad");



// Task 1.
function checkOddEven(num) {
  if (num % 2 === 0) {
    console.log(num + " is Even");
  } else {
    console.log(num + " is Odd");
  }
}

checkOddEven(7);
checkOddEven(10);
checkOddEven(52);

// Task 2.
function studentResult(name, age, tamil, english, maths, science, social) {
  let upperName = name.toUpperCase();

  let total = tamil + english + maths + science + social;
  let percentage = (total / 500) * 100;

  let remark = "";
  if (percentage > 90 && percentage <= 100) {
    remark = "Excellent";
  } else if (percentage > 70 && percentage <= 90) {
    remark = "Very Good";
  } else if (percentage >= 50 && percentage <= 70) {
    remark = "Good";
  } else if (percentage >= 35 && percentage < 50) {
    remark = "Average";
  } else {
    remark = "Fail";
  }
  console.log("Name:", upperName);
  console.log("Age:", age);
  console.log("Total Mark:", total);
  console.log("Percentage:", percentage.toFixed(2) + "%");
  console.log("Remark:", remark);
}
studentResult("shalini", 15, 94, 85, 92, 91, 92);


// Task
function area(length, weight) {
  return length * weight;
}
let result = area(10, 5);
console.log("Area:", result);
