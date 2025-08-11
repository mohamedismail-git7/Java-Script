// Example: Error Handling in JavaScript

// let a = undefined;
// console.log(a.name);
// The above code will throw a runtime error ("Cannot read properties of undefined")
// and display multiple lines of stack trace in the console.

// To handle this gracefully, we use a try...catch block.

let a = undefined;

try {
  // Attempt to access the 'name' property of 'a'
  console.log(a.name);
} 
catch (error) {
  // You can throw specific error types if needed:
  // throw new TypeError();
  // throw new SyntaxError();

  // Throwing a custom error with a descriptive message
  throw new Error("An error occurred while accessing the property 'name'.");
  
  // Alternatively, you could log the error instead of throwing:
  // console.log("An error occurred: ", error.message);
}
