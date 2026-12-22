export function validateTestCase(testCase) {

    if (!testCase.id || !testCase.title) {
        throw new Error("Missing required fields");
    }

    if (testCase.status !== "Passed" && testCase.status !== "Failed" && testCase.status !== "Skipped") {
        throw new Error("Invalid status");
    }

    return true;
}


