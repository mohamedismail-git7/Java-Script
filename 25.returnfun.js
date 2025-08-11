// Declare variables with initial values
let a = 10, b = 10;
let c; // Global scope variable

// Function to sum two numbers
function become(x, y) {
    // c declared globally is being used here (not local)
    c = x + y;
    return c;
}

// Calling the function with predefined variables
console.log(become(a, b)); // Output: 20

// Calling the function with direct values
console.log(become(12, 6)); // Output: 18


// --------------------------------------------------------------
// Program to check whether a number is Even or Odd
// --------------------------------------------------------------

// Input number
let n = 10;
let v; // Variable declared but not used in this logic

// Check if the number is even
if (n % 2 == 0) {
    console.log(even(n)); // Call the 'even' function
} else {
    console.log(odd(n)); // Call the 'odd' function
}

// Function to return "Even" if the number is even
function even(w) {
    return "Even";
}

// Function to return "Odd" if the number is odd
function odd(w) {
    return "Odd";
}
