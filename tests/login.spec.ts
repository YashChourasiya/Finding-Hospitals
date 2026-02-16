import {test} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
dotenv.config();

interface LoginCase { 
    testCase: string; 
    username: string; 
    password: string; 
    expectedResult: string; 
}

let loginCases: LoginCase[] = JSON.parse(fs.readFileSync('data/LoginCases.json', 'utf8'));

loginCases = loginCases.map((ts: LoginCase): LoginCase => {
  return {
    ...ts,
    username: ts.username === "env.LOGIN_USERNAME"
      ? process.env.LOGIN_USERNAME || ""
      : ts.username,
    password: ts.password === "env.LOGIN_PASSWORD"
      ? process.env.LOGIN_PASSWORD || ""
      : ts.password
  };
});


test.describe('@loginTests', () => {

    test.beforeAll("Setting up browser context", async ({browser}) => {
        const context = await browser.newContext();
        await context.clearCookies();
    });

    test.beforeEach("Going to Practo homepage", async ({page}) => {
        await page.goto('https://www.practo.com/');
        await page.getByText('Login / Signup').click();
    });

    test.afterEach("Clearing cookies", async ({page}) => {
        await page.context().clearCookies();
    });

    test.afterAll("Closing browser context", async ({browser}) => {
        await browser.close();
    });

    loginCases.forEach(({testCase, username, password, expectedResult}) => {
        test(testCase, async ({page}) => {
            const loginPage = new LoginPage(page);
            await loginPage.login(username, password);
            await page.waitForLoadState('networkidle');
            await page.screenshot({path: `screenshots/${testCase}.png`, fullPage: true});
        });
    });
});