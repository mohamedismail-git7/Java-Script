// Function Example
// Demonstrates how to define and call functions in JavaScript
// Functions allow reusing code multiple times with different parameters

let a = 12, b = 13;

// Function call with variables as arguments
operation(a, b);

// Function call with literal values as arguments
operation(5, 11); // Arguments can be of any data type

// Function definition
function operation(x, y) {
    console.log(x + y); // Prints the sum of x and y
}



// Default Parameter Function
// Demonstrates setting a default value for a parameter
valued(10); // Only one argument is passed

function valued(v1, v2 = 90) {
    console.log(v1 + v2); // If v2 is not provided, it defaults to 90
}



// Scope Example
// Shows the difference between global and local variables

let n1 = 10, n2 = 20;

let g; // Global variable (accessible outside the function)
sc(10, 20);

function sc(u, v) {
    // 'u' and 'v' are local parameters (exist only within this function)
    g = (u + v + v * 2 + u * 2); // Assigning result to global variable 'g'
}

console.log(g); // Prints the value of global variable 'g'
