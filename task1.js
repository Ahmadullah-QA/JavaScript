// Promises, Timeouts and exception handling

function divideAsync(a, b) {
    return new Promise((resolve, reject) => {
        setTimeout(() => { // simulating async delay
            if (b === 0) {
                reject(new Error("Division by zero is not allowed"));
            } else {
                resolve(a / b);
            }
        }, 3000); // 3 second delay
    });
};

// Using .then() and .catch() with a valid division
divideAsync(50, 5)
    .then(result => {
        console.log("Result:", result);
    })
    .catch(error => {
        console.error("Error:", error.message);
    });

// Using .then() and .catch() with division by zero
divideAsync(20, 0)
    .then(result => {
        console.log("Result:", result);
    })
    .catch(error => {
        console.error("Error:", error.message);
    });

// Async function to handle division
async function performDivision(a, b) {
    try {
        const result = await divideAsync(a, b); // Wait for the Promise
        console.log("Async Result:", result);
    } catch (error) {
        console.error("Async Error:", error.message); // Handle rejected Promise
    }
}

// Calling async function
performDivision(15, 3); // Successful division
performDivision(15, 0); // Division by zero

// Synchronous division using try...catch
function safeDivide(a, b) {
    try {
        if (b === 0) {
            throw new Error("Division by zero is not allowed");
        }
        return a / b;
    } catch (error) {
        return error.message; // Return error message as string
    }
}

// Calling synchronous function
console.log("Sync Result:", safeDivide(20, 5));
console.log("Sync Result:", safeDivide(20, 0));
