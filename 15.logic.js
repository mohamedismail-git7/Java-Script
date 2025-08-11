// Logical Operators
// - OR (||)
// - AND (&&)
// - NOT (!)
// - Null Coalescing (??)

// Truth table for OR (||)
// a   b   result
// 1   1     1
// 1   0     1
// 0   1     1
// 0   0     0

// Truth table for AND (&&)
// a   b   result
// 1   1     1
// 1   0     0
// 0   1     0
// 0   0     0

// Truth table for NOT (!)
// a   result
// 1     0
// 0     1

console.log(0 || 1 || 12); // Short-circuit OR: stops at the first truthy value
console.log(12 && 0 && 3); // Short-circuit AND: stops at the first falsy value

let age = 8;
let gender = 'f';

// AND example: both conditions must be true
if (age >= 18 && gender === "f") {
    console.log("Can Do it");
}

// OR example combined with AND
if (age >= 21 || (age >= 18 && gender === "f")) {
    console.log("Can Do it");
} else {
    console.log("No");
}

// 15
