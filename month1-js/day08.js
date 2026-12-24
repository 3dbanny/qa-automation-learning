/* Arrays 2: map, filter, reduce*/ 
//filter, map, sort, reverse, split/join, reduce

let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Peter"},
  {id: 3, name: "Maryanna"}
];

//find
let findUser = users.find(item => item.id == 1);
console.log(findUser.name); // John

//filter 
let filterUser = users.filter(item => item.id > 1);
console.log(filterUser); //[ { id: 2, name: 'Pete' }, { id: 3, name: 'Mary' } ]

//map
let mapUser = users.map (item => item.name.length )
console.log (mapUser)

//sort
function compareNumeric(a, b) {
  if (a > b) return 1;
  if (a == b) return 0;
  if (a < b) return -1;
}
let arr = [ 1, 2, 15, 3, 48, 0 ];
arr.sort(compareNumeric);
console.log(arr);  //  0, 1, 2, 3, 15, 48 
console.log (arr.sort());  // 0, 1, 15, 2, 3, 48 as a string 

console.log( arr.sort( (a, b) => a - b )); // most short writing 

//reverse
console.log(arr.reverse());

//split and join
let testStr = "test";
console.log(testStr);
let splitStr = testStr.split('');
console.log(splitStr);

let joinStr = splitStr.join('');
console.log(joinStr);

//reduce/reduceRight
let reduceArr = [10, 12, 3, 4, 5];
let result = reduceArr.reduce((sum, current) => sum + current, 0);
console.log(result); // 10+12+3+4+5 = 34

//tasks

function camelize(str) {
  return str
    .split('-') // splits 'my-long-word' into array ['my', 'long', 'word']
    .map(
      // capitalizes first letters of all array items except the first one
      // converts ['my', 'long', 'word'] into ['my', 'Long', 'Word']
      (word, index) => index == 0 ? word : word[0].toUpperCase() + word.slice(1)
    )
    .join(''); // joins ['my', 'Long', 'Word'] into 'myLongWord'

}
 console.log(camelize("background-color"));

 
 let filterTest = [5,3,8,1]

 function filterRange(arr, a, b) {
  let filtered = arr.filter(item => item >=a && item <=b);
  return filtered;
 }
let filtered = filterRange(filterTest, 1,4);
console.log(filterTest);
console.log(filtered);

let decreasing = [5, 2, 1, -10, 8];
console.log( decreasing.sort( (a, b) => b - a ))

//task from AI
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

//Task 1. Filter failed tests
function failed (arr) {
  return arr.filter(item => item.status === "fail")
}
let failedTestst = failed(tests);
console.log("1. failed (tests):", failedTestst );



//Task 2. Map to a list of ID`s
function getID (arr) {
  return arr.map(item => item.id)
}
let idTests = getID (tests);
console.log("2. list of ID`s:", idTests );


//Task 3. Reduce to count per status

//testCases: масив із 10 тестів.
//acc (акумулятор): об'єкт-лічильник. Він накопичує результат між кроками.
//test: один тест, який reduce бере зараз.
const countsReduce = tests.reduce((acc, test) => {
    acc[test.status]++;
    return acc;
}, { pass: 0, fail: 0, skipped: 0 }); // початкове значення acc. Це другий аргумент reduce, після функції.

console.log("3. count (reduce):", countsReduce);
// { pass: 5, fail: 2, skipped: 3 }


//Task 4. Find the first failed test
const firstFailedTest = tests.find(failedCase => failedCase.status === "fail")
console.log("4. first failed test:", firstFailedTest)

