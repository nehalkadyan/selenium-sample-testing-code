require('dotenv').config();
const { Builder, By, Key, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { takeScreenshot } = require('./utils');

// Demo E-commerce Application Test Suite
// You can use a demo site like automationexercise.com or any other MERN stack demo
describe('Unit 2: E-Commerce Laboratory Activity', function () {
    this.timeout(60000); // UI workflows can be slow
    let driver;
    const baseURL = process.env.BASE_URL || 'https://automationexercise.com';

    before(async function () {
        const browserName = process.env.BROWSER || 'chrome';
        driver = await new Builder().forBrowser(browserName).build();
        // Set an implicit wait for the entire driver lifecycle
        await driver.manage().setTimeouts({ implicit: 5000 });
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            await takeScreenshot(driver, `error-lab-${Date.now()}.png`);
        }
    });

    it('Scenario 1: User Registration', async function () {
        // TODO: Implement registration automation
        // 1. Navigate to the base URL
        await driver.get(baseURL);

        // 2. Click on 'Signup / Login' button
        // 3. Fill in the signup form (name, email)
        // 4. Click 'Signup' button
        // 5. Fill out the full registration form (password, address, etc.)
        // 6. Assert successful account creation

        console.log('Registration automation to be implemented by students.');
        expect(true).to.be.true; // placeholder
    });

    it('Scenario 2: User Login and Add to Cart', async function () {
        // TODO: Implement login automation
        // 1. Navigate to login page
        // 2. Enter email and password
        // 3. Submit login form
        // 4. Assert user is logged in (e.g., check for "Logged in as...")

        // TODO: Implement cart automation
        // 5. Navigate to Products page or use the Search bar
        // 6. Hover over a product and click 'Add to cart'
        // 7. Go to Cart page and assert the product is there

        console.log('Login and Add to Cart automation to be implemented by students.');
        expect(true).to.be.true; // placeholder
    });

    it('Scenario 3: Checkout Workflow', async function () {
        // TODO: Implement checkout automation
        // 1. (Assumes user is logged in and has items in cart)
        // 2. Click 'Proceed To Checkout'
        // 3. Verify delivery address and billing address
        // 4. Enter a comment and click 'Place Order'
        // 5. Fill payment details (mock credit card info)
        // 6. Submit payment
        // 7. Assert "Order Placed!" success message

        console.log('Checkout automation to be implemented by students.');
        expect(true).to.be.true; // placeholder
    });
});
