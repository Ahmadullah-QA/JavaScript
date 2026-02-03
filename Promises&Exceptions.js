// Operators using Promises, Timeouts and Exception Handling
function asyncOperation(value, shouldFail = false) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (shouldFail) {
                reject(new Error('Operation failed'));
            } else {
                resolve(value * 2);
            }
        }, 1000);
    });
}

async function performOperations() {
    try {
        const result1 = await asyncOperation(5);
        console.log('Result 1:', result1);
        const result2 = await asyncOperation(result1);
        console.log('Result 2:', result2);
        const result3 = await asyncOperation(result2, true); // This will throw an error
        console.log('Result 3:', result3);
    } catch (error) {
        console.error('Error occurred:', error.message);
    } finally {
        console.log('Operations completed.');
    }
}

performOperations();
