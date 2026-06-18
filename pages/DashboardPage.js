const BasePage = require('./BasePage');
const testData = require('../config/testData');

class DashboardPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.dashboardItem = page.locator('.service-title:has-text("iCDS")');
        this.reportingImage = page.getByRole('img', { name: 'Reporting' });
        this.dashboardLink = page.getByRole('link', { name: 'Dashboard' });
        this.dashboardGrid = page.locator('.row.dashboard-grid');
        this.cdsDashboardTitle = page.getByText("CDS Dashboard");
        this.importDeclaration = page.locator('button:has-text("Import Declaration"), div[class="topFixed col-12"] button:nth-child(1)');
        this.dashboardUrl = testData.urls.dashboard;
        this.cdsdashboard = testData.urls.cdsdashboard;
        this.cdsImportDeclaration = testData.urls.cdsImportDeclaration;
    }

    async clickImportDeclaration() {
        await this.clickWithFallback([
            this.importDeclaration,
            'button:has-text("Import Declaration")',
            "div[class='topFixed col-12'] button:nth-child(1)"
        ]);
    }

     async clickReportingImage() {
        await this.reportingImage.click();
    }
    
    async hoverReportingMenuItem() {
    // Hover over the parent element that contains the Reporting image
    await this.page.locator('.nav-item-content:has(img[alt="Reporting"])').hover();
    }


    async clickDashboardLink() {
        await this.dashboardLink.click();
    }

    async navigateToDashboard() {
        await this.page.goto(this.dashboardUrl);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async getFirstDashboardItemText() {
        return await this.dashboardItem.nth(0).textContent();
    }
    async navigateToCDSDashboard() {
        await this.page.goto(this.cdsdashboard);
    }
    
    async navigateToCDSImport() {
        await this.page.goto(this.cdsImportDeclaration);
    }

    async isDashboardGridVisible() {
        return await this.dashboardGrid.isVisible();
    }

    async getAllDashboardItemsText() {
        return await this.dashboardItem.allTextContents();
    }

    async isCDSDeclarationTextVisible() {
        return await this.dashboardItem.nth(0).getByText("CDSCustoms Declaration Service for GB import and export filings").isVisible();
    }

    async clickFirstDashboardItem() {
        await this.dashboardItem.nth(0).click();
    }

    async isCDSDashboardTitleVisible() {
        return await this.cdsDashboardTitle.isVisible();
    }
}

module.exports = DashboardPage;
/*
Code Kya Kar Raha Hai (Summary):
Page Object Model Implementation: Yeh class Dashboard page ke liye ek blueprint hai

Locators Storage: Saare UI elements ke selectors ek jagah store hain:

Dashboard grid items

Reporting image

Dashboard link

Titles etc.

Actions/Methods: Har ek user action ke liye method hai:

Navigation methods (navigateToDashboard, navigateToCDSImport)

Click methods (clickReportingImage, clickDashboardLink)

Verification methods (isDashboardGridVisible, isCDSDashboardTitleVisible)

Data retrieval methods (getFirstDashboardItemText, getAllDashboardItemsText)
*/