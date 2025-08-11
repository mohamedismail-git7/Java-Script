// Looping Statements
// These are used to execute the same block of code multiple times until a given condition becomes false.

// JavaScript provides three main types of loops:
// 1. While loop
// 2. Do-While loop
// 3. For loop

// All loops generally follow these three steps:
// 1. Initialization
// 2. Condition Validation
// 3. Updation (Increment/Decrement)

// WHILE LOOP ("Entry-Controlled Loop")
// Reason: The condition is checked before executing the loop body. 
// If the condition is false at the very beginning, the loop body will not execute even once.

let a = 1; // Step 1: Initialization

while (a <= 7) { // Step 2: Condition validation
    console.log(a); // Loop body: Print the current value of 'a'
    a++; // Step 3: Updation (increment 'a' by 1)
}

console.log("Outside Loop"); // Executes after the loop ends
