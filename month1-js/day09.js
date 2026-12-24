/*Strings, numbers, destructuring*/

//Numbers

let billion = 1e9;  // 1 billion, literally: 1 and 9 zeroes
console.log(billion);

let mcs = 1e-6; // five zeroes to the left from 1
console.log(mcs)

//The method num.toString(base) returns a string representation of num in the numeral system with the given base.
let num = 255;
console.log( num.toString(16) );  // ff
console.log( num.toString(2) );   // 11111111

// .. to run a method for number
console.log(12345..toString(36))
//rounding
console.log(Math.floor(1.6)); //round down
console.log(Math.ceil(1.2)); //round up
console.log(Math.round (1.4)); //default rounding 1.4=> 1; 1.5=>2
console.log(Math.trunc(3.5)); // Removes anything after the decimal point without rounding

console.log(1e500 ); // Infinity)

//Tests: isFinite and isNaN

console.log( isNaN(NaN) ); // true
console.log( NaN === NaN ); // false

console.log( isFinite("15") ); // true
console.log( isFinite("str") ); // false, because a special value: NaN
console.log( isFinite(Infinity) ); // false, because a special value: Infinity

//parseInt and parseFloat

console.log( parseInt('100px') ); // 100
console.log( parseFloat('12.5em') ); // 12.5

console.log( parseInt('12.3') ); // 12, only the integer part is returned
console.log( parseFloat('12.3.4') ); // 12.3, the second point stops the reading
console.log( parseInt('a123') ); // NaN, the first symbol stops the process

//Strings
console.log(`1 + 2 = ${1+2}.`); // 1 + 2 = 3.
console.log(`
*one,
*two`);
console.log("Guests:\n * John\n * Pete\n * Mary");

//Accessing characters
let str = "Hello"
// the first character
console.log( str[0] ); // H
console.log( str.at(0) ); // H

// the last character
console.log( str[str.length - 1] ); // o
console.log( str.at(-1) );

//Changing the case
console.log( 'Interface'.toUpperCase() ); // INTERFACE
console.log( 'Interface'.toLowerCase() ); // interface

//Index of
let index = 'Widget with id';

console.log( index.indexOf('Widget') ); // 0, because 'Widget' is found at the beginning
console.log( index.indexOf('widget') ); // -1, not found, the search is case-sensitive
console.log( index.indexOf("id") ); // 1, "id" is found at the position 1 (..idget with id)

//str.lastIndexOf(substr, position) that searches from the end of a string to its beginning

//includes, startsWith, endsWith

console.log( "Widget with id".includes("Widget") ); // true
console.log( "Hello".includes("Bye") ); // false

console.log( "Widget".startsWith("Wid") ); // true, "Widget" starts with "Wid"
console.log( "Widget".endsWith("get") ); // true, "Widget" ends with "get"

//Getting a substring
let sliceString = "stringify";
console.log( sliceString.slice(0, 5) ); // 'strin', the substring from 0 to 5 (not including 5)

// these are same for substring
console.log( str.substring(2, 6) ); // "ring"
console.log( str.substring(6, 2) ); // "ring"

//tasks of the chapter

function ucFirst(str) {
    return str.slice(0,1).toUpperCase() + str.slice(1)
}
console.log(ucFirst("john"));

function checkSpam (str) {
    let lowerStr = str.toLowerCase()
  return  lowerStr.includes('viagra') || lowerStr.includes("xxx")
}

console.log(checkSpam('buy ViAgRA now'))
console.log(checkSpam('free xxxxx'))
console.log(checkSpam("innocent rabbit"))

function truncateText(str, maxlength) {
    let  truncatedString = "";
    if (str.length >= maxlength) {
      truncatedString = str.slice(0,maxlength-1) + "..."
    } else truncatedString = str;
    return truncatedString;
}
console.log (truncateText("What I'd like to tell on this topic is:", 20));

//Destructuring assignment

let names = ["John", "Smith"]
let [firstName, surname] = names;
console.log(firstName) // "John" - arrey distructured into variables

let [Name, , titleOfPower] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];
console.log( titleOfPower ); // Consul

let user = {};
[user.name, user.surname] = "John Smith".split(' ');

console.log(user); 

//swap
let guest = "Jane";
let admin = "Pete";

// Let's swap the values: make guest=Pete, admin=Jane
[guest, admin] = [admin, guest];

console.log(`${guest} ${admin}`); // Pete Jane (successfully swapped!)

// the rest ...

let [name1, name2, ...rest] = ["Julius", "Caesar", "Consul", "of the Roman Republic"];

// rest is an array of items, starting from the 3rd one
console.log(rest[0]); // Consul
console.log(rest[1]); // of the Roman Republic
console.log(rest.length); // 2

//Object destructuring

let options = {
  title: "Menu",
  width: 100,
  height: 200
};

let {title, width, height} = options;
console.log(title, width, height);

let {width: w, height: h, title: t} = options;
console.log(w, h, t);
// width -> w
// height -> h
// title -> title

//tasks from AI

const tests = [
    { id: 1, title: "Login valid", status: "pass" },
    { id: 2, title: "Login invalid password", status: "fail" },
    { id: 3, title: "Logout", status: "pass" },
    { id: 4, title: "Reset password", status: "skipped" },
    { id: 5, title: "Toggle on", status: "pass" },
    { id: 6, title: "Toggle off", status: "pass" },
    { id: 7, title: "Open settings tab", status: "fail" },
    { id: 8, title: "Change language", status: "skipped" },
    { id: 9, title: "Export report", status: "pass" },
    { id: 10, title: "Delete account", status: "skipped" }
];

function summary1(arr){
    console.log("1. summary:")
 for (let i=0; i<arr.length; i++){
    console.log(`Test ${arr[i].id}: ${arr[i].title} [${arr[i].status}]`)
 };
};
summary1(tests);

function summary2(arr){
    console.log("2. summaryimproved:")
    console.log(`${'id'.padEnd(2)} ${'title'.padEnd(30)} ${'status'.padEnd(10)}`);
    console.log(`${''.padEnd(2, "-")} ${''.padEnd(30, "-")} ${''.padEnd(10, "-")}`);
    for (let i=0; i<arr.length; i++){
    console.log(`${String(arr[i].id).padEnd(2)}: ${String(arr[i].title).padEnd(30)} [${String(arr[i].status).padEnd(10)}]`)
 };
};
summary2(tests);

function summary3(arr){
    console.log("3. summaryFinal:")
    console.log(`${'id'.padEnd(2)} ${'title'.padEnd(30)} ${'status'.padEnd(10)}`);
    console.log(`${''.padEnd(2, "-")} ${''.padEnd(30, "-")} ${''.padEnd(10, "-")}`);
    for (let i=0; i<arr.length; i++){
    console.log(`${String(arr[i].id).padStart(2)}: ${String(arr[i].title).padEnd(30)} [${String(arr[i].status).padEnd(10)}]`);
 };
    console.log(`Total = ${arr.length} | Pass rate: ${(arr.filter(item => item.status === "pass" ).length / arr.length * 100).toFixed(1)} %`);
};
summary3(tests);

