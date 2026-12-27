import { createBdd } from 'playwright-bdd';

const { Given, When, Then } = createBdd();

Given('the Playwright framework is initialized', async ({ page }) => {
  await page.waitForLoadState('domcontentloaded');
});

When('I open {string}', async ({ page }, url) => {
  await page.goto(url);
});

Then('the page title should contain {string}', async ({ page }, text) => {
  await page.waitForFunction((expected) => document.title.includes(expected), text);
});
