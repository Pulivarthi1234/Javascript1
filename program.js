// 1. Positive Negative Zero
        // n=Number(prompt("Enter a number"))
        // if(n>0){
        //     console.log(`${n} is a positive number`)
        // }
        // else if(n<0){
        //     console.log(`${n} is a negative number `)
        // }
        // else{
        //     console.log(`${n} is a zero`)
        // }
        
        // 2. Ternary operator to find maximum of two numbers
        // n1=Number(prompt("Enter n1 number"))
        // n2=Number(prompt("Enter n2 number"))
        // n=(n1>n2)?n1:n2
        // console.log(n,"is a maximum number")

        // 3. Even or Odd with modulus
        // n=20
        // if(n%2==0){
        //     console.log("Even number")
        // }
        // else{
        //     console.log("Odd number" )
        // }

        // 4. Equal or Not Equal using == and != 
        // n1=Number(prompt("Enter n1 number"))
        // n2=Number(prompt("Enter n2 number"))
        // if(n1==n2){
        //     console.log(` ${n1} ${n2} Numbers are Equal`)
        // }
        // else{
        //     console.log(` ${n1} ${n2} Numbers are Not Equal`)
        // }

        // 5. Divisible by 5 and 11 using logical operators
        // n=55
        // if(n % 5==0 &&  n % 11==0){
        
        //  console.log("The number is divisible by 5 or 11")
            
        // }
        // else{
        //     console.log("The number is not divisible by 5 or 11 ")
        // }

        // 6. && and || to check if a number lies between 10 and 50
        // n=Number(prompt("Enter a number"))
        // if(n>10 && n<50){
        // console.log(" Number is between 10 and 50");
            
        // }
        // else{
        //     console.log("Number is not between 10 and 50")
        // }

        // n=Number(prompt("Enter a Number"))
        // if(n>10 || n<50){
        //     console.log("Number is between 10 and 50")
        // }
        // else{
        //     console.log("Number is not between 10 and 50")
        // }


        // 7. check if a character is a vowel or consonant using if–else ladder.
       //  ch=prompt("Charcter")

       // if (ch == 'a' || ch =='e' || ch == 'i' || ch == 'o' || ch == 'u' ) {
       //     console.log( " It is a Vowel");
       // }
       // else if(ch == 'A' || ch == 'E' || ch ==='I' || ch == 'O' || ch == 'U'){
       //     console.log("It is a Vowel")
       // }
       // else {
       //     console.log("It is a Consonant");
       // }


       // 8.Assignment operators (+=, -=, *=, /=) to update a variable and print results.
        //  n= Number(prompt("Enter a number"))
        // if (n>0){
        //  console.log("Initial value:", n);

        //  num += 10; 
        //  console.log("After += 10:", n);

        //  num -= 5;
        //  console.log("After -= 5:", n);

        //  num *= 2; 
        //  console.log("After *= 2:", n);

        //  num /= 5; 
        //  console.log("After /= 5:", n);
        // }
        // else{
        //     console.log("Number must be greater than zero")
        // }


        // 9. Check if a year is a leap year using nested if–else.
        // y=Number(prompt("Enter a Year"))
        // if((y%4==0) || ((y%400)==0 && (y%100)!=0)){
        //         console.log(" It is a Leap year");
        //     }
        //     else{
        //         console.log(`${n} It is not a Leap year`)
        //     }


        // 10. Use the strict equality operator (===) to compare a number and a string.
        // n=10
        // s="10"
        // if(n===s){
        //     console.log("Both are Equal" )
        // }
        // else{
        //     console.log("Both are not equal" )
        // }



        // 11.Write a program to find the largest of three numbers using if–else ladder.
        // n1=Number(prompt("Enter n1 Number"))
        // n2=Number(prompt("Enter n2 Number"))
        // n3=Number(prompt("Enter n3 Nummber" ))
        // if(n1>=n2 && n1>n3){
        //     console.log (` ${n1}  is a largest number`)
        // }
        // else if(n2>=n1 && n2>n3  ){
        //     console.log(` ${n2}  is a largest number` )
        // }
        // else{
        //     console.log(` ${n3}  is largest number`)
        // }

        // 12. Use logical operators to check if a number is multiple of both 3 and 7.
        // n=Number(prompt("Enter a Number"))
        // if(n%3==0 && n%7==0){
        //     console.log(`${n} is a multiple by 3 and 7`)
        // }
        // else{
        //     console.log(`${n} is not multiple by 3 and 7`)
        // }

        // 13. expression using precedence of arithmetic operators and explain the output.
        // result=10+20*3-10/2
        // console.log(result)

        // 14. Check if a number is within range 100–200 or outside using && and ||
        // n=Number(prompt("Enter a Number"))
        // if(n>=100&&n<=200){
        //     console.log(`${n} is within the range`)
        // }
        // else if (n<100 || n>200){
        //     console.log(`${n} is outside the range`)
        // }


        // 15. Use relational operators to compare two variables and print which one is greater.
        // a=Number(prompt("Enter a "))
        // b=Number(prompt("Enter b "))
        // if(a>b){
        //     console.log("a is greater")
        // }
        // else{
        //     console.log("b is greater")
        // }

        // 16. Write a program to determine if a number is positive and even, positive and odd, or negative.
        // a=Number(prompt("Enter a:"))
        // if(a>0){
        //     if(a%2==0){
        //         console.log("a is a Positive and Even number")
        //     }
        //     else{
        //         console.log("a is a positive and odd number ")
        //     }
        // }
        // else{
        //     console.log("a is a negative number")
        // }


        // 17. Use the ternary operator to assign grades based on marks.
        // n=Number(prompt("Enter a number"))
        // grade= n>=90?"A":
        //        n>=75?"B":
        //        n>=60?"C":
        //        n>=40?"D": "F"
        //        console.log(grade)


        // 18. Check if a number is divisible by 2 or 3 but not both.
        // n=Number(prompt("Enter a number"))
        // if((n%2==0 || n%3==0) && !(n%2==0 || n%3==0)){
        //     console.log("It is divisible by 2 or 3 but not both")
        // }
        // else{
        //     console.log("Does not satisfy the condition")
        // }


        // 19. Write a program to find the absolute value of a number using if–else.
        // n=Number(prompt("Enter a number"))
        // if(n>0){
        //     console.log(n)
        // }
        // else if(n<0){
        //     console.log(-1*n)
        // }
        // else{
        //     console.log(0)
        // }

        // 20.  Use logical operators to verify if a number is not between 10 and 20.
        // n=Number(prompt("Enter a number"))
        // if(n<10 || n>20){
        //     console.log("a number is not between 10 and 20")
        // }
        // else{
        //     console.log("a number between 10 and 20")
        // }

        // 21. Write a program to check if three sides can form a triangle using relational operators.
        // a=Number(prompt("Enter a value"))
        // b=Number(prompt("Enter b value"))
        // c=Number(prompt("Enter c value"))
        // if(a+b>c&&b+c>a&&c+a>b){
        //     console.log("The sides form a triangle")
        // }
        // else{
        //     console.log("The sides do not form a Traingle")
        // }


        // 22.Use nested if–else to determine if a number is positive, negative, or zero, and also check if it’s even or odd.
    //     n=Number(prompt("Enter A number"))
    //     if (n >= 0) {
    //     if (n == 0) {
    //     console.log("The number is Zero");
    //     } else {
    //         if (n % 2 == 0) {
    //         console.log("Positive Even number");
    //     } else {
    //         console.log("Positive Odd number");
    //     }
    //     }
    //     } else {
    //       if (n % 2 == 0) {
    //     console.log("Negative Even number");
    //     } else {
    //     console.log("Negative Odd number");
    //    }
    //    }


    // 23. Create a grading system using else-if ladder: A, B, C, D, F based on score ranges.
    // n=Number(prompt("Enter a number"))
    // if(n>=90){
    //     console.log("A")
    // }
    // else if(n>=80){
    //     console.log("B")
    // }
    // else if(n>=60){
    //     console.log("C")
    // }
    // else if(n>=40){
    //     console.log("D")
    
    // }
    // else{
    //     console.log("F")
    // }

    // 24. Use logical operators to check if a number is prime or composite (without loops, assume small fixed values).
    // n=Number(prompt("Enter a number"))
    // if(n<=1){
    //     console.log("Neither prime nor composite")
    // }
    // else if(n==2 || n==3 || n==5 || n==7){
    //     console.log("prime number")
    // }
    // else if(n%2==0 || n%3==0 || n%5==0 || n%7==0){
    //     console.log("composite number")
    // }
    // else{
    //     console.log("prime number")
    // }

    // 25. Write a program to compare two expressions and print which one has higher precedence.
    // exp1=(3+8)*10
    // exp2=3+8*10
    // result1=exp1
    // result2=exp2
    // console.log(result1)
    // console.log(result2)
    // if(result1>result2){
    //     console.log("Exp1 has higher precedence")
    // }else if(result2>result1){
    //     console.log("Exp2 has higher precedence")
    // }
    // else{
    //     console.log("Both give the same result ")
    // }


    // 26. Use ! (NOT operator) to invert a boolean condition and explain the output.
    //  joined=true
    //  console.log(!joined)

    // 27. Write a program to check if a number is multiple of 4 but not of 8.
    // n=Number(prompt("Enter a number"))
    // if(n%4==0 && n%8!=0){
    //     console.log("A number of multiple of 4 but not 8 ")
    // }
    // else{
    //     console.log("Does not satisfy the condition")
    // }

    // 28. Use nested if–else to determine if a number is divisible by both 2 and 5, only 2, only 5, or neither.
    // n=Number(prompt("Enter a number"))
    // if(n%2==0){
    //     if(n%5==0){
    //         console.log("It is divisible by 2 and 5 ")
    //     }else{
    //         console.log("It is divisble by only 2")
    //     }
    // }else{
    //     if(n%5==0){
    //         console.log("It is divisble by only 5 ")
    //     }
    //     else{
    //         console.log("neither ")
    //     }
    // }

    // 29. Write a program to check if a number is within 1–100, 101–500, or above 500 using else-if ladder.
    // n=Number(prompt("Enter a Number"))
    // if(n>=1 && n<=100){
    //     console.log("The number is between 1 and 100")
    // }else if(n>=101 && n<=500) {
    //     console.log("The number is between 101 and 500")
    // }else if(n>500){
    //     console.log("The number is above 500")
    // }
    // else{
    //     console.log("Invalid number")
    // }

    // 30. Use arithmetic and logical operators to verify if (a + b) > (c * d) and print the result
    // a=Number(prompt("Enter a number"))
    // b=Number(prompt("Enter b number"))
    // c=Number(prompt("Enter c number"))
    // d=Number(prompt("Enter d number"))
    // console.log((a+b)>(c*d))


    // 31. Write a program using if–else ladder to simulate a simple calculator (only +, -, *, /, %).
    // a=Number(prompt("Enter a number "))
    // b=Number(prompt("Enter b number"))
    // c=prompt("Operator")
    // if(c=="+"){
    //     console.log(  a+b)
    // }else if(c=="-"){
    //     console.log(a-b)
    // }else if(c=="*"){
    //     console.log(a*b)
    // }else if(c=="/"){
    //     console.log(a/b)
    // }else if(c=="%"){
    //     console.log(a%b)
    // }else{
    //     console.log("Invalid operator")
    // }


    // 32. Use nested if–else to determine if a number is perfect square or not (without Math functions).
    // n=Number(prompt("Enter a number"))
    // if(n>0){
    //     if(n==1*1){
    //         console.log("Perfect Square")
    //     }else if(n==2*2){
    //         console.log("Perfect Square")
    //     }else if(n==3*3){
    //         console.log("Perfect Square")
    //     }else if(n==4*4){
    //         console.log("Perfect Square")
    //     }else if(n==5*5){
    //         console.log("Perfect Square")
    //     }
    // }else{
    //     console.log("Not a Perfect Square")
    // }


    // 33. Create a program that checks if a number is divisible by 2, 3, and 5 simultaneously, and prints a custom message.
    // n=Number(prompt("Enter a number"))
    // if(n%2==0&&n%3==0&&n%5==0){
    //     console.log("It is divisible by 2,3 and 5")
    // }else{
    //     console.log("It is not divisible 2, 3 and 5")
    // }


    // 34. Use logical operators to validate if a number satisfies (num > 50 && num < 100) || (num > 200 && num < 300).
    // n=Number(prompt("Enter a number"))
    // if((n>50&&n<100)||(n>200&&n<300)){
    //     console.log("Satisfies the condition")
    // }else{
    //     console.log("Does not satisfies the condition")
    // }

    // 35. Write a program to check if a number is greater than 100, less than 0, or between 0 and 100, and print messages accordingly.
    // n=Number(prompt("Enter a number"))
    // if(n>100){
    //     console.log("The number is greater than 100")
    // }else if(n<0){
    //     console.log("The number is less than zero")
    // }else{
    //     console.log("The number between 0 and 100")
    // }

    // 36. Use nested if–else to simulate a traffic light system based on color input (red, yellow, green).
    // a=prompt("color")
    // if(a=="red"){
    //     console.log("STOP")
    // }else{
    //     if(a=="yellow"){
    //         console.log("READY")
    //     }else{
    //         if(a=="green"){
    //             console.log("GO")
    //         }else{
    //             console.log("Invalid Traffic Light")
    //         }
    //     }
    // }


    // 37. Write a program to check if a number is divisible by both 2 and 3, but not by 5.
    // n=Number(prompt("Enter a Number"))
    // if(n%2==0 && n%3==0 && n%5!==0){
    //     console.log("divisible by both 2 and 3 but not by 5")
    // }else{
    //     console.log("Invalid condition")
    // }


    // 38. Use logical operators to verify if (a > b && b > c) or (a < b && b < c) and print “ascending” or “descending”.
    // a=Number(prompt("Enter a Number"))
    // b=Number(prompt("Enter b number"))
    // c=Number(prompt("enter c number"))
    // if(a > b && b > c){
    //     console.log("Decending Order")
    // }else if(a < b && b < c){
    //     console.log("Ascending Order")
    // }else{
    //     console.log("Not in Ascending or Decending Order")
    // }


    // 39. Write a program using if–else ladder to determine salary hike percentage based on performance rating (1–5)
    // rating=Number(prompt("Enter a number"))
    // if(rating==5){
    //     console.log("salary hike:20%")
    // }else if(rating==4){
    //     console.log("Salary hike:15%")
    // }else if(rating==3){
    //     console.log("Salary hike:10%")
    // }else if(rating==2){
    //     console.log("Salary hike:5%")
    // }else if(rating==1){
    //     console.log("Salary hike:0%")
    // }else{
    //     console.log("Invalid")
    // }


    // 40. Create a program that uses multiple operators to check if a number is within range, even, positive, and divisible by 3 — all in one conditional statement.
    n=Number(prompt("Enter a Number"))
    if(n>10 && n<100 && n>0 && n%2==0 && n%3==0 ){
        console.log("The number is within range,  even, positive, and divisible by 3")
    }else{
        console.log("The number does not satisfies the conditions")
    }
