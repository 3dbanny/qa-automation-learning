/*JSON methods, toJSON; Object.keys, values, entries; Map and Set*/


//JSON.stringify
let student = {
  name: 'John',
  age: 30,
  isAdmin: false,
  courses: ['html', 'css', 'js'],
  spouse: null
};

let json = JSON.stringify(student);

console.log(typeof json); // we've got a string!

console.log(json);

let room = {
  number: 23
};

let meetup = {
  title: "Conference",
  participants: [{name: "John"}, {name: "Alice"}],
  place: room // meetup references room
};

room.occupiedBy = meetup; // room references meetup

console.log( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number']) ); // strigify all accept occupiedBy to avoid the circle chain
/*
{
  "title":"Conference",
  "participants":[{"name":"John"},{"name":"Alice"}],
  "place":{"number":23}
}
*/
console.log( JSON.stringify(meetup, ['title', 'participants', 'place', 'name', 'number'],2) ); //nice nested formatting 

//JSON.parse

let numbers = "[0, 1, 2, 3]"; // arrey as a string 
numbers = JSON.parse(numbers);
console.log( numbers [1] ); // 1


let date  = '{"title":"Conference","date":"2017-11-30T12:00:00.000Z"}';
let newDate = JSON.parse(date, function(key, value) {
  if (key == 'date') return new Date(value);
  return value;
});
console.log( newDate.date.getDate() ); // now works!


/*Object.keys, values, entries*/

let user1 = {
  name: "John",
  age: 30
};
console.log( "show the keys - ", Object.keys(user1));
console.log( "show the values - ",Object.values(user1) );
console.log( "show the both of them - ", Object.entries(user1) );

//Transforming objects 

let prices = {
  banana: 1,
  orange: 2,
  meat: 4,
};

let doublePrices = Object.fromEntries(
  // convert prices to array, map each key/value pair into another pair
  // and then fromEntries gives back the object
  Object.entries(prices).map(entry => [entry[0], entry[1] * 2])
);

console.log(doublePrices.banana); // 8

// Map and Set

let john = { name: "John" };

// for every user, let's store their visits count
let visitsCountMap = new Map();

// john is the key for the map
visitsCountMap.set(john, 123);

console.log( visitsCountMap.get(john) ); // 123

// iteration over a map

let recipeMap = new Map([
  ['cucumber', 500],
  ['tomatoes', 350],
  ['onion',    50]
]);

// iterate over keys (vegetables)
for (let vegetable of recipeMap.keys()) {
  console.log("Keys --- ",vegetable); // cucumber, tomatoes, onion
}

// iterate over values (amounts)
for (let amount of recipeMap.values()) {
  console.log("Amount --- ",amount); // 500, 350, 50
}

// iterate over [key, value] entries
for (let entry of recipeMap) { // the same as of recipeMap.entries()
  console.log("Engtry --- ", entry); // cucumber,500 (and so on)
}

//Set

let set = new Set();

let gabriel = { name: "gabriel" };
let pete = { name: "Pete" };
let mary = { name: "Mary" };

// visits, some users come multiple times
set.add(gabriel);
set.add(pete);
set.add(mary);
set.add(gabriel);
set.add(mary);

// set keeps only unique values
console.log( set.size ); // 3

for (let user of set) {
  console.log(user.name); // John (then Pete and Mary)
}

//iteration
for (let value of set) console.log(value);

// the same with forEach:
set.forEach((value, valueAgain, set) => {
  console.log(value);
});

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

const countsReduce = tests.reduce((acc, test) => {
    acc[test.status]++;
    return acc;
}, { pass: 0, fail: 0, skipped: 0 }); // початкове значення acc. Це другий аргумент reduce, після функції.

const reduceStringify = JSON.stringify(countsReduce);
console.log("Task 1. Stringify " + reduceStringify);
const reduceStringifyParse = JSON.parse (reduceStringify);
console.log("Task 1.1. Parse " + reduceStringifyParse);

console.log( "Task 2 Object.entries " + Object.entries(countsReduce))

for (let valuses of Object.entries(countsReduce)) {
  let [status, count] = valuses
  console.log(status, count)
}

console.log("Task 3 Map")

// 1. Create an empty Map
const grouped = new Map();

// 2. Loop over all tests
for (const test of tests) {
    // 3. Check if the Map already has this status as a key
    if (!grouped.has(test.status)) {
        // 4. If not, add the key with an empty array
        grouped.set(test.status, []);
    }
    // 5. Get the array for this status and add the test
    grouped.get(test.status).push(test);
}

// 6. Print the result
for (const [status, list] of grouped) {
    const titles = list.map(t => t.title).join(", ");
    console.log(`${status} (${list.length}): ${titles}`);
}

//codewars


var capitals = function (word) {
  let counter = [];
	for (let i = 0; i < word.length; i++) {
    if (word[i] === word[i].toUpperCase()) {
      
      counter.push(i) ;
    }
  }
  return counter;
  // Write your code here
};

console.log (capitals("CodEWaRs"));

function filter_list(l) {
    let numberedArrey = [];
    for (let i = 0; i < l.length; i++) {
        if (typeof l[i] == "number") {
            numberedArrey.push(l[i])
        }
        

    }
    return numberedArrey;
}
  
console.log(filter_list([1,2,"a","b"]));
