require('dotenv').config();
const { Builder, By, Key, until } = require('selenium-webdriver');
const { expect } = require('chai');

describe('Unit 2: Setup and Basics', function () {
    // Set timeout for the entire suite to 30 seconds
    this.timeout(30000);
    let driver;

    // This hook runs before all tests in this describe block
    before(async function () {
        // Selenium Manager is automatically invoked by Selenium WebDriver 4.6+
        // It will download the driver (e.g., chromedriver) if it's not present on the PATH.
        const browserName = process.env.BROWSER || 'chrome';
        console.log(`Setting up WebDriver for ${browserName}`);
        
        driver = await new Builder().forBrowser(browserName).build();
    });

    // This hook runs after all tests in this describe block
    after(async function () {
        if (driver) {
            console.log('Quitting WebDriver');
            await driver.quit();
        }
    });

    it('should navigate to a website and get the title', async function () {
        // Navigate to a URL
        const url = 'https://example.com';
        await driver.get(url);

        // Get the page title
        const title = await driver.getTitle();
        console.log(`Page title is: ${title}`);

        // Basic assertion using Chai
        expect(title).to.include('Example Domain');
    });

    it('should navigate back and forward', async function () {
        await driver.get('https://example.com');
        
        // Navigate to another page
        await driver.navigate().to('https://www.w3.org/');
        let currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.equal('https://www.w3.org/');

        // Navigate back
        await driver.navigate().back();
        currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.include('example.com');

        // Navigate forward
        await driver.navigate().forward();
        currentUrl = await driver.getCurrentUrl();
        expect(currentUrl).to.equal('https://www.w3.org/');
        
        // Refresh the page
        await driver.navigate().refresh();
    });
});
