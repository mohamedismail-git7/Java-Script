// Inheritance

// The process of the this a class can access the another class by the extends method
// ex : if the father property are used by the child like that
// This inheritance had two classes
// 1- parent class (Super Class)
// 2- child class
// another ex: if the parent class had bowl , rice and meat and the child node had only rice and meat so that child node need the bowl so,they can access bowl used that extrands method


class Animal                        //Parent Node
{
    legs =2;
    tail = "Nope";                      // its has legs and tails

    constructor(legs,tail)
    {
        this.legs=legs;
        this.tail = tail;
    }

    display(){
        console.log(this.legs)
        console.log(this.tail)
    }
}


class Human extends Animal{     // Child Node
     nationality ;

    constructor(legs , tail,nationality){
        // By using that super(parameter) to access the legs and tails from the parent class
        super(legs,tail)
        this.nationality=nationality;               // Now it can access the all legs , tail and nationality too
    }

}

let a = new Animal(2,true);

a.display();
console.log(a);
//let b = new Human();                  run this too check the differance
let b = new Human(4,false,"indian");
console.log(b);
