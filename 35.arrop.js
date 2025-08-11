// Array Operation

let movieak = ["VPVS","maveeran"];

movieak [2]="Doctor";       // Normal way of insertion

console.log(movieak);


// Insertion the New Element

movieak.push("hero");               // its used to add the element at last element of the array
movieak.unshift("Don");             // its used to add the element at first of the array
console.log(movieak);

movieak.pop();                      // its used to del the last element of the array
console.log(movieak);
movieak.shift();                      // its used to del the first element of the array
console.log(movieak);


// Printing statment

for (movieak of movieak)
{
    console.log(movieak);
}

// Finding the Lenght of the array
console.log(movieak.length);

//34