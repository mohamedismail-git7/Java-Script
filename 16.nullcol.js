// Nullish Coalescing Operator (??)
// The ?? operator returns the right-hand operand only if the left-hand operand is null or undefined.
// It is commonly used to provide a default value when dealing with potentially null or undefined variables.

let age = 8; // Current value of age. If age is null or undefined, the fallback value will be used.
let current_age = age ?? 19; // If 'age' is null/undefined, 'current_age' will be 19.
console.log(current_age); // Expected output: 8

// Logical OR (||) operator
// Returns the first truthy value encountered, or the last value if none are truthy.
// Truthy values are non-zero numbers, non-empty strings, objects, etc.
// Falsy values are: false, 0, '', null, undefined, and NaN.

console.log(null || 0 || undefined); 
// All operands are falsy, so the result will be 'undefined'.
