// Assigning Funtion to the Constructor


function User (a) {
    this.name = a;
    this.age = function ()
    {
        return 23;
    }
}

let a= new User("ismail");
let b= new User("salman");
console.log(a);
console.log(b);

console.log(b. age());    // if you want to see the value in output use this way.



// q

function Qus (w) {
    let x= 10, y=10;
    this.add = function (w)
    {
        return w + x + y ;
    }
}

let c = new Qus();
console.log(c.add(10));

//33