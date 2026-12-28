# Web UI Automation Advance Part 2

## Project Information

Name: Nina Aulia Prihatinie

Project: Web UI Automation Advance Part 2

Website: https://www.saucedemo.com/

## Description

This project performs automated login testing on SauceDemo
using Selenium WebDriver, JavaScript, Mocha, and Chai.

The project implements Page Object Model (POM)
and Visual Regression Testing using Pixelmatch.

## Tools

- JavaScript
- Selenium WebDriver
- Mocha
- Chai
- Pixelmatch
- PNGJS
- Google Chrome

## Test Scenarios

### Positive Test
1. Login successfully using valid credentials.

### Negative Tests
1. Login with invalid username.
2. Login with wrong password.
3. Login using locked_out_user.

## Assertions

Each test case includes assertions to validate
the expected login result.

## Visual Regression

Visual regression testing compares screenshots
using Pixelmatch.

Screenshot folders:

- screenshots/baseline
- screenshots/actual
- screenshots/diff

Baseline screenshots are used as references.

Actual screenshots are generated during testing.

Diff screenshots show visual differences.

## Installation

Install project dependencies:

npm install

## Run Automation

Run all test cases:

npx mocha test/login.test.js

## Expected Result

4 passing

## Author

Nina Aulia Prihatinie