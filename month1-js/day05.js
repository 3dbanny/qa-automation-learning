/*Function expressions*/
function showMessage() {
    console.log("Hello, World!");
}
showMessage(); // Hello, World!

/*
Functions are actions. So their name is usually a verb
One function – one action
A function should do exactly what is suggested by its name, no more.
A few examples of breaking this rule:

    getAge – would be bad if it shows an alert with the age (should only get).
    createForm – would be bad if it modifies the document, adding a form to it (should only create it and return).
    checkPermission – would be bad if it displays the access granted/denied message (should only perform the check and return the result).

*/
function checkAge(age) {
  if (age > 18) {
    return true;
  } else {
    return console.log('Did parents allow you?');
  }
}

function checkAge(age) {
    return console.log ((age > 18) ? true : console.log('Did parents allow you?'));
}

function checkAge(age) {
    return console.log ((age > 18) || console.log('Did parents allow you?'));
}

function min(a, b) {
    return (a < b) ? a : b;
}
function pow(x, n) {
    let result = x;
    for (let i = 1; i < n; i++) {
        result *= x;
    }
    return result;
}
console.log(min(2, 5)); // 2
console.log(pow(3, 3)); // 27

/*Function expressions*/
function sayHi() {
  console.log( "Hello" );
}

console.log( sayHi );

/*function is a value*/
function sayHi() {   // (1) create
  console.log( "Hello" );
}

let func = sayHi;    // (2) copy -- lease note again: there are no parentheses after sayHi. 
                     // If there were, then func = sayHi() would write the result of the call sayHi() into func, 
                     // not the function sayHi itself.

func(); // Hello     // (3) run the copy (it works)!
sayHi(); // Hello    //     this still works too (why wouldn't it)



/*Arrow functions, the basics*/

let sum = (a, b) => a + b;
console.log(sum(1, 2)); // 3

let double = n => n * 2;
// roughly the same as: let double = function(n) { return n * 2 }
console.log(double(3)); // 6


let age = Math.floor(Math.random() * 100);
let welcome = (age < 18) ?
  () => console.log('Hello!') :
  () => console.log("Greetings!");
welcome(); 
//we use several features: 
//functuon expressions to store functions in variables,
//ternary operator to choose one of two functions, arrow functions to create them, 
//and parentheses () to call the chosen function.

let theSum = (a, b) => {  // the curly brace opens a multiline function
  let result = a + b;
  return result; // if we use curly braces, then we need an explicit "return"
};

console.log( theSum(1, 2) ); // 3


function ask(question, yes, no) {
  if (confirm(question)) yes();
  else no();
}

ask(
  "Do you agree?",
  () => console.log("You agreed."),
  () => console.log("You canceled the execution.")
);


function solution(number) {
  let sum = 0;
  if (number < 0) return 0;
  for (let i = number; i > 0; i --) {
    if (i % 3 === 0 || i % 5 === 0) {
      sum = sum + i;
    }
  }
  return sum;
}


