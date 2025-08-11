// Assign the function in the Variable


let a=10 , b= 10;
let c;               
function become (x,y)
{

    c=x+y;
    return c;
}

console.log(become(a,b));
let x= become;                              // Assign the fuction to Variable
console.log("Printed by its Variable");
console.log(x(a,b));


// We can also assign the whole functio definition in one variable

let d;               
let q=function become (x,y)
{

    d=x+y;
    return d;
}

console.log(q(a,b));

//28