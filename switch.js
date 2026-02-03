// Switch in JavaScript
// Calculator function using switch statement

let a = 12;
let b = 3;
let operator = '-';

switch (operator) {
    case '+':
        console.log("Addition: " + (a + b));
        break;
    case '-':
        console.log("Subtraction: " + (a - b));
        break;
    case '*':
        console.log("Multiplication: " + (a * b));
        break;
    case '/':
        if (b !== 0) {
            console.log("Division: " + (a / b));
        } else {
            console.log("Error: Division by zero");
        }
        break;
    case '%':
        if (b !== 0) {
            console.log("Modulus: " + (a % b));
        } else {
            console.log("Error: Modulus by zero");
        }
        break;
    case '**':
        console.log("Exponentiation: " + (a ** b));
        break;
    default:
        console.log("Invalid operator");
}
