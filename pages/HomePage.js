const testData = require('../config/testData');

class HomePage {
    constructor(page) {
        this.page = page;
        this.url = testData.urls.baseUrl;
    }

    async navigateToHomePage() {
        await this.page.goto(this.url);
    }

    async getPageTitle() {
        return await this.page.title();
    }

    async isPageTitleCorrect(expectedTitle) {
        return await this.page.getByTitle(expectedTitle);
    }
}

module.exports = HomePage;
