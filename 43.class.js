// Class

// Every class is the Object
let user ={
    name : "akash",
    age: 20,
    display : function (){

    }
};

// How to create the class
// In this we can easily assign the value like a var and 
class User {
    name = "salman";
    age = 20;
    constructor(name , age)         // we can also used the method on that
    {
        this.name = name;           // In this point it will earse the Name and age value of the class and restores the argument value on it
        this.age = age;
    } 
    display(){                          // We dont want to declare that function in this class but objec have
        
        return "true";
    }

}

console.log(User);

let obj = new User("Ismail",20);   // for that arguments are used to for constuctors 

console.log(obj);
console.log(typeof obj);

console.log(obj.age);

console.log(obj.display())

//43