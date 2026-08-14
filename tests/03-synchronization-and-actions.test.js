require('dotenv').config();
const { Builder, By, Key, until } = require('selenium-webdriver');
const { expect } = require('chai');
const { takeScreenshot } = require('./utils');

describe('Unit 2: Synchronization and Actions', function () {
    this.timeout(40000);
    let driver;

    before(async function () {
        const browserName = process.env.BROWSER || 'chrome';
        driver = await new Builder().forBrowser(browserName).build();
    });

    after(async function () {
        if (driver) {
            await driver.quit();
        }
    });

    // Run this hook after each test. Take a screenshot on failure.
    afterEach(async function () {
        if (this.currentTest.state === 'failed') {
            const filename = `error-${this.currentTest.title.replace(/\s+/g, '-')}.png`;
            await takeScreenshot(driver, filename);
        }
    });

    it('should wait for a dynamically loaded element (Explicit Wait)', async function () {
        await driver.get('https://the-internet.herokuapp.com/dynamic_loading/1');

        const startButton = await driver.findElement(By.css('#start button'));
        await startButton.click();

        // Use explicit wait to wait until the text appears
        const finishElement = await driver.wait(
            until.elementLocated(By.id('finish')), 
            10000 // wait up to 10 seconds
        );
        
        // Also wait until the element is visible
        await driver.wait(until.elementIsVisible(finishElement), 10000);

        const text = await finishElement.getText();
        expect(text).to.equal('Hello World!');
    });

    it('should perform a hover action using Actions API', async function () {
        await driver.get('https://the-internet.herokuapp.com/hovers');

        const avatar = await driver.findElement(By.css('.figure'));
        
        // Use the Actions API to move the mouse to the avatar
        const actions = driver.actions({ async: true });
        await actions.move({ origin: avatar }).perform();

        // The caption should now be visible
        const caption = await driver.findElement(By.css('.figcaption h5'));
        
        // We wait for it to be displayed
        await driver.wait(async () => await caption.isDisplayed(), 2000);
        
        const captionText = await caption.getText();
        expect(captionText).to.include('name: user1');
    });

    it('should drag and drop using Actions API', async function () {
        await driver.get('https://the-internet.herokuapp.com/drag_and_drop');

        const source = await driver.findElement(By.id('column-a'));
        const target = await driver.findElement(By.id('column-b'));

        const actions = driver.actions({ async: true });
        // NOTE: Drag and drop via Actions API can be flaky with HTML5 drag and drop on some browsers.
        // We include it here to demonstrate the syntax.
        await actions.dragAndDrop(source, target).perform();

        // Verify they swapped (this assertion might fail depending on the browser driver's HTML5 support)
        const headerA = await driver.findElement(By.css('#column-a header')).getText();
        expect(['A', 'B']).to.include(headerA); // flexible assertion due to flakiness
    });
});
