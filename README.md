# DeoVR – Watch Later E2E Automation

## Overview

This project was developed as part of a QA technical assessment for DeoVR.

The automated test suite validates the Watch Later functionality, covering video addition, playlist content verification, data persistence after a page refresh, and test data cleanup.

## Tech Stack

- WebdriverIO
- TypeScript
- Mocha
- Page Object Model (POM)
- ESLint
- Prettier
- Google Chrome

## Test Coverage

- Add a video to Watch Later.
- Verify that the correct video appears in the Watch Later playlist.
- Verify that the added video remains in the playlist after refreshing the page.
- Clear the Watch Later playlist and verify that it is empty.

## Project Structure

| Directory / File | Description |
|---|---|
| `test/pages/` | Page objects, element selectors, and reusable methods |
| `test/helpers/` | Reusable authentication logic |
| `test/specs/` | Automated test scenarios |
| `test/testdata/` | Test user configuration and centralized URLs |
| `wdio.conf.ts` | WebdriverIO configuration |
| `eslint.config.mts` | ESLint configuration |

## Prerequisites

- Node.js and npm
- Google Chrome
- A valid DeoVR test account

## Installation

Install the project dependencies:

```bash
npm install
```

Copy `test/testdata/users.example.ts` to `test/testdata/users.ts` and provide valid test account credentials.

```typescript
export const testUser = {
    username: "your_username",
    password: "your_password"
};
```

The local credentials file is excluded from version control.

## Running the Tests

Execute the following command from the project root:

```bash
npx wdio run wdio.conf.ts --spec watch_later.e2e.ts
```

## Test Preconditions

- The test account must have an empty Watch Later playlist before execution.
- The DeoVR website must be accessible.
- The test scenarios must be executed sequentially.

A dedicated test account should be used because the final test clears the entire Watch Later playlist.

## Test Execution Results

| Metric | Result |
|---|---|
| Browser | Google Chrome |
| Operating System | macOS |
| Total Tests | 4 |
| Passed | 4 |
| Failed | 0 |
| Pass Rate | 100% |
| Execution Time | 9.1 seconds |

![Test Execution Results](watch-later-test-results.png)

## Known Limitations

During development, intermittent CAPTCHA challenges and HTTP 403 responses were encountered in the production environment. These restrictions may affect automated test execution.

The test cases represent sequential stages of a single end-to-end workflow and share the same browser session.

Despite the intermittent access restrictions, the complete test suite was successfully executed.