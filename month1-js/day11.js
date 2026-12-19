/* Advanced working with functions: Variable scope, closure; The old 'var' (read to understand, never use var); Arrow functions revisited*/
//Variable scope, closure

/*The old "var"*/
// Variables, declared with var, are either function-scoped or global-scoped. They are visible through blocks.
// “var” tolerates redeclarations
// If we declare the same variable with let twice in the same scope, that’s an error:
// “var” variables can be declared below their use

/*Arrow functions revisited*/
// Arrow functions have no “this”
// Arrows have no “arguments”
// Arrow functions also have no arguments variable.

//tasks from AI

function makeCounter() {
    let count = 0;
    return function (){
        return count ++;
    };
};
const counter =  makeCounter();

   
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
console.log(counter()); // 4

//Id generator 
function makeIdGenerator(prefix) {
    let count = 0;
    return function (){
         count ++;
        return prefix + String(count).padStart(3, "0");
    };
};
const testId = makeIdGenerator("TC-");
const bugId = makeIdGenerator("BUG-");

console.log(testId()); 
console.log(testId()); 
console.log(bugId()); 
console.log(bugId()); 
