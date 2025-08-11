//  Class Features

class User {
    #name;                          // its How to decl.the Private variable
    constructor(name , age)         // we can also used the method here too
    {
        this.#name = name;          
        this.age = age;
    }
    display(){
        console.log('Name:',this.#name);
        console.log("Age:",this.age);               // in this stage that name is dosen't print the value
        return "true";
    }

    get name(){
        return this.#name;              // This method is used to access the private method
    }

}

console.log(User);

let obj = new User("ismail",25);   // for that arguments are used to for constuctors 

console.log(obj);
console.log(obj.name);
console.log(obj.age);

//45