const checks = [{
        name: 'Get posts', 
        url: 'https://jsonplaceholder.typicode.com/posts', 
        method: 'GET',
        expectedStatus: 200
    },{
        name: 'Get user', 
        url: 'https://invalid-domain-for-testing.example', 
        method: 'GET',
        expectedStatus: 200
    },{
        name: 'Health check', 
        url: 'https://restful-booker.herokuapp.com/ping', 
        method: 'GET',
        expectedStatus: 201
    },{
        name: 'Get bookings', 
        url: 'https://restful-booker.herokuapp.com/booking', 
        method: 'GET',
        expectedStatus: 200        
    }]

async function runCheck(check) {
    const start = Date.now();
    const response = await fetch(check.url,
        {
        method: check.method
        });
        
    const duration = Date.now() - start;
    
    const isPassed = check.expectedStatus === response.status ? true : false;
    return {name: check.name,
            expectedStatus: check.expectedStatus,
            actualStatus: response.status,
            duration: duration,
            passed: isPassed
    }
}

// const result = await runCheck(checks[0]);
// console.log(result);


async function runAllChecks(checks) {
    const data = checks.map(element =>{
        return runCheck(element)
    });
    const result = await Promise.allSettled(data); 
    const errorHandledResult = result.map((item,index) => {
        return item.status === 'fulfilled' ? item.value: {name: checks[index].name, 
                                                          error: item.reason.message, 
                                                          passed: false};
    });
    const passed = errorHandledResult.filter(item => item.passed).length;
    const failed = errorHandledResult.filter(item => !item.passed).length;

    console.table(errorHandledResult);
    
    console.log("Failed: " + failed);
    console.log("Passed: " + passed);
    console.log("Total: " + errorHandledResult.length);
    console.log("Overall:", (failed > 0)? 'FAIL' : 'PASS')
    if (failed > 0) {
        process.exitCode = 1;
    } 

}
runAllChecks(checks);