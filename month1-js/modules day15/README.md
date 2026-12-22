# Test Suite – JavaScript Modules

## Description
A simple test management project built with JavaScript ES Modules.

The project demonstrates:
- Creating and managing test cases using classes.
- Validating test cases.
- Using private class properties and getters.
- Exporting and importing modules.
- Handling errors with "try...catch".
- Parsing test data from JSON.

## Project Structure

```text
modules/
├── TestCase.js      # TestCase class
├── TestSuite.js     # TestSuite class and test statistics
├── validate.js      # Test case validation
├── main.js          # Application entry point
└── README.md        # Project documentation
```

## Requirements
- Node.js
- JavaScript ES Modules

The parent `package.json` must contain:

```json
{
  "type": "module"
}
```

## How to Run

From the project root directory:

```bash
node modules/main.js
```

## Expected Output

The application displays:
- Total number of tests.
- Passed, Failed, and Skipped test counts.
- Pass rate.
- List of failed tests.

Invalid test cases are rejected during validation. Errors are handled without stopping the processing of remaining test cases.