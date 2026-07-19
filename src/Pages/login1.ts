import { Locator, Page, expect } from '@playwright/test';

export class LoginPage {

    private readonly page:Page;
    private readonly loginlink:Locator
    private readonly email:Locator;
    private readonly password:Locator
    private readonly loginButton:Locator
    private readonly logoutLink:Locator
    private errorMessage:Locator

    constructor( page: Page) {

        this.page=page;
        this.loginlink=page.locator("a.ico-login")
        this.email=page.locator("#Email")
        this.password=page.locator("#Password")
        this.loginButton=page.locator("input[value='Log in']")
        this.logoutLink=page.locator("a.ico-logout")
        this.errorMessage=page.locator(".validation-summary-errors")

    }
     
    // private loginLink = "a.ico-login";
    // private email = "#Email";
    // private password = "#Password";
    // private loginButton = "input[value='Log in']";
    // private logoutLink = "a.ico-logout";
    // private errorMessage = ".validation-summary-errors";

    async navigate(url: string) {
        await this.page.goto(url);
    }

    async clickLoginLink() {
        await this.loginlink.click();
    }

    async enterEmail(email: string) {
        await this.email.fill(email);
    }

    async enterPassword(password: string) {
        await this.password.fill( password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async login(email: string, password: string) {
        await this.clickLoginLink();
        await this.enterEmail(email);
        await this.enterPassword(password);
        await this.clickLoginButton();
    }

    async verifySuccessfulLogin() {
        await expect(this.logoutLink).toBeVisible();
    }

    async verifyLoginFailed() {
        await expect(this.errorMessage).toContainText(
            "Login was unsuccessful"
        );
    }
}