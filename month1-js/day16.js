/*Async 1: callbacks, Promise, timers*/

function greet(name, callback) {
    console.log("Hello, " + name);
    callback();
}

function niceToMeet() {
    console.log("Nice to meet you!");
}

greet("Dima", niceToMeet);

/*async callback*/

function getTestData0(callback) {
    setTimeout(() => {
        const testData = {
            id: 1,
            title: "Login test",
            status: "Passed"
        };

        callback(testData);
    }, 2000);
}

function showTest(test) {
    console.log(test);
}

getTestData0(showTest);

/*Promises*/

const promise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Test passed");
    } else {
        reject("Test failed");
    }

});

promise
    .then(result => console.log(result))
    .catch(error => console.log(error))
    .finally(() => console.log("Operation finished"));

/*Async / Await*/


function getTestData1() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Test data received");
        }, 2000);
    });
}

async function main() {
    console.log("Start");

    const result = await getTestData1();

    console.log(result);
    console.log("Finish");
}

main();

// the same idea in the 3 diff way 
/*

getDataCallback(result => {
    console.log(result);
});

getDataPromise()
    .then(result => console.log(result));

const result = await getDataAsync();
console.log(result);

*/

//tasks

function runTest0(testName, callback){
    console.log(`Running test: ${testName}`)
    callback();
}

function testFinished(){
    console.log("Test finished successfully");
}

runTest0("Login test", testFinished);

function validateTestCase(testCase){
    return new Promise((resolve,reject) => {
        if (testCase.id && testCase.title){
            resolve("Success");
        } else {
            reject(new Error("Something went wrong"));
        }
    });
}

const test1 = {
    id: 1,
    title: "Login test"
};

const test2 = {
    id: 2
};

validateTestCase(test1).then(result => console.log(result))
                       .catch(error => console.log(error.message));

validateTestCase(test2).then(result => console.log(result))
                       .catch(error => console.log(error.message));


function runTest1(testCase){
    return  new Promise((resolve,reject) =>{
        if (testCase.status === "Passed"){
            setTimeout(() => resolve("Test passed"),2000);
        } else {
            setTimeout(() => reject(new Error("Test failed")),2000);
        }
        
    });
}

async function main1(testCase){
    try{
        const result = await runTest1 (testCase);
        console.log(result);
    }
    catch(err){
        console.log(err.message);
    }
    
}


async function runAllTests() {
    await main1(test1);
    await main1(test2);
}

runAllTests();

