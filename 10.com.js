// Comparison Operators in JavaScript
// Types: > , < , == , != , ===

// Example: number comparison
let a = 1, b = 12;
console.log(a != b); // true

// String comparison
let s1 = "Kamil", s2 = "kamil";
console.log(s1 > s2); // false (because of Unicode values)

// Comparison of null and undefined
console.log(null > 0);      // false
console.log(null <= 0);     // true
console.log(null == 0);     // false
console.log("undefined");
console.log(null == undefined); // true

console.log(undefined > 0);     // false
console.log(undefined <= 0);    // false
console.log(undefined == 0);    // false

console.log(undefined == NaN);  // false
console.log(Number(undefined)); // NaN

// Another string comparison
console.log(s1 > s2); // false

// Strict equality ===
// Checks both value and datatype
console.log('0' === 0); // false (string vs number)

// Question:
let st1 = "Suriya";
let st2 = "Sureya";
console.log(st1 > st2); // true (because lowercase letters have higher Unicode value than uppercase)
