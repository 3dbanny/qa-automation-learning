/*Promises chaining; Error handling with promises; Promise API*/

new Promise(resolve => {
    resolve(5);
})
.then(result => {
    console.log(result);
    return result * 2;
})
.then(result => {
    console.log(result);
    return result + 10;
})
.then(result => {
    console.log(result);
});



/*A classic newbie error: technically we can also add many .then to a single promise. This is not chaining.*/

let promise = new Promise(function(resolve, reject) {
   resolve(1);
});

promise.then(function(result) {
  console.log(result); // 1
  return result * 2;
});

promise.then(function(result) {
  console.log(result); // 1
  return result * 2;
});

promise.then(function(result) {
  console.log(result); // 1
  return result * 2;
});


/*Error handling with promises*/

Promise.resolve(10)
    .then(result => {
        console.log("Step 1:", result);
        return result * 2;
    })
    .then(result => {
        console.log("Step 2:", result);
        throw new Error("Something went wrong");
    })
    .then(result => {
        console.log("Step 3:", result);
    })
    .catch(error => {
        console.log("Error:", error.message);
    });


Promise.resolve("Test passed")
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Test execution finished");
    });

/*Promise API — основні методи*/

const promise1 = Promise.resolve("Test 1 passed");
const promise2 = Promise.resolve("Test 2 passed");
const promise3 = Promise.resolve("Test 3 passed");

Promise.all([promise1, promise2, promise3])
    .then(results => {
        console.log(results);
    })
    .catch(error => {
        console.log(error.message);
    });

const promise4 = Promise.resolve("Test 1 passed");
const promise5 = Promise.reject(new Error("Test 2 failed"));
const promise6 = Promise.resolve("Test 3 passed");

Promise.allSettled([promise4, promise5, promise6])
    .then(results => {
        console.log(results);
    });


const promise7 = new Promise(resolve => {
    setTimeout(() => resolve("Test 1 passed"), 3000);
});

const promise8 = new Promise(resolve => {
    setTimeout(() => resolve("Test 2 passed"), 1000);
});

const promise9 = new Promise(resolve => {
    setTimeout(() => resolve("Test 3 passed"), 2000);
});

Promise.race([promise7, promise8, promise9])
    .then(result => {
        console.log(result);
    });

const promise10 = Promise.reject(new Error("Test 1 failed"));

const promise11 = Promise.resolve("Test 2 passed");

const promise12 = Promise.resolve("Test 3 passed");

Promise.any([promise10, promise11, promise12])
    .then(result => console.log(result))
    .catch(error => console.log(error));

//tasks from AI
{
const test1 = Promise.resolve("Test 1 passed");
const test2 = Promise.reject(new Error("Test 2 failed"));
const test3 = Promise.resolve("Test 3 passed");

Promise.all([test1, test2, test3])
       .then(result => console.log(result))
       .catch(error => console.log(error))

Promise.allSettled([test1, test2, test3])
       .then(result => console.log(result))

Promise.race([test1, test2, test3])
       .then(result => console.log(result))
       .catch(error => console.log(error))       
}

