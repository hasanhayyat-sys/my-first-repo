const testData = require('../config/testData');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.emailInput = page.locator('input.email');
        this.passwordInput = page.locator('input.password');
        this.loginButton = page.locator('button.btn-blue-bg');
        this.invalidCredentialsMessage = page.getByText("Invalid email or password");
        this.successMessage = page.getByText("user login successfully");
        this.url = testData.urls.baseUrl;
    }

    async navigateToLoginPage() {
        await this.page.goto(this.url);
    }

    async fillEmail(email) {
        await this.emailInput.fill(email);
    }

    async fillPassword(password) {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async login(email, password) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLoginButton();
    }

    async isInvalidCredentialsMessageVisible() {
        return await this.invalidCredentialsMessage.isVisible();
    }

    async isSuccessMessageVisible() {
        return await this.successMessage.isVisible();
    }
}

module.exports = LoginPage;
