// inoperators funtion
// it is used to check whether the key or a property is here or not

let user ={
    name : "ismail",
    age : 20
};

console.log(user);
console.log("age" in user);         // we need to check the key using qoutes 
console.log("rollno" in user); 


// in operator using For loop

for(key in user)
{
    console.log(key);       // it id used to print the key names
    console.log(user[key]);  // it used to print the value
    console.log(key+"-"+user[key] );
}



//30
