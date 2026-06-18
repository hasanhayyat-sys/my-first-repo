const BasePage = require('./BasePage');
const testData = require('../config/testData');

class CDSDashboardPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.importDeclarationButton = page.locator('button:has-text("Import Declaration"), div[class="topFixed col-12"] button:nth-child(1)');
        this.cdsDashboardUrl = testData.urls.cdsdashboard;
    }

    async clickImportDeclarationBtn() {
        await this.clickWithFallback([
            'button:has-text("Import Declaration")',
            'button:has-text("Import declaration")',
            "div[class='topFixed col-12'] button:nth-child(1)"
        ]);
    }

    async navigateToCDSDashboard() {
        await this.page.goto(this.cdsDashboardUrl);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }
}

module.exports = CDSDashboardPage;
