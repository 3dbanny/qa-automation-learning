let word = "word";
let number = 10;
let booleanValue = false;
let nullValue = null;
let undefinedValue;

word = Number(word);
number = String(number);
booleanValue = String(booleanValue);
nullValue = String(nullValue);
undefinedValue = String(undefinedValue);

console.log(word, typeof word);
console.log(number, typeof number);
console.log(booleanValue, typeof booleanValue);
console.log(nullValue, typeof nullValue);
console.log(undefinedValue, typeof undefinedValue);

/*math operations*/
console.log( 10 + 5, "--Addition" ); 
console.log( 10 - 5, "--Subtraction" );
console.log( 10 * 5, "--Multiplication" );
console.log( 10 / 5, "--Division" );
console.log( 10 % 6, "--Modulus" );
console.log( 10 ** 2, "--Exponentiation" );

/*String concatenation*/
let firstName = "John";
let lastName = "Doe";
let fullName = firstName + " " + lastName;
console.log(fullName, "--String Concatenation");

let a = 1;
let b = 2;
let c = 3 - (a = b + 1);    
console.log(c, a, b); 
a = b = c = 2 + 2;
console.log(a, b, c);

/*Modify-in-place*/
let n = 2;
n += 5; // now n = 7 (same as n = n + 5)
n *= 2; // now n = 14 (same as n = n * 2)   
console.log(n, "--Modify-in-place");

/*Comparison operators*/
let first = 0;
console.log( Boolean(first) ); // false

let second = "0";
console.log( Boolean(second) ); // true

console.log(first == second); // true!

/*A strict equality operator === checks the equality without type conversion.*/
console.log( null === undefined ); // false
console.log(null == undefined ); // true

/*Strange result: null vs 0*/
console.log( null > 0 );  // (1) false
console.log( null == 0 ); // (2) false
console.log( null >= 0 ); // (3) true

/*Treat any comparison with undefined/null except the strict equality === with exceptional care.
Don’t use comparisons >= > < <= with a variable which may be null/undefined, 
unless you’re really sure of what you’re doing. If a variable can have these values, check for them separately.*/
