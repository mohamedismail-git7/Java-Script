// Arrays in JavaScript
// An array is a data structure used to store multiple values in a single variable.
// Unlike some languages, JavaScript arrays can store elements of different data types.

// ---- Different Ways to Create Arrays ----

// 1st Way: Using the Array constructor with no initial values
let movie = new Array();
movie = ['leo', 'Goat'];

console.log(typeof movie); // Displays the data type of the array variable
console.log(movie);        // Displays the array elements

// 2nd Way: Using empty square brackets (literal notation) and assigning values later
let actor = [];
actor = ['VJ', 'SK'];
console.log(actor);

// 3rd Way: Declaring and initializing directly (preferred when values are known)
let pro = ['Kvm', 'Ags'];
console.log(pro);

// 4th Way: Using the Array constructor with initial values
let bug = new Array('100k', '200k', '300k');
console.log(bug);

// ---- Arrays with Mixed Data Types ----
// JavaScript allows arrays to contain elements of various data types in a single array.
let typ = ["ismail", 10.22, 7, 45, true, null, undefined, "leo"];
console.log(typ);
