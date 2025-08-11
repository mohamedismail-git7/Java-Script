// Operators in JavaScript

// Example: 7 + 11 = 18
// Here: 
// 7, 11, and 18 are called Operands
// + and = are called Operators

// Unary Operators (operate on a single operand)
let x = 1, y = 2;
console.log(x);
y = -y; // Negation (changes the sign)
console.log(-x); // Negation applied to x
console.log(y);

// Binary Operators (operate on two operands)
// Types: +, -, *, /, %, **
let a = 12, b = 6;
let sum = a + b;
let mul = a * b;
let sub = a - b;
let pow = a ** b; // Exponentiation
console.log(sum);
console.log(sub);
console.log(mul);
console.log(pow);

// String concatenation using +
let s1 = "onnu illa";
let s2 = " Buddy ";
console.log(s1 + s2);

// Unary plus operator
let n1 = "12";
let n2 = "13";
let rel = n1 + n2; // Concatenation (string + string)
console.log(rel);
rel = +n1 + +n2; // Using unary plus to convert strings to numbers
console.log(rel);

// Example with increment and decrement operators
let m1 = 12, m2 = 13;
let m3 = ++m1 + m2--; // Pre-increment m1, post-decrement m2
console.log(m3);

// 8
