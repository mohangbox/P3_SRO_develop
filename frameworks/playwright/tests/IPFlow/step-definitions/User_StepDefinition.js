"use strict";
const { createBdd } = require('playwright-bdd');
const User_ActionScripts = require('../step-implementations/User_ActionScripts');
const { Then } = createBdd();

let userActionScripts = new User_ActionScripts();

Then('The user lands on the user landing page and displays the Welcome message', async ({ page }) => {
  await userActionScripts.validateWelcomeLanding(page);
  console.log(' ');
});
