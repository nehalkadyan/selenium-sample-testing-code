const fs = require('fs');
const path = require('path');

/**
 * Takes a screenshot using the provided WebDriver instance and saves it to the given filename.
 * @param {import('selenium-webdriver').WebDriver} driver
 * @param {string} filename
 */
async function takeScreenshot(driver, filename) {
    try {
        const image = await driver.takeScreenshot();
        const filepath = path.join(__dirname, '..', filename);
        fs.writeFileSync(filepath, image, 'base64');
        console.log(`Screenshot saved to ${filepath}`);
    } catch (error) {
        console.error('Failed to take screenshot:', error);
    }
}

module.exports = {
    takeScreenshot
};
