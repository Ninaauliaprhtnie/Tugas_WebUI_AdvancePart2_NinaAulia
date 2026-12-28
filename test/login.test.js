const { Builder } = require('selenium-webdriver');
const { expect } = require('chai');
const LoginPage = require('../pages/LoginPage');
const compareScreenshot = require('../utils/visualRegression');

describe('Web UI Automation Advance Part 2 - SauceDemo Login', function () {

    this.timeout(30000);

    let driver;
    let loginPage;

    beforeEach(async function () {
        driver = await new Builder()
            .forBrowser('chrome')
            .build();

        loginPage = new LoginPage(driver);

        await loginPage.open();
    });

    afterEach(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // TEST CASE 1: POSITIVE LOGIN
    it('Positive - Login Success', async function () {

        await loginPage.login(
            'standard_user',
            'secret_sauce'
        );

        const currentUrl = await driver.getCurrentUrl();

        expect(currentUrl).to.include('inventory.html');

        console.log('DEBUG: Memulai visual regression');

        await compareScreenshot(driver, 'positive_login');

        console.log('DEBUG: Visual regression selesai');

    });

    // TEST CASE 2: INVALID USERNAME
    it('Negative - Invalid Username', async function () {

        await loginPage.login(
            'invalid_user',
            'secret_sauce'
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include(
            'Username and password do not match'
        );

        await compareScreenshot(driver, 'invalid_username');

    });

    // TEST CASE 3: WRONG PASSWORD
    it('Negative - Wrong Password', async function () {

        await loginPage.login(
            'standard_user',
            'wrong_password'
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include(
            'Username and password do not match'
        );

        await compareScreenshot(driver, 'wrong_password');

    });

    // TEST CASE 4: LOCKED OUT USER
    it('Negative - Locked Out User', async function () {

        await loginPage.login(
            'locked_out_user',
            'secret_sauce'
        );

        const error = await loginPage.getErrorMessage();

        expect(error).to.include(
            'Sorry, this user has been locked out'
        );

        await compareScreenshot(driver, 'locked_out_user');

    });

});