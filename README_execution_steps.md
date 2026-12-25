# Signup Automation: Execution Steps

## Project overview

This project contains a recorded Playwright browser flow for the signup form at <https://authorized-partner.vercel.app/>. The script is `tests/signup_automation_script.js` and opens Chromium in a visible window.

The Automataion is fully completed but current run reaches email verification. It does not complete the full form because the recorded script uses a fixed OTP instead of reading the current code from the signup inbox. The upload step also expects a local file named `revision .png` in the directory from which the script is run.

## Prerequisites and environment

- Node.js 26.14.0
- npm 11.21.3
- Playwright 1.66.1 (`playwright` package)
- Chromium installed through Playwright
- Internet access to the signup site

The project uses JavaScript (CommonJS) and Playwright. The package versions are declared in `package.json` and `package-lock.json`.

## Setup

From the project directory, install dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

## Run

Run the recorded script directly with Node.js:

```bash
node tests/signup_automation_script.js
```

## Test data and account

The script contains sample signup values, including an email address, phone number, password, agency details, and a fixed OTP. These are hard-coded in the script. Use only test data and an inbox/number you are authorized to use. To make it fully automated we have to use API but for this task i had used one of my email and the OTP was fixed.

The file upload step expects `revision .png`. Keep the required test file in the project directory or update the recorded path to the intended test file.

## Current result and limitation

The reported run starts the signup journey but pauses at the email OTP page because a current OTP is required. Full signup completion has not been confirmed. The script should be considered incomplete for unattended end-to-end signup until it can retrieve and enter the current verification code and the remaining submission steps are confirmed.

See [`test_report.pdf`](test_report.pdf) for the current run summary.
