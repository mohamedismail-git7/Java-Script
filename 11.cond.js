// Conditional Statements in JavaScript
// Types:
//   1. if statement
//   2. if-else statement
//   3. if-else if-else statement
//   4. Nested if statement

let a = 17, per;

if (a >= 18) {
    per = "Adult";    // Example for types 1, 2, and 3
} else if (a > 12) {
    per = "Teenager"; // Example for type 3, used to check multiple conditions
} else {
    per = "Child";    // Example for types 2 and 3
}

console.log(per);

// Writing an if statement in a single line using the ternary operator
let age = 20;
let person = (a >= 18) ? "Yes" : (a > 12) ? "No" : "Child";
console.log(person);

// 11
