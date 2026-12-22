import {validateTestCase} from './validate.js'

export class TestSuite {
    #results = [];

    add(testCase){
        if (validateTestCase(testCase)) {
            this.#results.push({id: testCase.id, 
                                title: testCase.title, 
                                status: testCase.status});
        }
    }

    get total() {

        const total = this.#results.length
        return total;
    }

    get passed() {

        const passed = this.#results.filter (item => item.status === "Passed").length
        return passed;

    }

    get failed() {
 
        const failed = this.#results.filter (item => item.status === "Failed").length
        return failed;
    }

    get skipped() {

        const skipped = this.#results.filter (item => item.status === "Skipped").length
        return skipped;
    }

    get passRate() {
        if(this.total === 0) {
            return 0;
        } 
        
        return ((this.passed / this.total) * 100).toFixed(2) + "%";
    }

    get failedTests() {
        const failedTests = this.#results.filter (item => item.status === "Failed").map(item => ({id: item.id, 
                                                                                                 title: item.title}));
        return failedTests;
    }

    get results() {
        return [...this.#results];
    }




}

