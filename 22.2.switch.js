// Example 1: Switch statement to match a number with its word representation

let n = 30; // The number to be evaluated

switch (n) {
    case 1:
        console.log("One"); // If n is 1
        break;
    case 2:
        console.log("Two"); // If n is 2
        break;
    case 3:
        console.log("Three"); // If n is 3
        break;
    case 4:
        console.log("Four"); // If n is 4
        break;
    default:
        // Executes if n doesn't match any of the above cases
        console.log("Please enter a value less than 5");
        break;
}


// Example 2: Switch statement to perform basic arithmetic operations

let a = "+"; // Operator to be applied
let n1 = 1, n2 = 4; // Operands

switch (a) {
    case "+":
        // Addition
        sum = n1 + n2;
        console.log(sum);
        break;
    case "-":
        // Subtraction
        sum = n1 - n2;
        console.log(sum);
        break;
    case "*":
        // Multiplication
        sum = n1 * n2;
        console.log(sum);
        break;
    case "/":
        // Division
        sum = n1 / n2;
        console.log(sum);
        break;
    default:
        // Executes if the operator is not recognized
        console.log("Please provide a valid operator");
        break;
}
