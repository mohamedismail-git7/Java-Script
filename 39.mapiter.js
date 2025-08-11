// Map funtion printing in Iteration way

let map = new Map();

map.set(1,'ismail')
    .set(2,'abi')
    .set(3,'vishwa');

// Main Thing we need use that "OF" in for loop to print the key and value of the MAP
// print the key only

for(key of map.keys())
{
    console.log(key);
}

// print the Values only

for(value of map.values())
{
    console.log(value);
}

// Normal method of printing in for loop

for(map of map)
{
    console.log(map);
}

//39
