// Set Function

// Process of having unique element is called SET
// its has map like a structure
// but its not storder the duplicate element 
// In this set operation we can use all the pre-defined function and property are used in this set.
// like clear() , delete () , size and etc..
let set= new Set();

console.log(set);
console.log(typeof set);

// adding element

set.add('ismail')
    .add("abi")
    .add("vishwa")
    .add(45);
console.log(set);


// we can't add duplicate value

set.add('ismail');

console.log(set);

// Deleting the element

set.delete(45)      // we need to enter the value in bracket. so this del the element.
set.delete("ismail")

console.log(set)


// iterative printing

for (set of set)
{
    console.log(set);
}

//40