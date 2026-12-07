/*Code day04.js: FizzBuzz for 1..30, then print a multiplication table 1..9*/
/*The “if” statement*/
let year = Math.floor(Math.random() * 3) + 2014;
if (year === 2014) console.log( '2014!' );
    else if (year === 2015) console.log( '2015!' );
        else if (year === 2016) console.log( '2016!' );
else console.log( 'Something went wrong!' );

/*ternary operator*/
let accessAllowed;
let age = Math.floor(Math.random() * 3) + 18;
accessAllowed = (age > 18) ? true : false;
console.log(accessAllowed);

let message;
let clientAge = [2, 19, 101];
let randomIndex = Math.floor(Math.random() * clientAge.length);
message = (clientAge[randomIndex] < 3) ? 'Hi, baby!' :
    (clientAge[randomIndex] < 18) ? 'Hello!' :
    (clientAge[randomIndex] < 100) ? 'Greetings!' :
    'What an unusual age!';
console.log(message);


/*Show the sign*/
let number = [-12, 0, 1864];
let randomNumberIndex = Math.floor(Math.random() * number.length);
if (number[randomNumberIndex] > 0) 
    console.log(1);
else if (number[randomNumberIndex] < 0)
    console.log(-1);
else
    console.log(0);
/*Rewrite 'if' into '?'*/
let a = 1;
let b = 2;
let result;

result = (a + b < 4) ? 'Below' : 'Over';
console.log(result);

/*Rewrite 'if..else' into '?'*/



let login = ['Employee', 'Director', '', 'Other'];
let randomLoginIndex = Math.floor(Math.random() * login.length);
let greatingsmessage = (login[randomLoginIndex] == 'Employee') ? 'Hello' :
              (login[randomLoginIndex] == 'Director') ? 'Greetings' :
              (login[randomLoginIndex] == '') ? 'No login' :
               'Invalid login';
console.log(greatingsmessage);   

/*|| (OR), && (AND)*, ! (NOT),*/


let firstName = "";
let lastName = "";
let nickName = "SuperCoder";

console.log( firstName || lastName || nickName || "Anonymous"); // SuperCoder

/*Nullish coalescing operator '??'*/    
/*
The result of a ?? b is:

    if a is defined, then a,
    if a isn’t defined, then b.

    alternativ way to write:
    if (a !== null && a !== undefined) {
        result = a;
*/
let user;
console.log(user ?? "Anonymous");

let secondUser = "John";
console.log(secondUser ?? "Anonymous"); // John (secondUser is not null/undefined)

/*difference between '||' and '??'*/
let height = 0;
console.log(height || 100); // 100 (height is falsy)
console.log(height ?? 100); // 0 (height is defined but falsy)

/*Loops: while and for;*/

let i = 0;
while (i < 3) { // shows 0, then 1, then 2
  console.log ( i );
  i++;
}

let e = 4;
do {
  console.log( e );
  e++;
} while (e < 6);

for (let i = 10; i < 13; i++) { // shows 0, then 1, then 2
  console.log(i);
}

let j = 0;
for (;;) {
    j++;
    if (j > 5) break; // (*)
    console.log(j); // 1, then 2, then 3, then 4, then 5
  // repeats without limits
}

/*Print prime numbers task*/
let digitRow = 20;
for (let i = 0; i <= digitRow; i++) {
    for (let j = 0; j <= digitRow; j++) {
        if (i == 1 && j == 1){
            console.log(i +"-prime number");
            break;
        }
        if (i % j === 0 && i !== j && j !== 1) {
            //console.log(i +"-not prime number");
                break;
        }
        if (i % j === 0 && i === j && i !== 1) {
                console.log(i +"-prime number");
            }
        }
    } 

/*The "switch" statement*/
let apple = [1, 2, 3];
let randomAppleIndex = Math.floor(Math.random() * apple.length);
switch (randomAppleIndex) {
    case 0:
        console.log("one apple");
        break;
    case 1:
        console.log("two apples");
        break;
    case 2:
        console.log("three apples");
        break;
}

/*
Rules for each number:

If the number divides by 3 with no remainder, print Fizz.
If it divides by 5 with no remainder, print Buzz.
If it divides by both 3 and 5, print FizzBuzz.
If none of these is true, print the number itself.
*/
let fizzBuzzRow = 30;
for (let i = 1; i <= fizzBuzzRow; i++) {
    if (i% 3 === 0 && i%5 === 0) {
        console.log("FizzBuzz");
    }
    else if (i%3 === 0) {
        console.log("Fizz");
    }   
    else if (i%5 === 0) {
        console.log("Buzz");
    }   
    else {
        console.log(i);
    }
}

/*Task 2: multiplication table 1 to 9*/

for (let i = 1; i <= 9; i++) {
    let row = " ";
    for (let j = 1; j <= 9; j++) {
        row += (i * j) + '\t';
    }
    console.log(row);
}


//tasks: isEven(n), max3(a,b,c), factorial(n) with a loop, sumTo(n), isPrime(n). Write two of them as arrow functions

function isEven(n) {
    return (n % 2 === 0) ? true : false;
}
function max3(a, b, c) {
    return (a > b && a > c) ? a : (b > c) ? b : c;
}
let factorial = (n) => {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
};
let sumTo = (n) => {
    let result = 0;
    for (let i = 1; i <= n; i++) {
        result += i;
    }
    return result;
};
let isPrime = (n) => {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
};
/* Short answer: divisors come in pairs. One number in each pair is always at most √n. If you find no divisor up to √n, none exists.git 
Why start at 2:

1 divides every number.
n divides itself.
Neither tells you if n is prime. Only divisors from 2 up count.

Why stop at √n:

If n has a divisor, it has a partner: a * b = n.
Both numbers cannot be bigger than √n. Then a * b would be bigger than n.
So at least one of the pair is ≤ √n. Finding that one is enough.

Example, n = 36 (√36 = 6):

Pairs: 2×18, 3×12, 4×9, 6×6.
Every pair has a number ≤ 6. The loop finds 2 on the first step and returns false
*/
