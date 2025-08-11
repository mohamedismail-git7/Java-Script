// Loop example

//Factorial

let n=5;
let ans=1;
let i;
// for loop
for(i=1;i<=n;i++)
{
    ans *= i;
}
console.log(ans); 

// While Loop
i=1;
ans=1;
while(i<=n)
{
    ans *=i;
    i++;
}
console.log(ans); 
// DO while loop

i=1;
ans=1;
do{
    ans *=i;
    i++;
}while(i<=n);

console.log(ans);


// 20