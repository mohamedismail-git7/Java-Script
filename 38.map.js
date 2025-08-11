// Map
//its a type of object and main adv of this map funtion it have large amount of pre-defined function and we can stored any type of datatype in it.
//and it a some property like size , set, get and etc like that.



// Declaration.
let map = new Map();

console.log(map);

console.log(typeof map)


// inserting data in map

map.set(1,'ismail');
map.set(2,'abishek');

// Adding the long data we can used this way

map.set(3,'vishwa')
    .set (4,'salman')
console.log(map);


// getting a each from the dataset we need to used that .get(position)

console.log(map.get(2));

// We can check if the key value assigned or not

console.log(map.has(2));
console.log(map.has(7));

// Size of the map 

console.log(map.size); // its not a  func() its just a property

// we can you to Delete the particular value from this

map.delete(2);
console.log(map);

// its use to del the whole map set

map.clear();
console.log(map);



//38
