// Variables vs References

/*
Notes:
1. Variables:
   - When assigning a primitive value (number, string, boolean) from one variable to another,
     the value is duplicated. Changing one does not affect the other.

2. References:
   - When assigning an object from one variable to another, both variables refer to the same object in memory.
     Changing a property in one reference will reflect in the other.
*/

// Example with primitive values (duplicate copy)
let x = 10;
let y = x;
console.log(x, y); // Variables are independent copies

// Example with objects (reference copy)
let a = {
    name: 'Ismail',
    age: 20
};
let b = a; // Both 'a' and 'b' point to the same object

console.log(a, b);

b.age = 55; // Changing one reference updates the same object
console.log(a, b);

b = {}; // Assigning a new object breaks the reference link
console.log(b);

// Objects declared with const
const user = {
    name: "akash",
    age: 21
};
console.log(user);

/* user = {}  // Error: Cannot reassign a constant variable */
user.age = 20; // Allowed: We can still modify properties of a const object
console.log(user);

// Garbage Collection Example
let w = {
    name: "Eswar",
    age: 20
};

w = null; // The object previously referenced by 'w' is now eligible for garbage collection
console.log(w);
