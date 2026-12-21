/*Error handling, "try...catch"*/


let json = "{ bad json }";

try {

  let user = JSON.parse(json); // <-- when an error occurs...
  console.log( user.name ); // doesn't work

} catch (err) {
  // ...the execution jumps here
  console.log( "Our apologies, the data has errors, we'll try to request it one more time." );
  console.log( err.name );
  console.log( err.message );
}
//throw

const age = 17;

try {
    if (age < 18) {
        throw new Error("User must be at least 18 years old");
    }
    console.log("Access granted");
} catch (err) {
    console.log("---------------")
    console.log("Error type:", err.name);
    console.log("Error message:", err.message);
}
console.log("Program continues");


//Custom errors

class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateTestCase0(testCase) {
    if (!testCase.id || !testCase.title) {
        throw new ValidationError("Missing required fields");
    }

    if (testCase.status !== "Passed" &&
        testCase.status !== "Failed") {
        throw new ValidationError("Invalid status");
    }

    return true;
}

try {
    validateTestCase0({
        id: 1,
        title: "Login",
        status: "Unknown"
    });
} catch (err) {
    console.log("-----------")
    console.log(err.name);
    console.log(err.message);
}


//tasks from AI
function parseJson (json) {
    try {
        const parsed = JSON.parse(json)
        return parsed;
    } catch (err) {
        console.log("---------------")
        console.log("Error type:", err.name);
        console.log("Error message:", err.message);

    }    
};


function validateTestCase1(testCase) {

    if (!testCase.id || !testCase.title) {
        throw new Error("Missing required fields");
    }

    if (testCase.status !== "Passed" && testCase.status !== "Failed") {
        throw new Error("Invalid status");
    }

    return true;
}

try {
    console.log(validateTestCase1({
        id: 1,
        title: "Login test",
        status: "Passed"
    }));

    console.log(validateTestCase1({
        id: 2,
        title: "Logout test",
        status: "Unknown"
    }));

} catch (err) {
    console.log("--------")
    console.log(err.name);
    console.log(err.message);
}


class TestSuite {
    #results = [];

    static validateTestCase(testCase) {

    if (!testCase.id || !testCase.title) {
        throw new Error("Missing required fields");
    }

    if (testCase.status !== "Passed" && testCase.status !== "Failed") {
        throw new Error("Invalid status");
    }

    return true;
}

    add(testCase) {

        if (TestSuite.validateTestCase(testCase)) {
            this.#results.push({id: testCase.id, title: testCase.title, status: testCase.status})
        };
    };

    get passRate(){
        if(this.#results.length === 0) {
            return 0;
        } 
        const passed = this.#results.filter (item => item.status === "Passed").length
        return (passed / this.#results.length) * 100;
    };

};



