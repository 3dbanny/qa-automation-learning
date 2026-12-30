//async/await
function runTest() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error("Test failed"));
        }, 1);
    });
}

async function main0() {
    try {
        const result = await runTest();
        console.log(result);
    } catch (error) {
        console.log(error.message);
    }
}

main0();


async function validateTest(testCase) {
    if (!testCase.id) {
        throw new Error("Missing ID");
    }

    return testCase;
}
validateTest({id: 1, name:"Login page"});

//Microtasks

//Synchronous code -> Microtasks -> Macrotasks

console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

Promise.resolve().then(() => {
    console.log("3");
});

console.log("4"); // 1,4,3,2


console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

async function test() {
    console.log("3");

    await Promise.resolve();

    console.log("4");
}

test();

Promise.resolve().then(() => {
    console.log("5");
});

console.log("6");

// task-----------------------------------

console.log("1");

setTimeout(() => {
    console.log("2");
}, 0);

async function test11() {
    console.log("3");

    await Promise.resolve();

    console.log("4");
}

test11();

Promise.resolve().then(() => {
    console.log("5");
});

console.log("6");


//1.3.6.4.5.2

async function first() {
    console.log("A");
    await Promise.resolve();
    console.log("B");
}

async function second() {
    console.log("C");
    await Promise.resolve();
    console.log("D");
}

console.log("E");

first();
second();

console.log("F");

//E.A.C.F.B.D

//tasks from AI
function test1(){
    return new Promise((resolve, reject) => { setTimeout (()=>(resolve("Test 1 passed")),1000);
    });
}

function test2(){
    return new Promise((resolve, reject) => { setTimeout (()=>(reject(new Error("Test 2 failed"))),2000);
    });
}

function test3(){
    return new Promise((resolve, reject) => { setTimeout (()=>(resolve("Test 3 passed")),3000);
    });
}

async function main() {
    let arr = [test1(),test2(),test3(),];

    for (let i = 0; i< arr.length; i++) {
        try{console.log(await arr[i]);
        }
        catch(err){
            console.log(err.message);
        }
    }
   
}

main();

async function runAll1(){
        let arr = [test1(),test2(),test3(),];

    
    try{console.log(await Promise.all(arr));
    }
    catch(err){
         console.log(err.message);
    }
    
}

async function runAll2(){
        let arr = [test1(),test2(),test3(),];

    
    try{console.log(await Promise.allSettled(arr));
    }
    catch(err){
         console.log(err.message);
    }
    
}

async function runAll3(){
        let arr = [test1(),test2(),test3(),];

    
    try{console.log(await Promise.race(arr));
    }
    catch(err){
         console.log(err.message);
    }
    
}

Async_await; Microtasks