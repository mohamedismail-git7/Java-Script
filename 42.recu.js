//Recursive Function

// its is the process of repeating the function within the function is called Recursive Function
// And its used to overide the Function
// IN Word : "A Function call by itself" is called Recursive Function
// The need to learn this parts to work on that recursive function
// - base case
// - update statement
// - Recursive call


function fact (n)
{
    if(n==1)
    {
        return 1;               // base case
    }
    return n * fact(n-1);       // Recusive Call  that (fact(n-1)) is called as Update statment
}


console.log(fact(5));


// Q

function add (n){
    if (n==0)                                             
    {
        return 0;
    }
    else{
        return n + add(n-1);
    }
}

console.log(add(2));


//42