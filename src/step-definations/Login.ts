import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../Pages/login1';
import { page } from '../Hooks/hooks';
import { config } from '../Utils/config';

//let loginPage :LoginPage
let loginPage = new LoginPage(page);


Given('User launches the application', async function () {
     //loginPage = new LoginPage(page);
    await loginPage.navigate(config.baseUrl);
});

When('User clicks on Login link', async function () {
    await loginPage.clickLoginLink();
});

When('User enters email {string}', async function (email: string) {
    await loginPage.enterEmail(email);
});

When('User enters password {string}', async function (password: string) {
    await loginPage.enterPassword(password);
});

When('User clicks on Login button', async function () {
    await loginPage.clickLoginButton();
});

Then('User should be logged in successfully', async function () {
    await loginPage.verifySuccessfulLogin();
});

Then('User should see login error message', async function () {
    await loginPage.verifyLoginFailed();
});