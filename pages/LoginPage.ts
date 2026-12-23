import { Page, Locator } from '@playwright/test';
export class LoginPage {

    // Declare locators
    public username;
    public password;
    public loginButton;

    // Constructor
    constructor(private page: Page) {
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button');
    }

    // Reusable method for entering username
    async enterUsername(user: string) {
        await this.username.fill(user);
        //page.locator('#user-name').fill(standard_user)
    }

    // Reusable method for entering password
    async enterPassword(pass: string) {
        await this.password.fill(pass);
        //page.locator('#password').fill(secret_sauce)
    }

    // Reusable method for clicking login
    async clickLogin() {
        await this.loginButton.click();
        //page.locator('#login-button').click()
    }

    // Complete login method
    async login(user: string, pass: string) {
        await this.enterUsername(user);
        await this.enterPassword(pass);
        await this.clickLogin();
    }
}