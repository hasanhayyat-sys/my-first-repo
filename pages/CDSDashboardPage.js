const testData = require('../config/testData');

class CDSDashboardPage {
    constructor(page) {
        this.page = page;
        this.importDeclarationButton = page.locator("div[class='topFixed col-12'] button:nth-child(1)");
        this.cdsDashboardUrl = testData.urls.cdsdashboard;
    }

    async clickImportDeclarationBtn() {
        await this.importDeclarationButton.click();
    }

    async navigateToCDSDashboard() {
        await this.page.goto(this.cdsDashboardUrl);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = CDSDashboardPage;
