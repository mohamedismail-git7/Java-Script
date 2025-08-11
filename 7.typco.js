// Type Conversion in JavaScript

// Implicit Type Conversion (Type Coercion)
// let age = 23;
// console.log("This is a string");
// console.log(typeof age);
// console.log(age);

// console.log('12' / '2'); // Works because strings are implicitly converted to numbers
// This is called implicit type conversion, but it does not work for all operations.

// console.log('12' + '2');
// Does not perform numeric addition — the '+' operator with strings performs concatenation,
// so the result is '122'.

// Explicit Type Conversion

// String()
let age = 23;
console.log(age); // 23
console.log(typeof age); // number
age = String(age);
console.log(typeof age); // string

// Number()
let a = "23"; // Corrected: 'a' is now declared before use
console.log(a); // "23"
console.log(typeof a); // string
a = Number(a);
console.log(a); // 23
console.log(typeof a); // number

// Boolean()
let b = "";
console.log(b); // ""
console.log(typeof b); // string
b = Boolean(b);
console.log(b); // false (empty string is falsy)
console.log(typeof b); // boolean

// 7
