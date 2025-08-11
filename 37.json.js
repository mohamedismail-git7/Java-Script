// JSON - Javascript Object Notation
// It is used to store the data and it mainlu used to manipulates the data and we can stored the any type of key and values
// and its has Object like sturture and we need to assign the values within the double Qoutes and its mention like a String

let a= {
    name : "ismail",
    age :20,
    sal : 20000
};

console.log(a);

console.log(JSON.stringify(a));     // this function is used to convert the file to JSON file

let b='{"name":"ismail","age" : 12,"sal" : 20000}';

console.log(b)

console.log(JSON.parse(b));            // this function is used to convert to JSON file to object


//37