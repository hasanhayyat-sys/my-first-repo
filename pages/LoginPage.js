const BasePage = require('./BasePage');
const testData = require('../config/testData');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.page = page;
        this.emailInput = page.locator('input.email');
        this.passwordInput = page.locator('input.password');
        this.loginButton = page.getByRole('button', { name: /login|sign in/i }).first();
        this.invalidCredentialsMessage = page.getByText("Invalid email or password");
        this.successMessage = page.getByText("user login successfully");
        this.url = testData.urls.baseUrl;
    }

    async navigateToLoginPage() {
        await this.page.goto(this.url);
    }

    async fillEmail(email) {
        await this.fillWithFallback([
            this.emailInput,
            'input[type="email"]',
            'input[name="email"]'
        ], email);
    }

    async fillPassword(password) {
        await this.fillWithFallback([
            this.passwordInput,
            'input[type="password"]',
            'input[name="password"]'
        ], password);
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
