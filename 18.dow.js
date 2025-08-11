// DO-WHILE LOOP EXAMPLE
// The do-while loop is also known as an "Exit-Controlled Loop".
// It guarantees that the loop body will execute at least once, 
// regardless of whether the condition is initially true or false.

let a = 9; // Step 1: Initialize the variable

do {
    // The code block inside the do-while loop will run first
    console.log(a);

    // Step 3: Increment the value of 'a' by 1
    a++;
} while (a <= 5); // Step 2: Check the condition after execution

console.log("Outside the Loop"); // Executed after the loop finishes
