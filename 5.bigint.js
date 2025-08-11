// BigInt in JavaScript

// The maximum safe integer in JavaScript is 2^53 - 1 = 9007199254740991

/* 
console.log(9007199254740991 + 1); // Correct
console.log(9007199254740991 + 2); // Incorrect due to precision loss
console.log(9007199254740991 + 3); // Correct (unexpectedly, due to how numbers are stored)
*/

// In JavaScript, numbers are stored as 64-bit floating point values. 
// The largest safe integer that can be represented without losing precision is 9007199254740991.
// Beyond this limit, integer addition may produce inaccurate results.
// To handle integers larger than this, we use BigInt.

let limit = 9007199254740991n; // Adding 'n' at the end of a number denotes a BigInt.
console.log(limit + 1n);
console.log(limit + 2n);
console.log(limit + 3n);

console.log(typeof limit);

// Example:

let test = 12345678910n;
console.log(test + 2024n);
console.log(typeof test);

// 5
