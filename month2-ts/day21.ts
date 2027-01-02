//autodefining types
let userName = "Dima";
let age0 = 30;
let isActive = true;


console.log(typeof userName);
console.log(typeof age0);
console.log(typeof isActive);


//defining type for variable
let distance :number = 200;

//defining type for array
let testIds: number[] = [1, 2, 3];

console.log(testIds);


//defining type for function
function calculatePassRate(passed: number, total: number): number {
    return (passed / total) * 100;
}

console.log(calculatePassRate(20,100));


//defining type for object
let testCase0: {
    id: number;
    title: string;
    status: string;
} = {
    id: 1,
    title: "Login test",
    status: "Passed"
};

//Composing Types

//Union (|)
let status: "Passed" | "Failed" | "Skipped";

status = "Passed";  // OK
status = "Failed";  // OK
status = "Skipped"; // OK
//status = "Running"; // Error

//Intersection (&)
type TestInfo = {
    id: number;
    title: string;
};

type TestStatus = {
    status: "Passed" | "Failed" | "Skipped";
};

type TestCase = TestInfo & TestStatus;

const test: TestCase = {
    id: 1,
    title: "Login test",
    status: "Passed"
};

console.log(test);

//Structural Type System

type TestCase2 = {
    id: number;
    title: string;
};

const test2 = {
    id: 1,
    title: "Login test",
    status: "Passed"
};

const testCase2: TestCase2 = test2;

/*
Тому що test має всі властивості, які потрібні для TestCase:
- id — number;
- title — string.
Додаткова властивість status не заважає.
*/

/*
Важливий нюанс: якщо передати об'єкт безпосередньо в змінну з явно заданим типом, TypeScript додатково перевіряє зайві властивості (excess property checking).
Наприклад:
*/
const testCase: TestCase2 = {
    id: 1,
    title: "Login test",
    //status: "Passed" // Error
};

//

let firstNumber: number = 20;
const THIRD_NUMBER: number = 25;
const bigInt: bigint = 9007199254740991n;
let firstName: string = "Mr. Alex";
let isStudent: boolean = true;
let age: number | null = null;
let lastName: string | undefined = undefined;
console.log(typeof firstNumber);
console.log(typeof THIRD_NUMBER);
console.log(typeof lastName);
console.log(typeof bigInt);
console.log(typeof isStudent);
console.log(typeof age);
console.log(typeof lastName);

firstNumber = 'string';
firstName = 13;
let foo = function(item: number){
    return 12;
}
foo('get');