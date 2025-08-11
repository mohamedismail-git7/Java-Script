// Objects in JavaScript
// Objects allow storing multiple values of different data types under a single variable.
// Example: A normal variable can store only one value (number or string), but an object can store both together.

// Declaring an object with properties (key-value pairs)
let car = {
    name: "Tesla",
    brand: "tata",
    "Driver Name": "jk", // Property name with space must be in quotes
    price: 15
};

console.log(car);

// Using an external variable inside an object
let al = "Marvel , 20th fox";

// Declaring another object and using reserved keywords as property names
let movie = {
    for: "me", // Reserved keywords can be used as property names
    name: "War",
    date: 1204,
    col: 700,
    prod: al + " KVN" // Adding extra value using a variable from outside
};

console.log(movie);

// Deleting a property from an object
delete car.price;
console.log(car);

// Adding a new property to the object
car["modelyr"] = 2003;
console.log(car);

// Changing the value of an existing property
car["modelyr"] = 2007; // Alternative: car.modelyr = 2007
console.log(car);

/*
Notes:
1. Objects can use reserved keywords as property names.
2. If a property name contains spaces, enclose it in quotes (single or double).
3. To delete a property, use: delete objectName.propertyName.
4. To add a new property:
   - objectName["key"] = value
   - OR objectName.key = value
5. To change a property value, assign a new value using the same syntax.
*/
