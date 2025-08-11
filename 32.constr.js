// Constructors in JavaScript
// A constructor is a special type of function used to create and initialize objects.
// By convention, constructor function names start with a capital letter.

// Example of creating an object without a constructor
let a = {
    name: "Ismail",
    age: 20
};

// Constructor function definition
function User(a, b) {
    // "this" refers to the newly created object.
    // When using "new", JavaScript creates an empty object and assigns it to "this".
    this.name = a;
    this.age = b;
    // The object is returned automatically at the end of the function.
}

// Creating objects using the constructor function
// Always use the "new" keyword when calling a constructor.
let ismail = new User();                // No arguments passed — properties will be undefined.
let sal = new User("Salman");           // Only name passed — age will be undefined.
let aka = new User("Akash", 200);       // Both name and age provided.

// Display the created objects
console.log(ismail);
console.log(sal);
console.log(aka);
