// Find the year is leap year or not and Its fully based on that "NEASTED IF ELSE" statement

let yr=2104;

// it year if div by 4, 100 and 400

if(yr%4==0)
{
    if(yr%100==0)
    {
        if(yr%400==0)
        {
            console.log("its a Leap year");
        }
        else
        {
            console.log("Not a Leap Year");
        }
    }
    else
        {
            console.log("its a Leap Year");
        }
}
else
        {
            console.log("Not a Leap Year");
        }

        
        // 13