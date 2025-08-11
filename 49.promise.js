// Example demonstrating the use of Promises in JavaScript

// Flag to simulate the availability of halwa
let isHalwaAvailable = false;

/**
 * Simulates waiting in line to buy halwa.
 * Returns a Promise that resolves if halwa is available, 
 * and rejects if it is sold out.
 */
function waitInLine() {
    return new Promise((resolve, reject) => {
        // Simulate a delay (e.g., waiting in line) of 5 seconds
        setTimeout(() => {
            if (isHalwaAvailable) {
                resolve("Bought half a kilogram of halwa");
            } else {
                reject("Halwa is sold out");
            }
        }, 5000); // Delay time in milliseconds (5000ms = 5 seconds)
    });
}

/**
 * Attempts to buy halwa.
 * Demonstrates the use of .then(), .catch(), and .finally() with Promises.
 */
function buy() {
    waitInLine()
        .then((message) => {
            // Executed if the Promise is resolved
            console.log(message);
        })
        .catch((error) => {
            // Executed if the Promise is rejected
            console.log(error);
        })
        .finally(() => {
            // Executed regardless of Promise resolution or rejection
            console.log("Go home");
        });
}

// Execute the buy function
buy();
