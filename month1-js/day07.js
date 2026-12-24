/*Arrays*/
let arr0 = [];
let fruits = ["Apple", "Orange", "Plum"];
console.log(fruits[0]);

fruits[2] = "Pear";
console.log(fruits[2]);
console.log(fruits.length)
fruits[3] = "Lemon";
console.log(fruits[3]);
console.log(fruits);

let arr1 = [ 'Apple', { name: 'John' }, true, function() { console.log('hello'); } ];
console.log(arr1[1].name)  // get the object at index 1 and then show its name
arr1[3](); // get the function at index 3 and run it

//Get last elements with “at”

console.log( fruits.at(-1) ); // Lemon

//Methods pop/push, shift/unshift

//pop/push

let animals = ["pig","rabbit", "dog"];
animals.pop();
console.log(animals);
console.log(animals.length);
animals.push("cat");
console.log(animals);

//shift/unshift
animals.shift();
console.log(animals);
animals.unshift("lynx")
console.log(animals);

//for arrays there is another form of loop, for..of:

// iterates over array elements
for (let fruit of fruits) {
  console.log( fruit );
}

//Multidimensional arrays

let matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

//tasks1
let styles = ["Jazz","Blues"];
styles.push("Rock-n-Roll");
styles[Math.floor((styles.length - 1) / 2)] = "Classics";
console.log(styles.shift);
styles.unshift("Rap", "Raggae")
console.log(styles);
console.log(styles.length - 1);
console.log(styles.length);

// splice, slice, concat, forEach, indexOf/includes, find/findIndex
//splice

let numberArr = [1,2,3,4];
numberArr.splice(0,1);
console.log(numberArr);
numberArr.splice(0,1,"I")
console.log(numberArr);
numberArr.splice(1,0,"Study");
console.log(numberArr);
numberArr.splice(-2,0, "Java Script");
console.log(numberArr);

//slice
let arr2 = ["t","e","s","t"];
let copy0 = arr2.slice(1,3);
console.log(arr2);
console.log(copy0);

//concat
let arr3 = ["t","e","s","t"];
let concatination0 = arr3.concat(["s","o","m","e"]);
console.log(concatination0);

//Iterate: forEach
let arr4 = ["t","e","s","t"];
arr4.forEach(console.log);

["Bilbo", "Gandalf", "Nazgul"].forEach(console.log);


arr4.forEach((item, index, array) => {
  console.log(`${item} is at index ${index} in ${array}`);
});

//indexOf/lastIndexOf and includes
let arr5 = ["t","e","s","t"];
console.log(arr5.indexOf("t"));
console.log(arr5.lastIndexOf("t"));

//find and findIndex/findLastIndex
let users = [
  {id: 1, name: "John"},
  {id: 2, name: "Pete"},
  {id: 3, name: "Mary"}
];

let user = users.find(item => item.id == 1);

console.log(user.name); // John

//prictice 
let testCases = [
    {id:1, status: "Passed"},
    {id:2, status: "Failed"},
    {id:3, status: "Skipped"},
    {id:4, status: "Skipped"},
    {id:5, status: "Failed"},
    {id:6, status: "Failed"},
    {id:7, status: "Passed"},
    {id:8, status: "Passed"},
    {id:12, status: "Passed"},
    {id:10, status: "Skipped"}
];

testCases.push({id:11, status: "Skipped"});
console.log(testCases);
testCases.pop();
console.log(testCases);
testCases.splice(0,0, {id:0, status: "Passed"});
console.log(testCases);
let copytestCases =  testCases.slice(0,5);
console.log(copytestCases);
console.log(testCases.findIndex(passedCases => passedCases.status == "Passed"));
