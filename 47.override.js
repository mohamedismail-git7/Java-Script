// Overriding 

// In this case that child class will give high priority to they property

// if that super and sub classes had a same function name are a method they will be overrides that super class function

// for example : if they have a same function like sum() in this two class and it will executed that child node only 
// in one word its wil overrides the super class.

class Animal                        //Parent Node
{
    legs =2;
    tail = "Nope";                   

    constructor(legs,tail)
    {
        this.legs=legs;
        this.tail = tail;
    }

    display(){
        console.log("animal disp")
        console.log(this.legs)
        console.log(this.tail)
    }
}


class Human extends Animal{     // Child Node
    nationality ;

    constructor(legs , tail,nationality){
       
        super(legs,tail)
        this.nationality=nationality;              
    }
    display(){
        console.log("animal disp1")
        
    }
}

let a = new Animal(2,false);

let b = new Human(4,false,"indian");
b.display();

//47
