import {TestCase} from './TestCase.js'
import {TestSuite} from './TestSuite.js'

const jsonData = `[
    {"id": 1, "title": "Login with valid credentials", "status": "Unknown"},
    {"id": 2, "title": "Login with invalid password", "status": "Failed"},
    {"id": 3, "title": "User logout", "status": "Passed"},
    {"id": 4, "title": "Password reset", "status": "Passed"},
    {"id": 5, "title": "Registration with existing email", "status": "Failed"},
    {"id": 6, "title": "Registration with valid data", "status": "Passed"},
    {"id": 7, "title": "Profile update", "status": "Passed"},
    {"id": 8, "title": "Profile avatar upload", "status": "Skipped"},
    {"id": 9, "title": "Payment with valid card", "status": "Failed"},
    {"id": 10, "title": "Payment history", "status": "Passed"},
    {"id": 11, "title": "Search products", "status": "Passed"},
    {"id": 12, "title": "Filter products by category", "status": "Skipped"},
    {"id": 13, "title": "Add product to cart", "status": "Passed"},
    {"id": 14, "title": "Remove product from cart", "status": "Failed"},
    {"id": 15, "title": "Checkout without payment", "status": "Skipped"}
]`;


const parsedData = JSON.parse(jsonData);

const testSuite = new TestSuite();

for (const value of parsedData) {
    try {
    const testCase = new TestCase(value.id, value.title, value.status);
    testSuite.add(testCase);
    } catch (err) {
        console.log(`Test ID ${value.id}: ${err.message}`);
    }

}

function summary(arr){
    console.log(`${'id'.padEnd(2)} ${'title'.padEnd(50)} ${'status'.padEnd(10)}`);
    console.log(`${''.padEnd(2, "-")} ${''.padEnd(50, "-")} ${''.padEnd(10, "-")}`);
    for (let i=0; i < arr.length; i++){
    console.log(`${String(arr[i].id).padStart(2)}: ${String(arr[i].title).padEnd(50)} [${String(arr[i].status).padEnd(10)}]`);
 };
    console.log("Total:", testSuite.total);
    console.log("Passed:", testSuite.passed);
    console.log("Failed:", testSuite.failed);
    console.log("Skipped:", testSuite.skipped);
    console.log("Pass rate:", testSuite.passRate);
    console.log(`${''.padEnd(2, "-")} ${''.padEnd(50, "-")} ${''.padEnd(10, "-")}`);
    console.log("Failed tests:");
    console.log(`${'id'.padEnd(2)} ${'title'.padEnd(50)} ${'status'.padEnd(10)}`);
    console.log(`${''.padEnd(2, "-")} ${''.padEnd(50, "-")} ${''.padEnd(10, "-")}`);
    for (let i=0; i < testSuite.failedTests.length; i++){
    console.log(`${String(testSuite.failedTests[i].id).padStart(2)}: ${String(testSuite.failedTests[i].title).padEnd(50)} [${String(testSuite.failedTests[i].status).padEnd(10)}]`);
 };
};

summary(testSuite.results);





