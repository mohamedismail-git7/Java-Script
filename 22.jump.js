// Jumping Statments

// Type -Continue & Break

// Break
let n=15;
let sum=0;
for(let i=1;i<=n;i++)
{
    if(i==6)        
    {
        break;      // it will break the whole loop
    }
    sum += i;
}

console.log(sum); 

// Continue

let n2=3;
let sum1=0;

for(let i=0;i<=n2;i++)
{
    if(i==1)
    {
        continue;   // it will skip that one Iteration
    }
    sum1 += i;
}
console.log(sum1);

//22