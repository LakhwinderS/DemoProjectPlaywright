import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../Pages/loginPage'
import loginData from '../data/loginData.json';

const { Given, When, Then } = createBdd();

Given('I open Google homepage', async ({ page }) => {
  await page.goto('https://www.google.com');
});

Then('I should see the Google title', async ({ page }) => {
  await expect(page).toHaveTitle(/Google/);
});

Given('I am logged in as a valid user', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(
    loginData.validUser.username,
    loginData.validUser.password
    
  );
  await loginPage.loginButton.click();
});


  Given('I am on the SauceDemo login page', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();// Just opens login page
  });

  When('I enter valid username and valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(loginData.validUser.username, loginData.validUser.password
    );

    // Playwright auto-waits for navigation
    //await expect(page).toHaveURL(/.*inventory\.html/);


  });

  When('I click the Login button', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginButton.click();
  });

  Then('I should be redirected to the Products page', async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory\.html/);
  });

  Then('I should see the product inventory displayed', async ({ page }) => {
    await expect(page.locator('.inventory_item').first()).toBeVisible();
  });

  When('I enter an invalid username and a valid password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.usernameInput.fill(loginData.invalidUser.username);
    await loginPage.passwordInput.fill(loginData.invalidUser.password);
  });

  Then('I should see a login error message saying {string}', async ({ page }, arg: string) => {
    const loginPage = new LoginPage(page);
    await loginPage.loginButton.click();
  });

  Then('I should remain on the login page', async ({ page }) => {
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

