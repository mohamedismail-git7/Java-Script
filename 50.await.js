// Demonstration of 'await' keyword usage in JavaScript with asynchronous operations

// Global flag to simulate availability of an item (halwa)
let isHalwaAvailable = true;

// Initiate the 'buy' process
buy();

/**
 * Simulates an asynchronous process of checking and purchasing halwa.
 * Returns a Promise that resolves or rejects after a delay.
 */
function waitq() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isHalwaAvailable) {
                resolve("Purchase successful: Bought half kg of halwa.");
            } else {
                reject("Purchase failed: Halwa is out of stock.");
            }
        }, 1000); // Simulates 1 second delay (e.g., fetching data from a DB)
    });
}

/**
 * Asynchronous function to handle the halwa purchasing process.
 * Uses 'await' to pause execution until the Promise from waitq() is settled.
 */
async function buy() {
    try {
        // Wait for the waitq() Promise to resolve before proceeding
        let result = await waitq();
        console.log(result);
    } catch (error) {
        // Handle any errors thrown during the asynchronous operation
        console.error(error);
    }
}
