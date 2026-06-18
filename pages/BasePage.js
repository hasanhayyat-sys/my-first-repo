class BasePage {
    constructor(page) {
        this.page = page;
    }

    /**
     * Locate the first visible locator from a list of selector definitions.
     * @param {Array<string|import('@playwright/test').Locator>} selectors
     * @returns {Promise<import('@playwright/test').Locator>}
     */
    async getVisibleLocator(selectors) {
        for (const selector of selectors) {
            const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
            if (await locator.isVisible().catch(() => false)) {
                return locator;
            }
        }

        // If nothing is visible, fall back to the first matching locator in the list.
        for (const selector of selectors) {
            const locator = typeof selector === 'string' ? this.page.locator(selector) : selector;
            if (await this.locatorExists(locator)) {
                console.warn('BasePage: using fallback locator because no visible selector matched.');
                return locator;
            }
        }

        // Last resort: return the first locator to allow errors to be thrown by calling code.
        return typeof selectors[0] === 'string' ? this.page.locator(selectors[0]) : selectors[0];
    }

    /**
     * Check whether a locator exists in the DOM.
     * @param {import('@playwright/test').Locator} locator
     * @returns {Promise<boolean>}
     */
    async locatorExists(locator) {
        return await locator.count().then(count => count > 0).catch(() => false);
    }

    /**
     * Click the first available locator from the provided selectors.
     * @param {Array<string|import('@playwright/test').Locator>} selectors
     * @param {object} [options]
     */
    async clickWithFallback(selectors, options = {}) {
        const locator = await this.getVisibleLocator(selectors);
        await locator.click(options);
    }

    /**
     * Fill the first available locator from the provided selectors.
     * @param {Array<string|import('@playwright/test').Locator>} selectors
     * @param {string} value
     * @param {object} [options]
     */
    async fillWithFallback(selectors, value, options = {}) {
        const locator = await this.getVisibleLocator(selectors);
        await locator.fill(value, options);
    }

    /**
     * Wait until one of the provided locators is visible.
     * @param {Array<string|import('@playwright/test').Locator>} selectors
     * @param {number} [timeout]
     */
    async waitForAnyVisible(selectors, timeout = 5000) {
        const locator = await this.getVisibleLocator(selectors);
        await locator.waitFor({ state: 'visible', timeout });
    }
}

module.exports = BasePage;
