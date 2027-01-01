# API Checker

A simple API testing tool built with JavaScript and Node.js.

The project runs multiple HTTP API checks in parallel, validates response status codes, measures request duration, and generates a test report.

## Features

- Supports HTTP requests using Fetch API.
- Runs multiple API checks in parallel.
- Uses `Promise.allSettled()` to handle fulfilled and rejected Promises.
- Validates actual HTTP status against the expected status.
- Measures request duration using `Date.now()`.
- Handles network errors without stopping other checks.
- Displays results in a table using `console.table()`.
- Calculates total, passed, and failed checks.
- Sets a non-zero process exit code if any check fails.

## Project Structure

```text
api-checker/
├── day20.js
└── README.md
```

## Requirements

- Node.js 18 or newer.
- No external dependencies required.

## API Endpoints

| API | Method | Endpoint | Expected Status |
|---|---|---|---|
| JSONPlaceholder | GET | `/posts` | 200 |
| JSONPlaceholder | GET | `/users/1` | 200 |
| Restful Booker | GET | `/ping` | 201 |
| Restful Booker | GET | `/booking` | 200 |

## How to Run

Open a terminal in the `api-checker` directory and execute:

```bash
node day20.js
```

## Test Report

The application displays:

- Test name
- Expected HTTP status
- Actual HTTP status
- Request duration (ms)
- Test result (PASS / FAIL)
- Error message, if applicable

Example summary:

```text
Failed: 0
Passed: 4
Total: 4
Overall: PASS
```

## Exit Code

The application returns:

- `0` — all API checks passed.
- `1` — at least one API check failed.

This allows the tool to be integrated into CI/CD pipelines.

## Technologies

- JavaScript (ES6+)
- Node.js
- Fetch API
- Promises
- Async/Await
- Promise.allSettled()
- Array methods: map(), filter()
