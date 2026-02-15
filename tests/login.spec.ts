import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';

test.describe('@loginTests', () => {

    test('Login with valid credentials', async ({page}) => {
        const loginPage = new LoginPage(page);
        await page.waitForTimeout(1000);
        await loginPage.goToLoginPageFromHome();
        await loginPage.login('9368478944', 'Yash@7891');
        await page.waitForTimeout(5000);
    });

    test('Login with valid phone number, invalid password', async ({page}) => {
        const loginPage = new LoginPage(page);
        await page.waitForTimeout(1000);
        await loginPage.goToLoginPageFromHome();
        await loginPage.login('9368478944', 'Yash@1234');
        await page.waitForTimeout(5000);
    });

    test('Login with invalid phone number, valid password', async ({page}) => {
        const loginPage = new LoginPage(page);
        await page.waitForTimeout(1000);
        await loginPage.goToLoginPageFromHome();
        await loginPage.login('9878423418', 'Yash@7891');
        await page.waitForTimeout(5000);
    });

    test('Login with invalid phone number, invalid password', async ({page}) => {
        const loginPage = new LoginPage(page);
        await page.waitForTimeout(1000);
        await loginPage.goToLoginPageFromHome();
        await loginPage.login('9878423418', 'Yash@1234');
        await page.waitForTimeout(5000);
    });
});