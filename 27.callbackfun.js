
// CallBack
//      A Function caling another Funtion use an Argument or Parameter is called Callback




function opr( op , a , b)  // op  is a parameter and it got one funtion like sum 
{
    return op(a,b);         // its goes to that sum or sub function on it.
}

let  add = (a,b) => a+b;

let  sum = (a,b) => a-b;

console.log(opr(add , 3,5));




// q

let x=5;

let mulf = (a) =>  a*5;

console.log(mulf(x));

//27