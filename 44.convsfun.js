// Function vs Constructors


// its used to excuted the same block of code in mulitple tyms
function add(a, b) {
  return a + b;
}

console.log(add(5, 3)); // Output: 8

// its used to retrive the date using the object and its mostly used in oop concept

function Person(name, age) {
  this.name = name;
  this.age = age;
}

const x= new Person("John", 30);
console.log(x.name); // Output: John
//console.log(x.age);  // Output: 30


//44